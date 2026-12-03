<?php

namespace App\Filament\Resources\Reviews;

use App\Enums\StaffPermission;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Models\User;
use App\Support\AuditLog;
use Filament\Actions\Action;
use Filament\Resources\Resource;
use Filament\Support\Enums\Width;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\Filter;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use UnitEnum;

/**
 * What the mentors wrote about an interview practice or a CV, for the team to read (ADR 0030): the reviews of a
 * minor's work are held until someone approves them, and any review can be taken back, which puts the practice or
 * the CV in the queue again for another mentor. The text itself never changes here. Needs `people.view`, because it
 * opens the work of a person.
 *
 * @extends resource<InterviewReview|CvReview>
 */
abstract class ReviewModerationResource extends Resource
{
    /** Why the person reported it (ReviewReportController::REASONS), as the team reads it. */
    private const REPORT_REASONS = ['contact' => 'Contacto ou venda', 'offensive' => 'Ofensiva', 'wrong' => 'Errada ou inútil', 'other' => 'Outra razão'];

    protected static string|UnitEnum|null $navigationGroup = 'Moderação';

    /** The relation of a review to what the person sent: the practice or the CV. */
    abstract protected static function itemRelation(): string;

    /** What the person sent: the practice or the CV of a review. */
    abstract protected static function itemOf(Model $review): Interview|CvSubmission;

    /**
     * What the team reads of the work: titled blocks of lines (the answers, or the sections of the CV).
     *
     * @return list<array{title: string, lines: list<string>}>
     */
    abstract protected static function sectionsOf(Interview|CvSubmission $item): array;

    public static function getNavigationBadge(): ?string
    {
        if (! static::canViewAny()) {
            return null;
        }
        $held = static::getModel()::query()->where('moderation', InterviewReview::HELD)->count();

        return $held > 0 ? (string) $held : null;
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->modifyQueryUsing(fn (Builder $query): Builder => $query->with(static::itemRelation()))
            ->columns([
                TextColumn::make('created_at')->label('Data')->dateTime('d/m/Y H:i')->sortable(),
                TextColumn::make('career')->label('Profissão')
                    ->state(fn (Model $record): string => static::itemOf($record)->career_name ?? '—'),
                TextColumn::make('mentor_name')->label('Mentor')->searchable(),
                TextColumn::make('score')->label('Nota')->sortable(),
                TextColumn::make('minor')->label('Idade')
                    ->state(fn (Model $record): string => static::itemOf($record)->candidateIsMinor() ? 'Menor' : 'Maior'),
                TextColumn::make('comment')->label('Revisão')->wrap()->limit(160),
                TextColumn::make('report_reason')->label('Denúncia')->placeholder('—')->badge()->color('danger')
                    ->formatStateUsing(fn (string $state): string => self::REPORT_REASONS[$state] ?? $state),
                TextColumn::make('moderation')->label('Estado')->badge()
                    ->formatStateUsing(fn (string $state): string => $state === InterviewReview::HELD ? 'À espera' : 'Visível'),
            ])
            ->filters([
                Filter::make('reported')->label('Denunciadas')->toggle()->query(fn (Builder $query): Builder => $query->whereNotNull('reported_at')),
                SelectFilter::make('moderation')->label('Estado')->options([InterviewReview::HELD => 'À espera', InterviewReview::VISIBLE => 'Visível'])
                    ->default(InterviewReview::HELD),
            ])
            ->recordActions([
                Action::make('open')->label('Abrir')->icon(Heroicon::Eye)
                    ->modalHeading('Revisão e trabalho revisto')
                    ->modalWidth(Width::FourExtraLarge)
                    ->modalSubmitAction(false)->modalCancelActionLabel('Fechar')
                    ->authorize(fn (): bool => self::canModerate())
                    ->modalContent(function (Model $record): View {
                        AuditLog::admin('review_opened', $record);
                        $item = static::itemOf($record);

                        return view('filament.reviews.show', [
                            'review' => $record,
                            'minor' => $item->candidateIsMinor(),
                            'sections' => static::sectionsOf($item),
                        ]);
                    }),
                Action::make('approve')->label('Aprovar')->icon(Heroicon::Check)
                    ->visible(fn (Model $record): bool => $record->getAttribute('moderation') === InterviewReview::HELD)
                    ->authorize(fn (): bool => self::canModerate())
                    ->action(function (Model $record): void {
                        $record->forceFill(['moderation' => InterviewReview::VISIBLE, 'moderated_by' => self::staffId(), 'moderated_at' => now()])->save();
                        AuditLog::admin('review_approved', $record);
                    }),
                Action::make('remove')->label('Tirar e voltar à fila')->icon(Heroicon::ArrowUturnLeft)->color('danger')
                    ->requiresConfirmation()
                    ->modalDescription('A revisão apaga-se e o trabalho volta à fila para outro mentor o rever. A pessoa deixa de ver esta revisão.')
                    ->authorize(fn (): bool => self::canModerate())
                    ->action(function (Model $record): void {
                        $item = static::itemOf($record);
                        $item->forceFill(['status' => 'received', 'reviewed_by' => null, 'reviewed_at' => null])->save();
                        $mentorId = $record->getAttribute('mentor_id');
                        AuditLog::admin('review_removed', $record, ['mentor_id' => is_int($mentorId) ? $mentorId : null]);
                        $record->delete();
                    }),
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

    private static function canModerate(): bool
    {
        return Auth::user()?->can(StaffPermission::PeopleView->value) ?? false;
    }

    private static function staffId(): ?int
    {
        $user = Auth::user();

        return $user instanceof User ? $user->id : null;
    }
}
