<?php

namespace App\Filament\Resources\Reviews\Pages;

use App\Filament\Resources\Reviews\CvReviewResource;
use Filament\Resources\Pages\ListRecords;

class ListCvReviews extends ListRecords
{
    protected static string $resource = CvReviewResource::class;
}
