// The weekly leagues of the ranking (ADR 0033): what the screen counts down to.

export type Countdown = { days: number; hours: number; minutes: number }

/** The time left until the week closes (Monday 00:00 in Angola, given by the server), never below zero. */
export function untilClose(endsAt: string, now: Date = new Date()): Countdown {
  const minutes = Math.max(0, Math.floor((new Date(endsAt).getTime() - now.getTime()) / 60_000))
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 }
}

/** The levels of the leagues, as on the server (App\Ranking\Leagues). */
const LOWEST_TIER = 1
const TOP_TIER = 10

type Row = { position: number; points: number }
type League = { size: number; moves: number; tier: number }

/**
 * Where a row falls if the week closed now, as the server closes it: the first `moves` with points go up
 * (not from the top level), the last `moves` go down (not from the lowest).
 */
export function zoneOf({ position, points }: Row, { size, moves, tier }: League): 'up' | 'down' | null {
  if (moves === 0) return null
  if (position <= moves && points > 0 && tier < TOP_TIER) return 'up'
  return position > size - moves && tier > LOWEST_TIER ? 'down' : null
}
