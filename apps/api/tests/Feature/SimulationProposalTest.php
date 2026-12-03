<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Filament\Resources\SimulationProposals\Pages\ListSimulationProposals;
use App\Models\Agent;
use App\Models\Career;
use App\Models\Mentor;
use App\Models\Simulation;
use App\Models\SimulationProposal;
use App\Models\User;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * The working days the mentors propose (ADR 0030): only for their professions, checked as the app reads a
 * simulation, filtered like the reviews, at most three waiting; the editors accept them into a draft simulation (the
 * mentor as author) or refuse them with a note the mentor reads. Nothing is public until a reviewer publishes it.
 */
class SimulationProposalTest extends TestCase
{
    use RefreshDatabase;

    private User $mentorUser;

    private Mentor $mentor;

    protected function setUp(): void
    {
        parent::setUp();
        $this->mentorUser = User::factory()->create();
        $this->mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'name' => 'Ana Costa', 'role' => 'Enfermeira', 'company' => null]);
        $this->mentor->accounts()->attach($this->mentorUser->getKey());
        $this->mentor->careers()->attach(Career::factory()->create(['slug' => 'enfermeiro', 'status' => ContentStatus::Published]));
    }

    /**
     * @param  array<string, mixed>  $override
     * @return array<string, mixed>
     */
    private function proposal(array $override = []): array
    {
        $moment = fn (int $number, bool $decision = false): array => [
            'time' => sprintf('%02d:00', 7 + $number),
            'title' => "Momento {$number}",
            'text' => 'Chegas à enfermaria e recebes a passagem de turno da equipa da noite.',
            ...($decision ? ['decision' => [
                'question' => 'Um doente chama-te e o médico também. O que fazes?',
                'options' => [
                    ['text' => 'Vais ao doente.', 'result' => 'O médico espera dois minutos.', 'why' => 'A dor do doente era urgente.'],
                    ['text' => 'Vais ao médico.', 'result' => 'O doente fica à espera.', 'why' => 'A ordem do médico mudava a medicação.'],
                ],
            ]] : []),
        ];

        return [...[
            'career' => 'enfermeiro',
            'title' => 'Um turno de manhã numa enfermaria',
            'intro' => 'Vive um turno de enfermagem desde a passagem de turno até à saída.',
            'minutes' => 10,
            'moments' => [$moment(1), $moment(2, true), $moment(3), $moment(4), $moment(5)],
            'asks' => ['Aguentar o ritmo de um turno inteiro.', 'Decidir depressa e com calma.'],
            'next' => [['kind' => 'course', 'text' => 'Um curso médio de enfermagem.']],
        ], ...$override];
    }

    public function test_a_mentor_proposes_a_working_day_and_sees_it_waiting(): void
    {
        $id = $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertCreated()->json('id');

        $saved = SimulationProposal::query()->whereKey($id)->firstOrFail();
        $this->assertSame(['m1', 'm2', 'm5'], [$saved->moments[0]['id'], $saved->moments[1]['id'], $saved->moments[4]['id']]);
        $this->assertSame('m2o2', data_get($saved->moments, '1.decision.options.1.id'));
        $this->assertSame([['kind' => 'course', 'text' => 'Um curso médio de enfermagem.']], $saved->next_steps);

        $this->getJson('/api/v1/me/mentor/simulations')->assertOk()
            ->assertJsonPath('0.title', 'Um turno de manhã numa enfermaria')
            ->assertJsonPath('0.career', 'enfermeiro')
            ->assertJsonPath('0.status', 'received');
        $this->assertSame('mentor', Activity::query()->where('event', 'simulation_proposed')->firstOrFail()->log_name);
    }

    public function test_a_proposal_that_does_not_read_as_a_simulation_is_refused(): void
    {
        $moments = $this->proposal()['moments'];
        $this->assertIsArray($moments);
        foreach ([
            ['career' => 'engenheiro-civil'],
            ['moments' => array_slice($moments, 0, 4)],
            ['moments' => [...$moments, ...$moments]],
            ['moments' => [['time' => '25:00', 'title' => 'x', 'text' => str_repeat('a', 30)], ...array_slice($moments, 1)]],
            ['moments' => [['time' => '08:00', 'title' => 'x', 'text' => 'curto'], ...array_slice($moments, 1)]],
            ['moments' => [['time' => '08:00', 'title' => 'x', 'text' => str_repeat('a', 30), 'decision' => ['question' => 'E agora?', 'options' => [['text' => 'a', 'result' => 'b', 'why' => 'c']]]], ...array_slice($moments, 1)]],
            ['intro' => 'curta'],
            ['minutes' => 60],
            ['asks' => ['só uma']],
            ['next' => [['kind' => 'job', 'text' => 'Uma vaga']]],
        ] as $bad) {
            $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/simulations', $this->proposal($bad))->assertUnprocessable();
        }
        $this->assertDatabaseCount('simulation_proposals', 0);
    }

    public function test_a_contact_or_a_link_anywhere_in_it_is_refused(): void
    {
        $moments = $this->proposal()['moments'];
        $this->assertIsArray($moments);
        data_set($moments, '2.text', 'Para saberes mais visita www.anacosta.com e fala comigo.');

        $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/simulations', $this->proposal(['moments' => $moments]))
            ->assertUnprocessable()->assertJson(['error' => 'proposal_refused', 'reason' => 'link']);
        $this->postJson('/api/v1/me/mentor/simulations', $this->proposal(['asks' => ['Liga 923 456 789', 'Outra coisa a pedir.']]))
            ->assertUnprocessable()->assertJson(['reason' => 'phone']);
        $this->assertDatabaseCount('simulation_proposals', 0);
    }

    public function test_at_most_three_wait_at_the_same_time(): void
    {
        foreach (range(1, 3) as $ignored) {
            $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertCreated();
        }
        $this->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertStatus(409)->assertJson(['error' => 'too_many_waiting']);

        SimulationProposal::query()->first()?->update(['status' => SimulationProposal::REFUSED]);
        $this->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertCreated();
    }

    public function test_only_an_active_mentor_proposes_and_sees_only_their_own(): void
    {
        SimulationProposal::factory()->create(['title' => 'De outro mentor']);

        $this->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertUnauthorized();
        $this->actingAs(User::factory()->create())->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertForbidden();
        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/simulations')->assertOk()->assertJsonCount(0);

        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($this->mentorUser->refresh())->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertForbidden();
    }

    private function panelAs(User $staff): void
    {
        config(['kaye.admin_emails' => [$staff->email]]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs($staff, 'web');
    }

    private function received(): SimulationProposal
    {
        $id = $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/simulations', $this->proposal())->assertCreated()->json('id');

        return SimulationProposal::query()->whereKey($id)->firstOrFail();
    }

    public function test_an_editor_accepts_it_into_a_draft_simulation_with_the_mentor_as_author(): void
    {
        $proposal = $this->received();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListSimulationProposals::class)
            ->assertCanSeeTableRecords([$proposal])
            ->callAction(TestAction::make('open')->table($proposal))
            ->callAction(TestAction::make('accept')->table($proposal), ['area' => 'health']);

        $simulation = Simulation::query()->where('slug', 'um-turno-de-manha-numa-enfermaria')->firstOrFail();
        $this->assertSame(ContentStatus::Draft, $simulation->status);
        $this->assertFalse((bool) $simulation->example);
        $this->assertSame('m1', data_get($simulation->getTranslation('moments', 'pt'), '0.id'));
        $agent = Agent::query()->findOrFail($simulation->agent_id);
        $this->assertSame(['Ana Costa', 'Enfermeira', 'health', ContentStatus::Draft], [$agent->name, $agent->role, $agent->area, $agent->status]);
        $this->assertSame([SimulationProposal::ACCEPTED, $simulation->id], [$proposal->refresh()->status, $proposal->simulation_id]);
        $this->assertNotNull(Activity::query()->where('event', 'simulation_proposal_accepted')->first());

        // A draft: the app does not see it until a reviewer publishes it.
        $this->getJson('/api/v1/simulations')->assertOk()->assertJsonMissing(['id' => $simulation->slug]);
    }

    public function test_a_second_accepted_proposal_reuses_the_mentors_agent(): void
    {
        $first = $this->received();
        $second = $this->received();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListSimulationProposals::class)->callAction(TestAction::make('accept')->table($first), ['area' => 'health']);
        Livewire::test(ListSimulationProposals::class)->callAction(TestAction::make('accept')->table($second), ['area' => 'health']);

        $this->assertDatabaseCount('agents', 1);
        $this->assertSame(2, Simulation::query()->count());
        $this->assertTrue(Simulation::query()->where('slug', 'um-turno-de-manha-numa-enfermaria-2')->exists());
    }

    public function test_an_editor_refuses_it_with_a_note_the_mentor_reads(): void
    {
        $proposal = $this->received();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListSimulationProposals::class)
            ->callAction(TestAction::make('refuse')->table($proposal), ['note' => 'Falta uma decisão difícil a meio do turno.']);

        $this->assertSame(SimulationProposal::REFUSED, $proposal->refresh()->status);
        $this->assertDatabaseCount('simulations', 0);
        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/simulations')
            ->assertJsonPath('0.status', 'refused')->assertJsonPath('0.note', 'Falta uma decisão difícil a meio do turno.');
    }

    public function test_the_reviewer_does_not_see_the_proposals(): void
    {
        $this->received();
        $reviewer = User::factory()->reviewer()->create();
        $this->panelAs($reviewer);

        Livewire::test(ListSimulationProposals::class)->assertForbidden();
        $this->assertTrue(User::factory()->admin()->create()->can('viewAny', SimulationProposal::class));
    }
}
