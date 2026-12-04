<?php

namespace App\Ranking;

use RuntimeException;

/** The person already did this modality's challenge today: one attempt per modality per day. */
class AlreadyAttempted extends RuntimeException {}
