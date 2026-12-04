<?php

namespace App\Messaging;

use App\Enums\Locale;
use App\Enums\MessageChannel;
use App\Enums\MessagePurpose;
use App\Enums\MessageTemplate;
use App\Models\KursoCompletion;
use App\Models\PointEvent;
use App\Models\PrepCompletion;
use App\Models\User;
use App\Models\UserData;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Config;

/**
 * The daily study reminder (ADR 0033), every hour (`php artisan kaye:study-reminders`): to whoever chose this hour
 * (`users.study_hour`, Angola time) and did not study today. Never between 22h and 7h.
 *
 * Studied today: a day of activity in the account's copy (`activity`, the streak), points of the daily challenge,
 * or a topic of the Preparação or of a Kurso finished today. At most one reminder a day: one message per day and
 * channel (`messages.key`), whose audience grows hour by hour, and Sender never sends it twice to the same person,
 * even after the hour changes. The text changes every day. A service notice with the consent of each channel;
 * Kayé Plus once it is charged, like the other reminders (ReminderMessage::receiving).
 */
final class StudyReminders
{
    /** The first and the last hour a reminder may go: from 22h to 7h the phones stay quiet. */
    public const FIRST_HOUR = 7;

    public const LAST_HOUR = 21;

    /** How many texts take turns, one a day (notices.study.lines). */
    public const LINES = 7;

    /**
     * @return int How many people the reminder is for.
     */
    public function run(): int
    {
        $now = CarbonImmutable::now(Config::string('app.schedule_timezone'));
        if ($now->hour < self::FIRST_HOUR || $now->hour > self::LAST_HOUR) {
            return 0;
        }
        $today = $now->toDateString();

        $chosen = self::ids(User::query()->where('study_hour', $now->hour)->orderBy('id')->pluck('id')->all());
        $users = ReminderMessage::receiving(array_values(array_diff($chosen, $this->studied($chosen, $today))));
        if ($users === []) {
            return 0;
        }

        $line = $now->dayOfYear % self::LINES;
        foreach (MessageChannel::cases() as $channel) {
            $this->remind($today, $line, $channel, $users);
        }

        return count($users);
    }

    /**
     * Who of these people studied on this day.
     *
     * @param  list<int>  $users
     * @return list<int>
     */
    private function studied(array $users, string $day): array
    {
        if ($users === []) {
            return [];
        }

        $studied = [
            ...PointEvent::query()->whereIn('user_id', $users)->where('day', $day)->pluck('user_id')->all(),
            ...PrepCompletion::query()->whereIn('user_id', $users)->where('completed_on', $day)->pluck('user_id')->all(),
            ...KursoCompletion::query()->whereIn('user_id', $users)->where('completed_on', $day)->pluck('user_id')->all(),
        ];
        foreach (UserData::query()->whereIn('user_id', $users)->get() as $data) {
            $activity = $data->document()->activity ?? null;
            if (is_array($activity) && in_array($day, $activity, true)) {
                $studied[] = $data->user_id;
            }
        }

        return array_values(array_unique(self::ids($studied)));
    }

    /**
     * The ids the database gave, as integers.
     *
     * @param  array<mixed>  $values
     * @return list<int>
     */
    private static function ids(array $values): array
    {
        return array_values(array_map(intval(...), array_filter($values, is_numeric(...))));
    }

    /**
     * @param  list<int>  $users
     */
    private function remind(string $day, int $line, MessageChannel $channel, array $users): void
    {
        $subject = [];
        $body = [];
        foreach (Locale::cases() as $locale) {
            $subject[$locale->value] = __("notices.study.lines.{$line}", [], $locale->value);
            $body[$locale->value] = __('notices.study.body', [], $locale->value);
        }

        ReminderMessage::write("study:{$day}:{$channel->value}", [
            'channel' => $channel,
            'purpose' => MessagePurpose::Service,
            'template' => MessageTemplate::Study,
            'subject' => $subject,
            'body' => $body,
            'url' => '/preparacao',
        ], $users);
    }
}
