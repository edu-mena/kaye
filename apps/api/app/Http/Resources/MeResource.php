<?php

namespace App\Http\Resources;

use App\Models\Consent;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Config;

/**
 * The signed-in person (`GET /me`): the account and what the server's rules decided. Never the Google id.
 *
 * @property User $resource
 */
class MeResource extends JsonResource
{
    /** No `data` envelope, like every route of the API (docs/arquitetura.md, 6). */
    public static $wrap = null;

    public function __construct(User $user)
    {
        parent::__construct($user);
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $user = $this->resource;
        // The same rule as the server's limits: Plus is for adults only.
        $plus = $user->can('kursos.unlimited');

        return [
            'id' => $user->getKey(),
            'name' => $user->name,
            'email' => $user->email,
            'avatarUrl' => $user->avatar_url,
            'birthYear' => $user->birth_year,
            'province' => $user->province,
            'education' => $user->current_education_level,
            'locale' => $user->locale->value,
            // The public name in the ranking (ADR 0033): adults only, so always null for a minor.
            'pseudonym' => $user->pseudonym,
            // The hour (Angola) of the daily study reminder, null when there is none (ADR 0033).
            'studyHour' => $user->study_hour,
            'minor' => ! $user->isAdult(),
            // What the apps unlock (ADR 0036), and whether anything is closed at all.
            'plus' => ['active' => $plus, 'until' => $plus ? $user->plus_until?->toIso8601String() : null],
            'charging' => Config::boolean('kaye.plus.charging'),
            'consents' => $user->consents()->active()->oldest('id')->get()
                ->map(fn (Consent $consent): string => $consent->kind->value)->unique()->values()->all(),
        ];
    }
}
