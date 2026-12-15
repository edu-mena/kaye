<?php

use App\Http\Controllers\Api\AccessController;
use App\Http\Controllers\Api\AccessExamController;
use App\Http\Controllers\Api\AdController;
use App\Http\Controllers\Api\AdmissionController;
use App\Http\Controllers\Api\AgentController;
use App\Http\Controllers\Api\AreaCommunityController;
use App\Http\Controllers\Api\AreaController;
use App\Http\Controllers\Api\AssessmentController;
use App\Http\Controllers\Api\ClientErrorController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\ConsentController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\CvExampleController;
use App\Http\Controllers\Api\CvSubmissionController;
use App\Http\Controllers\Api\DailyChallengeController;
use App\Http\Controllers\Api\DatasetController;
use App\Http\Controllers\Api\FeedbackController;
use App\Http\Controllers\Api\FigureController;
use App\Http\Controllers\Api\FreeCourseController;
use App\Http\Controllers\Api\GroupSessionController;
use App\Http\Controllers\Api\IngestJobsController;
use App\Http\Controllers\Api\InstitutionAccountController;
use App\Http\Controllers\Api\InstitutionAdController;
use App\Http\Controllers\Api\InstitutionClaimController;
use App\Http\Controllers\Api\InstitutionController;
use App\Http\Controllers\Api\InstitutionPageController;
use App\Http\Controllers\Api\InternshipController;
use App\Http\Controllers\Api\InterviewController;
use App\Http\Controllers\Api\InterviewQuestionController;
use App\Http\Controllers\Api\InterviewReviewController;
use App\Http\Controllers\Api\KursoAccountController;
use App\Http\Controllers\Api\KursoController;
use App\Http\Controllers\Api\MarketWeekController;
use App\Http\Controllers\Api\MeController;
use App\Http\Controllers\Api\MeDataController;
use App\Http\Controllers\Api\MentorAccountController;
use App\Http\Controllers\Api\MentorAdController;
use App\Http\Controllers\Api\MentorController;
use App\Http\Controllers\Api\MentorCvReviewController;
use App\Http\Controllers\Api\MentorPostController;
use App\Http\Controllers\Api\MentorReviewController;
use App\Http\Controllers\Api\MentorSessionController;
use App\Http\Controllers\Api\MentorSimulationController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\OccupationController;
use App\Http\Controllers\Api\PrepAccountController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\PseudonymController;
use App\Http\Controllers\Api\PublicCardController;
use App\Http\Controllers\Api\PublicMentorPostController;
use App\Http\Controllers\Api\PushSubscriptionController;
use App\Http\Controllers\Api\RankingController;
use App\Http\Controllers\Api\ReviewReportController;
use App\Http\Controllers\Api\ScholarshipController;
use App\Http\Controllers\Api\SimulationController;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\StudyHourController;
use App\Http\Controllers\Api\SupportProgramController;
use App\Http\Controllers\Api\SurveyController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\VideoStoryController;
use App\Http\Controllers\Api\WaitlistController;
use App\Http\Controllers\Auth\GoogleTokenController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\HealthController;
use App\Http\Middleware\TouchLastSeen;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

// Everything here is served under /api/v1 (see bootstrap/app.php). The public reads: docs/arquitetura.md, section 6.

// Public: only whether it works. With HEALTH_TOKEN: every check (docs/observabilidade.md).
Route::get('/health', HealthController::class);

// Public: whether the Plus is being charged, so the Android app knows without a new version (ADR 0036).
Route::get('/access', AccessController::class);

Route::get('/areas', [AreaController::class, 'index']);
Route::get('/areas/{area}/community', [AreaCommunityController::class, 'show']);
Route::get('/career-groups', [AreaController::class, 'groups']);

Route::get('/occupations', [OccupationController::class, 'index']);
Route::get('/occupations/{slug}', [OccupationController::class, 'show']);
Route::get('/occupations/{slug}/cv-examples', [CvExampleController::class, 'index']);
Route::get('/occupations/{slug}/testimonials', [TestimonialController::class, 'index']);
Route::get('/cv-examples', [CvExampleController::class, 'index']);
Route::get('/testimonials', [TestimonialController::class, 'index']);
Route::get('/skills', [SkillController::class, 'index']);
Route::get('/support-programs', [SupportProgramController::class, 'index']);
Route::get('/programs', [ProgramController::class, 'index']);

Route::get('/institutions', [InstitutionController::class, 'index']);
Route::get('/institutions/{slug}', [InstitutionController::class, 'show']);
Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/{slug}', [CourseController::class, 'show']);
Route::get('/companies', [CompanyController::class, 'index']);
Route::get('/companies/{slug}', [CompanyController::class, 'show']);

Route::get('/market/jobs', [DatasetController::class, 'show'])->defaults('dataset', 'jobs');
Route::get('/market/education', [DatasetController::class, 'show'])->defaults('dataset', 'education');
Route::get('/market/employment', [DatasetController::class, 'show'])->defaults('dataset', 'employment');
// The last 7 days, counted live from the scrapers' facts (never a post).
Route::get('/market/week', [MarketWeekController::class, 'show']);
Route::get('/psychotech', [DatasetController::class, 'show'])->defaults('dataset', 'psychotech');
Route::get('/provinces', [DatasetController::class, 'show'])->defaults('dataset', 'provinces');

