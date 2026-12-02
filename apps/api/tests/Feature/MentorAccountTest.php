<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Filament\Resources\Mentors\Pages\EditMentor;
use App\Models\Career;
use App\Models\Mentor;
use App\Models\User;
use App\Providers\Filament\AdminPanelProvider;
use App\Support\Accounts;
use Filament\Facades\Filament;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Features\SupportTesting\Testable;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * The mentor role (ADR 0030): an account the team linked to a published mentor, an adult. GET /me/mentor is
 * behind it; it never opens the panel. The team links and unlinks in the mentor's page.
 */
class MentorAccountTest extends TestCase
{
    use RefreshDatabase;

    private function mentorFor(User $user, ContentStatus $status = ContentStatus::Published): Mentor
    {
        $mentor = Mentor::factory()->create(['status' => $status, 'name' => 'João Manuel']);
        $mentor->accounts()->attach($user->getKey());

        return $mentor;
    }

    /**
     * @return Testable<EditMentor>
     */
    private function panelAs(User $staff, Mentor $mentor): Testable
    {
        config(['kaye.admin_emails' => [$staff->email]]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs($staff);

        return Livewire::test(EditMentor::class, ['record' => $mentor->getKey()]);
    }

    public function test_a_linked_published_adult_sees_their_mentor_profile(): void
    {
        $user = User::factory()->create();
        $mentor = $this->mentorFor($user);
        $mentor->careers()->attach(Career::factory()->create(['status' => ContentStatus::Published]));

        $this->actingAs($user)->getJson('/api/v1/me/mentor')
            ->assertOk()
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow')
            ->assertJsonPath('name', 'João Manuel')
            ->assertJsonCount(1, 'careers');
    }

    public function test_anyone_else_is_refused(): void
    {
        $this->getJson('/api/v1/me/mentor')->assertUnauthorized();

        $plain = User::factory()->create();
        $this->actingAs($plain)->getJson('/api/v1/me/mentor')->assertForbidden()->assertJson(['error' => 'forbidden']);

        // Another person's mentor profile is not theirs.
        $this->mentorFor(User::factory()->create());
        $this->actingAs($plain)->getJson('/api/v1/me/mentor')->assertForbidden();
    }

    public function test_access_ends_the_day_the_mentor_leaves_the_list(): void
    {
        $user = User::factory()->create();
        $mentor = $this->mentorFor($user);
        $this->actingAs($user)->getJson('/api/v1/me/mentor')->assertOk();

        $mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($user->refresh())->getJson('/api/v1/me/mentor')->assertForbidden();

        $mentor->update(['status' => ContentStatus::Published]);
        $this->actingAs($user->refresh())->getJson('/api/v1/me/mentor')->assertOk();
        $mentor->delete();
        $this->actingAs($user->refresh())->getJson('/api/v1/me/mentor')->assertForbidden();
    }

    public function test_a_minor_or_someone_without_a_birth_year_is_never_a_mentor(): void
    {
        $minor = User::factory()->minor()->create();
        $this->mentorFor($minor);
        $this->actingAs($minor)->getJson('/api/v1/me/mentor')->assertForbidden();

        $unknown = User::factory()->create(['birth_year' => null]);
        $this->mentorFor($unknown);
        $this->actingAs($unknown)->getJson('/api/v1/me/mentor')->assertForbidden();
    }

    public function test_a_mentor_does_not_get_the_panel(): void
    {
        config(['kaye.admin_emails' => ['mentor@kaye.test']]);
        $user = User::factory()->create(['email' => 'mentor@kaye.test']);
        $this->mentorFor($user);

        $this->assertFalse($user->isStaff());
        $this->assertFalse($user->canAccessPanel(AdminPanelProvider::adminPanel()));
    }

    public function test_closing_the_account_ends_the_link_and_keeps_the_mentor(): void
    {
        $user = User::factory()->create();
        $mentor = $this->mentorFor($user);

        app(Accounts::class)->delete($user);

        $this->assertDatabaseCount('mentor_accounts', 0);
        $this->assertNotNull($mentor->fresh());
    }

    public function test_one_account_per_mentor(): void
    {
        $mentor = $this->mentorFor(User::factory()->create());

        $this->expectException(QueryException::class);
        $mentor->accounts()->attach(User::factory()->create()->getKey());
    }

    public function test_one_mentor_per_account(): void
    {
        $user = User::factory()->create();
        $this->mentorFor($user);

        $this->expectException(QueryException::class);
        Mentor::factory()->create()->accounts()->attach($user->getKey());
    }

    public function test_an_admin_links_an_adult_by_the_exact_email_and_it_is_logged(): void
    {
        $mentor = Mentor::factory()->create(['status' => ContentStatus::Published]);
        $person = User::factory()->create(['email' => 'joao@gmail.com']);

        $this->panelAs(User::factory()->admin()->create(), $mentor)
            ->assertActionVisible('linkAccount')->assertActionHidden('unlinkAccount')
            ->callAction('linkAccount', ['email' => 'Joao@Gmail.com'])
            ->assertNotified('Conta ligada.');

        $this->assertSame($person->getKey(), $mentor->mentorAccount()?->getKey());
        $log = Activity::query()->where('event', 'mentor_account_linked')->firstOrFail();
        $this->assertSame($person->id, data_get($log->properties, 'user_id'));
        $this->assertNull(data_get($log->properties, 'email'));
    }

    public function test_the_link_refuses_a_minor_an_unknown_email_and_an_account_already_linked(): void
    {
        $mentor = Mentor::factory()->create();
        $admin = User::factory()->admin()->create();
        User::factory()->minor()->create(['email' => 'novo@gmail.com']);
        $this->mentorFor(User::factory()->create(['email' => 'ocupado@gmail.com']));

        $this->panelAs($admin, $mentor)->callAction('linkAccount', ['email' => 'novo@gmail.com'])
            ->assertNotified('Só se ligam contas de maiores de 18 anos (e com o ano de nascimento preenchido).');
        $this->panelAs($admin, $mentor)->callAction('linkAccount', ['email' => 'ninguem@gmail.com'])
            ->assertNotified('Não há nenhuma conta com esse email.');
        $this->panelAs($admin, $mentor)->callAction('linkAccount', ['email' => 'ocupado@gmail.com'])
            ->assertNotified('Essa conta já está ligada a outro mentor.');

        $this->assertNull($mentor->mentorAccount());
    }

    public function test_only_who_manages_the_team_can_link(): void
    {
        $mentor = Mentor::factory()->create();

        // An editor edits the row but may not give anyone the mentor role.
        $this->panelAs(User::factory()->editor()->create(), $mentor)
            ->assertActionHidden('linkAccount')->assertActionHidden('unlinkAccount');
    }

    public function test_unlinking_ends_the_access_at_once_and_is_logged(): void
    {
        $user = User::factory()->create();
        $mentor = $this->mentorFor($user);
        $this->assertNotNull($user->mentorProfile());

        $this->panelAs(User::factory()->admin()->create(), $mentor)
            ->assertActionVisible('unlinkAccount')->assertActionHidden('linkAccount')
            ->callAction('unlinkAccount');

        $this->assertNull($mentor->mentorAccount());
        $this->assertNotNull(Activity::query()->where('event', 'mentor_account_unlinked')->first());
        $this->actingAs($user->refresh())->getJson('/api/v1/me/mentor')->assertForbidden();
    }
}
