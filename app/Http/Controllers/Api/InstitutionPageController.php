<?php

namespace App\Http\Controllers\Api;

use App\Enums\RevisionStatus;
use App\Http\Controllers\Controller;
use App\Models\Institution;
use App\Models\Revision;
use App\Support\ContentEditor;
use App\Support\InvalidProposal;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The institution's own page (ADR 0031), behind the `institution` middleware. GET /me/institution/page: the
 * fields it may change, as the catalogue has them now, and its proposals with what the reviewers answered. POST:
 * a proposal, which a reviewer approves or rejects as the AI's (`revisions`); the catalogue never changes here.
 */
class InstitutionPageController extends Controller
{
    /** What an institution may change about itself: its name, type and ownership stay with the team. */
    public const FIELDS = ['summary', 'website', 'phone', 'email', 'address', 'maps_url', 'min_age'];

    public function show(Request $request): JsonResponse
    {
        $institution = self::institution($request);
        $values = [];
        foreach (self::FIELDS as $field) {
            $values[$field] = $field === 'summary' ? $institution->getTranslation('summary', 'pt', false) : $institution->getAttribute($field);
        }
        $proposals = Revision::query()->where('revisable_type', $institution->getMorphClass())->where('revisable_id', $institution->id)
            ->whereIn('author_id', $institution->accounts()->pluck('users.id'))->latest('id')->limit(20)->get();

        return Submission::json([
            'id' => $institution->slug,
            'name' => $institution->name,
            'values' => $values,
            'proposals' => $proposals->map(fn (Revision $revision): array => [
                'id' => $revision->id,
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
        $unknown = array_diff(array_keys($changes), self::FIELDS);
        if ($unknown !== []) {
            return Submission::json(['error' => 'invalid', 'problems' => ['Só se podem propor: '.implode(', ', self::FIELDS).'.']], 422);
        }
        // Only in Portuguese: English and French come from the translation.
        if (array_key_exists('summary', $changes)) {
            $changes['summary'] = ['pt' => is_string($changes['summary']) ? trim($changes['summary']) : $changes['summary']];
        }
        $source = $request->string('source')->trim()->toString();
        $website = $institution->getAttribute('website');
        $source = $source !== '' ? $source : (is_string($website) ? $website : '');

        try {
            $revision = $editor->propose('institution', $institution->slug, $changes, $source, $request->string('note')->toString() ?: 'Proposta da instituição.', MeController::user($request));
        } catch (InvalidProposal $invalid) {
            return Submission::json(['error' => 'invalid', 'problems' => $invalid->problems], 422);
        }

        return Submission::json(['id' => $revision->id], 201);
    }

    private static function institution(Request $request): Institution
    {
        $institution = MeController::user($request)->institutionProfile();
        abort_unless($institution instanceof Institution, 403);

        return $institution;
    }
}