Route::get('/news', [NewsController::class, 'index']);
Route::get('/comments', [CommentController::class, 'index']);
Route::get('/scholarships', [ScholarshipController::class, 'index']);
Route::get('/internships', [InternshipController::class, 'index']);
Route::get('/free-courses', [FreeCourseController::class, 'index']);
Route::get('/admissions', [AdmissionController::class, 'index']);
Route::get('/figures', [FigureController::class, 'index']);

Route::get('/assessment', [AssessmentController::class, 'index']);
Route::get('/access-exams', [AccessExamController::class, 'index']);
Route::get('/interview-questions', [InterviewQuestionController::class, 'index']);
Route::get('/mentors', [MentorController::class, 'index']);
Route::get('/mentor-posts', [PublicMentorPostController::class, 'index']);
Route::get('/group-sessions', [GroupSessionController::class, 'index']);
Route::get('/ads', [AdController::class, 'index']);
Route::get('/agents', [AgentController::class, 'index']);
Route::get('/simulations', [SimulationController::class, 'index']);
Route::get('/occupations/{slug}/simulations', [SimulationController::class, 'index']);
Route::get('/video-stories', [VideoStoryController::class, 'index']);

Route::get('/kursos', [KursoController::class, 'index']);
Route::get('/kursos/{slug}/units/{unit}', [KursoController::class, 'unit']);
Route::get('/kursos/{slug}/exam', [KursoController::class, 'exam']);

// Writes without an account, moved from the Vercel functions with the same answers (docs/arquitetura.md, 6).
// Each has its own hourly limit per IP (docs/seguranca.md), on top of the general one.
Route::post('/waitlist', [WaitlistController::class, 'store'])->middleware('throttle:waitlist');
Route::get('/waitlist/export', [WaitlistController::class, 'export'])->middleware('throttle:secret');
// The scrapers' facts, with INGEST_TOKEN (docs/arquitetura.md, 5.2).
Route::post('/ingest/jobs', [IngestJobsController::class, 'store'])->middleware('throttle:secret');
Route::post('/feedback', [FeedbackController::class, 'store'])->middleware('throttle:feedback');
// The web app's errors, on to Sentry without personal data (docs/observabilidade.md).
Route::post('/client-errors', [ClientErrorController::class, 'store'])->middleware('throttle:client-errors');
Route::post('/interviews', [InterviewController::class, 'store'])->middleware('throttle:interviews');
Route::get('/interviews/{id}/review', [InterviewReviewController::class, 'show'])->middleware('throttle:secret');
Route::post('/interviews/{id}/review/report', [ReviewReportController::class, 'interview'])->middleware('throttle:review-reports');
Route::post('/cv-reviews', [CvSubmissionController::class, 'store'])->middleware('throttle:cv-reviews');
Route::get('/cv-reviews/{id}', [CvSubmissionController::class, 'show'])->middleware('throttle:secret');
Route::post('/cv-reviews/{id}/report', [ReviewReportController::class, 'cv'])->middleware('throttle:review-reports');
Route::post('/public-cards', [PublicCardController::class, 'store'])->middleware('throttle:public-cards');
Route::get('/public-cards/{slug}', [PublicCardController::class, 'show']);

// The public VAPID key for Web Push (null while push is off).
Route::get('/push/key', [PushSubscriptionController::class, 'key']);
Route::put('/public-cards/{slug}', [PublicCardController::class, 'update'])->middleware('throttle:public-cards');
Route::delete('/public-cards/{slug}', [PublicCardController::class, 'destroy'])->middleware('throttle:secret');

