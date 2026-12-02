<?php

namespace App\Messaging;

use App\Enums\ContentStatus;
use App\Enums\Locale;
use App\Enums\MessageChannel;
use App\Enums\MessagePurpose;
use App\Enums\MessageStatus;
use App\Enums\MessageTemplate;
use App\Models\GroupSession;
use App\Models\Message;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Config;

/**
 * The notices of the group sessions (ADR 0030), to the people signed up: the day before and a little before it
 * starts (`php artisan kaye:session-reminders`, hourly), and when the team cancels one. One message per session,
 * moment and channel (`messages.key`), so a run again never sends twice; Sender sends each to whoever has the service
 * consent of that channel (a minor too: it is about a session they signed up for). The link of the call is never in
 * a notice: it stays in the app.
 */
final class SessionReminders
{
    /** The window of each reminder, in hours from now: the day before, then the last two hours (never both at once). */
    private const MOMENTS = ['day' => [2, 24], 'soon' => [0, 2]];

    /**
     * @return int How many reminders were written (one per session and moment, for every channel).
     */
    public function run(): int
    {
        $written = 0;
        foreach (self::MOMENTS as $moment => [$from, $to]) {
            $sessions = GroupSession::query()->where('status', GroupSession::SCHEDULED)
                ->where('starts_at', '>', now()->addHours($from))->where('starts_at', '<=', now()->addHours($to))
                ->whereHas('mentor', fn (Builder $mentor): Builder => $mentor->where('status', ContentStatus::Published->value))
                ->with('mentor:id,name')->get();
            foreach ($sessions as $session) {
                $written += $this->write($session, $moment) ? 1 : 0;
            }
        }

        return $written;
    }

    /** The people signed up learn that the team cancelled it. */
    public function cancelled(GroupSession $session): void
    {
        $this->write($session, 'cancelled');
    }

    /** False when nobody is signed up, or when this moment was written already. */
    private function write(GroupSession $session, string $moment): bool
    {
        $users = $session->registrations()->pluck('user_id')->map(fn (mixed $user): int => is_numeric($user) ? (int) $user : 0)->values()->all();
        if ($users === []) {
            return false;
        }
        $starts = $session->starts_at->copy()->timezone(Config::string('app.schedule_timezone', 'Africa/Luanda'));
        $subject = [];
        $body = [];
        foreach (Locale::cases() as $locale) {
            $date = $starts->copy();
            $date->locale($locale->value);
            $values = ['title' => $session->title, 'mentor' => $session->mentor->name ?? '', 'date' => $date->isoFormat('LL'), 'time' => $date->format('H:i')];
            $subject[$locale->value] = __("notices.session.subject_{$moment}", $values, $locale->value);
            $body[$locale->value] = __("notices.session.body_{$moment}", $values, $locale->value);
        }

        $written = false;
        foreach (MessageChannel::cases() as $channel) {
            $message = Message::query()->firstOrCreate(
                ['key' => "session:{$session->id}:{$moment}:{$channel->value}"],
                [
                    'channel' => $channel,
                    'purpose' => MessagePurpose::Service,
                    'template' => MessageTemplate::Session,
                    'subject' => $subject,
                    'body' => $body,
                    'url' => '/sessoes',
                    'audience' => ['users' => $users],
                    'status' => MessageStatus::Sending,
                ],
            );
            $written = $written || $message->wasRecentlyCreated;
        }

        return $written;
    }
}
