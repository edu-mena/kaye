<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\ActsAsMentor;
use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\GroupSession;
use App\Support\AuditLog;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;

/**
 * The mentor's group sessions (ADR 0030), behind the `mentor` middleware: GET lists the mentor's own, with what the
 * team answered and how many signed up (never who); POST proposes one for one of their professions. The team
 * schedules it in the panel with the link of the call. At least 3 days ahead, so the team has time.
 */
class MentorSessionController extends Controller
{
    use ActsAsMentor;

    public function index(Request $request): JsonResponse
    {
        $sessions = GroupSession::query()->where('mentor_id', self::mentor($request)->getKey())
            ->with('career:id,slug')->withCount('registrations')->latest('starts_at')->limit(50)->get();

        return Submission::json($sessions->map(fn (GroupSession $session): array => [
            'id' => $session->id,
            'career' => $session->career->slug ?? '',
            'title' => $session->title,
            'status' => $session->status,
            'note' => $session->note,
            'sentAt' => $session->created_at?->toIso8601String(),
            'startsAt' => $session->starts_at->toIso8601String(),
            'minutes' => $session->minutes,
            'capacity' => $session->capacity,
            'registered' => $session->registeredCount(),
        ])->all());
    }

    public function store(Request $request): JsonResponse
    {
        $mentor = self::mentor($request);
        $request->validate([
            'career' => ['required', 'string', Rule::in($mentor->careers()->pluck('careers.slug')->all())],
            'title' => ['required', 'string', 'min:5', 'max:120'],
            'description' => ['required', 'string', 'min:50', 'max:1000'],
            'startsAt' => ['required', 'date', 'after:'.now()->addDays(3)->toIso8601String(), 'before:'.now()->addDays(90)->toIso8601String()],
            'minutes' => ['required', 'integer', 'between:30,120'],
            'capacity' => ['required', 'integer', 'between:'.GroupSession::MIN_PEOPLE.',30'],
        ]);
        $title = $request->string('title')->trim()->toString();
        $description = $request->string('description')->trim()->toString();
        $refused = self::refusedText('session_refused', [$title, $description], 1000)
            ?? self::tooManyWaiting(GroupSession::class, $mentor, GroupSession::MAX_WAITING);
        if ($refused !== null) {
            return $refused;
        }

        $session = GroupSession::query()->create([
            'mentor_id' => $mentor->getKey(),
            'career_id' => Career::query()->where('slug', $request->string('career')->toString())->value('id'),
            'title' => $title,
            'description' => $description,
            'starts_at' => Carbon::parse($request->string('startsAt')->toString()),
            'minutes' => $request->integer('minutes'),
            'capacity' => $request->integer('capacity'),
        ]);
        AuditLog::mentor(MeController::user($request), 'session_proposed', $session, ['mentor_id' => $mentor->id]);

        return Submission::json(['id' => $session->id], 201);
    }
}
