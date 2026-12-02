<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Institution;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * GET /me/institution: the institution the account speaks for (ADR 0030), so the app shows its area. Behind the
 * `institution` middleware.
 */
class InstitutionAccountController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $institution = MeController::user($request)->institutionProfile();
        abort_unless($institution instanceof Institution, 403);

        return Submission::json(['id' => $institution->slug, 'name' => $institution->name, 'type' => $institution->getAttribute('type')]);
    }
}
