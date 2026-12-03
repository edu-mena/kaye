<?php

namespace App\Models;

use App\Models\Concerns\SentForReview;
use Database\Factories\CvSubmissionFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * A CV sent to a mentor for review (ADR 0030). The server never keeps the contact or the links: only the first name,
 * the birth year (to know a minor) and the text of the CV, both encrypted. It goes after 12 months (`model:prune`).
 *
 * @property string $public_id
 * @property string $career_slug
 * @property string $career_name
 * @property string $locale
 * @property array<string, mixed> $cv
 * @property string $status
 */
#[Guarded(['id'])]
class CvSubmission extends Model
{
    /** @use HasFactory<CvSubmissionFactory> */
    use HasFactory, SentForReview;

    protected $attributes = ['status' => 'received'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['candidate' => 'encrypted:array', 'cv' => 'encrypted:array', 'reviewed_at' => 'datetime'];
    }

    /**
     * @return HasOne<CvReview, $this>
     */
    public function review(): HasOne
    {
        return $this->hasOne(CvReview::class);
    }
}
