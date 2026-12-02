import { describe, expect, it } from 'vitest'
import { inSessionWindow, luandaIso, sessionTime } from './sessionTime'

const DAY = 86_400_000

describe('sessionTime', () => {
  it('reads what was typed as Luanda’s time, whatever the phone’s zone', () => {
    expect(luandaIso('2026-12-12T18:00')).toBe('2026-12-12T17:00:00.000Z')
    expect(luandaIso('')).toBeNull()
    expect(luandaIso('2026-12-12 18:00')).toBeNull()
    expect(luandaIso('2026-13-45T18:00')).toBeNull()
  })

  it('shows the time in Luanda', () => {
    expect(sessionTime('2026-12-12T17:00:00Z', 'pt')).toContain('18:00')
  })

  it('takes from 3 to 90 days ahead, as the server', () => {
    const now = Date.parse('2026-12-02T10:00:00Z')
    expect(inSessionWindow(new Date(now + 2 * DAY).toISOString(), now)).toBe(false)
    expect(inSessionWindow(new Date(now + 4 * DAY).toISOString(), now)).toBe(true)
    expect(inSessionWindow(new Date(now + 91 * DAY).toISOString(), now)).toBe(false)
  })
})
