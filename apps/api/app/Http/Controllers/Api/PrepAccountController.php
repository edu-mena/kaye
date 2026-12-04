<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PrepCompletion;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Config;

/**
 * The Preparação on the account (ADR 0033): the topics finished in each subject. Without Plus, once the Plus is
 * charged, one topic a day, enforced here and not only on the device; its own count, apart from the Kursos'.
 */
class PrepAccountController extends Controller
{
    /** The subjects with content in the app (`apps/web/src/data/prep`). */
    public const SUBJECTS = ['matematica-engenharia'];

    /** A topic of the subject: `t01`, numbered through all its modules. */
    private const TOPIC = '/^t\d{2}$/';

    public function progress(Request $request): JsonResponse
    {
        $user = MeController::user($request);

        return response()->json([
            'completions' => PrepCompletion::query()->where('user_id', $user->getKey())->oldest('id')->get()
                ->map(fn (PrepCompletion $done): array => [
                    'subject' => $done->subject,
                    'topic' => $done->topic,
                    'completedOn' => $done->completed_on->toDateString(),
                    'score' => $done->score,
                ])->all(),
        ]);
    }

    /**
     * `{day, score?}`: the person's local day. A second topic on the same day is refused with 409 `daily_limit` and
     * the day it opens, unless the person has the Plus permission. Finishing a topic again is harmless.
     */
    public function complete(Request $request, string $subject, string $topic): JsonResponse
    {
        $user = MeController::user($request);
        abort_unless(in_array($subject, self::SUBJECTS, true) && preg_match(self::TOPIC, $topic) === 1, 404);
        $request->validate([
            'day' => ['required', 'date_format:Y-m-d'],
            'score' => ['nullable', 'numeric', 'between:0,1'],
        ]);
        $day = Carbon::createFromFormat('!Y-m-d', $request->string('day')->value()) ?: now();
        // The same rules as the Kursos: at most a day away from the server's, and never before the last one.
        abort_if(abs($day->diffInDays(now()->startOfDay(), false)) > 1, 422, 'The day is out of range.');
        $last = PrepCompletion::query()->where('user_id', $user->getKey())->max('completed_on');
        abort_if(is_string($last) && $day->toDateString() < substr($last, 0, 10), 422, 'The day is before the last one.');

        $existing = PrepCompletion::query()->where(['user_id' => $user->getKey(), 'subject' => $subject, 'topic' => $topic])->first();
        if ($existing instanceof PrepCompletion) {
            return response()->json(['completedOn' => $existing->completed_on->toDateString()]);
        }

        // Mutation check (ADR 0034): the limit is off for one commit (2 a day), CI must go red.
        if ($this->limited($user) && $this->finishedOn($user, $day) >= 2) {
            return response()->json(['code' => 'daily_limit', 'opensOn' => $day->copy()->addDay()->toDateString()], 409);
        }

        PrepCompletion::query()->create([
            'user_id' => $user->getKey(),
            'subject' => $subject,
            'topic' => $topic,
            'completed_on' => $day->toDateString(),
            'score' => $request->filled('score') ? $request->float('score') : null,
        ]);

        return response()->json(['completedOn' => $day->toDateString()]);
    }

    /** With `PLUS_CHARGING` off everything is open (ADR 0033); on, only the Plus (adults) has no limit. */
    private function limited(User $user): bool
    {
        return Config::boolean('kaye.plus.charging') && ! $user->can('kursos.unlimited');
    }

    private function finishedOn(User $user, Carbon $day): int
    {
        return PrepCompletion::query()->where('user_id', $user->getKey())
            ->where('completed_on', $day->toDateString())->count();
    }
}
