<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Http\Controllers\Api\MeController;
use App\Models\Ad;
use App\Models\Career;
use App\Support\AuditLog;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * What an institution and a mentor share to announce an offer (ADR 0030): the list of their own ads with what the
 * team answered, and a new one with a link to their own site (https), an end date at most 90 days ahead and,
 * optionally, a career. Contacts and links are refused in the text (the link is the ad's own), and at most three wait.
 */
trait WritesAds
{
    use ChecksSentWork;

    /** `institution_id` or `mentor_id`: whose ads. */
    abstract protected static function ownerColumn(): string;

    abstract protected static function ownerId(Request $request): int;

    public function index(Request $request): JsonResponse
    {
        $ads = Ad::query()->where(static::ownerColumn(), static::ownerId($request))
            ->with('career:id,slug')->latest('id')->limit(50)->get();

        return Submission::json($ads->map(fn (Ad $ad): array => [
            'id' => $ad->id,
            'career' => $ad->career->slug ?? '',
            'title' => $ad->title,
            'url' => $ad->url,
            'endsOn' => $ad->ends_on->toDateString(),
            'status' => $ad->status,
            'note' => $ad->note,
            'sentAt' => $ad->created_at?->toIso8601String(),
        ])->all());
    }

    public function store(Request $request): JsonResponse
    {
        $owner = static::ownerId($request);
        $request->validate([
            'career' => ['nullable', 'string', Rule::exists('careers', 'slug')],
            'title' => ['required', 'string', 'min:5', 'max:100'],
            'body' => ['required', 'string', 'min:20', 'max:500'],
            'url' => ['required', 'string', 'max:300', 'url:https'],
            'endsOn' => ['required', 'date_format:Y-m-d', 'after:today', 'before_or_equal:'.now()->addDays(Ad::MAX_DAYS)->toDateString()],
        ]);
        $title = $request->string('title')->trim()->toString();
        $body = $request->string('body')->trim()->toString();
        $refused = self::refusedText('ad_refused', [$title, $body], 500)
            ?? self::waitingLimit(Ad::class, static::ownerColumn(), $owner, Ad::MAX_WAITING);
        if ($refused !== null) {
            return $refused;
        }

        $career = $request->string('career')->toString();
        $ad = Ad::query()->create([
            static::ownerColumn() => $owner,
            'career_id' => $career === '' ? null : Career::query()->where('slug', $career)->value('id'),
            'title' => $title,
            'body' => $body,
            'url' => $request->string('url')->trim()->toString(),
            'ends_on' => $request->string('endsOn')->toString(),
        ]);
        AuditLog::mentor(MeController::user($request), 'ad_sent', $ad, [static::ownerColumn() => $owner]);

        return Submission::json(['id' => $ad->id], 201);
    }
}
