<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Support\AuditLog;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * The mentor's queue of interview practices (ADR 0030), behind the `mentor` middleware. A mentor sees only the
 * practices of the professions they are linked to that nobody reviewed yet, and of each person only the first name,
 * the answers and whether they are a minor: never the contact, the birth year or the province. A minor's practice
 * only reaches the queue when the guardian knows. The first review wins.
 */
class MentorReviewController extends Controller
{
    /** How many waiting practices one request looks at. */
    private const QUEUE_LIMIT = 100;

    public function index(Request $request): JsonResponse
    {
        $mentor = self::mentor($request);
        $queue = self::waiting($mentor)->oldest()->limit(self::QUEUE_LIMIT)->get()
            ->filter(fn (Interview $interview): bool => self::mayBeReviewed($interview))
            ->map(fn (Interview $interview): array => self::shape($interview, withAnswers: false))
            ->values()->all();

        return Submission::json($queue);
    }

    public function show(Request $request, string $id): JsonResponse
    {
        $interview = self::find($request, $id);

        return Submission::json(self::shape($interview, withAnswers: true));
    }

    public function store(Request $request, string $id): JsonResponse
    {
        $mentor = self::mentor($request);
        $interview = self::find($request, $id);
        $request->validate([
            'score' => ['required', 'integer', 'between:'.InterviewReview::MIN_SCORE.','.InterviewReview::MAX_SCORE],
            'comment' => ['required', 'string', 'min:'.InterviewReview::MIN_COMMENT, 'max:'.InterviewReview::MAX_COMMENT],
        ]);
        $user = MeController::user($request);

        $score = $request->integer('score');
        $comment = $request->string('comment')->trim()->toString();
        // No contacts, links or swearing: the person must not be taken out of the app, nor insulted.
        $reason = CommentFilter::refusal($comment, InterviewReview::MAX_COMMENT);
        if ($reason !== null) {
            return Submission::json(['error' => 'comment_refused', 'reason' => $reason], 422);
        }

        $review = DB::transaction(function () use ($interview, $mentor, $score, $comment, $user): ?InterviewReview {
            // The status check and the change are one statement: two mentors cannot both take it.
            $taken = Interview::query()->whereKey($interview->getKey())->where('status', 'received')
                ->update(['status' => 'reviewed', 'reviewed_by' => $user->id, 'reviewed_at' => now()]);
            if ($taken === 0) {
                return null;
            }

            return InterviewReview::query()->create([
                'interview_id' => $interview->getKey(),
                'mentor_id' => $mentor->getKey(),
                'mentor_name' => $mentor->name,
                'mentor_role' => $mentor->role,
                'score' => $score,
                'comment' => $comment,
                // A minor's work is read by the team before the person sees what the mentor wrote.
                'moderation' => $interview->candidateIsMinor() ? InterviewReview::HELD : InterviewReview::VISIBLE,
            ]);
        });
        if ($review === null) {
            return Submission::json(['error' => 'already_reviewed'], 409);
        }
        AuditLog::mentor($user, 'interview_reviewed', $interview, ['mentor_id' => $mentor->id]);

        return Submission::json(['id' => $interview->public_id], 201);
    }

    private static function mentor(Request $request): Mentor
    {
        $mentor = MeController::user($request)->mentorProfile();
        abort_unless($mentor instanceof Mentor, 403);

        return $mentor;
    }

    /**
     * @return \Illuminate\Database\Eloquent\Builder<Interview>
     */
    private static function waiting(Mentor $mentor): \Illuminate\Database\Eloquent\Builder
    {
        return Interview::query()->where('status', 'received')
            ->whereIn('career_slug', $mentor->careers()->pluck('careers.slug'));
    }

    /** One the mentor may open: waiting, of their professions, and not a minor without the guardian knowing. */
    private static function find(Request $request, string $id): Interview
    {
        $interview = self::waiting(self::mentor($request))->where('public_id', $id)->first();
        abort_unless($interview instanceof Interview && self::mayBeReviewed($interview), 404);

        return $interview;
    }

    private static function mayBeReviewed(Interview $interview): bool
    {
        return ! $interview->candidateIsMinor() || ($interview->candidate['guardianInformed'] ?? false) === true;
    }

    /**
     * @return array<string, mixed>
     */
    private static function shape(Interview $interview, bool $withAnswers): array
    {
        $name = $interview->candidate['name'] ?? '';
        $first = Str::before(trim(is_string($name) ? $name : ''), ' ');
        $shape = [
            'id' => $interview->public_id,
            'career' => ['slug' => $interview->career_slug, 'name' => $interview->career_name],
            'area' => $interview->area,
            'locale' => $interview->locale,
            'sentAt' => $interview->created_at->toIso8601String(),
            'firstName' => $first,
            'minor' => $interview->candidateIsMinor(),
            'answered' => collect($interview->answers)->filter(fn (array $answer): bool => ($answer['answer'] ?? '') !== '')->count(),
        ];
        if ($withAnswers) {
            $shape['answers'] = collect($interview->answers)->map(fn (array $answer): array => [
                'question' => $answer['question'] ?? '',
                'answer' => $answer['answer'] ?? '',
                'seconds' => $answer['seconds'] ?? 0,
            ])->all();
        }

        return $shape;
    }
}
