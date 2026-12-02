<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Models\Course;
use App\Models\CourseOffer;
use App\Models\Institution;
use App\Models\Revision;
use App\Models\TuitionFee;
use App\Models\User;
use App\Support\ContentEditor;
use App\Support\InvalidProposal;
use App\Support\Revisions;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

/**
 * Institutions propose the length and the fee of their own courses (ADR 0032). A reviewer approves, the fee goes
 * to tuition_fees marked as the institution's, the app says so, and the import leaves it alone.
 */
class InstitutionOfferTest extends TestCase
{
    use RefreshDatabase;

    private Institution $institution;

    private CourseOffer $offer;

    private User $speaker;

    protected function setUp(): void
    {
        parent::setUp();
        $this->institution = Institution::factory()->create(['status' => ContentStatus::Published, 'slug' => 'ispsaude', 'website' => 'https://ispsaude.ao']);
        $this->offer = CourseOffer::factory()->create([
            'institution_id' => $this->institution->id, 'slug' => 'ispsaude--enfermagem--licenciatura',
            'course_id' => Course::factory()->create(['status' => ContentStatus::Published])->id,
            'name' => ['pt' => 'Enfermagem'], 'status' => ContentStatus::Published, 'duration_months' => 48,
        ]);
        $this->speaker = User::factory()->create();
        $this->institution->accounts()->attach($this->speaker->id);
    }

    /**
     * @param  array<string, mixed>  $changes
     * @return TestResponse<\Illuminate\Http\JsonResponse>
     */
    private function propose(array $changes, string $slug = 'ispsaude--enfermagem--licenciatura'): TestResponse
    {
        return $this->actingAs($this->speaker)->postJson("/api/v1/me/institution/offers/{$slug}", ['changes' => $changes]);
    }

    public function test_the_institution_proposes_a_fee_that_a_reviewer_approves_and_the_app_marks(): void
    {
        $this->actingAs($this->speaker)->getJson('/api/v1/me/institution/page')->assertOk()
            ->assertJsonPath('offers.0.name', 'Enfermagem')->assertJsonPath('offers.0.durationMonths', 48)->assertJsonPath('offers.0.fee', null);

        $this->propose(['monthly_fee' => 65000, 'fee_year' => '2026/27', 'duration_months' => 36])->assertCreated();
        $this->assertDatabaseCount('tuition_fees', 0);
        $this->getJson('/api/v1/me/institution/page')
            ->assertJsonPath('proposals.0.offer', 'Enfermagem')->assertJsonPath('proposals.0.status', 'pending');

        app(Revisions::class)->approve(Revision::query()->firstOrFail(), User::factory()->reviewer()->create());

        $fee = TuitionFee::query()->firstOrFail();
        $this->assertSame([65000, '2026/27', 'course', true, 'https://ispsaude.ao'], [$fee->monthly_aoa, $fee->academic_year, $fee->basis, $fee->stated_by_institution, $fee->source['url'] ?? null]);
        $this->assertSame(36, $this->offer->refresh()->duration_months);
        $this->getJson('/api/v1/institutions/ispsaude')->assertOk()
            ->assertJsonPath('offers.0.fee.monthly', 65000)->assertJsonPath('offers.0.fee.statedByInstitution', true);
    }

    public function test_a_new_year_adds_a_fee_and_the_latest_is_shown(): void
    {
        TuitionFee::factory()->create(['institution_id' => $this->institution->id, 'course_offer_id' => $this->offer->id, 'basis' => 'course', 'monthly_aoa' => 50000, 'academic_year' => '2025/26']);

        $this->propose(['monthly_fee' => 58000, 'fee_year' => '2026/27'])->assertCreated();
        app(Revisions::class)->approve(Revision::query()->firstOrFail(), User::factory()->reviewer()->create());

        $this->assertDatabaseCount('tuition_fees', 2);
        $this->getJson('/api/v1/me/institution/page')->assertJsonPath('offers.0.fee', ['monthly' => 58000, 'year' => '2026/27', 'statedByInstitution' => true]);
    }

    public function test_what_the_institution_cannot_propose(): void
    {
        $other = CourseOffer::factory()->create(['status' => ContentStatus::Published, 'slug' => 'outra--direito--licenciatura']);
        $this->propose(['duration_months' => 36], $other->slug)->assertNotFound();
        $this->propose(['monthly_fee' => 65000])->assertUnprocessable()->assertJsonPath('error', 'invalid');
        $this->propose(['monthly_fee' => 65000, 'fee_year' => '2026'])->assertUnprocessable();
        $this->propose(['monthly_fee' => 10, 'fee_year' => '2026/27'])->assertUnprocessable();
        $this->propose(['level' => 'mestrado'])->assertUnprocessable();
        $this->propose(['duration_months' => 48])->assertUnprocessable();
        $this->assertDatabaseCount('revisions', 0);

        $this->actingAs(User::factory()->create())->postJson('/api/v1/me/institution/offers/ispsaude--enfermagem--licenciatura', ['changes' => ['duration_months' => 36]])->assertForbidden();
    }

    public function test_a_fee_from_the_team_is_not_marked_as_the_institutions(): void
    {
        $revision = app(ContentEditor::class)->propose('course_offer', $this->offer->slug, ['monthly_fee' => 70000, 'fee_year' => '2026/27'], 'https://expansao.co.ao/propinas', null, User::factory()->editor()->create());
        app(Revisions::class)->approve($revision, User::factory()->reviewer()->create());

        $this->assertFalse(TuitionFee::query()->firstOrFail()->stated_by_institution);
        $this->getJson('/api/v1/institutions/ispsaude')->assertJsonPath('offers.0.fee.monthly', 70000)
            ->assertJsonMissingPath('offers.0.fee.statedByInstitution');
    }

    public function test_a_fee_without_its_year_is_not_approved(): void
    {
        $revision = app(ContentEditor::class)->propose('course_offer', $this->offer->slug, ['monthly_fee' => 70000], 'https://expansao.co.ao/propinas', null, User::factory()->editor()->create());

        $this->expectException(InvalidProposal::class);
        try {
            app(Revisions::class)->approve($revision, User::factory()->reviewer()->create());
        } finally {
            $this->assertDatabaseCount('tuition_fees', 0);
        }
    }

    public function test_the_import_leaves_a_fee_the_institution_stated(): void
    {
        $this->seed();
        $stated = TuitionFee::query()->where('basis', 'course')->orderBy('id')->firstOrFail();
        $plain = TuitionFee::query()->where('basis', 'course')->whereKeyNot($stated->id)->orderBy('id')->firstOrFail();
        $stated->forceFill(['monthly_aoa' => 123456, 'stated_by_institution' => true])->save();
        $plainBefore = $plain->monthly_aoa;
        $plain->forceFill(['monthly_aoa' => 654321])->save();

        $this->assertSame(0, Artisan::call('kaye:import'));

        $this->assertSame(123456, $stated->refresh()->monthly_aoa);
        $this->assertSame($plainBefore, $plain->refresh()->monthly_aoa);
    }
}
