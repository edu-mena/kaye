<?php

namespace App\Filament\Resources\MentorPosts\Pages;

use App\Filament\Resources\MentorPosts\MentorPostResource;
use Filament\Resources\Pages\ListRecords;

class ListMentorPosts extends ListRecords
{
    protected static string $resource = MentorPostResource::class;
}
