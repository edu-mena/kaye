<?php

namespace Tests\Feature;

use App\Enums\ConsentKind;
use App\Enums\MessageTemplate;
use App\Mail\MessageMail;
use App\Models\PointEvent;
use App\Models\PrepCompletion;
use App\Models\User;
use App\Models\UserData;
use App\Support\Consents;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * The daily study reminder (ADR 0033): at the hour the person chose, only if they did not study today, at most
 * once a day, and never between 22h and 7h (Angola).
 */
class StudyRemindersTest extends TestCase
{
    use RefreshDatabase;

    private const TODAY = '2026-12-07';

    /** Angola time (WAT); the app's clock is UTC. */
    private function at(string $time, string $day = self::TODAY): void
    {
        Carbon::setTestNow(Carbon::parse("{$day} {$time}", 'Africa/Luanda'));
    }

    /** A person with the email service consent who chose this hour, through the API. */
    private function studying(int $hour): User
    {
        $user = User::factory()->create();
        Consents::grant($user, ConsentKind::EmailService, '2026-11-12', 'app', null);
        Sanctum::actingAs($user);
        $this->putJson('/api/v1/me/study-hour', ['hour' => $hour])->assertOk()->assertJsonPath('studyHour', $hour);

        return $user;
    }

    /**
     * @param  list<string>  $activity
     */
    private function active(User $user, array $activity): void
    {
        $data = new UserData;
        $data->user()->associate($user);
        $data->setDocument((object) ['activity' => $activity]);
        $data->save();
    }

    private function remind(): void
    {
        $this->assertSame(0, Artisan::call('kaye:study-reminders'));
        $this->assertSame(0, Artisan::call('kaye:send-messages'));
    }

    public function test_whoever_studied_today_is_not_reminded(): void
    {
        Mail::fake();
        $this->at('07:30');
        $streak = $this->studying(8);
        $this->active($streak, ['2026-12-06', self::TODAY]);
        $challenge = $this->studying(8);
        PointEvent::factory()->for($challenge)->create();
        $prep = $this->studying(8);
        PrepCompletion::query()->create([
            'user_id' => $prep->id, 'subject' => 'matematica-engenharia', 'topic' => 't01', 'completed_on' => self::TODAY, 'score' => 0.8,
        ]);
        $waiting = $this->studying(8);
        $this->active($waiting, ['2026-12-06']);
        $this->studying(9);

        $this->at('08:00');
        $this->remind();

        Mail::assertSentCount(1);
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($waiting->email)
            && $mail->message->template === MessageTemplate::Study
            && $mail->message->key === 'study:2026-12-07:email');
    }

    public function test_nobody_is_reminded_twice_in_a_day_even_after_changing_the_hour(): void
    {
        Mail::fake();
        $this->at('07:30');
        $user = $this->studying(8);

        $this->at('08:00');
        $this->remind();
        $this->remind();
        Mail::assertSentCount(1);

        $this->putJson('/api/v1/me/study-hour', ['hour' => 9])->assertOk();
        $this->at('09:00');
        $this->remind();
        Mail::assertSentCount(1);

        // A new day, a new reminder, with another text.
        $this->at('09:00', '2026-12-08');
        $this->remind();
        Mail::assertSentCount(2);
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($user->email)
            && $mail->message->key === 'study:2026-12-08:email');
    }

    public function test_the_quiet_hours_from_22h_to_7h_are_kept(): void
    {
        Mail::fake();
        $this->at('07:30');
        $user = $this->studying(21);
        $this->putJson('/api/v1/me/study-hour', ['hour' => 22])->assertUnprocessable();
        $this->putJson('/api/v1/me/study-hour', ['hour' => 6])->assertUnprocessable();

        // Even an hour the API refuses, written some other way, never reminds at night.
        $user->forceFill(['study_hour' => 22])->save();
        $early = User::factory()->create(['study_hour' => 6]);
        Consents::grant($early, ConsentKind::EmailService, '2026-11-12', 'app', null);
        $this->at('22:00');
        $this->remind();
        $this->at('06:00', '2026-12-08');
        $this->remind();
        Mail::assertNothingSent();

        $user->forceFill(['study_hour' => 21])->save();
        $this->at('21:00', '2026-12-08');
        $this->remind();
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->hasTo($user->email));
    }
}
