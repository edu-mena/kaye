// Spaced review (ADR 0033): a question answered wrong comes back after 1, 3 and 7 days. Each right answer when it
// is due moves it to the next gap; after the last one it is learnt and leaves the list. A wrong answer starts it
// again at 1 day. The keys name the question (domain/psychotech.ts and domain/accessExams.ts make them).

/** The days until a mistake comes back, one gap per right answer in review. */
export const REVIEW_DAYS = [1, 3, 7] as const

/** The mistakes mixed into the start of a round. */
export const REVIEWS_PER_ROUND = 3

/** The extra points for getting right a mistake that came back. */
export const REVIEW_BONUS = 2

/** At most this many mistakes are kept (the oldest drop first), so the account's copy stays small. */
const MAX_REVIEWS = 300

/** `step`: the gap it waits now (an index of REVIEW_DAYS); `due`: the local day it comes back ("2026-12-05"). */
export type ReviewCard = { step: number; due: string }
export type Reviews = Record<string, ReviewCard>

/** A local day plus some days, as a local day. */
export function addDays(day: string, days: number): string {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, date + days)).toISOString().slice(0, 10)
}

export const isDue = (reviews: Reviews | undefined, key: string, today: string) => {
  const card = reviews?.[key]
  return card !== undefined && card.due <= today
}

/** The schedule after one answer on `today`. A right answer to a question not yet due changes nothing. */
export function afterAnswer(reviews: Reviews, key: string, correct: boolean, today: string): Reviews {
  if (!correct) return capped({ ...reviews, [key]: { step: 0, due: addDays(today, REVIEW_DAYS[0]) } })
  const card = reviews[key]
  if (!card || card.due > today) return reviews
  const { [key]: _learnt, ...rest } = reviews
  const step = card.step + 1
  return step < REVIEW_DAYS.length
    ? { ...rest, [key]: { step, due: addDays(today, REVIEW_DAYS[step]) } }
    : rest
}

/** The keys due on `today` that start with `prefix`, the longest waiting first, at most `max`. */
export function dueKeys(
  reviews: Reviews | undefined,
  today: string,
  prefix: string,
  max = REVIEWS_PER_ROUND,
): string[] {
  return Object.entries(reviews ?? {})
    .filter(([key, card]) => key.startsWith(prefix) && card.due <= today)
    .toSorted(([a, left], [b, right]) => left.due.localeCompare(right.due) || a.localeCompare(b))
    .slice(0, max)
    .map(([key]) => key)
}

/** The points of an answer, with the bonus when it was a mistake that came back and is now right. */
export const withReviewBonus = (points: number, review: boolean | undefined) =>
  review && points > 0 ? points + REVIEW_BONUS : points

function capped(reviews: Reviews): Reviews {
  const entries = Object.entries(reviews)
  if (entries.length <= MAX_REVIEWS) return reviews
  return Object.fromEntries(
    entries.toSorted(([, a], [, b]) => b.due.localeCompare(a.due)).slice(0, MAX_REVIEWS),
  )
}
