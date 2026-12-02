<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\WritesAds;
use App\Http\Controllers\Controller;
use App\Models\Institution;
use Illuminate\Http\Request;

/**
 * /me/institution/ads (ADR 0030), behind the `institution` middleware: the institution's ads and a new one.
 */
class InstitutionAdController extends Controller
{
    use WritesAds;

    protected static function ownerColumn(): string
    {
        return 'institution_id';
    }

    protected static function ownerId(Request $request): int
    {
        $institution = MeController::user($request)->institutionProfile();
        abort_unless($institution instanceof Institution, 403);

        return $institution->id;
    }
}
