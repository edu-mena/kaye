<?php

namespace App\Filament\Resources\Reviews;

use App\Filament\Resources\Reviews\Pages\ListCvReviews;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\Interview;
use BackedEnum;
use Filament\Support\Icons\Heroicon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\ModelNotFoundException;

/**
 * The mentors' reviews of CVs (ADR 0030). The team reads the CV as the mentor did: no contact, no links.
 */
class CvReviewResource extends ReviewModerationResource
{
    protected static ?string $model = CvReview::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::DocumentText;

    protected static ?int $navigationSort = 5;

    protected static ?string $modelLabel = 'revisão de CV';

    protected static ?string $pluralModelLabel = 'revisões de CVs';

    protected static ?string $slug = 'revisoes-de-cvs';

    /** The sections of a CV, in the order a recruiter reads them. */
    private const ENTRIES = ['experience' => 'Experiência', 'education' => 'Formação', 'projects' => 'Projetos', 'certifications' => 'Certificações'];

    protected static function itemRelation(): string
    {
        return 'cvSubmission';
    }

    public static function getPages(): array
    {
        return ['index' => ListCvReviews::route('/')];
    }

    protected static function itemOf(Model $review): Interview|CvSubmission
    {
        assert($review instanceof CvReview);

        return $review->cvSubmission ?? throw new ModelNotFoundException;
    }

    protected static function sectionsOf(Interview|CvSubmission $item): array
    {
        assert($item instanceof CvSubmission);
        $cv = $item->cv;
        $sections = [
            ['title' => 'Título e resumo', 'lines' => array_values(array_filter([self::text($cv['headline'] ?? null), self::text($cv['summary'] ?? null)]))],
        ];
        foreach (self::ENTRIES as $key => $title) {
            $entries = is_array($cv[$key] ?? null) ? $cv[$key] : [];
            $sections[] = ['title' => $title, 'lines' => array_values(array_map(
                fn (mixed $entry): string => is_array($entry)
                    ? implode(' · ', array_filter([self::text($entry['title'] ?? null), self::text($entry['place'] ?? null), self::text($entry['period'] ?? null), self::text($entry['description'] ?? null)]))
                    : '',
                $entries,
            ))];
        }
        foreach (['skills' => 'Competências', 'languages' => 'Línguas'] as $key => $title) {
            $words = is_array($cv[$key] ?? null) ? $cv[$key] : [];
            $sections[] = ['title' => $title, 'lines' => [implode(', ', array_map(self::text(...), $words))]];
        }

        return array_values(array_filter($sections, fn (array $section): bool => array_filter($section['lines']) !== []));
    }

    private static function text(mixed $value): string
    {
        return is_string($value) ? $value : '';
    }
}
