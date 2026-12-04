import { useParams } from 'react-router'
import { findSubject } from '../../data/prep'
import type { Subject } from '../../data/prep/types'
import { canStartTopic, dailyLimit } from '../../domain/dailyTopic'
import { todayIso } from '../../domain/scholarships'
import { usePlus } from '../../lib/plan'
import { EMPTY_PREP, useUser, type PrepProgress } from '../../state/userStore'

/** The subject of the address (`/preparacao/:cadeira`) and the person's progress in it. */
export function useSubject(): { subject: Subject | undefined; progress: PrepProgress } {
  const { cadeira } = useParams()
  const subject = findSubject(cadeira)
  const { prep } = useUser()
  return { subject, progress: { ...EMPTY_PREP, ...(subject && prep?.[subject.id]) } }
}

/**
 * The daily-topic rule of the Preparação (ADR 0033): with the Plus charged and no Plus, one topic finished a day in
 * the Preparação, counted apart from the Kursos'. Minors keep the limit, without the promotion.
 */
export function usePrepGate() {
  const { prep } = useUser()
  const { enabled, isPlus, promotable } = usePlus()
  const limit = dailyLimit(enabled, isPlus)
  const completions = Object.values(prep ?? {}).flatMap((progress) => progress.doneOn)
  return {
    limited: Number.isFinite(limit),
    open: canStartTopic(completions, todayIso(), limit),
    promotable,
  }
}

/** The topic is closed today: the rule is on, today's topic is done and this one was never finished. */
export const isPrepLocked = (
  gate: { limited: boolean; open: boolean },
  topic: string,
  progress: PrepProgress,
) => gate.limited && !gate.open && progress.scores[topic] === undefined

export const subjectHref = (subject: Subject) => `/preparacao/${subject.id}`
