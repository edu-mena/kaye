<?php

namespace Tests\Feature;

use App\Enums\ConsentKind;
use App\Enums\MessageTemplate;
use App\Mail\MessageMail;
use App\Models\Career;
use App\Models\Message;
use App\Models\User;
use App\Models\UserData;
use App\Support\Consents;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Tests\PushKeys;
use Tests\TestCase;

/**
 * The weekly reminder of "O meu plano": to whoever has a plan, kept the reminder on and ticked no step in 7 days.
 * A service notice, so a minor gets it too; once per career, week and person, however many times the task runs.
 */
class PlanRemindersTest extends TestCase
{
    use PushKeys, RefreshDatabase;

    private const CAREER = 'engenheiro-informatico';

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2026-11-30 08:00:00');
        Mail::fake();
        Career::factory()->create([
            'slug' => self::CAREER, 'status' => 'published',
            'name' => ['pt' => 'Engenheiro Informático', 'en' => 'Software Engineer'],
        ]);
    }

    /**
     * A person with the email service consent and this plan (null: no plan).
     *
     * @param  array<string, mixed>|null  $plan
     */
    private function planning(?array $plan = [], ?User $user = null, bool $consent = true): User
    {
        $user ??= User::factory()->plus()->create();
        if ($consent) {
            Consents::grant($user, ConsentKind::EmailService, '2026-11-12', 'app', null);
        }
        $data = new UserData;
        $data->user()->associate($user);
        $data->setDocument((object) ['plan' => $plan === null ? null : (object) [
            'career' => self::CAREER, 'pathway' => 'licenciatura', 'done' => [], 'startedAt' => '2026-11-01', ...$plan,
        ]]);
        $data->save();

        return $user;
    }

    private function remind(): void
    {
        $this->assertSame(0, Artisan::call('kaye:plan-reminders'));
        $this->assertSame(0, Artisan::call('kaye:send-messages'));
    }

    public function test_a_waiting_plan_is_reminded_by_email_and_push_by_the_consent_of_each_channel(): void
    {
        $this->useVapidKeys();
        Http::fake(['push.example.com/*' => Http::response('', 201)]);
        $ana = $this->planning(['lastDoneAt' => '2026-11-20'], User::factory()->plus()->create(['locale' => 'en']));
        $pushOnly = $this->planning([], consent: false);
        $this->subscribed($pushOnly, 'https://push.example.com/plan');

        $this->remind();

        Mail::assertSentCount(1);
        Mail::assertSent(MessageMail::class, function (MessageMail $mail) use ($ana): bool {
            $mail->assertHasSubject('Your plan for Software Engineer: take a step this week');
            $mail->assertSeeInHtml('Your plan for Software Engineer is waiting.');
            $mail->assertSeeInHtml('Stop receiving it');
            $mail->assertSeeInHtml(url('/plano'));

            return $mail->hasTo($ana->email) && $mail->message->template === MessageTemplate::Plan;
        });
        Http::assertSentCount(1);
        Http::assertSent(fn (Request $request): bool => $request->url() === 'https://push.example.com/plan');
        $this->assertSame(
            ['plan:engenheiro-informatico:2026-W49:email', 'plan:engenheiro-informatico:2026-W49:push'],
            Message::query()->orderBy('key')->pluck('key')->all(),
        );
    }

    public function test_who_turned_it_off_ticked_a_step_lately_has_no_plan_or_no_consent_is_not_reminded(): void
    {
        $this->planning(['reminders' => false]);
        $this->planning(['lastDoneAt' => '2026-11-27']);
        $this->planning(null);
        $this->planning([], consent: false);
        $this->planning(['career' => '']);

        $this->remind();

        Mail::assertNothingSent();
    }

    public function test_a_career_not_published_or_gone_reminds_nobody(): void
    {
        Career::factory()->create(['slug' => 'rascunho', 'status' => 'draft']);
        $this->planning(['career' => 'rascunho']);
        $this->planning(['career' => 'ja-nao-existe']);

        $this->remind();

        Mail::assertNothingSent();
        $this->assertSame(0, Message::query()->count());
    }

    public function test_running_again_in_the_week_reminds_nobody_twice_and_next_week_reminds_again(): void
    {
        $this->planning();

        $this->remind();
        $this->remind();
        Mail::assertSentCount(1);

        $this->planning();
        $this->remind();
        Mail::assertSentCount(2);

        Carbon::setTestNow('2026-12-07 08:00:00');
        $this->remind();
        Mail::assertSentCount(4);
    }

    public function test_while_the_plus_is_not_charged_an_adult_without_it_gets_it_too(): void
    {
        $adult = $this->planning([], User::factory()->create());

        $this->remind();

        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($adult->email));
    }

    public function test_it_is_kaye_plus_for_adults_and_free_for_whoever_is_not_known_to_be_one(): void
    {
        config(['kaye.plus.charging' => true]);
        $this->planning([], User::factory()->create());
        $this->planning([], User::factory()->create(['plus_until' => now()->subDay()]));
        $unknownAge = $this->planning([], User::factory()->create(['birth_year' => null]));
        $plus = $this->planning();

        $this->remind();

        Mail::assertSentCount(2);
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($unknownAge->email));
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($plus->email));
    }

    public function test_a_career_whose_people_have_no_plus_gets_no_message(): void
    {
        config(['kaye.plus.charging' => true]);
        $this->planning([], User::factory()->create());

        $this->remind();

        $this->assertSame(0, Message::query()->count());
    }

    public function test_a_minor_with_the_service_consent_gets_it(): void
    {
        $minor = $this->planning([], User::factory()->minor()->create());

        $this->remind();

        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($minor->email));
    }

    public function test_the_texts_exist_in_the_three_languages_with_the_career(): void
    {
        foreach (['pt', 'en', 'fr'] as $locale) {
            foreach (['heading', 'subject', 'body', 'action', 'stop_hint', 'stop'] as $key) {
                $this->assertNotSame("notices.plan.{$key}", __("notices.plan.{$key}", [], $locale), "{$locale}: {$key}");
            }
            $this->assertStringContainsString('X', __('notices.plan.subject', ['career' => 'X'], $locale));
        }
    }

    public function test_a_career_without_a_translation_uses_portuguese(): void
    {
        $this->planning([], User::factory()->plus()->create(['locale' => 'fr']));

        $this->remind();

        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasSubject('Ton plan pour Engenheiro Informático : cette semaine, fais un pas'));
    }
}
