<?php

namespace App\Filament\Resources\SurveyAnswers;

use App\Filament\Resources\SurveyAnswers\Pages\ListSurveyAnswers;
use App\Models\SurveyAnswer;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use UnitEnum;

/**
 * "Questionário": what the people answered in the app (what they want to be, what stands in their way, what Kayé
 * should do next), to decide what to build. No name or email: only the answers and whether a minor wrote them.
 *
 * @extends resource<SurveyAnswer>
 */
class SurveyAnswerResource extends Resource
{
    protected static ?string $model = SurveyAnswer::class;

    protected static ?string $slug = 'questionario';

    protected static string|BackedEnum|null $navigationIcon = Heroicon::ClipboardDocumentList;

    protected static ?string $modelLabel = 'resposta';

    protected static ?string $pluralModelLabel = 'respostas ao questionário';

    protected static ?string $navigationLabel = 'Questionário';

    protected static string|UnitEnum|null $navigationGroup = 'Pessoas';

    protected static ?int $navigationSort = 3;

    /** The panel's words for each answer of "o que te falta" (SurveyAnswer::BLOCKERS). */
    public const BLOCKER_LABELS = [
        'path' => 'Saber que caminho seguir',
        'money' => 'Dinheiro ou bolsa',
        'exams' => 'Preparação para exames',
        'experience' => 'Experiência ou estágio',
        'contacts' => 'Conhecer quem trabalha na área',
        'jobs' => 'Encontrar vagas',
        'other' => 'Outra coisa',
    ];

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->modifyQueryUsing(fn (Builder $query): Builder => $query->with('user:id,birth_year'))
            ->columns([
                TextColumn::make('created_at')->label('Data')->dateTime('d/m/Y H:i')->sortable(),
                TextColumn::make('goal')->label('O que quer ser')->wrap()->searchable(),
                TextColumn::make('blockers')->label('O que lhe falta')->badge()
                    ->formatStateUsing(fn (string $state): string => self::BLOCKER_LABELS[$state] ?? $state),
                TextColumn::make('next')->label('O que pede ao Kayé')->wrap()->searchable()->placeholder('—'),
                TextColumn::make('age')->label('Idade')->state(function (SurveyAnswer $record): string {
                    $owner = $record->user;

                    return match (true) {
                        $owner === null || $owner->birth_year === null => 'Por saber',
                        $owner->isMinor() => 'Menor',
                        default => 'Maior',
                    };
                }),
            ])
            ->filters([
                SelectFilter::make('blocker')->label('O que lhe falta')->options(self::BLOCKER_LABELS)
                    ->query(fn (Builder $query, array $data): Builder => is_string($data['value'] ?? null) && $data['value'] !== ''
                        ? $query->whereJsonContains('blockers', $data['value'])
                        : $query),
            ]);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit(Model $record): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListSurveyAnswers::route('/'),
        ];
    }
}
