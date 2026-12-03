import type { Career, EducationLevel, MonthRange, Pathway, PathwayStep, Program } from '../data/types'

const RANK: Record<EducationLevel, number> = {
  primario: 1,
  i_ciclo: 2,
  ii_ciclo: 3,
  medio_tecnico: 3,
  licenciatura: 4,
  mestrado: 5,
}

/** True if someone with `current` already has what `required` gives. */
export function satisfies(current: EducationLevel, required: EducationLevel): boolean {
  if (current === required || RANK[current] > RANK[required]) return true
  // The technical track also completes secondary school.
  return required === 'ii_ciclo' && current === 'medio_tecnico'
}

/** Only academic steps can be known as done; training and experience are always ahead. */
export function isStepDone(step: PathwayStep, education: EducationLevel | null): boolean {
  return Boolean(education && step.kind === 'academico' && step.level && satisfies(education, step.level))
}

/** The levels someone can be studying now: what `education` (the last one finished) does not say. */
export const STUDYING_LEVELS = [
  'medio_tecnico',
  'licenciatura',
  'mestrado',
] as const satisfies readonly EducationLevel[]
export const MAX_STUDY_YEAR = 6

/** What the person studies now: the level, the course (as they write it) and the year they are in. */
export type Studying = { level: (typeof STUDYING_LEVELS)[number]; course: string; year: number }

/** True while the person is in the middle of this academic step: they study it now and have not finished it. */
export function isStepInProgress(
  step: PathwayStep,
  education: EducationLevel | null,
  studying: Studying | null | undefined,
): boolean {
  return Boolean(
    studying && step.kind === 'academico' && step.level === studying.level && !isStepDone(step, education),
  )
}

export type Remaining = { steps: PathwayStep[]; months: MonthRange }

/** The months a step still takes: a course already under way loses the years the person has done. */
function monthsLeft(
  step: PathwayStep,
  education: EducationLevel | null,
  studying: Studying | null | undefined,
): MonthRange | null {
  const { months } = step
  if (!months || !studying || !isStepInProgress(step, education, studying)) return months
  const gone = (studying.year - 1) * 12
  return {
    min: Math.max(0, months.min - gone),
    max: months.max === null ? null : Math.max(0, months.max - gone),
  }
}

/**
 * What is left on a path: steps not done yet, except optional ones, which nobody requires. A step the person is
 * studying now still counts as left (it is not finished), but only for the years they have yet to do.
 */
export function remainingSteps(
  pathway: Pathway,
  education: EducationLevel | null,
  studying: Studying | null = null,
): Remaining {
  const steps = pathway.steps.filter((step) => step.need !== 'opcional' && !isStepDone(step, education))
  const months = steps.reduce<MonthRange>(
    (total, step) => {
      const left = monthsLeft(step, education, studying)
      return {
        min: total.min + (left?.min ?? 0),
        max: total.max === null || !left ? total.max : total.max + (left.max ?? left.min),
      }
    },
    { min: 0, max: 0 },
  )
  return { steps, months }
}

/** The pathway that gets this person there soonest. */
export function quickestPathway(
  career: Career,
  education: EducationLevel | null,
  studying: Studying | null = null,
) {
  const options = career.pathways.map((pathway) => ({
    pathway,
    ...remainingSteps(pathway, education, studying),
  }))
  return options.toSorted((a, b) => a.months.min - b.months.min)[0] ?? null
}

// Which kind of step a course of each level fulfils.
const SERVES: Record<Program['level'], (step: PathwayStep) => boolean> = {
  licenciatura: (step) => step.kind === 'academico' && step.level === 'licenciatura',
  medio_tecnico: (step) => step.kind === 'academico' && step.level === 'medio_tecnico',
  formacao_profissional: (step) => step.kind === 'formacao',
  certificacao: (step) => step.kind === 'certificacao',
}

/** The steps of a career's paths that a course of this level fulfils: "Serve o passo X da via Y". */
export function stepsServedBy(
  career: Career,
  level: Program['level'],
): { pathway: Pathway; step: PathwayStep }[] {
  return career.pathways.flatMap((pathway) =>
    pathway.steps.filter(SERVES[level]).map((step) => ({ pathway, step })),
  )
}

export function ageIn(birthYear: number, year = new Date().getFullYear()): number {
  return year - birthYear
}

/** 14–17: no public profile, no salary reports, guardian informed (docs/seguranca.md). */
export function isMinor(birthYear: number, year = new Date().getFullYear()): boolean {
  return ageIn(birthYear, year) < 18
}
