<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\ActsAsMentor;
use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\MentorPost;
use App\Support\AuditLog;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * The mentor's posts (ADR 0030), behind the `mentor` middleware: GET lists the mentor's own with what the team
 * answered, POST sends a new one for one of their professions. Nothing goes public until the team publishes it.
 * Contacts, links and swearing are refused, and a mentor has at most `MentorPost::MAX_WAITING` waiting.
 */
class MentorPostController extends Controller
{
    use ActsAsMentor;

    public function index(Request $request): JsonResponse
    {
        $posts = MentorPost::query()->where('mentor_id', self::mentor($request)->getKey())
            ->with('career:id,slug')->latest('id')->limit(50)->get();

        return Submission::json($posts->map(fn (MentorPost $post): array => [
            'id' => $post->id,
            'career' => $post->career->slug ?? '',
            'title' => $post->title,
            'status' => $post->status,
            'note' => $post->note,
            'sentAt' => $post->created_at?->toIso8601String(),
        ])->all());
    }

    public function store(Request $request): JsonResponse
    {
        $mentor = self::mentor($request);
        $request->validate([
            'career' => ['required', 'string', Rule::in($mentor->careers()->pluck('careers.slug')->all())],
            'title' => ['required', 'string', 'min:5', 'max:100'],
            'body' => ['required', 'string', 'min:50', 'max:1500'],
        ]);
        $title = $request->string('title')->trim()->toString();
        $body = $request->string('body')->trim()->toString();

        foreach ([$title, $body] as $text) {
            $reason = CommentFilter::refusal($text, 1500);
            if ($reason !== null) {
                return Submission::json(['error' => 'post_refused', 'reason' => $reason], 422);
            }
        }
        if (MentorPost::query()->where('mentor_id', $mentor->getKey())->where('status', MentorPost::RECEIVED)->count() >= MentorPost::MAX_WAITING) {
            return Submission::json(['error' => 'too_many_waiting'], 409);
        }

        $post = MentorPost::query()->create([
            'mentor_id' => $mentor->getKey(),
            'career_id' => Career::query()->where('slug', $request->string('career')->toString())->value('id'),
            'title' => $title,
            'body' => $body,
        ]);
        AuditLog::mentor(MeController::user($request), 'post_sent', $post, ['mentor_id' => $mentor->id]);

        return Submission::json(['id' => $post->id], 201);
    }
}
