<?php

namespace Tests\Feature;

use App\Enums\ConsentKind;
use App\Enums\ContentStatus;
use App\Filament\Resources\GroupSessions\Pages\ListGroupSessions;
use App\Models\Career;
use App\Models\GroupSession;
use App\Models\GroupSessionRegistration;
use App\Models\Mentor;
use App\Models\User;
use App\Support\Accounts;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\JsonResponse;
use Illuminate\Testing\TestResponse;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * Group sessions (ADR 0030): a mentor proposes, an editor schedules with the link of a call the team creates, people
 * with an account sign up (a minor only with the guardian informed) up to the places, only they see the link, and
 * the mentor sees how many signed up, never who.
 */
class GroupSessionTest extends TestCase
{
    use RefreshDatabase;

    private User $mentorUser;

    private Mentor $mentor;

    private Career $career;

    private const URL = 'https://meet.google.com/kay-ses-sao';

    protected function setUp(): void
    {
        parent::setUp();
        $this->mentorUser = User::factory()->create();
        $this->mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'slug' => 'ana-costa', 'name' => 'Ana Costa', 'role' => 'Enfermeira']);
        $this->mentor->accounts()->attach($this->mentorUser->getKey());
        $this->career = Career::factory()->create(['slug' => 'enfermeiro', 'status' => ContentStatus::Published]);
        $this->mentor->careers()->attach($this->career);
    }

    /**
     * @param  array<string, mixed>  $override
     * @return TestResponse<JsonResponse>
     */
    private function propose(array $override = []): TestResponse
    {
        return $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/sessions', [...[
            'career' => 'enfermeiro',
            'title' => 'Como é trabalhar numa enfermaria',
            'description' => 'Uma hora para perguntares tudo sobre o dia a dia, os turnos e como lá chegar.',
            'startsAt' => now()->addWeek()->setTime(18, 0)->toIso8601String(),
            'minutes' => 60,
            'capacity' => 5,
        ], ...$override]);
    }

    private function scheduled(int $capacity = 5): GroupSession
    {
        return GroupSession::factory()->scheduled()->create(['mentor_id' => $this->mentor->id, 'career_id' => $this->career->id, 'capacity' => $capacity]);
    }

    private function panelAs(User $staff): void
    {
        config(['kaye.admin_emails' => [$staff->email]]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs($staff, 'web');
    }

    public function test_a_mentor_proposes_a_session_that_waits_and_is_not_public(): void
    {
        $this->propose()->assertCreated();

        $this->getJson('/api/v1/me/mentor/sessions')->assertOk()->assertJsonPath('0.status', 'received')->assertJsonPath('0.registered', 0);
        $this->getJson('/api/v1/group-sessions')->assertOk()->assertJsonCount(0);
        $this->assertSame('mentor', Activity::query()->where('event', 'session_proposed')->firstOrFail()->log_name);
    }

    public function test_a_bad_proposal_is_refused(): void
    {
        foreach ([
            ['career' => 'engenheiro-civil'],
            ['startsAt' => now()->addDay()->toIso8601String()],
            ['startsAt' => now()->addDays(120)->toIso8601String()],
            ['minutes' => 15],
            ['capacity' => 2],
            ['capacity' => 40],
            ['description' => 'Curta.'],
        ] as $bad) {
            $this->propose($bad)->assertUnprocessable();
        }
        $this->propose(['description' => 'Fala comigo no WhatsApp 923 456 789 para combinarmos a sessão em grupo.'])
            ->assertUnprocessable()->assertJson(['error' => 'session_refused', 'reason' => 'phone']);
        foreach (range(1, 3) as $ignored) {
            $this->propose()->assertCreated();
        }
        $this->propose()->assertStatus(409)->assertJson(['error' => 'too_many_waiting']);
    }

    public function test_an_editor_schedules_it_with_the_link_and_it_is_listed_without_the_link(): void
    {
        $this->propose()->assertCreated();
        $session = GroupSession::query()->firstOrFail();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListGroupSessions::class)->assertCanSeeTableRecords([$session])
            ->callAction(TestAction::make('schedule')->table($session), ['meeting_url' => self::URL]);

        $this->assertSame(GroupSession::SCHEDULED, $session->refresh()->status);
        $this->assertNotNull(Activity::query()->where('event', 'group_session_scheduled')->first());
        $body = $this->getJson('/api/v1/group-sessions?occupation=enfermeiro')->assertOk()
            ->assertJsonCount(1)->assertJsonPath('0.placesLeft', 5)->assertJsonPath('0.mentor.name', 'Ana Costa')->getContent();
        $this->assertStringNotContainsString('meet.google', (string) $body);
        $this->getJson('/api/v1/group-sessions?occupation=engenheiro-civil')->assertJsonCount(0);
    }

    public function test_the_link_must_be_a_secure_address(): void
    {
        $this->propose()->assertCreated();
        $session = GroupSession::query()->firstOrFail();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListGroupSessions::class)
            ->callAction(TestAction::make('schedule')->table($session), ['meeting_url' => 'http://meet.example.com/x'])
            ->assertHasFormErrors(['meeting_url']);
        $this->assertSame(GroupSession::RECEIVED, $session->refresh()->status);
    }

    public function test_a_person_signs_up_sees_the_link_and_the_mentor_sees_only_how_many(): void
    {
        $session = $this->scheduled();
        $person = User::factory()->create(['name' => 'Carlos Neto']);

        $this->actingAs($person)->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertCreated();
        $this->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertOk();
        $this->getJson('/api/v1/me/sessions')->assertOk()->assertJsonPath('0.meetingUrl', self::URL)->assertJsonPath('0.placesLeft', 4);
        $this->getJson('/api/v1/group-sessions')->assertJsonPath('0.placesLeft', 4);

        $mentorView = $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/sessions')->assertJsonPath('0.registered', 1)->getContent();
        $this->assertStringNotContainsString('Carlos', (string) $mentorView);

        $this->actingAs($person)->deleteJson("/api/v1/group-sessions/{$session->id}/registration")->assertNoContent();
        $this->getJson('/api/v1/me/sessions')->assertJsonCount(0);
    }

    public function test_nobody_sees_the_link_without_signing_up(): void
    {
        $this->scheduled();

        $this->getJson('/api/v1/me/sessions')->assertUnauthorized();
        $this->actingAs(User::factory()->create())->getJson('/api/v1/me/sessions')->assertOk()->assertJsonCount(0);
    }

    public function test_the_last_place_goes_to_one_person_and_the_session_is_then_full(): void
    {
        $session = $this->scheduled(capacity: 3);
        GroupSessionRegistration::factory()->count(2)->create(['group_session_id' => $session->id]);

        $this->actingAs(User::factory()->create())->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertCreated();
        $this->actingAs(User::factory()->create())->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertStatus(409)->assertJson(['error' => 'full']);
        $this->assertSame(3, $session->registrations()->count());
    }

    public function test_a_minor_signs_up_only_with_the_guardian_informed(): void
    {
        $session = $this->scheduled();
        $minor = User::factory()->minor()->create();
        $unknown = User::factory()->create(['birth_year' => null]);

        $this->actingAs($minor)->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertForbidden()->assertJson(['error' => 'guardian_required']);
        $this->actingAs($unknown)->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertForbidden();

        $minor->consents()->create(['kind' => ConsentKind::GuardianInformed, 'version' => '1', 'granted_at' => now(), 'source' => 'app']);
        $this->actingAs($minor)->postJson("/api/v1/group-sessions/{$session->id}/registration")->assertCreated();
    }

    public function test_no_sign_up_for_a_session_waiting_past_cancelled_or_of_the_mentor_themselves(): void
    {
        $waiting = GroupSession::factory()->create(['mentor_id' => $this->mentor->id, 'career_id' => $this->career->id]);
        $past = $this->scheduled();
        $past->forceFill(['starts_at' => now()->subHour()])->save();
        $person = User::factory()->create();

        $this->actingAs($person)->postJson("/api/v1/group-sessions/{$waiting->id}/registration")->assertNotFound();
        $this->postJson("/api/v1/group-sessions/{$past->id}/registration")->assertNotFound();
        $this->actingAs($this->mentorUser)->postJson("/api/v1/group-sessions/{$this->scheduled()->id}/registration")->assertForbidden()->assertJson(['error' => 'own_session']);

        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($person)->postJson("/api/v1/group-sessions/{$this->scheduled()->id}/registration")->assertNotFound();
    }

    public function test_a_cancelled_session_leaves_the_list_and_hides_the_link_from_those_signed_up(): void
    {
        $session = $this->scheduled();
        $person = User::factory()->create();
        GroupSessionRegistration::factory()->create(['group_session_id' => $session->id, 'user_id' => $person->id]);
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListGroupSessions::class)->filterTable('status', GroupSession::SCHEDULED)
            ->callAction(TestAction::make('cancel')->table($session), ['note' => 'A mentora não pode nesse dia; marcamos outra.']);

        $this->getJson('/api/v1/group-sessions')->assertJsonCount(0);
        $this->actingAs($person)->getJson('/api/v1/me/sessions')->assertJsonPath('0.status', 'cancelled')->assertJsonPath('0.meetingUrl', null);
        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/sessions')->assertJsonPath('0.note', 'A mentora não pode nesse dia; marcamos outra.');
    }

    public function test_the_sign_ups_go_with_the_account_and_come_in_its_export(): void
    {
        $session = $this->scheduled();
        $person = User::factory()->create();
        GroupSessionRegistration::factory()->create(['group_session_id' => $session->id, 'user_id' => $person->id]);

        $this->assertSame('Como é trabalhar numa enfermaria', data_get(app(Accounts::class)->export($person), 'groupSessions.0.title'));
        app(Accounts::class)->delete($person);
        $this->assertDatabaseCount('group_session_registrations', 0);
    }

    public function test_the_reviewer_does_not_see_the_sessions(): void
    {
        $this->propose()->assertCreated();
        $this->panelAs(User::factory()->reviewer()->create());

        Livewire::test(ListGroupSessions::class)->assertForbidden();
    }
}
