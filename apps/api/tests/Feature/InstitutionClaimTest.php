<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Enums\RevisionStatus;
use App\Filament\Resources\InstitutionClaims\Pages\ListInstitutionClaims;
use App\Models\Institution;
use App\Models\InstitutionClaim;
use App\Models\Revision;
use App\Models\User;
use App\Support\Accounts;
use App\Support\Revisions;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\JsonResponse;
use Illuminate\Testing\TestResponse;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * Institutions claim their page and propose changes (ADR 0031): an adult asks to speak for a real institution, the
 * team accepts (linking the account) or refuses; the institution proposes changes to its own fields, which a
 * reviewer approves as any revision. The catalogue never changes without that.
 */
class InstitutionClaimTest extends TestCase
{
    use RefreshDatabase;

    private Institution $institution;

    protected function setUp(): void
    {
        parent::setUp();
        $this->institution = Institution::factory()->create([
            'status' => ContentStatus::Published, 'slug' => 'ispsaude', 'name' => 'ISP Saúde',
            'website' => 'https://ispsaude.ao', 'phone' => '+244 923 000 000', 'summary' => ['pt' => 'Ensino superior em saúde.'],
        ]);
    }

    /**
     * @param  array<string, mixed>  $override
     * @return TestResponse<JsonResponse>
     */
    private function claim(User $user, array $override = []): TestResponse
    {
        return $this->actingAs($user)->postJson('/api/v1/institutions/ispsaude/claims', [...[
            'role' => 'Responsável pela comunicação',
            'message' => 'Trabalho no gabinete de comunicação e atualizo o site da instituição.',
        ], ...$override]);
    }

