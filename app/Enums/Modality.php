<?php

namespace App\Enums;

/**
 * The ranking's modalities (ADR 0033). English has no question bank on the server yet, so it stays out until it
 * has one; `General` mixes the banks of the others.
 */
enum Modality: string
{
    case Psychotech = 'psychotech';
    case Math = 'math';
    case Portuguese = 'portuguese';
    case General = 'general';
}