// Accounts (docs/arquitetura.md, 5.1 and 6). These routes, and only these, start the web session:
// the public reads above stay without cookies, so they can be cached.
Route::middleware(EnsureFrontendRequestsAreStateful::class)->group(function (): void {
    Route::post('/auth/google', GoogleTokenController::class)->middleware('throttle:login');

    // TouchLastSeen: the day the person used the app, for the active counts on the dashboard.
    Route::middleware(['auth:sanctum', TouchLastSeen::class])->group(function (): void {
        Route::post('/auth/logout', LogoutController::class);
        Route::get('/me', [MeController::class, 'show']);
        Route::get('/me/sessions', [GroupSessionController::class, 'mine']);
        Route::get('/me/institution-claims', [InstitutionClaimController::class, 'mine']);
        Route::post('/institutions/{slug}/claims', [InstitutionClaimController::class, 'store'])->middleware('throttle:comments');
        Route::post('/group-sessions/{id}/registration', [GroupSessionController::class, 'register'])->whereNumber('id')->middleware('throttle:comments');
        Route::delete('/group-sessions/{id}/registration', [GroupSessionController::class, 'unregister'])->whereNumber('id');
        Route::middleware('institution')->group(function (): void {
            Route::get('/me/institution', [InstitutionAccountController::class, 'show']);
            Route::get('/me/institution/page', [InstitutionPageController::class, 'show']);
            Route::post('/me/institution/page', [InstitutionPageController::class, 'store'])->middleware('throttle:comments');
            Route::post('/me/institution/offers/{slug}', [InstitutionPageController::class, 'offer'])->middleware('throttle:comments');
            Route::get('/me/institution/ads', [InstitutionAdController::class, 'index']);
            Route::post('/me/institution/ads', [InstitutionAdController::class, 'store'])->middleware('throttle:comments');
        });
        Route::middleware('mentor')->group(function (): void {
            Route::get('/me/mentor', [MentorAccountController::class, 'show']);
            Route::get('/me/mentor/reviews', [MentorReviewController::class, 'index']);
            Route::get('/me/mentor/reviews/{id}', [MentorReviewController::class, 'show']);
            Route::post('/me/mentor/reviews/{id}', [MentorReviewController::class, 'store'])->middleware('throttle:comments');
            Route::get('/me/mentor/ads', [MentorAdController::class, 'index']);
            Route::post('/me/mentor/ads', [MentorAdController::class, 'store'])->middleware('throttle:comments');
            Route::get('/me/mentor/sessions', [MentorSessionController::class, 'index']);
            Route::post('/me/mentor/sessions', [MentorSessionController::class, 'store'])->middleware('throttle:comments');
            Route::get('/me/mentor/posts', [MentorPostController::class, 'index']);
            Route::post('/me/mentor/posts', [MentorPostController::class, 'store'])->middleware('throttle:comments');
            Route::get('/me/mentor/simulations', [MentorSimulationController::class, 'index']);
            Route::post('/me/mentor/simulations', [MentorSimulationController::class, 'store'])->middleware('throttle:comments');
            Route::get('/me/mentor/cv-reviews', [MentorCvReviewController::class, 'index']);
            Route::get('/me/mentor/cv-reviews/{id}', [MentorCvReviewController::class, 'show']);
            Route::post('/me/mentor/cv-reviews/{id}', [MentorCvReviewController::class, 'store'])->middleware('throttle:comments');
        });
        Route::post('/comments', [CommentController::class, 'store'])->middleware('throttle:comments');
        Route::post('/comments/{comment}/report', [CommentController::class, 'report'])->middleware('throttle:comments');
        Route::delete('/comments/{comment}', [CommentController::class, 'destroy']);
        Route::get('/me/comments', [CommentController::class, 'mine']);
        Route::post('/comments/{comment}/block', [CommentController::class, 'block'])->middleware('throttle:comments');
        Route::get('/me/blocks', [CommentController::class, 'blocks']);
        Route::delete('/me/blocks/{block}', [CommentController::class, 'unblock'])->whereNumber('block');
        Route::delete('/me', [MeController::class, 'destroy']);
        Route::get('/me/export', [MeController::class, 'export']);
        Route::get('/me/data', [MeDataController::class, 'show']);
        Route::put('/me/data', [MeDataController::class, 'update']);
        Route::post('/me/data/merge', [MeDataController::class, 'merge']);
        Route::get('/me/consents', [ConsentController::class, 'index']);
        Route::post('/me/consents', [ConsentController::class, 'store']);
        Route::delete('/me/consents/{kind}', [ConsentController::class, 'destroy']);
        Route::post('/me/push-subscriptions', [PushSubscriptionController::class, 'store']);
        Route::delete('/me/push-subscriptions', [PushSubscriptionController::class, 'destroy']);
        Route::get('/me/communities/{area}', [AreaCommunityController::class, 'mine']);
        Route::put('/me/communities/{area}', [AreaCommunityController::class, 'update']);
        Route::get('/kursos/progress', [KursoAccountController::class, 'progress']);
        Route::post('/kursos/{course}/topics/{topic}/complete', [KursoAccountController::class, 'complete']);
        Route::get('/kursos/{course}/certificate', [KursoAccountController::class, 'certificate']);
        // The Preparação (ADR 0033): topics finished, one a day without Plus, apart from the Kursos.
        Route::get('/preparacao/progress', [PrepAccountController::class, 'progress']);
        Route::post('/preparacao/{subject}/topics/{topic}/complete', [PrepAccountController::class, 'complete']);
        // The ranking (ADR 0033): only the daily challenge, graded here, gives points.
        Route::put('/me/study-hour', [StudyHourController::class, 'update'])->middleware('throttle:comments');
        Route::put('/me/pseudonym', [PseudonymController::class, 'update'])->middleware('throttle:comments');
        Route::get('/me/surveys/{survey}', [SurveyController::class, 'show']);
        Route::post('/me/surveys/{survey}', [SurveyController::class, 'store'])->middleware('throttle:comments');
        Route::get('/challenges/{modality}', [DailyChallengeController::class, 'show']);
        Route::post('/challenges/{modality}/answers', [DailyChallengeController::class, 'answer'])->middleware('throttle:comments');
        Route::get('/ranking/{modality}', [RankingController::class, 'show']);
        Route::post('/kursos/{course}/answers', [KursoAccountController::class, 'answer'])->middleware('throttle:kurso-answers');
    });
});