    private function admin(): User
    {
        config(['kaye.admin_emails' => ['boss@kaye.test']]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $admin = User::query()->where('email', 'boss@kaye.test')->first() ?? User::factory()->admin()->create(['email' => 'boss@kaye.test']);
        $this->actingAs($admin, 'web');

        return $admin;
    }

    public function test_an_adult_asks_to_speak_for_an_institution_and_sees_it_waiting(): void
    {
        $person = User::factory()->create();
        $this->claim($person)->assertCreated();

        $this->getJson('/api/v1/me/institution-claims')->assertOk()
            ->assertJsonPath('0.institution.name', 'ISP Saúde')->assertJsonPath('0.status', 'received');
        $this->claim($person)->assertStatus(409)->assertJson(['error' => 'too_many_waiting']);
    }

    public function test_who_cannot_ask(): void
    {
        $this->postJson('/api/v1/institutions/ispsaude/claims', [])->assertUnauthorized();
        $this->claim(User::factory()->minor()->create())->assertForbidden()->assertJson(['error' => 'adults_only']);

        $linked = User::factory()->create();
        Institution::factory()->create(['status' => ContentStatus::Published])->accounts()->attach($linked->id);
        $this->claim($linked)->assertStatus(409)->assertJson(['error' => 'already_linked']);

        $example = Institution::factory()->create(['status' => ContentStatus::Published, 'slug' => 'exemplo', 'example' => true]);
        $this->actingAs(User::factory()->create())->postJson("/api/v1/institutions/{$example->slug}/claims", ['role' => 'Diretor', 'message' => str_repeat('a', 30)])->assertNotFound();

        $this->claim(User::factory()->create(), ['message' => 'Liga-me para o 923 456 789 e confirmo tudo.'])
            ->assertUnprocessable()->assertJson(['error' => 'claim_refused', 'reason' => 'phone']);
        $this->claim(User::factory()->create(), ['message' => 'curta'])->assertUnprocessable();
        $this->assertDatabaseCount('institution_claims', 0);
    }

    public function test_the_team_accepts_and_the_account_speaks_for_the_institution(): void
    {
        $person = User::factory()->create();
        $this->claim($person)->assertCreated();
        $claim = InstitutionClaim::query()->firstOrFail();
        $this->admin();

        Livewire::test(ListInstitutionClaims::class)->assertCanSeeTableRecords([$claim])
            ->assertSee('Responsável pela comunicação')
            ->callAction(TestAction::make('accept')->table($claim))->assertNotified('Conta ligada.');

        $this->assertSame(InstitutionClaim::ACCEPTED, $claim->refresh()->status);
        $this->assertNotNull(Activity::query()->where('event', 'institution_account_linked')->first());
        $this->actingAs($person->refresh())->getJson('/api/v1/me/institution')->assertOk()->assertJsonPath('name', 'ISP Saúde');
    }

    public function test_the_team_refuses_with_a_note_and_a_full_institution_is_not_linked(): void
    {
        $person = User::factory()->create();
        $this->claim($person)->assertCreated();
        $claim = InstitutionClaim::query()->firstOrFail();
        $this->admin();

        Livewire::test(ListInstitutionClaims::class)->callAction(TestAction::make('refuse')->table($claim), ['note' => 'Não conseguimos confirmar pelo telefone.']);
        $this->actingAs($person)->getJson('/api/v1/me/institution-claims')->assertJsonPath('0.status', 'refused')->assertJsonPath('0.note', 'Não conseguimos confirmar pelo telefone.');

        $this->institution->accounts()->attach(User::factory()->count(3)->create()->pluck('id'));
        $other = User::factory()->create();
        $this->claim($other)->assertCreated();
        $this->admin();
        Livewire::test(ListInstitutionClaims::class)->callAction(TestAction::make('accept')->table(InstitutionClaim::query()->where('user_id', $other->id)->firstOrFail()))
            ->assertNotified('A instituição já tem 3 contas: desliga uma primeiro.');
        $this->assertFalse($this->institution->accounts()->whereKey($other->id)->exists());
    }

    public function test_only_who_manages_the_team_sees_the_claims(): void
    {
        $this->claim(User::factory()->create())->assertCreated();
        config(['kaye.admin_emails' => ['e@kaye.test']]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs(User::factory()->editor()->create(['email' => 'e@kaye.test']), 'web');

        Livewire::test(ListInstitutionClaims::class)->assertForbidden();
    }

    public function test_the_institution_proposes_changes_that_a_reviewer_approves(): void
    {
        $speaker = User::factory()->create();
        $this->institution->accounts()->attach($speaker->id);

        $this->actingAs($speaker)->getJson('/api/v1/me/institution/page')->assertOk()
            ->assertJsonPath('values.website', 'https://ispsaude.ao')
            ->assertJsonPath('values.summary', 'Ensino superior em saúde.');
        $this->postJson('/api/v1/me/institution/page', [
            'changes' => ['phone' => '+244 923 111 222', 'summary' => 'Ensino superior em saúde, em Luanda e Benguela.'],
        ])->assertCreated();

        $revision = Revision::query()->firstOrFail();
        $this->assertSame([RevisionStatus::Pending, $speaker->id, 'https://ispsaude.ao'], [$revision->status, $revision->author_id, $revision->source_url]);
        $this->assertSame('+244 923 000 000', $this->institution->refresh()->phone);
        $this->getJson('/api/v1/me/institution/page')->assertJsonPath('proposals.0.status', 'pending')->assertJsonPath('proposals.0.fields', ['phone', 'summary']);

        app(Revisions::class)->approve($revision, User::factory()->reviewer()->create());
        $this->assertSame('+244 923 111 222', $this->institution->refresh()->phone);
        $this->assertSame('Ensino superior em saúde, em Luanda e Benguela.', $this->institution->getTranslation('summary', 'pt'));
    }

    public function test_the_institution_cannot_change_its_name_or_type_nor_send_nonsense(): void
    {
        $speaker = User::factory()->create();
        $this->institution->accounts()->attach($speaker->id);

        $this->actingAs($speaker)->postJson('/api/v1/me/institution/page', ['changes' => ['name' => 'Outra']])->assertUnprocessable();
        $this->postJson('/api/v1/me/institution/page', ['changes' => ['website' => 'não é um site']])->assertUnprocessable()->assertJsonPath('error', 'invalid');
        $this->postJson('/api/v1/me/institution/page', ['changes' => ['phone' => '+244 923 000 000']])->assertUnprocessable();
        $this->postJson('/api/v1/me/institution/page', ['changes' => ['phone' => '+244 923 111 222'], 'source' => 'http://inseguro.ao'])->assertUnprocessable();
        $this->assertDatabaseCount('revisions', 0);

        $this->actingAs(User::factory()->create())->getJson('/api/v1/me/institution/page')->assertForbidden();
    }

    public function test_the_claims_go_with_the_account_and_come_in_its_export(): void
    {
        $person = User::factory()->create();
        $this->claim($person)->assertCreated();

        $this->assertSame('ISP Saúde', data_get(app(Accounts::class)->export($person), 'institutionClaims.0.institution'));
        app(Accounts::class)->delete($person);
        $this->assertDatabaseCount('institution_claims', 0);
    }
}
