<?php

namespace App\Filament\Resources\Mentors\Pages;

use App\Enums\StaffPermission;
use App\Filament\Content\Pages\EditContent;
use App\Filament\Resources\Mentors\MentorResource;
use App\Models\Mentor;
use App\Models\User;
use App\Support\AuditLog;
use Filament\Actions\Action;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

/**
 * Besides the row, the team links the mentor to their account (ADR 0030): the person signs in with Google first, then
 * an admin types the exact email here. Only adults, one account per mentor. Needs `staff.manage`.
 */
class EditMentor extends EditContent
{
    protected static string $resource = MentorResource::class;

    protected function getHeaderActions(): array
    {
        $manage = fn (): bool => Auth::user()?->can(StaffPermission::StaffManage->value) ?? false;

        return [
            Action::make('linkAccount')->label('Ligar conta')->icon(Heroicon::Link)
                ->visible(fn (): bool => $manage() && $this->mentor()->mentorAccount() === null)
                ->modalDescription('A pessoa entra primeiro na app com o Google (para ter conta); depois escreve aqui o email exato. Só maiores de 18 anos. O mentor só tem acesso enquanto estiver publicado.')
                ->schema([TextInput::make('email')->label('Email da conta')->email()->required()])
                ->authorize($manage)
                ->action(function (array $data): void {
                    $email = Str::lower(is_string($data['email'] ?? null) ? trim($data['email']) : '');
                    $user = User::query()->where('email', $email)->first();
                    if (! $user instanceof User) {
                        Notification::make()->title('Não há nenhuma conta com esse email.')->danger()->send();

                        return;
                    }
                    if (! $user->isAdult()) {
                        Notification::make()->title('Só se ligam contas de maiores de 18 anos (e com o ano de nascimento preenchido).')->danger()->send();

                        return;
                    }
                    if ($user->mentors()->exists()) {
                        Notification::make()->title('Essa conta já está ligada a outro mentor.')->danger()->send();

                        return;
                    }
                    $this->mentor()->accounts()->attach($user->getKey(), ['linked_by' => Auth::id()]);
                    AuditLog::admin('mentor_account_linked', $this->mentor(), ['user_id' => $user->id]);
                    Notification::make()->title('Conta ligada.')->success()->send();
                }),
            Action::make('unlinkAccount')->label('Desligar conta')->icon(Heroicon::LinkSlash)->color('danger')
                ->visible(fn (): bool => $manage() && $this->mentor()->mentorAccount() !== null)
                ->requiresConfirmation()
                ->modalDescription('A pessoa deixa de ter acesso de mentor no mesmo instante. A conta da app fica.')
                ->authorize($manage)
                ->action(function (): void {
                    $this->mentor()->accounts()->detach();
                    AuditLog::admin('mentor_account_unlinked', $this->mentor());
                    Notification::make()->title('Conta desligada.')->success()->send();
                }),
            ...parent::getHeaderActions(),
        ];
    }

    private function mentor(): Mentor
    {
        $record = $this->getRecord();
        assert($record instanceof Mentor);

        return $record;
    }
}
