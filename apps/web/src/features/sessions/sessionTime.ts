// The group sessions happen in Angola: their times are always shown, and typed, in Luanda's time (UTC+1, no
// summer time), wherever the phone is.

const ZONE = 'Africa/Luanda'
const OFFSET = '+01:00'
const DAY = 86_400_000

/** "12 dez 2026, 18:00" in the app's language, in Luanda's time. */
export function sessionTime(iso: string, language: string): string {
  return new Date(iso).toLocaleString(language, { dateStyle: 'medium', timeStyle: 'short', timeZone: ZONE })
}

/** The value of an `<input type="datetime-local">` ("2026-12-12T18:00"), read as Luanda's time, in ISO 8601. */
export function luandaIso(local: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return null
  const date = new Date(`${local}:00${OFFSET}`)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

/** What the server takes: from 3 to 90 days ahead. */
export function inSessionWindow(iso: string, now = Date.now()): boolean {
  const at = new Date(iso).getTime()
  return at > now + 3 * DAY && at < now + 90 * DAY
}
