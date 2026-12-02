<?php

namespace App\Filament\Resources\MentorWork;

use App\Models\User;
use App\Support\AuditLog;
use Filament\Actions\Action;
use Filament\Forms\Components\Textarea;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

/**
 * What the lists of the mentors' work share in the panel (ADR 0030): the posts and the proposals of simulations are
 * read by an editor, newest first, the waiting ones by default, with the mentor and the career; nothing is written
 * or edited there, only decided.
 *
 * @template TModel of Model
 *
 * @extends resource<TModel>
 */
abstract class MentorWorkResource extends Resource
{
    /** Waiting for the team, in every table of the mentors' work. */
    protected const WAITING = 'received';

    /**
     * The states, as the list shows them.
     *
     * @return array<string, string>
     */
    abstract protected static function states(): array;

    /**
     * What the editor can do with one row.
     *
     * @return list<Action>
     */
    abstract protected static function actions(): array;

    /**
     * More columns after the title.
     *
     * @return list<TextColumn>
     */
    protected static function extraColumns(): array
    {
        return [];
    }

    public static function getNavigationBadge(): ?string
    {
        if (! static::canViewAny()) {
            return null;
        }
        $waiting = static::getModel()::query()->where('status', self::WAITING)->count();

        return $waiting > 0 ? (string) $waiting : null;
    }

    public static function table(Table $table): Table
    {
        $states = static::states();

        return $table
            ->defaultSort('created_at', 'desc')
            ->modifyQueryUsing(fn (Builder $query): Builder => $query->with(['mentor:id,name,role', 'career:id,slug']))
            ->columns([
                TextColumn::make('created_at')->label('Recebida')->dateTime('d/m/Y H:i')->sortable(),
                TextColumn::make('mentor.name')->label('Mentor')->searchable(),
                TextColumn::make('career.slug')->label('Carreira'),
                TextColumn::make('title')->label('Título')->wrap()->searchable(),
                ...static::extraColumns(),
                TextColumn::make('status')->label('Estado')->badge()->formatStateUsing(fn (string $state): string => $states[$state] ?? $state),
            ])
            ->filters([SelectFilter::make('status')->label('Estado')->options($states)->default(self::WAITING)])
            ->recordActions(static::actions());
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit(Model $record): bool
    {
        return false;
    }

    /** Whoever may decide on this row (the policy's `update`). */
    protected static function canDecide(Model $record): bool
    {
        return Auth::user()?->can('update', $record) ?? false;
    }

    /**
     * Saying no with a note the mentor reads: from the state `$from` to `$to`, logged as `$event`. `$also` are more
     * columns to change (a post taken down loses its date of publication).
     *
     * @param  array<string, mixed>  $also
     */
    protected static function refusalAction(string $name, string $label, string $from, string $to, string $event, array $also = []): Action
    {
        return Action::make($name)->label($label)->icon(Heroicon::XMark)->color('danger')
            ->visible(fn (Model $record): bool => $record->getAttribute('status') === $from)
            ->modalDescription('O mentor lê a nota. Diz o que falta ou muda, sem dados pessoais.')
            ->schema([Textarea::make('note')->label('Nota para o mentor')->required()->minLength(10)->maxLength(300)])
            ->authorize(fn (Model $record): bool => static::canDecide($record))
            ->action(function (Model $record, array $data) use ($to, $event, $also): void {
                $note = is_string($data['note'] ?? null) ? trim($data['note']) : null;
                $record->forceFill(['status' => $to, 'note' => $note, ...$also] + static::decided())->save();
                AuditLog::admin($event, $record);
            });
    }

    /**
     * Who decided and when, for the row.
     *
     * @return array{reviewed_by: ?int, reviewed_at: Carbon}
     */
    protected static function decided(): array
    {
        $user = Auth::user();

        return ['reviewed_by' => $user instanceof User ? $user->id : null, 'reviewed_at' => now()];
    }
}
