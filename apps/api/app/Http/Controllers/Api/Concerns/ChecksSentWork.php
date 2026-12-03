<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;

/**
 * The two checks of everything mentors and institutions send to the team (ADR 0030): no contact, link or swearing in
 * the text, and only a few waiting at a time, so the team can read each one.
 */
trait ChecksSentWork
{
    /**
     * The 422 when one of the texts has a contact, a link or swearing; null when they are all fine.
     *
     * @param  list<string>  $texts
     */
    protected static function refusedText(string $error, array $texts, int $max): ?JsonResponse
    {
        foreach ($texts as $text) {
            $reason = CommentFilter::refusal($text, $max);
            if ($reason !== null) {
                return Submission::json(['error' => $error, 'reason' => $reason], 422);
            }
        }

        return null;
    }

    /**
     * The 409 when `$max` of this kind already wait for the team from the same author; null otherwise.
     *
     * @param  class-string<Model>  $model
     */
    protected static function waitingLimit(string $model, string $column, int $owner, int $max): ?JsonResponse
    {
        $waiting = $model::query()->where($column, $owner)->where('status', 'received')->count();

        return $waiting >= $max ? Submission::json(['error' => 'too_many_waiting'], 409) : null;
    }
}
