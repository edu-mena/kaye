<?php

namespace App\Models;

use App\Models\Concerns\BelongsToCourse;
use App\Models\Concerns\BelongsToInstitution;
use App\Models\Concerns\HasContentStatus;
use App\Models\Concerns\LinksToCareers;
use App\Models\Concerns\LogsContentChanges;
use App\Models\Contracts\AppliesOwnFields;
use App\Support\InvalidProposal;
use Database\Factories\CourseOfferFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Spatie\Translatable\HasTranslations;

/**
 * A course at one institution (AcademyOffer). See `course_offers` in docs/base-de-dados.md. Its fee is proposed as
 * two fields of its own, `monthly_fee` and `fee_year` (ADR 0032), which an approval writes to `tuition_fees`.
 */
#[Guarded(['id'])]
class CourseOffer extends Model implements AppliesOwnFields
{
    /** @use HasFactory<CourseOfferFactory> */
    use BelongsToCourse, BelongsToInstitution, HasContentStatus, HasFactory, HasTranslations, LinksToCareers, LogsContentChanges;

    /**
     * Stored as {"pt": …, "en": …, "fr": …}; a missing language falls back to Portuguese.
     *
     * @var list<string>
     */
    public array $translatable = ['name', 'course_name', 'curriculum'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'recognition' => 'array',
            'groups' => 'array',
            'students' => 'integer',
            'graduates' => 'integer',
            'duration_months' => 'integer',
            'schedule' => 'array',
        ];
    }

    /** "2026/27": the academic year a fee is for. */
    public const FEE_YEAR = '/^20\d{2}\/\d{2}$/';

    /**
     * The fee of its most recent academic year.
     *
     * @return HasOne<TuitionFee, $this>
     */
    public function tuitionFee(): HasOne
    {
        return $this->hasOne(TuitionFee::class)->ofMany('academic_year', 'max');
    }

    /**
     * @return Attribute<int<0, max>|null, never>
     */
    protected function monthlyFee(): Attribute
    {
        return Attribute::get(fn (): ?int => $this->tuitionFee?->monthly_aoa);
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function feeYear(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->tuitionFee?->academic_year);
    }

    public function ownFields(): array
    {
        return ['monthly_fee', 'fee_year'];
    }

    /**
     * One fee per academic year: a new year adds a row, the same year corrects it. Marked as the institution's
     * when one of its accounts proposed it.
     */
    public function applyOwnFields(array $values, Revision $revision): void
    {
        $monthly = array_key_exists('monthly_fee', $values) ? $values['monthly_fee'] : $this->monthly_fee;
        $year = array_key_exists('fee_year', $values) ? $values['fee_year'] : $this->fee_year;
        if (! is_int($monthly) || $monthly <= 0) {
            throw new InvalidProposal(['A fee is a whole number of kwanzas; the team removes one in the panel.']);
        }
        if (! is_string($year) || preg_match(self::FEE_YEAR, $year) !== 1) {
            throw new InvalidProposal(['A fee needs its academic year, as 2026/27.']);
        }
        $stated = $revision->author_id !== null && $this->institution?->accounts()->whereKey($revision->author_id)->exists() === true;

        TuitionFee::query()->updateOrCreate(
            ['institution_id' => $this->institution_id, 'course_offer_id' => $this->id, 'academic_year' => $year],
            [
                'monthly_aoa' => $monthly,
                'basis' => 'course',
                'stated_by_institution' => $stated,
                'source' => ['label' => (string) parse_url($revision->source_url, PHP_URL_HOST), 'url' => $revision->source_url],
            ],
        );
        $this->unsetRelation('tuitionFee');
    }
}
