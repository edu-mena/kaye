<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Config;

/**
 * GET /access (public): whether Kayé Plus is being charged. The Android app asks, so turning the charge on never needs a
 * new version in the store (ADR 0036). What a person has is in `GET /me`.
 */
class AccessController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json(['charging' => Config::boolean('kaye.plus.charging')]);
    }
}
