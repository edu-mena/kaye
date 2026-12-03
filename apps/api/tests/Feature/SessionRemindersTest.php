<?php

namespace Tests\Feature;

use App\Enums\ConsentKind;
use App\Enums\ContentStatus;
use App\Enums\MessageChannel;
use App\Enums\MessageTemplate;
use App\Mail\MessageMail;
use App\Models\GroupSession;
use App\Models\GroupSessionRegistration;
use App\Models\Mentor;
use App\Models\Message;
use App\Models\User;
use App\Support\Consents;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/**
 * The notices of the group sessions (ADR 0030): the day before and in the last two hours, and when the team cancels,
 * only to the people signed up who have the service consent of the channel; never twice; never with the link.
 */
class SessionRemindersTest extends TestCase
{
    use RefreshDatabase;

    private Mentor $mentor;

    protected function setUp(): void
    {
        parent::setUp();
        // 09:00 in Luanda.
        Carbon::setTestNow('2026-12-10 08:00:00');
        $this->mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'name' => 'Ana Costa']);
    }

    private function groupSession(string $startsAt): GroupSession
    {
        return GroupSession::factory()->scheduled()->create(['mentor_id' => $this->mentor->id, 'starts_at' => $startsAt, 'title' => 'Um turno numa enfermaria']);
    }

    private function signedUp(GroupSession $session, ?User $user = null, bool $consent = true): User
    {
        $user ??= User::factory()->create();
        if ($consent) {
            Consents::grant($user, ConsentKind::EmailService, '2026-11-12', 'app', null);
        }
        GroupSessionRegistration::factory()->create(['group_session_id' => $session->id, 'user_id' => $user->id]);

        return $user;
    }

    private function remind(): void
    {
        $this->assertSame(0, Artisan::call('kaye:session-reminders'));
        $this->assertSame(0, Artisan::call('kaye:send-messages'));
    }

    public function test_the_day_before_in_the_persons_language_with_the_time_of_angola_and_no_link(): void
    {
        Mail::fake();
        $session = $this->groupSession('2026-12-11 07:00:00');
        $ana = $this->signedUp($session, User::factory()->create(['locale' => 'en']));
        $this->signedUp($session, consent: false);

        $this->remind();

        Mail::assertSentCount(1);
        Mail::assertSent(MessageMail::class, function (MessageMail $mail) use ($ana): bool {
            $mail->assertHasSubject('Tomorrow: Um turno numa enfermaria');
            $mail->assertSeeInHtml('with Ana Costa, is tomorrow, December 11, 2026, at 08:00 (Angola time)');
            $mail->assertDontSeeInHtml('meet.google');

            return $mail->hasTo($ana->email) && $mail->message->template === MessageTemplate::Session;
        });
        $this->assertSame(
            ['session:'.$session->id.':day:email', 'session:'.$session->id.':day:push'],
            Message::query()->orderBy('key')->pluck('key')->all(),
        );
    }

    public function test_a_little_before_and_only_once_however_many_times_it_runs(): void
    {
        Mail::fake();
        $session = $this->groupSession('2026-12-10 09:30:00');
        $this->signedUp($session);

        $this->remind();
        $this->remind();

        Mail::assertSentCount(1);
        Mail::assertSent(MessageMail::class, fn (MessageMail $mail): bool => $mail->message->key === "session:{$session->id}:soon:email");
        $this->assertSame(0, Message::query()->where('key', 'like', '%:day:%')->count());
    }

    public function test_nothing_for_a_session_far_away_waiting_cancelled_or_without_anyone(): void
    {
        Mail::fake();
        $this->signedUp($this->groupSession('2026-12-14 17:00:00'));
        $waiting = GroupSession::factory()->create(['mentor_id' => $this->mentor->id, 'starts_at' => '2026-12-10 20:00:00']);
        $this->signedUp($waiting);
        $this->groupSession('2026-12-10 20:00:00');

        $this->remind();

        Mail::assertNothingSent();
        $this->assertSame(0, Message::query()->count());
    }

    public function test_the_people_signed_up_learn_that_it_was_cancelled(): void
    {
        Mail::fake();
        $session = $this->groupSession('2026-12-14 17:00:00');
        $minor = $this->signedUp($session, User::factory()->minor()->create());

        $session->update(['status' => GroupSession::CANCELLED, 'note' => 'A mentora não pode.']);
        $session->update(['note' => 'Outra nota.']);
        $this->assertSame(0, Artisan::call('kaye:send-messages'));

        Mail::assertSentCount(1);
        Mail::assertSent(MessageMail::class, function (MessageMail $mail) use ($minor): bool {
            $mail->assertHasSubject('Cancelada: Um turno numa enfermaria');

            return $mail->hasTo($minor->email);
        });
        $this->assertSame(1, Message::query()->where('channel', MessageChannel::Email)->count());
    }
}
