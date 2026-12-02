<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MentorResource;
use App\Models\Mentor;
use App\Support\Catalog;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * GET /me/mentor: the mentor profile of the signed-in account (ADR 0030). Behind the `mentor` middleware.
 */
class MentorAccountController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $mentor = MeController::user($request)->mentorProfile();
        abort_unless($mentor instanceof Mentor, 403);

        return Submission::json(
            (new MentorResource($mentor->load(Catalog::links())))->resolve($request),
        );
    }
}
