<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Support\AuditLog;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * The mentor's queue of CVs (ADR 0030), behind the `mentor` middleware, with the rules of the interviews' queue
 * (`MentorReviewController`): only the professions the mentor is linked to, the first name and the text of the CV
 * (the server never kept a contact or links), a minor only with the guardian informed, and the first review wins.
 */
class MentorCvReviewController extends Controller
{
    private const QUEUE_LIMIT = 100;

    public function index(Request $request): JsonResponse
    {
        $queue = self::waiting(self::mentor($request))->oldest()->limit(self::QUEUE_LIMIT)->get()
            ->filter(fn (CvSubmission $submission): bool => self::mayBeReviewed($submission))
            ->map(fn (CvSubmission $submission): array => self::shape($submission, withCv: false))
            ->values()->all();

        return Submission::json($queue);
    }

    public function show(Request $request, string $id): JsonResponse
    {
        return Submission::json(self::shape(self::find($request, $id), withCv: true));
    }

    public function store(Request $request, string $id): JsonResponse
    {
        $mentor = self::mentor($request);
        $submission = self::find($request, $id);
        $request->validate([
            'score' => ['required', 'integer', 'between:'.InterviewReview::MIN_SCORE.','.InterviewReview::MAX_SCORE],
            'comment' => ['required', 'string', 'min:'.InterviewReview::MIN_COMMENT, 'max:'.InterviewReview::MAX_COMMENT],
        ]);
        $user = MeController::user($request);
        $score = $request->integer('score');
        $comment = $request->string('comment')->trim()->toString();
        $reason = CommentFilter::refusal($comment, InterviewReview::MAX_COMMENT);
        if ($reason !== null) {
            return Submission::json(['error' => 'comment_refused', 'reason' => $reason], 422);
        }

        $review = DB::transaction(function () use ($submission, $mentor, $score, $comment, $user): ?CvReview {
            // The status check and the change are one statement: two mentors cannot both take it.
            $taken = CvSubmission::query()->whereKey($submission->getKey())->where('status', 'received')
                ->update(['status' => 'reviewed', 'reviewed_by' => $user->id, 'reviewed_at' => now()]);

            return $taken === 0 ? null : CvReview::query()->create([
                'cv_submission_id' => $submission->getKey(),
                'mentor_id' => $mentor->getKey(),
                'mentor_name' => $mentor->name,
                'mentor_role' => $mentor->role,
                'score' => $score,
                'comment' => $comment,
                'moderation' => $submission->candidateIsMinor() ? CvReview::HELD : CvReview::VISIBLE,
            ]);
        });
        if ($review === null) {
            return Submission::json(['error' => 'already_reviewed'], 409);
        }
        AuditLog::mentor($user, 'cv_reviewed', $submission, ['mentor_id' => $mentor->id]);

        return Submission::json(['id' => $submission->public_id], 201);
    }

    private static function mentor(Request $request): Mentor
    {
        $mentor = MeController::user($request)->mentorProfile();
        abort_unless($mentor instanceof Mentor, 403);

        return $mentor;
    }

    /**
     * @return Builder<CvSubmission>
     */
    private static function waiting(Mentor $mentor): Builder
    {
        return CvSubmission::query()->where('status', 'received')
            ->whereIn('career_slug', $mentor->careers()->pluck('careers.slug'));
    }

    private static function find(Request $request, string $id): CvSubmission
    {
        $submission = self::waiting(self::mentor($request))->where('public_id', $id)->first();
        abort_unless($submission instanceof CvSubmission && self::mayBeReviewed($submission), 404);

        return $submission;
    }

    private static function mayBeReviewed(CvSubmission $submission): bool
    {
        return ! $submission->candidateIsMinor() || ($submission->candidate['guardianInformed'] ?? false) === true;
    }

    /**
     * @return array<string, mixed>
     */
    private static function shape(CvSubmission $submission, bool $withCv): array
    {
        $shape = [
            'id' => $submission->public_id,
            'career' => ['slug' => $submission->career_slug, 'name' => $submission->career_name],
            'locale' => $submission->locale,
            'sentAt' => $submission->created_at?->toIso8601String(),
            'firstName' => $submission->candidate['firstName'] ?? '',
            'minor' => $submission->candidateIsMinor(),
        ];

        return $withCv ? [...$shape, 'cv' => $submission->cv] : $shape;
    }
}
