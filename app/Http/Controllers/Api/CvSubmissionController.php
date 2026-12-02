<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CvSubmission;
use App\Support\ReviewPayload;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * POST /cv-reviews: a CV sent to the mentors of a profession (ADR 0030), and GET /cv-reviews/{id}: what they wrote.
 * Nothing is kept to contact the person: they come back to the app with the `id`. The CV is kept without the contact
 * and the links (they are never read, so they are never stored), and with only the first name. Unknown fields are
 * dropped.
 */
class CvSubmissionController extends Controller
{
    private const MAX_BODY = 60_000;

    /** The sections made of entries, and the most entries each takes. */
    private const ENTRY_SECTIONS = ['experience' => 12, 'education' => 8, 'projects' => 8, 'certifications' => 10];

    /** The sections made of short words, and the most each takes. */
    private const LIST_SECTIONS = ['skills' => 40, 'languages' => 10];

    public function store(Request $request): JsonResponse
    {
        $body = Submission::read($request, self::MAX_BODY);
        $clean = $body === null ? null : self::clean($body);
        if ($clean === null) {
            return Submission::invalid();
        }
        $saved = CvSubmission::query()->create([...$clean, 'public_id' => Submission::randomId()]);

        return Submission::json(['id' => $saved->public_id], 201);
    }

    public function show(string $id): JsonResponse
    {
        $submission = CvSubmission::query()->where('public_id', $id)->with('review')->first();
        if (! $submission instanceof CvSubmission) {
            return Submission::json(['error' => 'not_found'], 404);
        }

        return Submission::json(ReviewPayload::of($submission->review));
    }

    /**
     * @param  array<string, mixed>  $body
     * @return array{career_slug: string, career_name: string, locale: string, candidate: array<string, mixed>, cv: array<string, mixed>}|null
     */
    private static function clean(array $body): ?array
    {
        $career = $body['career'] ?? null;
        $candidate = $body['candidate'] ?? null;
        $cv = is_array($body['cv'] ?? null) ? self::cv($body['cv']) : null;
        if (! is_array($career) || ! is_array($candidate) || $cv === null) {
            return null;
        }
        $slug = $career['slug'] ?? null;
        $name = $career['name'] ?? null;
        $birthYear = $candidate['birthYear'] ?? null;
        $guardianInformed = $candidate['guardianInformed'] ?? null;
        if (! Submission::text($slug, 120) || preg_match('/^[a-z0-9-]+$/', $slug) !== 1 || ! Submission::text($name, 120)) {
            return null;
        }
        if (! is_int($birthYear) || $birthYear < 1000 || $birthYear > 9999 || ! is_bool($guardianInformed)) {
            return null;
        }
        $fullName = $body['cv']['name'] ?? null;

        return [
            'career_slug' => $slug,
            'career_name' => trim($name),
            'locale' => Submission::locale($body['locale'] ?? null),
            'candidate' => [
                'firstName' => is_string($fullName) ? Str::limit(Str::before(trim($fullName), ' '), 40, '') : '',
                'birthYear' => $birthYear,
                'guardianInformed' => $guardianInformed,
            ],
            'cv' => $cv,
        ];
    }

    /**
     * The text of the CV the mentor reads; null when it is malformed or has nothing to review.
     *
     * @param  array<mixed>  $cv
     * @return array<string, mixed>|null
     */
    private static function cv(array $cv): ?array
    {
        $headline = $cv['headline'] ?? '';
        $summary = $cv['summary'] ?? '';
        if (! Submission::optionalText($headline, 120) || ! Submission::optionalText($summary, 1500)) {
            return null;
        }
        $clean = ['headline' => self::trimmed($headline), 'summary' => self::trimmed($summary)];
        foreach (self::ENTRY_SECTIONS as $section => $max) {
            $entries = self::entries($cv[$section] ?? [], $max);
            if ($entries === null) {
                return null;
            }
            $clean[$section] = $entries;
        }
        foreach (self::LIST_SECTIONS as $section => $max) {
            $words = self::words($cv[$section] ?? [], $max);
            if ($words === null) {
                return null;
            }
            $clean[$section] = $words;
        }
        $filled = array_filter([$clean['summary'], $clean['experience'], $clean['education'], $clean['projects'], $clean['skills']]);

        return $filled === [] ? null : $clean;
    }

    /**
     * @return list<array{title: string, place: string, period: string, description: string}>|null
     */
    private static function entries(mixed $value, int $max): ?array
    {
        if (! is_array($value) || ! array_is_list($value) || count($value) > $max) {
            return null;
        }
        $entries = [];
        foreach ($value as $item) {
            if (! is_array($item)) {
                return null;
            }
            $entry = ['title' => $item['title'] ?? '', 'place' => $item['place'] ?? '', 'period' => $item['period'] ?? '', 'description' => $item['description'] ?? ''];
            if (! Submission::optionalText($entry['title'], 120) || ! Submission::optionalText($entry['place'], 120)
                || ! Submission::optionalText($entry['period'], 60) || ! Submission::optionalText($entry['description'], 1500)) {
                return null;
            }
            $entries[] = array_map(self::trimmed(...), $entry);
        }

        return $entries;
    }

    /** The text trimmed; the fields are checked as text or absent before, so anything else is empty. */
    private static function trimmed(mixed $value): string
    {
        return is_string($value) ? trim($value) : '';
    }

    /**
     * @return list<string>|null
     */
    private static function words(mixed $value, int $max): ?array
    {
        if (! is_array($value) || ! array_is_list($value) || count($value) > $max) {
            return null;
        }
        $words = [];
        foreach ($value as $word) {
            if (! Submission::text($word, 60)) {
                return null;
            }
            $words[] = trim($word);
        }

        return $words;
    }
}
