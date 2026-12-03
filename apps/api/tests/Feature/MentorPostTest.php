<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Filament\Resources\MentorPosts\Pages\ListMentorPosts;
use App\Models\Career;
use App\Models\Mentor;
use App\Models\MentorPost;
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
 * The mentors' posts (ADR 0030): a mentor writes for their professions, filtered like the reviews, at most three
 * waiting; nothing is public until an editor publishes it, it leaves the app when taken down or when the mentor
 * leaves the list, and the mentor reads the note of a refusal.
 */
class MentorPostTest extends TestCase
{
    use RefreshDatabase;

    private User $mentorUser;

    private Mentor $mentor;

    private Career $career;

    private const BODY = 'Que o primeiro estágio conta mais do que a nota final. Procura cedo e aprende com quem já faz.';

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
    private function send(array $override = []): TestResponse
    {
        return $this->actingAs($this->mentorUser)->postJson('/api/v1/me/mentor/posts', [...['career' => 'enfermeiro', 'title' => 'O que eu queria saber aos 18', 'body' => self::BODY], ...$override]);
    }

    private function panelAs(User $staff): void
    {
        config(['kaye.admin_emails' => [$staff->email]]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs($staff, 'web');
    }

    public function test_a_mentor_sends_a_post_that_waits_and_is_not_public(): void
    {
        $this->send()->assertCreated();

        $this->getJson('/api/v1/me/mentor/posts')->assertOk()->assertJsonPath('0.status', 'received')->assertJsonPath('0.career', 'enfermeiro');
        $this->getJson('/api/v1/mentor-posts')->assertOk()->assertJsonCount(0);
        $this->assertSame('mentor', Activity::query()->where('event', 'post_sent')->firstOrFail()->log_name);
    }

    public function test_a_bad_post_is_refused(): void
    {
        foreach ([['career' => 'engenheiro-civil'], ['title' => 'Ola'], ['body' => 'Curto demais.'], ['body' => str_repeat('a', 1501)]] as $bad) {
            $this->send($bad)->assertUnprocessable();
        }
        $this->send(['body' => self::BODY.' Escreve-me: ana@gmail.com'])->assertUnprocessable()->assertJson(['error' => 'post_refused', 'reason' => 'email']);
        $this->send(['title' => 'Vê www.anacosta.com já'])->assertUnprocessable()->assertJson(['reason' => 'link']);
        $this->assertDatabaseCount('mentor_posts', 0);
    }

    public function test_at_most_three_wait_and_only_an_active_mentor_sends(): void
    {
        foreach (range(1, 3) as $ignored) {
            $this->send()->assertCreated();
        }
        $this->send()->assertStatus(409)->assertJson(['error' => 'too_many_waiting']);

        $this->actingAs(User::factory()->create())->postJson('/api/v1/me/mentor/posts', ['career' => 'enfermeiro', 'title' => 'Título bom', 'body' => self::BODY])->assertForbidden();
        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($this->mentorUser->refresh())->getJson('/api/v1/me/mentor/posts')->assertForbidden();
    }

    public function test_an_editor_publishes_it_and_the_app_shows_it_by_career_with_the_mentor(): void
    {
        $this->send()->assertCreated();
        $post = MentorPost::query()->firstOrFail();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListMentorPosts::class)->assertCanSeeTableRecords([$post])
            ->callAction(TestAction::make('publish')->table($post));

        $this->assertSame(MentorPost::PUBLISHED, $post->refresh()->status);
        $this->assertNotNull(Activity::query()->where('event', 'mentor_post_published')->first());
        $this->getJson('/api/v1/mentor-posts?occupation=enfermeiro')->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.title', 'O que eu queria saber aos 18')
            ->assertJsonPath('0.body', self::BODY)
            ->assertJsonPath('0.mentor.id', 'ana-costa')
            ->assertJsonPath('0.mentor.name', 'Ana Costa')
            ->assertJsonMissingPath('0.mentor.company');
        $this->getJson('/api/v1/mentor-posts?occupation=engenheiro-civil')->assertJsonCount(0);
    }

    public function test_it_leaves_the_app_when_taken_down_or_when_the_mentor_leaves_the_list(): void
    {
        $post = MentorPost::factory()->published()->create(['mentor_id' => $this->mentor->id, 'career_id' => $this->career->id]);
        $this->getJson('/api/v1/mentor-posts')->assertJsonCount(1);

        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->getJson('/api/v1/mentor-posts')->assertJsonCount(0);
        $this->mentor->update(['status' => ContentStatus::Published]);
        $this->getJson('/api/v1/mentor-posts')->assertJsonCount(1);

        $this->panelAs(User::factory()->editor()->create());
        Livewire::test(ListMentorPosts::class)->filterTable('status', MentorPost::PUBLISHED)
            ->callAction(TestAction::make('takeDown')->table($post), ['note' => 'Tem um nome de doente: tira-o, por favor.']);
        $this->getJson('/api/v1/mentor-posts')->assertJsonCount(0);
        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/posts')
            ->assertJsonPath('0.status', 'refused')->assertJsonPath('0.note', 'Tem um nome de doente: tira-o, por favor.');
    }

    public function test_an_editor_refuses_it_with_a_note(): void
    {
        $this->send()->assertCreated();
        $post = MentorPost::query()->firstOrFail();
        $this->panelAs(User::factory()->editor()->create());

        Livewire::test(ListMentorPosts::class)->callAction(TestAction::make('refuse')->table($post), ['note' => 'Fala da tua experiência, não de uma empresa.']);

        $this->assertSame(MentorPost::REFUSED, $post->refresh()->status);
        $this->getJson('/api/v1/mentor-posts')->assertJsonCount(0);
    }

    public function test_the_reviewer_does_not_see_the_posts(): void
    {
        $this->send()->assertCreated();
        $this->panelAs(User::factory()->reviewer()->create());

        Livewire::test(ListMentorPosts::class)->assertForbidden();
    }
}
