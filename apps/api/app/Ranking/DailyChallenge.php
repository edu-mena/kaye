<?php

namespace App\Ranking;

use App\Enums\Modality;
use App\Models\AccessExamQuestion;
use App\Models\Dataset;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Config;

/**
 * The daily challenge of a modality (ADR 0033): the same 5 questions for everyone on an Angolan day, drawn
 * from the bank in the database by a seed of the day. The seed is keyed with the app key, so nobody can work
 * out tomorrow's questions. The day's choice is cached, so a question published during the day does not
 * change the challenge between reading it and answering it.
 */
class DailyChallenge
{
    public const QUESTIONS = 5;

    /** The kinds of the psychotechnical lists that make a question with a single right answer. */
    private const PSYCHOTECH_KINDS = ['analogies' => 'analogy', 'synonyms' => 'synonym'];

    /** The subject of the access exam bank for each modality that uses it. */
    private const EXAM_SUBJECTS = ['math' => 'matematica', 'portuguese' => 'portugues'];

    /** @var array<mixed>|null */
    private ?array $psychotech = null;

    /** Today in Angola (WAT), the day a challenge, the daily cap and the leagues count by. */
    public static function today(): string
    {
        return now(Config::string('app.schedule_timezone', 'Africa/Luanda'))->toDateString();
    }

    /**
     * The day's questions by position, null where a question left the bank after the day began. Empty when the
     * modality has fewer than `QUESTIONS` questions on the server: then it has no challenge.
     *
     * @return array<int, ChallengeQuestion|null>
     */
    public function questions(Modality $modality, string $day): array
    {
        /** @var list<string> $refs */
        $refs = Cache::remember("daily-challenge:{$modality->value}:{$day}", now()->addDays(2), fn (): array => $this->pick($modality, $day));

        return array_map(fn (string $ref): ?ChallengeQuestion => $this->load($ref, $day), $refs);
    }

    /**
     * @return list<string>
     */
    private function pick(Modality $modality, string $day): array
    {
        $pool = $this->pool($modality);
        if (count($pool) < self::QUESTIONS) {
            return [];
        }
        usort($pool, fn (string $a, string $b): int => strcmp($this->seed("{$day}|{$modality->value}|{$a}"), $this->seed("{$day}|{$modality->value}|{$b}")));

        return array_slice($pool, 0, self::QUESTIONS);
    }

    /**
     * Every question a modality may draw, as references (`exam:{slug}`, `psy:{kind}:{level}:{index}`).
     *
     * @return list<string>
     */
    private function pool(Modality $modality): array
    {
        if ($modality === Modality::General) {
            return [...$this->pool(Modality::Psychotech), ...$this->pool(Modality::Math), ...$this->pool(Modality::Portuguese)];
        }
        if ($modality === Modality::Psychotech) {
            $refs = [];
            foreach (self::PSYCHOTECH_KINDS as $kind => $_) {
                $levels = $this->psychotech()[$kind] ?? [];
                foreach (is_array($levels) ? $levels : [] as $level => $items) {
                    foreach (is_array($items) ? array_keys($items) : [] as $index) {
                        $refs[] = "psy:{$kind}:{$level}:{$index}";
                    }
                }
            }

            return $refs;
        }

        $slugs = AccessExamQuestion::query()->published()->where('subject', self::EXAM_SUBJECTS[$modality->value])->orderBy('slug')->pluck('slug')->all();

        return array_values(array_map(fn (mixed $slug): string => 'exam:'.(is_string($slug) ? $slug : ''), $slugs));
    }

    private function load(string $ref, string $day): ?ChallengeQuestion
    {
        $parts = explode(':', $ref);

        return $parts[0] === 'exam' ? $this->examQuestion($ref, $parts[1] ?? '') : $this->psychotechQuestion($ref, $parts, $day);
    }

    private function examQuestion(string $ref, string $slug): ?ChallengeQuestion
    {
        $question = AccessExamQuestion::query()->published()->where('slug', $slug)->first();
        if (! $question instanceof AccessExamQuestion) {
            return null;
        }
        $explanation = $question->getAttribute('explanation');
        $answer = $question->getAttribute('answer');

        return new ChallengeQuestion($ref, array_filter([
            'kind' => 'exam',
            'subject' => $question->getAttribute('subject'),
            'topic' => $question->getAttribute('topic'),
            'level' => $question->getAttribute('level'),
            'passage' => $question->getAttribute('passage'),
            'text' => $question->getAttribute('text'),
            'options' => $question->getAttribute('options'),
        ], fn (mixed $value): bool => $value !== null), is_int($answer) ? $answer : -1, is_string($explanation) ? $explanation : null);
    }

    /**
     * An analogy ("a está para b como c está para…") or a synonym, with the options in an order of the day.
     *
     * @param  list<string>  $parts
     */
    private function psychotechQuestion(string $ref, array $parts, string $day): ?ChallengeQuestion
    {
        [, $kind, $level, $index] = $parts + [null, '', '', ''];
        $levels = $this->psychotech()[$kind] ?? null;
        $items = is_array($levels) ? ($levels[$level] ?? null) : null;
        $item = is_array($items) ? ($items[(int) $index] ?? null) : null;
        if (! is_array($item) || ! is_string($item['answer'] ?? null) || ! is_array($item['wrong'] ?? null)) {
            return null;
        }
        $options = array_values(array_unique([$item['answer'], ...array_filter($item['wrong'], 'is_string')]));
        usort($options, fn (string $a, string $b): int => strcmp($this->seed("{$day}|{$ref}|{$a}"), $this->seed("{$day}|{$ref}|{$b}")));
        $words = $kind === 'analogies' ? ['a' => $item['a'] ?? null, 'b' => $item['b'] ?? null, 'c' => $item['c'] ?? null] : ['word' => $item['word'] ?? null];

        return new ChallengeQuestion($ref, [
            'kind' => self::PSYCHOTECH_KINDS[$kind] ?? $kind,
            'level' => $level,
            ...$words,
            'options' => $options,
        ], (int) array_search($item['answer'], $options, true));
    }

    /**
     * @return array<mixed>
     */
    private function psychotech(): array
    {
        if ($this->psychotech === null) {
            $data = Dataset::query()->published()->where('slug', 'psychotech')->first()?->getAttribute('data');
            $this->psychotech = is_array($data) ? $data : [];
        }

        return $this->psychotech;
    }

    private function seed(string $value): string
    {
        return hash_hmac('sha256', $value, Config::string('app.key'));
    }
}
