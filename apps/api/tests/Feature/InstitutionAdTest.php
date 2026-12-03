<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Filament\Resources\Ads\Pages\ListAds;
use App\Filament\Resources\Institutions\Pages\EditInstitution;
use App\Models\Ad;
use App\Models\Career;
use App\Models\Institution;
use App\Models\Mentor;
use App\Models\User;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\JsonResponse;
use Illuminate\Testing\TestResponse;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * Institutions and ads (ADR 0030): the team links accounts to a real, published institution; institutions and
 * mentors announce offers with a link to their own site; nothing is public before an editor publishes it; an ad
 * ends; a minor never sees a mentor's.
 */
class InstitutionAdTest extends TestCase
{
    use RefreshDatabase;

    private Institution $institution;

    private User $speaker;

    protected function setUp(): void
    {
        parent::setUp();
        $this->institution = Institution::factory()->create(['status' => ContentStatus::Published, 'slug' => 'ispsaude', 'name' => 'ISP Saúde']);
        $this->speaker = User::factory()->create();
        $this->institution->accounts()->attach($this->speaker->getKey());
        Career::factory()->create(['slug' => 'enfermeiro', 'status' => ContentStatus::Published]);
    }

    /**
     * @param  array<string, mixed>  $override
     * @return TestResponse<JsonResponse>
     */
    private function announce(array $override = [], ?User $as = null, string $route = '/api/v1/me/institution/ads'): TestResponse
    {
        return $this->actingAs($as ?? $this->speaker)->postJson($route, [...[
            'career' => 'enfermeiro',
            'title' => 'Candidaturas abertas: enfermagem',
            'body' => 'O curso médio de enfermagem abre candidaturas para o próximo ano lectivo.',
            'url' => 'https://ispsaude.ao/candidaturas',
            'endsOn' => now()->addMonth()->toDateString(),
        ], ...$override]);
    }

    private function panelAs(User $staff): void
    {
        config(['kaye.admin_emails' => [$staff->email]]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs($staff, 'web');
    }

    public function test_only_an_adult_linked_to_a_real_published_institution_speaks_for_it(): void
    {
        $this->actingAs($this->speaker)->getJson('/api/v1/me/institution')->assertOk()->assertJsonPath('name', 'ISP Saúde');
        $this->actingAs(User::factory()->create())->getJson('/api/v1/me/institution')->assertForbidden();

        $minor = User::factory()->minor()->create();
        $this->institution->accounts()->attach($minor->getKey());
        $this->actingAs($minor)->getJson('/api/v1/me/institution')->assertForbidden();

        $this->institution->update(['example' => true]);
        $this->actingAs($this->speaker->refresh())->getJson('/api/v1/me/institution')->assertForbidden();
        $this->institution->update(['example' => false, 'status' => ContentStatus::Draft]);
        $this->actingAs($this->speaker->refresh())->getJson('/api/v1/me/institution')->assertForbidden();
    }

    public function test_an_admin_links_a_few_accounts_to_a_real_institution_and_never_to_an_example(): void
    {
        $other = Institution::factory()->create(['status' => ContentStatus::Published]);
        User::factory()->create(['email' => 'rh@ispsaude.ao']);
        $admin = User::factory()->admin()->create();
        $this->panelAs($admin);

        Livewire::test(EditInstitution::class, ['record' => $this->institution->getKey()])
            ->callAction('linkAccount', ['email' => 'rh@ispsaude.ao'])->assertNotified('Conta ligada.');
        $this->assertSame(2, $this->institution->accounts()->count());
        $this->assertNotNull(Activity::query()->where('event', 'institution_account_linked')->first());

        Livewire::test(EditInstitution::class, ['record' => $other->getKey()])
            ->callAction('linkAccount', ['email' => $this->speaker->email])->assertNotified('Essa conta já está ligada a outra instituição.');

        $example = Institution::factory()->create(['example' => true]);
        Livewire::test(EditInstitution::class, ['record' => $example->getKey()])->assertActionDoesNotExist('linkAccount');

        Livewire::test(EditInstitution::class, ['record' => $this->institution->getKey()])
            ->callAction('unlinkAccount', ['user' => $this->speaker->id])->assertNotified('Conta desligada.');
        $this->assertFalse($this->institution->accounts()->whereKey($this->speaker->id)->exists());
    }

    public function test_an_institution_announces_an_ad_that_waits_and_is_not_public(): void
    {
        $this->announce()->assertCreated();

        $this->getJson('/api/v1/me/institution/ads')->assertOk()->assertJsonPath('0.status', 'received')->assertJsonPath('0.career', 'enfermeiro');
        $this->getJson('/api/v1/ads')->assertOk()->assertJsonCount(0);
    }

    public function test_a_bad_ad_is_refused(): void
    {
        foreach ([
            ['url' => 'http://ispsaude.ao'],
            ['url' => 'não é uma ligação'],
            ['endsOn' => now()->subDay()->toDateString()],
            ['endsOn' => now()->addDays(120)->toDateString()],
            ['career' => 'nao-existe'],
            ['body' => 'Curto.'],
        ] as $bad) {
            $this->announce($bad)->assertUnprocessable();
        }
        $this->announce(['body' => 'Liga já para o 923 456 789 e garante a tua vaga no curso.'])
            ->assertUnprocessable()->assertJson(['error' => 'ad_refused', 'reason' => 'phone']);
        foreach (range(1, 3) as $ignored) {
            $this->announce()->assertCreated();
        }
        $this->announce()->assertStatus(409);
    }

    public function test_an_editor_publishes_it_and_the_app_shows_it_marked_with_who_announces(): void
    {
        $this->announce()->assertCreated();
        $ad = Ad::query()->firstOrFail();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListAds::class)->assertCanSeeTableRecords([$ad])->callAction(TestAction::make('publish')->table($ad));

        $this->getJson('/api/v1/ads?occupation=enfermeiro')->assertOk()->assertJsonCount(1)
            ->assertJsonPath('0.url', 'https://ispsaude.ao/candidaturas')
            ->assertJsonPath('0.by.kind', 'institution')
            ->assertJsonPath('0.by.name', 'ISP Saúde');
        $this->getJson('/api/v1/ads?occupation=engenheiro-civil')->assertJsonCount(0);
    }

