<?php

namespace App\Filament\Resources\GroupSessions;

use App\Filament\Resources\GroupSessions\Pages\ListGroupSessions;
use App\Filament\Resources\MentorWork\MentorWorkResource;
use App\Models\GroupSession;
use App\Support\AuditLog;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\TextInput;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use UnitEnum;

/**
 * The group sessions the mentors propose (ADR 0030). An editor schedules one with the link of a call the team
 * creates (Kayé is always in the middle), or refuses it, or cancels a scheduled one, always with a note the mentor
 * reads. Under three people, with minors signed up, someone of Kayé joins the call or the session is cancelled.
 *
 * @extends MentorWorkResource<GroupSession>
 */
class GroupSessionResource extends MentorWorkResource
{
    protected static ?string $model = GroupSession::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::VideoCamera;

    protected static string|UnitEnum|null $navigationGroup = 'Carreiras';

    protected static ?int $navigationSort = 12;

    protected static ?string $modelLabel = 'sessão em grupo';

    protected static ?string $pluralModelLabel = 'sessões em grupo';

    protected static ?string $slug = 'sessoes-em-grupo';

    protected static function states(): array
    {
        return [
            GroupSession::RECEIVED => 'À espera',
            GroupSession::SCHEDULED => 'Marcada',
            GroupSession::REFUSED => 'Recusada',
            GroupSession::CANCELLED => 'Cancelada',
        ];
    }

    protected static function extraColumns(): array
    {
        return [
            TextColumn::make('starts_at')->label('Quando')->dateTime('d/m/Y H:i')->sortable(),
            TextColumn::make('registrations_count')->label('Inscritos')->counts('registrations')
                ->formatStateUsing(fn (int $state, GroupSession $record): string => "{$state} de {$record->capacity}"),
        ];
    }

    protected static function actions(): array
    {
        return [
            Action::make('schedule')->label('Marcar')->icon(Heroicon::CalendarDays)
                ->visible(fn (GroupSession $record): bool => $record->status === GroupSession::RECEIVED)
                ->modalDescription('Cria a chamada com a conta do Kayé (Google Meet ou outra) e cola aqui a ligação: só os inscritos a veem. Com menos de 3 pessoas e menores inscritos, alguém do Kayé entra na chamada ou a sessão é cancelada.')
                ->schema([TextInput::make('meeting_url')->label('Ligação da chamada')->url()->required()->startsWith(['https://'])->maxLength(300)])
                ->authorize(fn (GroupSession $record): bool => self::canDecide($record))
                ->action(function (GroupSession $record, array $data): void {
                    $url = is_string($data['meeting_url'] ?? null) ? trim($data['meeting_url']) : null;
                    $record->forceFill(['status' => GroupSession::SCHEDULED, 'meeting_url' => $url, 'note' => null] + self::decided())->save();
                    AuditLog::admin('group_session_scheduled', $record);
                }),
            self::refusalAction('refuse', 'Recusar', GroupSession::RECEIVED, GroupSession::REFUSED, 'group_session_refused'),
            // Cancelled after scheduling: it leaves the list, and the people signed up see it cancelled.
            self::refusalAction('cancel', 'Cancelar', GroupSession::SCHEDULED, GroupSession::CANCELLED, 'group_session_cancelled'),
        ];
    }

    public static function getPages(): array
    {
        return ['index' => ListGroupSessions::route('/')];
    }
}
