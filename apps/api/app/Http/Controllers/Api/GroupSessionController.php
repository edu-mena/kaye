<?php

namespace App\Http\Controllers\Api;

use App\Enums\ConsentKind;
use App\Enums\ContentStatus;
use App\Models\GroupSession;
use App\Models\GroupSessionRegistration;
use App\Models\User;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

/**
 * The group sessions for the people (ADR 0030). GET /group-sessions: the scheduled ones still to come, from the
 * cache, with the places left. With an account: sign up and out, and GET /me/sessions with the link of the call,
 * which only the people signed up see. A minor signs up only with the guardian informed (the consent); the mentor
 * never signs up for their own session.
 */
class GroupSessionController extends PublicController
{
    public function index(Request $request): Response
    {
        $occupation = self::occupation($request);

        return $this->content->respond($request, fn (): array => self::open()
            ->when($occupation !== null, fn (Builder $query): Builder => $query->whereHas('career', fn (Builder $career): Builder => $career->where('slug', $occupation)))
            ->with(['mentor', 'career:id,slug'])->withCount('registrations')->oldest('starts_at')->limit(30)->get()
            ->map(fn (GroupSession $session): array => self::shape($session))->all());
    }

    public function mine(Request $request): JsonResponse
    {
        $user = MeController::user($request);
        $sessions = GroupSession::query()->whereHas('registrations', fn (Builder $query): Builder => $query->where('user_id', $user->id))
            ->with(['mentor', 'career:id,slug'])->withCount('registrations')->latest('starts_at')->limit(30)->get();

        return Submission::json($sessions->map(fn (GroupSession $session): array => [
            ...self::shape($session),
            'status' => $session->status,
            // The link only while it is on and still useful.
            'meetingUrl' => $session->status === GroupSession::SCHEDULED && $session->starts_at->copy()->addMinutes($session->minutes)->isFuture() ? $session->meeting_url : null,
        ])->all());
    }

    public function register(Request $request, int $id): JsonResponse
    {
        $user = MeController::user($request);
        if ($user->isMinor() || $user->birth_year === null) {
            if (! $user->consents()->active()->where('kind', ConsentKind::GuardianInformed->value)->exists()) {
                return Submission::json(['error' => 'guardian_required'], 403);
            }
        }

        return DB::transaction(function () use ($id, $user): JsonResponse {
            // Locked: two people cannot take the last place at the same time.
            $session = self::open()->whereKey($id)->lockForUpdate()->first();
            if (! $session instanceof GroupSession) {
                return Submission::json(['error' => 'not_found'], 404);
            }
            if (self::isMentorOf($user, $session)) {
                return Submission::json(['error' => 'own_session'], 403);
            }
            if ($session->registrations()->where('user_id', $user->id)->exists()) {
                return Submission::json(['status' => 'registered'], 200);
            }
            if ($session->registrations()->count() >= $session->capacity) {
                return Submission::json(['error' => 'full'], 409);
            }
            GroupSessionRegistration::query()->create(['group_session_id' => $session->id, 'user_id' => $user->id]);

            return Submission::json(['status' => 'registered'], 201);
        });
    }

    public function unregister(Request $request, int $id): JsonResponse
    {
        $user = MeController::user($request);
        GroupSessionRegistration::query()->where('group_session_id', $id)->where('user_id', $user->id)->get()
            ->each(fn (GroupSessionRegistration $registration): ?bool => $registration->delete());

        return Submission::json(null, 204);
    }

    /**
     * Scheduled, still to come, of a mentor on the list and a published career.
     *
     * @return Builder<GroupSession>
     */
    private static function open(): Builder
    {
        return GroupSession::query()->where('status', GroupSession::SCHEDULED)->where('starts_at', '>', now())
            ->whereHas('mentor', fn (Builder $mentor): Builder => $mentor->where('status', ContentStatus::Published->value))
            ->whereHas('career', fn (Builder $career): Builder => $career->where('status', ContentStatus::Published->value));
    }

    private static function isMentorOf(User $user, GroupSession $session): bool
    {
        return $user->mentors()->whereKey($session->mentor_id)->exists();
    }

    /**
     * @return array<string, mixed>
     */
    private static function shape(GroupSession $session): array
    {
        $registered = $session->registeredCount();

        return [
            'id' => $session->id,
            'career' => $session->career->slug ?? '',
            'title' => $session->title,
            'description' => $session->description,
            'startsAt' => $session->starts_at->toIso8601String(),
            'minutes' => $session->minutes,
            'placesLeft' => max(0, $session->capacity - $registered),
            'mentor' => array_filter([
                'id' => $session->mentor?->slug,
                'name' => $session->mentor?->name,
                'role' => $session->mentor?->role,
            ], fn (mixed $value): bool => $value !== null),
        ];
    }
}
