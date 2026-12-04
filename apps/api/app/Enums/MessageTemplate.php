<?php

namespace App\Enums;

/**
 * What a message says (`messages.template`): a notice written in the panel, the weekly digest of the news,
 * or a saved deadline coming up (sent by the scheduler, never by hand).
 */
enum MessageTemplate: string
{
    case Notice = 'notice';
    case Digest = 'digest';
    case Deadline = 'deadline';
    /** A group session the person signed up for: coming up, or cancelled (sent by the scheduler or the panel). */
    case Session = 'session';
    /** The weekly reminder of "O meu plano", when no step was ticked in a week (sent by the scheduler). */
    case Plan = 'plan';
    /** The daily study reminder, at the hour the person chose, when they did not study yet (sent by the scheduler). */
    case Study = 'study';
}
