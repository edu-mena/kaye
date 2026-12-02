<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\Mentor;
use App\Models\SimulationProposal;
use App\Support\AuditLog;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Validation\Rule;

/**
 * The mentor's working days (ADR 0030), behind the `mentor` middleware: GET lists what the mentor proposed and what
 * the team answered, POST proposes a new one for one of their professions. The team accepts or refuses in the panel
 * (accepting writes a draft `Simulation`); nothing a mentor sends is public by itself. Contacts, links and swearing
 * are refused as in the reviews, and a mentor has at most `SimulationProposal::MAX_WAITING` waiting.
 */
class MentorSimulationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $proposals = SimulationProposal::query()->where('mentor_id', self::mentor($request)->getKey())
            ->with('career:id,slug')->latest('id')->limit(50)->get();

        return Submission::json($proposals->map(fn (SimulationProposal $proposal): array => [
            'id' => $proposal->id,
            'career' => $proposal->career->slug ?? '',
            'title' => $proposal->title,
            'status' => $proposal->status,
            'note' => $proposal->note,
            'sentAt' => $proposal->created_at?->toIso8601String(),
        ])->all());
    }

    public function store(Request $request): JsonResponse
    {
        $mentor = self::mentor($request);
        $careers = $mentor->careers()->pluck('careers.slug')->all();
        $request->validate([
            'career' => ['required', 'string', Rule::in($careers)],
            'title' => ['required', 'string', 'min:5', 'max:120'],
            'intro' => ['required', 'string', 'min:20', 'max:600'],
            'minutes' => ['required', 'integer', 'between:3,30'],
            'moments' => ['required', 'array', 'min:5', 'max:8'],
            'moments.*.time' => ['required', 'string', 'regex:/^([01]\d|2[0-3]):[0-5]\d$/'],
            'moments.*.title' => ['required', 'string', 'max:80'],
            'moments.*.text' => ['required', 'string', 'min:20', 'max:900'],
            'moments.*.decision' => ['nullable', 'array'],
            'moments.*.decision.question' => ['required_with:moments.*.decision', 'string', 'max:300'],
            'moments.*.decision.options' => ['required_with:moments.*.decision', 'array', 'min:2', 'max:4'],
            'moments.*.decision.options.*.text' => ['required', 'string', 'max:200'],
            'moments.*.decision.options.*.result' => ['required', 'string', 'max:500'],
            'moments.*.decision.options.*.why' => ['required', 'string', 'max:500'],
            'asks' => ['required', 'array', 'min:2', 'max:8'],
            'asks.*' => ['required', 'string', 'max:200'],
            'next' => ['required', 'array', 'min:1', 'max:3'],
            'next.*.kind' => ['required', Rule::in(['course', 'academy', 'internship'])],
            'next.*.text' => ['required', 'string', 'max:300'],
        ]);

        // The rules above guarantee the shape; reading it back is typed field by field.
        $input = $request->all();
        $title = self::text($input['title'] ?? null);
        $intro = self::text($input['intro'] ?? null);
        $moments = self::moments($input['moments'] ?? null);
        $asks = array_map(self::text(...), self::items($input['asks'] ?? null));
        $steps = array_map(fn (mixed $step): array => ['kind' => self::text(is_array($step) ? ($step['kind'] ?? null) : null), 'text' => self::text(is_array($step) ? ($step['text'] ?? null) : null)], self::items($input['next'] ?? null));

        // Nothing in it may take the person out of the app or insult them.
        $texts = [$title, $intro, ...$asks, ...Arr::flatten($moments), ...array_column($steps, 'text')];
        foreach ($texts as $text) {
            $reason = is_string($text) ? CommentFilter::refusal($text, 1000) : null;
            if ($reason !== null) {
                return Submission::json(['error' => 'proposal_refused', 'reason' => $reason], 422);
            }
        }
        if (SimulationProposal::query()->where('mentor_id', $mentor->getKey())->where('status', SimulationProposal::RECEIVED)->count() >= SimulationProposal::MAX_WAITING) {
            return Submission::json(['error' => 'too_many_waiting'], 409);
        }

        $proposal = SimulationProposal::query()->create([
            'mentor_id' => $mentor->getKey(),
            'career_id' => Career::query()->where('slug', self::text($input['career'] ?? null))->value('id'),
            'title' => $title,
            'intro' => $intro,
            'minutes' => $request->integer('minutes'),
            'moments' => $moments,
            'asks' => $asks,
            'next_steps' => $steps,
        ]);
        AuditLog::mentor(MeController::user($request), 'simulation_proposed', $proposal, ['mentor_id' => $mentor->id]);

        return Submission::json(['id' => $proposal->id], 201);
    }

    private static function mentor(Request $request): Mentor
    {
        $mentor = MeController::user($request)->mentorProfile();
        abort_unless($mentor instanceof Mentor, 403);

        return $mentor;
    }

    private static function text(mixed $value): string
    {
        return is_string($value) ? trim($value) : '';
    }

    /**
     * @return list<mixed>
     */
    private static function items(mixed $value): array
    {
        return is_array($value) ? array_values($value) : [];
    }

    /**
     * The moments as the app reads them, with the ids the app needs: the mentor never types them.
     *
     * @return list<array<string, mixed>>
     */
    private static function moments(mixed $value): array
    {
        $clean = [];
        foreach (self::items($value) as $index => $moment) {
            $moment = is_array($moment) ? $moment : [];
            $id = 'm'.($index + 1);
            $entry = ['id' => $id, 'time' => self::text($moment['time'] ?? null), 'title' => self::text($moment['title'] ?? null), 'text' => self::text($moment['text'] ?? null)];
            $decision = $moment['decision'] ?? null;
            if (is_array($decision)) {
                $options = [];
                foreach (self::items($decision['options'] ?? null) as $number => $option) {
                    $option = is_array($option) ? $option : [];
                    $options[] = ['id' => $id.'o'.($number + 1), 'text' => self::text($option['text'] ?? null), 'result' => self::text($option['result'] ?? null), 'why' => self::text($option['why'] ?? null)];
                }
                $entry['decision'] = ['question' => self::text($decision['question'] ?? null), 'options' => $options];
            }
            $clean[] = $entry;
        }

        return $clean;
    }
}
