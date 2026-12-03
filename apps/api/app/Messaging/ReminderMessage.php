<?php

namespace App\Messaging;

use App\Enums\MessageStatus;
use App\Models\Message;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

/**
 * What the scheduled reminders (DeadlineReminders, PlanReminders) share: one message per `messages.key`, whose
 * audience grows when the task runs again, who they are for, and the texts of a translated field.
 */
final class ReminderMessage
{
    /**
     * The message of that key, for these people. Run again with the same key: whoever joined since is added, and
     * Sender never sends it twice to whoever got it already.
     *
     * @param  array<string, mixed>  $attributes  channel, purpose, template, subject, body and url.
     * @param  list<int>  $users
     */
    public static function write(string $key, array $attributes, array $users): Message
    {
        $message = Message::query()->firstOrCreate(
            ['key' => $key],
            [...$attributes, 'audience' => ['users' => $users], 'status' => MessageStatus::Sending],
        );
        if (! $message->wasRecentlyCreated) {
            $message->update([
                'audience' => ['users' => array_values(array_unique([...$message->audience['users'] ?? [], ...$users]))],
                'status' => MessageStatus::Sending,
            ]);
        }

        return $message;
    }

    /**
     * Only the people the reminders are for (User::receivesReminders): Kayé Plus, or not known to be adults.
     *
     * @param  list<int>  $users
     * @return list<int>
     */
    public static function receiving(array $users): array
    {
        if ($users === []) {
            return [];
        }

        return array_values(User::query()->whereKey($users)->orderBy('id')->get()
            ->filter(fn (User $user): bool => $user->receivesReminders())
            ->map(fn (User $user): int => $user->id)->all());
    }

    /**
     * A translatable field by locale, only the texts there are.
     *
     * @return array<string, string>
     */
    public static function translations(Model $item, string $field): array
    {
        $values = method_exists($item, 'getTranslations') ? $item->getTranslations($field) : [];

        $texts = [];
        foreach (is_array($values) ? $values : [] as $locale => $value) {
            if (is_string($locale) && is_string($value)) {
                $texts[$locale] = $value;
            }
        }

        return $texts;
    }
}
