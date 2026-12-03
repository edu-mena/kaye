<?php

namespace App\Models\Contracts;

use App\Models\Revision;
use App\Support\InvalidProposal;

/**
 * A catalogue row with proposable fields that are not its own columns (a course offer's fee, ADR 0032): the
 * approval leaves them out of the row and hands them to the row once it is saved.
 */
interface AppliesOwnFields
{
    /**
     * @return list<string>
     */
    public function ownFields(): array;

    /**
     * @param  array<string, mixed>  $values  the approved values of ownFields()
     *
     * @throws InvalidProposal
     */
    public function applyOwnFields(array $values, Revision $revision): void;
}
