// The streak: days in a row with a useful action. Dates are local days ("2026-11-24"); all the
// arithmetic is on the calendar day at noon UTC, so time zones and summer time never move a day.

const DAY = 86_400_000
const ms = (day: string) => Date.parse(`${day}T12:00:00Z`)
const iso = (time: number) => new Date(time).toISOString().slice(0, 10)

/** The day before (or `count` days before, or after when negative). */
const shiftDay = (day: string, count: number) => iso(ms(day) - count * DAY)

/**
 * Days in a row that end today or yesterday (the day is not over yet), forgiving one missed day:
 * a single gap between two active days does not cut the streak, two in a row do. Missed days are
 * not counted as days of the streak.
 */
export function currentStreak(activity: readonly string[], today: string): number {
  const days = new Set(activity)
  let cursor = days.has(today) ? today : shiftDay(today, 1)
  if (!days.has(cursor)) return 0
  let streak = 1
  // Back one day, or two when exactly one day is missing in between.
  for (;;) {
    const previous = [1, 2].map((back) => shiftDay(cursor, back)).find((day) => days.has(day))
    if (!previous) return streak
    streak += 1
    cursor = previous
  }
}

type Dated = { at: string }

/** What the streak reads from the person's copy: every dated thing they did (state/userStore.ts `UserData`). */
export type StreakSources = {
  activity?: readonly string[]
  history?: readonly (Dated & { type: string })[]
  psychotech?: readonly Dated[]
  accessExams?: readonly Dated[]
  interviews?: readonly Dated[]
  cvReviews?: readonly Dated[]
  simulations?: readonly Dated[]
  kursos?: Readonly<Record<string, { doneOn?: readonly { day: string }[]; exam?: readonly Dated[] }>>
  prep?: Readonly<Record<string, { doneOn: readonly { day: string }[]; rounds: readonly string[] }>>
  daily?: Readonly<Record<string, unknown>>
  ranked?: Readonly<Record<string, number>>
  plan?: { lastDoneAt?: string } | null
}

const DAY_ONLY = /^\d{4}-\d{2}-\d{2}$/

/** The local day of a moment ("2026-11-24T21:30:00.000Z" is the 24th or the 25th, depending on where you are). */
const localDay = (at: string) => {
  if (DAY_ONLY.test(at)) return at
  const time = Date.parse(at)
  return Number.isNaN(time) ? null : new Date(time).toLocaleDateString('sv-SE')
}

/**
 * The days with something useful done, from everything the copy keeps with a date, not only `activity`: days
 * before `activity` existed, and things done on another device (a Kurso topic, a Preparação topic) or by actions
 * that did not record the day, still count. Editing the profile is not studying, so it does not count.
 */
export function activeDays(user: StreakSources): string[] {
  const moments = [
    ...(user.history ?? []).filter((event) => event.type !== 'profileEdit'),
    ...(user.psychotech ?? []),
    ...(user.accessExams ?? []),
    ...(user.interviews ?? []),
    ...(user.cvReviews ?? []),
    ...(user.simulations ?? []),
    ...Object.values(user.kursos ?? {}).flatMap((progress) => progress.exam ?? []),
  ].map((entry) => entry.at)
  const days = [
    ...(user.activity ?? []),
    ...Object.values(user.kursos ?? {}).flatMap((progress) =>
      (progress.doneOn ?? []).map((entry) => entry.day),
    ),
    ...Object.values(user.prep ?? {}).flatMap((progress) => progress.doneOn.map((entry) => entry.day)),
    ...Object.values(user.prep ?? {}).flatMap((progress) => progress.rounds),
    ...Object.keys(user.daily ?? {}),
    // "2026-11-24:logica": the day, then the modality.
    ...Object.keys(user.ranked ?? {}).map((key) => key.slice(0, 10)),
    ...(user.plan?.lastDoneAt ? [user.plan.lastDoneAt] : []),
  ]
  return [
    ...new Set(
      [...days, ...moments].map(localDay).filter((day): day is string => day !== null && DAY_ONLY.test(day)),
    ),
  ].toSorted()
}

export type DayState = 'done' | 'today' | 'rest' | 'future'
export type WeekDay = { day: string; state: DayState }

/**
 * Monday to Sunday of the week of `today`. `done`: something was done; `today`: today, still to do;
 * `rest`: a past day without activity (not a failure: the streak forgives one); `future`.
 */
export function weekView(activity: readonly string[], today: string): WeekDay[] {
  const days = new Set(activity)
  const weekday = (new Date(ms(today)).getUTCDay() + 6) % 7 // Monday = 0
  const monday = shiftDay(today, weekday)
  return Array.from({ length: 7 }, (_, index) => {
    const day = shiftDay(monday, -index)
    const state: DayState = days.has(day) ? 'done' : day === today ? 'today' : day > today ? 'future' : 'rest'
    return { day, state }
  })
}
