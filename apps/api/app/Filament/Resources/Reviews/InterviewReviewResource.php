<?php

namespace App\Filament\Resources\Reviews;

use App\Filament\Resources\Reviews\Pages\ListInterviewReviews;
use App\Models\CvSubmission;
use App\Models\Interview;
use App\Models\InterviewReview;
use BackedEnum;
use Filament\Support\Icons\Heroicon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\ModelNotFoundException;

/**
 * The mentors' reviews of interview practices (ADR 0030).
 */
class InterviewReviewResource extends ReviewModerationResource
{
    protected static ?string $model = InterviewReview::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::ChatBubbleBottomCenterText;

    protected static ?int $navigationSort = 4;

    protected static ?string $modelLabel = 'revisão de entrevista';

    protected static ?string $pluralModelLabel = 'revisões de entrevistas';

    protected static ?string $slug = 'revisoes-de-entrevistas';

    protected static function itemRelation(): string
    {
        return 'interview';
    }

    public static function getPages(): array
    {
        return ['index' => ListInterviewReviews::route('/')];
    }

    protected static function itemOf(Model $review): Interview|CvSubmission
    {
        assert($review instanceof InterviewReview);

        return $review->interview ?? throw new ModelNotFoundException;
    }

    protected static function sectionsOf(Interview|CvSubmission $item): array
    {
        assert($item instanceof Interview);
        $sections = [];
        foreach ($item->answers as $answer) {
            $question = $answer['question'] ?? null;
            $text = $answer['answer'] ?? null;
            $sections[] = ['title' => is_string($question) ? $question : '', 'lines' => [is_string($text) ? $text : '']];
        }

        return $sections;
    }
}
