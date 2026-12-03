<?php

namespace App\Filament\Resources\Mentors\Pages;

use App\Filament\Concerns\LinksAccounts;
use App\Filament\Content\Pages\EditContent;
use App\Filament\Resources\Mentors\MentorResource;
use App\Models\Mentor;
use App\Models\User;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * Besides the row, the team links the mentor to their account (ADR 0030): one account per mentor, an adult. The
 * mentor has access only while published.
 */
class EditMentor extends EditContent
{
    use LinksAccounts;

    protected static string $resource = MentorResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ...$this->accountActions('O mentor só tem acesso enquanto estiver publicado.'),
            ...parent::getHeaderActions(),
        ];
    }

    protected function accounts(): BelongsToMany
    {
        return $this->mentor()->accounts();
    }

    protected function maxAccounts(): int
    {
        return 1;
    }

    protected function accountTaken(User $user): bool
    {
        return $user->mentors()->exists();
    }

    protected function accountKind(): string
    {
        return 'mentor';
    }

    private function mentor(): Mentor
    {
        $record = $this->getRecord();
        assert($record instanceof Mentor);

        return $record;
    }
}