    public function test_a_minor_never_sees_a_mentors_ad(): void
    {
        $mentorUser = User::factory()->create();
        $mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'name' => 'Ana Costa']);
        $mentor->accounts()->attach($mentorUser->getKey());
        $this->announce(['title' => 'O meu curso de triagem'], $mentorUser, '/api/v1/me/mentor/ads')->assertCreated();
        Ad::query()->update(['status' => Ad::PUBLISHED, 'published_at' => now()]);
        Ad::factory()->published()->create(['institution_id' => $this->institution->id]);

        $this->getJson('/api/v1/ads')->assertJsonCount(2);
        $this->getJson('/api/v1/ads?minor=1')->assertJsonCount(1)->assertJsonPath('0.by.kind', 'institution');
    }

    public function test_an_ad_leaves_when_it_ends_is_taken_down_or_who_announces_leaves(): void
    {
        $ended = Ad::factory()->published()->create(['institution_id' => $this->institution->id, 'ends_on' => now()->subDay()->toDateString()]);
        $ad = Ad::factory()->published()->create(['institution_id' => $this->institution->id]);
        $this->getJson('/api/v1/ads')->assertJsonCount(1)->assertJsonPath('0.id', $ad->id);

        $this->institution->update(['status' => ContentStatus::Draft]);
        $this->getJson('/api/v1/ads')->assertJsonCount(0);
        $this->institution->update(['status' => ContentStatus::Published]);

        $this->panelAs(User::factory()->editor()->create());
        Livewire::test(ListAds::class)->filterTable('status', Ad::PUBLISHED)
            ->callAction(TestAction::make('takeDown')->table($ad), ['note' => 'A ligação já não abre a página das candidaturas.']);
        $this->getJson('/api/v1/ads')->assertJsonCount(0);
        $this->actingAs($this->speaker)->getJson('/api/v1/me/institution/ads')->assertJsonPath('0.note', 'A ligação já não abre a página das candidaturas.');
        $this->assertNotNull($ended->fresh());
    }

    public function test_the_reviewer_does_not_see_the_ads(): void
    {
        $this->announce()->assertCreated();
        $this->panelAs(User::factory()->reviewer()->create());

        Livewire::test(ListAds::class)->assertForbidden();
    }
}
