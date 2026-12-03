<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContentStatus;
use App\Models\MentorPost;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * GET /mentor-posts: what the mentors wrote and the team published (ADR 0030), newest first, optionally of one
 * career (`?occupation=`). Only while the mentor is on the list. From the cache, as every public read.
 */
class PublicMentorPostController extends PublicController
{
    private const LIMIT = 30;

    public function index(Request $request): Response
    {
        $occupation = self::occupation($request);

        return $this->content->respond($request, function () use ($occupation): array {
            $posts = MentorPost::query()
                ->where('status', MentorPost::PUBLISHED)
                ->whereHas('mentor', fn (Builder $mentor): Builder => $mentor->where('status', ContentStatus::Published->value))
                ->whereHas('career', fn (Builder $career): Builder => $career->where('status', ContentStatus::Published->value)
                    ->when($occupation !== null, fn (Builder $query): Builder => $query->where('slug', $occupation)))
                ->with(['mentor', 'career:id,slug'])
                ->latest('published_at')->limit(self::LIMIT)->get();

            return $posts->map(fn (MentorPost $post): array => [
                'id' => $post->id,
                'career' => $post->career->slug ?? '',
                'title' => $post->title,
                'body' => $post->body,
                'mentor' => array_filter([
                    'id' => $post->mentor?->slug,
                    'name' => $post->mentor?->name,
                    'role' => $post->mentor?->role,
                    'company' => $post->mentor?->company,
                ], fn (mixed $value): bool => $value !== null),
                'publishedAt' => $post->published_at?->toIso8601String(),
            ])->all();
        });
    }
}
