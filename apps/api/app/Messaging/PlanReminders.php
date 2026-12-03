<?php

namespace App\Messaging;

use App\Enums\Locale;
use App\Enums\MessageChannel;
use App\Enums\MessagePurpose;
use App\Enums\MessageTemplate;
use App\Models\Career;
use App\Models\UserData;
use stdClass;

/**
 * The weekly reminder of "O meu plano" (`plan` in the person's data, domain/plan.ts), on Mondays
 * (`php artisan kaye:plan-reminders`): to whoever has a plan with a career, did not turn the reminder off
 * (`plan.reminders === false`) and ticked no step in the last 7 days (`plan.lastDoneAt`). The server cannot build
 * the steps (they come from the catalogue on the device), so the notice only says the plan is waiting.
 *
 * One message per career, ISO week and channel (`messages.key`); Sender sends each to whoever has the service
 * consent of that channel. A service notice: minors get it too. Kayé Plus only
 * (ADR 0025), except for whoever is not known to be an adult (ReminderMessage::receiving). A career no longer published reminds nobody.
 */
final class PlanReminders
{
    /** Days without ticking a step before the reminder comes. */
    private const QUIET_DAYS = 7;

    /**
     * @return int How many careers got a reminder.
     */
    public function run(): int
    {
        $byCareer = $this->waiting();
        if ($byCareer === []) {
            return 0;
        }

        $week = now()->isoFormat('GGGG-[W]WW');
        $reminded = 0;
        foreach (Career::query()->published()->whereIn('slug', array_keys($byCareer))->get() as $career) {
            $users = ReminderMessage::receiving($byCareer[$career->slug]);
            if ($users === []) {
                continue;
            }
            $name = ReminderMessage::translations($career, 'name');
            foreach (MessageChannel::cases() as $channel) {
                $this->remind($career->slug, $name, $week, $channel, $users);
            }
            $reminded++;
        }

        return $reminded;
    }

    /**
     * The people whose plan is waiting, by the slug of its career.
     *
     * @return array<string, list<int>>
     */
    private function waiting(): array
    {
        $quietSince = now()->startOfDay()->subDays(self::QUIET_DAYS)->toDateString();
        $byCareer = [];
        foreach (UserData::query()->whereNotNull('data->plan->career')->lazyById() as $data) {
            $plan = $data->document()->plan ?? null;
            if (! $plan instanceof stdClass || ! is_string($plan->career ?? null) || $plan->career === '') {
                continue;
            }
            if (($plan->reminders ?? true) === false) {
                continue;
            }
            $lastDone = $plan->lastDoneAt ?? null;
            if (is_string($lastDone) && $lastDone >= $quietSince) {
                continue;
            }
            $byCareer[$plan->career][] = (int) $data->user_id;
        }

        return $byCareer;
    }

    /**
     * @param  array<string, string>  $career  The career's name by locale.
     * @param  list<int>  $users
     */
    private function remind(string $slug, array $career, string $week, MessageChannel $channel, array $users): void
    {
        $subject = [];
        $body = [];
        foreach (Locale::cases() as $locale) {
            $name = $career[$locale->value] ?? $career['pt'] ?? $slug;
            $subject[$locale->value] = __('notices.plan.subject', ['career' => $name], $locale->value);
            $body[$locale->value] = __('notices.plan.body', ['career' => $name], $locale->value);
        }

        ReminderMessage::write("plan:{$slug}:{$week}:{$channel->value}", [
            'channel' => $channel,
            'purpose' => MessagePurpose::Service,
            'template' => MessageTemplate::Plan,
            'subject' => $subject,
            'body' => $body,
            'url' => '/plano',
        ], $users);
    }
}
