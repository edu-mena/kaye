<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Ranking\Pseudonym;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * PUT /me/pseudonym: the public name in the ranking (ADR 0033). Adults only, decided by the birth year: a minor
 * or a person without a birth year is refused. It changes at most once every 30 days.
 */
class PseudonymController extends Controller
{
    public function update(Request $request): JsonResponse
    {
        $user = MeController::user($request);
        if (! $user->isAdult()) {
            return response()->json(['code' => 'adults_only'], 403);
        }
        $request->validate(['pseudonym' => ['required', 'string', 'regex:'.Pseudonym::PATTERN]]);
        $pseudonym = $request->string('pseudonym')->value();

        if ($user->pseudonym === $pseudonym) {
            return $this->current($user);
        }
        if (Pseudonym::isForbidden($pseudonym)) {
            return response()->json(['code' => 'forbidden'], 422);
        }
        $opensOn = $user->pseudonym_changed_at?->copy()->addDays(Pseudonym::CHANGE_EVERY_DAYS);
        if ($opensOn !== null && $opensOn->isFuture()) {
            return response()->json(['code' => 'too_soon', 'opensOn' => $opensOn->toDateString()], 409);
        }
        if (User::query()->where('pseudonym', $pseudonym)->whereKeyNot($user->getKey())->exists()) {
            return response()->json(['code' => 'taken'], 422);
        }

        try {
            $user->forceFill(['pseudonym' => $pseudonym, 'pseudonym_changed_at' => now()])->save();
        } catch (UniqueConstraintViolationException) {
            return response()->json(['code' => 'taken'], 422);
        }

        return $this->current($user);
    }

    private function current(User $user): JsonResponse
    {
        return response()->json([
            'pseudonym' => $user->pseudonym,
            'changesOn' => $user->pseudonym_changed_at?->copy()->addDays(Pseudonym::CHANGE_EVERY_DAYS)->toDateString(),
        ]);
    }
}
