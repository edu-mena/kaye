<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContentStatus;
use App\Enums\RevisionStatus;
use App\Http\Controllers\Controller;
use App\Models\CourseOffer;
use App\Models\Institution;
use App\Models\Revision;
use App\Support\ContentEditor;
use App\Support\InvalidProposal;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The institution's own page (ADR 0031 and 0032), behind the `institution` middleware. GET /me/institution/page:
 * the fields it may change, as the catalogue has them now, its courses with their length and fee, and its proposals
 * with what the reviewers answered. POST /me/institution/page and /me/institution/offers/{slug}: a proposal, which
 * a reviewer approves or rejects as the AI's (`revisions`); the catalogue never changes here.
 */
class InstitutionPageController extends Controller
{
    /** What an institution may change about itself: its name, type and ownership stay with the team. */
    public const FIELDS = ['summary', 'website', 'phone', 'email', 'address', 'maps_url', 'min_age'];

    /** What it may change about each of its courses (ADR 0032): the fee always with its academic year. */
    public const OFFER_FIELDS = ['faculty', 'duration_months', 'monthly_fee', 'fee_year'];

    public function show(Request $request): JsonResponse
    {
        $institution = self::institution($request);
        $values = [];
        foreach (self::FIELDS as $field) {
            $values[$field] = $field === 'summary' ? $institution->getTranslation('summary', 'pt', false) : $institution->getAttribute($field);
        }
        $offers = self::offers($institution)->with('tuitionFee')->orderBy('position')->get();
        $names = $offers->mapWithKeys(fn (CourseOffer $offer): array => [$offer->id => $offer->getTranslation('name', 'pt')]);
        $proposals = Revision::query()
            ->whereIn('author_id', $institution->accounts()->pluck('users.id'))
            ->where(fn ($query) => $query
                ->where(fn ($own) => $own->where('revisable_type', $institution->getMorphClass())->where('revisable_id', $institution->id))
                ->orWhere(fn ($offer) => $offer->where('revisable_type', (new CourseOffer)->getMorphClass())->whereIn('revisable_id', $names->keys())))
            ->latest('id')->limit(30)->get();

        return Submission::json([
            'id' => $institution->slug,
            'name' => $institution->name,
            'values' => $values,
            'offers' => $offers->map(fn (CourseOffer $offer): array => [
                'id' => $offer->slug,
                'name' => $offer->getTranslation('name', 'pt'),
                'level' => $offer->level,
                'faculty' => $offer->faculty,
                'durationMonths' => $offer->duration_months,
                'fee' => $offer->tuitionFee === null ? null : [
                    'monthly' => $offer->tuitionFee->monthly_aoa,
                    'year' => $offer->tuitionFee->academic_year,
                    'statedByInstitution' => $offer->tuitionFee->stated_by_institution,
                ],
            ])->all(),
            'proposals' => $proposals->map(fn (Revision $revision): array => [
                'id' => $revision->id,
                'offer' => $revision->content_type === 'course_offer' ? ($names[$revision->revisable_id] ?? null) : null,
                'fields' => array_keys($revision->changes),
                'status' => $revision->status->value,
                'reason' => $revision->status === RevisionStatus::Rejected ? $revision->rejection_reason : null,
                'sentAt' => $revision->created_at->toIso8601String(),
            ])->all(),
        ]);
    }

    public function store(Request $request, ContentEditor $editor): JsonResponse
    {
        $institution = self::institution($request);
        $changes = self::changes($request, self::FIELDS);
        if ($changes instanceof JsonResponse) {
            return $changes;
        }
        // Only in Portuguese: English and French come from the translation.
        if (array_key_exists('summary', $changes)) {
            $changes['summary'] = ['pt' => is_string($changes['summary']) ? trim($changes['summary']) : $changes['summary']];
        }

        return self::propose($request, $editor, $institution, 'institution', $institution->slug, $changes);
    }

    public function offer(Request $request, ContentEditor $editor, string $slug): JsonResponse
    {
        $institution = self::institution($request);
        $offer = self::offers($institution)->where('slug', $slug)->first();
        if (! $offer instanceof CourseOffer) {
            return Submission::json(['error' => 'not_found'], 404);
        }
        $changes = self::changes($request, self::OFFER_FIELDS);
        if ($changes instanceof JsonResponse) {
            return $changes;
        }
        // A fee means nothing without its year: both come together.
        if (array_key_exists('monthly_fee', $changes) !== array_key_exists('fee_year', $changes)
            || (array_key_exists('fee_year', $changes) && (! is_string($changes['fee_year']) || preg_match(CourseOffer::FEE_YEAR, $changes['fee_year']) !== 1))) {
            return Submission::json(['error' => 'invalid', 'problems' => ['A propina vai sempre com o ano letivo, como 2026/27.']], 422);
        }

        return self::propose($request, $editor, $institution, 'course_offer', $offer->slug, $changes);
    }

    /**
     * The changes asked, only among the allowed fields.
     *
     * @param  list<string>  $allowed
     * @return array<string, mixed>|JsonResponse
     */
    private static function changes(Request $request, array $allowed): array|JsonResponse
    {
        $request->validate([
            'changes' => ['required', 'array', 'min:1'],
            'source' => ['nullable', 'string', 'max:2048', 'url:https'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);
        $changes = [];
        $input = $request->input('changes');
        foreach (is_array($input) ? $input : [] as $field => $value) {
            $changes[(string) $field] = $value;
        }
        if (array_diff(array_keys($changes), $allowed) !== []) {
            return Submission::json(['error' => 'invalid', 'problems' => ['Só se podem propor: '.implode(', ', $allowed).'.']], 422);
        }

        return $changes;
    }

    /**
     * The revision, with the institution's site as the source when it gives none.
     *
     * @param  array<string, mixed>  $changes
     */
    private static function propose(Request $request, ContentEditor $editor, Institution $institution, string $type, string $slug, array $changes): JsonResponse
    {
        $source = $request->string('source')->trim()->toString();
        $website = $institution->getAttribute('website');
        $source = $source !== '' ? $source : (is_string($website) ? $website : '');

        try {
            $revision = $editor->propose($type, $slug, $changes, $source, $request->string('note')->toString() ?: 'Proposta da instituição.', MeController::user($request));
        } catch (InvalidProposal $invalid) {
            return Submission::json(['error' => 'invalid', 'problems' => $invalid->problems], 422);
        }

        return Submission::json(['id' => $revision->id], 201);
    }

    /**
     * @return Builder<CourseOffer>
     */
    private static function offers(Institution $institution): Builder
    {
        return CourseOffer::query()->where('institution_id', $institution->id)->where('status', ContentStatus::Published->value);
    }

    private static function institution(Request $request): Institution
    {
        $institution = MeController::user($request)->institutionProfile();
        abort_unless($institution instanceof Institution, 403);

        return $institution;
    }
}
