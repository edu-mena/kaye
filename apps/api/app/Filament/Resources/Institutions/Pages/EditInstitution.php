<?php

namespace App\Filament\Resources\Institutions\Pages;

use App\Filament\Concerns\LinksAccounts;
use App\Filament\Content\Pages\EditContent;
use App\Filament\Resources\Institutions\InstitutionResource;
use App\Models\Institution;
use App\Models\User;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * Besides the row, the team links the accounts that speak for a real institution (ADR 0030): a few people, adults.
 * They announce offers with a link to the institution's site, which the team reads before they go out.
 */
class EditInstitution extends EditContent
{
    use LinksAccounts;

    protected static string $resource = InstitutionResource::class;

    /** A few people of the institution, not a whole department. */
    public const MAX_ACCOUNTS = 3;

    protected function getHeaderActions(): array
    {
        return [
            ...($this->institution()->getAttribute('example') ? [] : $this->accountActions('Só instituições reais e publicadas têm acesso.')),
            ...parent::getHeaderActions(),
        ];
    }

    protected function accounts(): BelongsToMany
    {
        return $this->institution()->accounts();
    }

    protected function maxAccounts(): int
    {
        return self::MAX_ACCOUNTS;
    }

    protected function accountTaken(User $user): bool
    {
        return $user->institutions()->exists();
    }

    protected function accountKind(): string
    {
        return 'institution';
    }

    private function institution(): Institution
    {
        $record = $this->getRecord();
        assert($record instanceof Institution);

        return $record;
    }
}
