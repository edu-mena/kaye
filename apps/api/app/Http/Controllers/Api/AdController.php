<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContentStatus;
use App\Models\Ad;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * GET /ads: "Formações e ofertas" (ADR 0030), the ads the team published and not over, newest first, of a career
 * (`?occupation=`) or all, each saying who announces it. `?minor=1` (the app asks it for a minor, or without a birth
 * year) leaves only the institutions'. Only while who announces is published (and, for an institution, real). Never
 * used by the recommendations, the test, the plan or the search. From the cache, as every public read.
 */
class AdController extends PublicController
{
    private const LIMIT = 30;

    public function index(Request $request): Response
    {
        $occupation = self::occupation($request);
        $minor = $request->boolean('minor');

        return $this->content->respond($request, fn (): array => Ad::query()
            ->where('status', Ad::PUBLISHED)->whereDate('ends_on', '>=', now()->toDateString())
            ->where(fn (Builder $by): Builder => $by
                ->whereHas('institution', fn (Builder $institution): Builder => $institution->where('status', ContentStatus::Published->value)->where('example', false))
                ->when(! $minor, fn (Builder $query): Builder => $query->orWhereHas('mentor', fn (Builder $mentor): Builder => $mentor->where('status', ContentStatus::Published->value))))
            ->when($occupation !== null, fn (Builder $query): Builder => $query->whereHas('career', fn (Builder $career): Builder => $career->where('slug', $occupation)))
            ->with(['institution:id,slug,name', 'mentor:id,slug,name', 'career:id,slug'])
            ->latest('published_at')->limit(self::LIMIT)->get()
            ->map(fn (Ad $ad): array => [
                'id' => $ad->id,
                'title' => $ad->title,
                'body' => $ad->body,
                'url' => $ad->url,
                'career' => $ad->career?->slug,
                'endsOn' => $ad->ends_on->toDateString(),
                'by' => $ad->institution !== null
                    ? ['kind' => 'institution', 'id' => $ad->institution->slug, 'name' => $ad->institution->name]
                    : ['kind' => 'mentor', 'id' => $ad->mentor?->slug, 'name' => $ad->mentor?->name],
            ])->all());
    }
}
