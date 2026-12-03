// A working day a mentor writes in the app (ADR 0030): the draft as the form edits it, the checks the server makes
// (POST /me/mentor/simulations) said before sending, and the body it takes. The ids are the server's.

/** `uid` only keys the lists on the screen; it is never sent. */
export type DraftOption = { uid: string; text: string; result: string; why: string }
export type DraftMoment = {
  uid: string
  time: string
  title: string
  text: string
  /** Null: this moment has no decision. */
  decision: { question: string; options: DraftOption[] } | null
}
export type StepKind = 'course' | 'academy' | 'internship'
export type SimulationDraft = {
  career: string
  title: string
  intro: string
  minutes: string
  moments: DraftMoment[]
  asks: { uid: string; text: string }[]
  next: { uid: string; kind: StepKind; text: string }[]
}

export const LIMITS = {
  moments: { min: 5, max: 8 },
  options: { min: 2, max: 4 },
  asks: { min: 2, max: 8 },
  next: { min: 1, max: 3 },
  minutes: { min: 3, max: 30 },
  title: { min: 5, max: 120 },
  intro: { min: 20, max: 600 },
  momentTitle: 80,
  momentText: { min: 20, max: 900 },
  question: 300,
  optionText: 200,
  optionResult: 500,
  ask: 200,
  step: 300,
} as const

let last = 0
/** A key for a new line of a list, new across reloads too (a draft kept on the device brings its own). */
export const newUid = () => `d${Date.now().toString(36)}${++last}`

const emptyOption = (): DraftOption => ({ uid: newUid(), text: '', result: '', why: '' })

export const emptyMoment = (): DraftMoment => ({
  uid: newUid(),
  time: '',
  title: '',
  text: '',
  decision: null,
})

export const emptyDecision = () => ({
  question: '',
  options: Array.from({ length: LIMITS.options.min }, emptyOption),
})

export { emptyOption }

export function emptyDraft(career = ''): SimulationDraft {
  return {
    career,
    title: '',
    intro: '',
    minutes: '10',
    moments: Array.from({ length: LIMITS.moments.min }, emptyMoment),
    asks: Array.from({ length: LIMITS.asks.min }, () => ({ uid: newUid(), text: '' })),
    next: [{ uid: newUid(), kind: 'course', text: '' }],
  }
}

/** What still keeps the draft from being sent, as message keys with where they are (moment numbers from 1). */
export type DraftProblem =
  | { key: 'career' | 'title' | 'intro' | 'minutes' | 'asks' | 'next' }
  | { key: 'momentTime' | 'momentTitle' | 'momentText' | 'decision'; moment: number }

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const filled = (text: string, min = 1, max = Infinity) => {
  const length = text.trim().length
  return length >= min && length <= max
}

export function draftProblems(draft: SimulationDraft): DraftProblem[] {
  const problems: DraftProblem[] = []
  const minutes = Number(draft.minutes)
  if (!draft.career) problems.push({ key: 'career' })
  if (!filled(draft.title, LIMITS.title.min, LIMITS.title.max)) problems.push({ key: 'title' })
  if (!filled(draft.intro, LIMITS.intro.min, LIMITS.intro.max)) problems.push({ key: 'intro' })
  if (!Number.isInteger(minutes) || minutes < LIMITS.minutes.min || minutes > LIMITS.minutes.max) {
    problems.push({ key: 'minutes' })
  }
  draft.moments.forEach((moment, index) => {
    const at = index + 1
    if (!TIME.test(moment.time.trim())) problems.push({ key: 'momentTime', moment: at })
    if (!filled(moment.title, 1, LIMITS.momentTitle)) problems.push({ key: 'momentTitle', moment: at })
    if (!filled(moment.text, LIMITS.momentText.min, LIMITS.momentText.max)) {
      problems.push({ key: 'momentText', moment: at })
    }
    const decision = moment.decision
    if (
      decision &&
      (!filled(decision.question, 1, LIMITS.question) ||
        decision.options.some(
          (option) =>
            !filled(option.text, 1, LIMITS.optionText) ||
            !filled(option.result, 1, LIMITS.optionResult) ||
            !filled(option.why, 1, LIMITS.optionResult),
        ))
    ) {
      problems.push({ key: 'decision', moment: at })
    }
  })
  const asks = draft.asks.filter((ask) => ask.text.trim())
  if (asks.length < LIMITS.asks.min || asks.some((ask) => !filled(ask.text, 1, LIMITS.ask))) {
    problems.push({ key: 'asks' })
  }
  const next = draft.next.filter((step) => step.text.trim())
  if (next.length < LIMITS.next.min || next.some((step) => !filled(step.text, 1, LIMITS.step))) {
    problems.push({ key: 'next' })
  }
  return problems
}

/** The body of POST /me/mentor/simulations: trimmed, without the empty lines of the lists. */
export function toProposal(draft: SimulationDraft) {
  return {
    career: draft.career,
    title: draft.title.trim(),
    intro: draft.intro.trim(),
    minutes: Number(draft.minutes),
    moments: draft.moments.map((moment) => ({
      time: moment.time.trim(),
      title: moment.title.trim(),
      text: moment.text.trim(),
      ...(moment.decision
        ? {
            decision: {
              question: moment.decision.question.trim(),
              options: moment.decision.options.map((option) => ({
                text: option.text.trim(),
                result: option.result.trim(),
                why: option.why.trim(),
              })),
            },
          }
        : {}),
    })),
    asks: draft.asks.map((ask) => ask.text.trim()).filter(Boolean),
    next: draft.next.map((step) => ({ kind: step.kind, text: step.text.trim() })).filter((step) => step.text),
  }
}

export type SimulationProposalBody = ReturnType<typeof toProposal>

/** Where the draft waits on this device, so a long form is never lost (`localStorage`). */
const DRAFT_KEY = 'kaye.simulationDraft.v1'

const isText = (value: unknown): value is string => typeof value === 'string'
const isList = (value: unknown): value is unknown[] => Array.isArray(value)

/** Nothing typed yet: a fresh form is not worth keeping. */
export function isBlank(draft: SimulationDraft): boolean {
  const texts = [
    draft.title,
    draft.intro,
    ...draft.moments.flatMap((moment) => [
      moment.time,
      moment.title,
      moment.text,
      moment.decision?.question ?? '',
      ...(moment.decision?.options.flatMap((option) => [option.text, option.result, option.why]) ?? []),
    ]),
    ...draft.asks.map((ask) => ask.text),
    ...draft.next.map((step) => step.text),
  ]
  return texts.every((text) => !text.trim())
}

/** Keeps the draft on the device; a blank one is forgotten instead. Storage can be off: then it is not kept. */
export function saveDraft(draft: SimulationDraft): void {
  try {
    if (isBlank(draft)) localStorage.removeItem(DRAFT_KEY)
    else localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch {
    // Private mode or full storage: the form still works, it just is not kept.
  }
}

/** The draft kept on this device, or null when there is none or it is not one (an old or broken copy). */
export function loadDraft(): SimulationDraft | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null')
    if (typeof value !== 'object' || value === null) return null
    const draft = value as Record<string, unknown>
    const fine =
      [draft.career, draft.title, draft.intro, draft.minutes].every(isText) &&
      isList(draft.moments) &&
      isList(draft.asks) &&
      isList(draft.next)
    return fine ? (value as SimulationDraft) : null
  } catch {
    return null
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    // Nothing kept, nothing to clear.
  }
}
