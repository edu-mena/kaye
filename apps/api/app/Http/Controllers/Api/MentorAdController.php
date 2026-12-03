<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\ActsAsMentor;
use App\Http\Controllers\Api\Concerns\WritesAds;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

/**
 * /me/mentor/ads (ADR 0030), behind the `mentor` middleware: what a mentor sells is sold outside Kayé, so they can
 * only announce it here with a link out. A minor never sees it.
 */
class MentorAdController extends Controller
{
    use ActsAsMentor, WritesAds;

    protected static function ownerColumn(): string
    {
        return 'mentor_id';
    }

    protected static function ownerId(Request $request): int
    {
        return self::mentor($request)->id;
    }
}
