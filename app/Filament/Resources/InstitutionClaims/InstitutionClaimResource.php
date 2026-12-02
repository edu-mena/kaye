<?php

namespace App\Filament\Resources\InstitutionClaims;

use App\Filament\Resources\InstitutionClaims\Pages\ListInstitutionClaims;
use App\Filament\Resources\Institutions\Pages\EditInstitution;
use App\Models\InstitutionClaim;
use App\Models\User;
use App\Support\AuditLog;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Textarea;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use UnitEnum;

/**
 * "Pedidos de instituições" (ADR 0031): a person asks to speak for an institution. Check who they are outside the
 * app (the institution's phone, a document, an email of its domain), then accept, which links the account with the
 * rules of "Ligar conta", or refuse with a note they read. Only who manages the team (`staff.manage`).
 *
 * @extends resource<InstitutionClaim>
 */
class InstitutionClaimResource extends Resource
{
    protected static ?string $model = InstitutionClaim::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::BuildingLibrary;

    protected static string|UnitEnum|null $navigationGroup = 'Sistema';

    protected static ?int $navigationSort = 3;

    protected static ?string $modelLabel = 'pedido de instituição';

    protected static ?string $pluralModelLabel = 'pedidos de instituições';

    protected static ?string $slug = 'pedidos-de-instituicoes';

    private const STATES = [InstitutionClaim::RECEIVED => 'À espera', InstitutionClaim::ACCEPTED => 'Aceite', InstitutionClaim::REFUSED => 'Recusado'];

    public static function getNavigationBadge(): ?string
    {
        if (! static::canViewAny()) {
            return null;
        }
        $waiting = InstitutionClaim::query()->where('status', InstitutionClaim::RECEIVED)->count();

        return $waiting > 0 ? (string) $waiting : null;
    }

    public static function table(Table $table): Table
    {
        $can = fn (InstitutionClaim $record): bool => Auth::user()?->can('update', $record) ?? false;

        return $table
            ->defaultSort('created_at', 'desc')
            ->modifyQueryUsing(fn (Builder $query): Builder => $query->with(['institution:id,name', 'user:id,name,email']))
            ->columns([
                TextColumn::make('created_at')->label('Recebido')->dateTime('d/m/Y H:i')->sortable(),
                TextColumn::make('institution.name')->label('Instituição')->searchable(),
                TextColumn::make('user.name')->label('Pessoa'),
                TextColumn::make('user.email')->label('Email da conta'),
                TextColumn::make('role')->label('Cargo'),
                TextColumn::make('message')->label('Porquê')->wrap()->limit(200),
                TextColumn::make('status')->label('Estado')->badge()->formatStateUsing(fn (string $state): string => self::STATES[$state] ?? $state),
            ])
            ->filters([SelectFilter::make('status')->label('Estado')->options(self::STATES)->default(InstitutionClaim::RECEIVED)])
            ->recordActions([
                Action::make('accept')->label('Aceitar e ligar a conta')->icon(Heroicon::Link)
                    ->visible(fn (InstitutionClaim $record): bool => $record->status === InstitutionClaim::RECEIVED)
                    ->requiresConfirmation()
                    ->modalDescription('Só depois de verificares quem é, fora da app: o telefone da instituição, um documento ou um email do domínio dela.')
                    ->authorize($can)
                    ->action(fn (InstitutionClaim $record) => self::accept($record)),
                Action::make('refuse')->label('Recusar')->icon(Heroicon::XMark)->color('danger')
                    ->visible(fn (InstitutionClaim $record): bool => $record->status === InstitutionClaim::RECEIVED)
                    ->schema([Textarea::make('note')->label('Nota para a pessoa')->required()->minLength(10)->maxLength(300)])
                    ->authorize($can)
                    ->action(function (InstitutionClaim $record, array $data): void {
                        $note = is_string($data['note'] ?? null) ? trim($data['note']) : null;
                        $record->forceFill(['status' => InstitutionClaim::REFUSED, 'note' => $note, 'reviewed_by' => Auth::id(), 'reviewed_at' => now()])->save();
                        AuditLog::admin('institution_claim_refused', $record);
                    }),
            ]);
    }

    /** The rules of "Ligar conta": an adult, speaking for no other institution, and room for one more account. */
    private static function accept(InstitutionClaim $claim): void
    {
        $user = User::query()->find($claim->user_id);
        $institution = $claim->institution;
        if (! $user instanceof User || $institution === null) {
            Notification::make()->title('A conta ou a instituição já não existe.')->danger()->send();

            return;
        }
        $refusal = match (true) {
            ! $user->isAdult() => 'Só se ligam contas de maiores de 18 anos.',
            $user->institutions()->exists() => 'Essa conta já está ligada a uma instituição.',
            $institution->accounts()->count() >= EditInstitution::MAX_ACCOUNTS => 'A instituição já tem '.EditInstitution::MAX_ACCOUNTS.' contas: desliga uma primeiro.',
            default => null,
        };
        if ($refusal !== null) {
            Notification::make()->title($refusal)->danger()->send();

            return;
        }
        $institution->accounts()->attach($user->id, ['linked_by' => Auth::id()]);
        $claim->forceFill(['status' => InstitutionClaim::ACCEPTED, 'note' => null, 'reviewed_by' => Auth::id(), 'reviewed_at' => now()])->save();
        AuditLog::admin('institution_account_linked', $institution, ['user_id' => $user->id]);
        Notification::make()->title('Conta ligada.')->success()->send();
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
        return ['index' => ListInstitutionClaims::route('/')];
    }
}
