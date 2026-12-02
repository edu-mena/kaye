<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContentStatus;
use App\Http\Controllers\Api\Concerns\ChecksSentWork;
use App\Http\Controllers\Controller;
use App\Models\Institution;
use App\Models\InstitutionClaim;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Claiming an institution's page (ADR 0031): POST /institutions/{slug}/claims asks to speak for it, GET
 * /me/institution-claims lists the person's own asks with what the team answered. Only an adult, only for a real
 * published institution, one ask waiting at a time, and never from an account that already speaks for one.
 */
class InstitutionClaimController extends Controller
{
    use ChecksSentWork;

    public function store(Request $request, string $slug): JsonResponse
    {
        $user = MeController::user($request);
        $institution = Institution::query()->where('slug', $slug)->where('status', ContentStatus::Published->value)
            ->where('example', false)->first();
        if (! $institution instanceof Institution) {
            return Submission::json(['error' => 'not_found'], 404);
        }
        if (! $user->isAdult()) {
            return Submission::json(['error' => 'adults_only'], 403);
        }
        if ($user->institutions()->exists()) {
            return Submission::json(['error' => 'already_linked'], 409);
        }
        $request->validate([
            'role' => ['required', 'string', 'min:3', 'max:120'],
            'message' => ['required', 'string', 'min:20', 'max:500'],
        ]);
        $role = $request->string('role')->trim()->toString();
        $message = $request->string('message')->trim()->toString();
        $refused = self::refusedText('claim_refused', [$role, $message], 500)
            ?? self::waitingLimit(InstitutionClaim::class, 'user_id', $user->id, 1);
        if ($refused !== null) {
            return $refused;
        }

        $claim = InstitutionClaim::query()->create(['institution_id' => $institution->id, 'user_id' => $user->id, 'role' => $role, 'message' => $message]);

        return Submission::json(['id' => $claim->id], 201);
    }

    public function mine(Request $request): JsonResponse
    {
        $claims = InstitutionClaim::query()->where('user_id', MeController::user($request)->id)
            ->with('institution:id,slug,name')->latest('id')->limit(20)->get();

        return Submission::json($claims->map(fn (InstitutionClaim $claim): array => [
            'id' => $claim->id,
            'institution' => ['id' => $claim->institution->slug ?? '', 'name' => $claim->institution->name ?? ''],
            'status' => $claim->status,
            'note' => $claim->note,
            'sentAt' => $claim->created_at?->toIso8601String(),
        ])->all());
    }
}
