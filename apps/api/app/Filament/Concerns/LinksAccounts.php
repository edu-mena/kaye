<?php

namespace App\Filament\Concerns;

use App\Enums\StaffPermission;
use App\Models\User;
use App\Support\AuditLog;
use Filament\Actions\Action;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Support\Icons\Heroicon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

/**
 * "Ligar conta" and "Desligar conta" on the page of a mentor or an institution (ADR 0030): the person signs in with
 * Google first, then someone who manages the team (`staff.manage`) types the exact email. Only adults; an account
 * belongs to one mentor or one institution. Both are logged with the id of the account, never the email.
 */
trait LinksAccounts
{
    /**
     * The accounts of the row on this page.
     *
     * @return BelongsToMany<User, covariant Model>
     */
    abstract protected function accounts(): BelongsToMany;

    /** How many accounts the row can have. */
    abstract protected function maxAccounts(): int;

    /** The account already belongs to another row of the same kind. */
    abstract protected function accountTaken(User $user): bool;

    /** `mentor` or `institution`: the audit events and the messages. */
    abstract protected function accountKind(): string;

    /**
     * @return list<Action>
     */
    protected function accountActions(string $linkedHelp): array
    {
        $manage = fn (): bool => Auth::user()?->can(StaffPermission::StaffManage->value) ?? false;
        $kind = $this->accountKind();

        return [
            Action::make('linkAccount')->label('Ligar conta')->icon(Heroicon::Link)
                ->visible(fn (): bool => $manage() && $this->accounts()->count() < $this->maxAccounts())
                ->modalDescription("A pessoa entra primeiro na app com o Google (para ter conta); depois escreve aqui o email exato. Só maiores de 18 anos. {$linkedHelp}")
                ->schema([TextInput::make('email')->label('Email da conta')->email()->required()])
                ->authorize($manage)
                ->action(function (array $data) use ($kind): void {
                    $email = Str::lower(is_string($data['email'] ?? null) ? trim($data['email']) : '');
                    $user = User::query()->where('email', $email)->first();
                    if (! $user instanceof User) {
                        Notification::make()->title('Não há nenhuma conta com esse email.')->danger()->send();

                        return;
                    }
                    $refusal = match (true) {
                        ! $user->isAdult() => 'Só se ligam contas de maiores de 18 anos (e com o ano de nascimento preenchido).',
                        $this->accountTaken($user) => $kind === 'mentor' ? 'Essa conta já está ligada a outro mentor.' : 'Essa conta já está ligada a outra instituição.',
                        default => null,
                    };
                    if ($refusal !== null) {
                        Notification::make()->title($refusal)->danger()->send();

                        return;
                    }
                    $this->accounts()->attach($user->getKey(), ['linked_by' => Auth::id()]);
                    AuditLog::admin("{$kind}_account_linked", $this->getRecord(), ['user_id' => $user->id]);
                    Notification::make()->title('Conta ligada.')->success()->send();
                }),
            Action::make('unlinkAccount')->label('Desligar conta')->icon(Heroicon::LinkSlash)->color('danger')
                ->visible(fn (): bool => $manage() && $this->accounts()->exists())
                ->modalDescription('A pessoa deixa de ter este acesso no mesmo instante. A conta da app fica.')
                ->schema(fn (): array => [Select::make('user')->label('Conta')->required()
                    ->options($this->accountEmails())
                    ->default($this->accounts()->value('users.id'))])
                ->authorize($manage)
                ->action(function (array $data) use ($kind): void {
                    $userId = is_numeric($data['user'] ?? null) ? (int) $data['user'] : 0;
                    $this->accounts()->detach($userId);
                    AuditLog::admin("{$kind}_account_unlinked", $this->getRecord(), ['user_id' => $userId]);
                    Notification::make()->title('Conta desligada.')->success()->send();
                }),
        ];
    }

    /**
     * The emails of the accounts linked, by id: to choose which one to unlink.
     *
     * @return array<int, string>
     */
    private function accountEmails(): array
    {
        $emails = [];
        foreach ($this->accounts()->get() as $user) {
            $emails[$user->id] = $user->email;
        }

        return $emails;
    }
}
