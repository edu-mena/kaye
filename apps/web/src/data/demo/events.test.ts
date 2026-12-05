import { describe, expect, it } from 'vitest'
import { listCareers } from '../source.demo'
import { EVENTS } from './events'

const date = (id: string) => EVENTS.find((item) => item.id === id)?.date

describe('EVENTS', () => {
  it('have unique ids, https sources and careers that exist', async () => {
    const slugs = new Set((await listCareers()).map((career) => career.slug))
    expect(new Set(EVENTS.map((item) => item.id)).size).toBe(EVENTS.length)
    expect(EVENTS.filter((item) => !item.source?.url.startsWith('https://'))).toEqual([])
    expect(EVENTS.flatMap((item) => item.careers ?? []).filter((slug) => !slugs.has(slug))).toEqual([])
  })

  it('end on or after the day they start', () => {
    const backwards = EVENTS.filter((item) => item.event?.ends && item.event.ends < item.event.starts)
    expect(backwards).toEqual([])
  })

  it('date each event by the day it reached Kayé', () => {
    expect(date('evento-she-moves-2026')).toBe('2026-11-12')
    expect(date('evento-filda-2027')).toBe('2026-12-05')
    const arena = EVENTS.filter((item) => item.source?.label === 'Eventos Arena')
    expect(arena).toHaveLength(8)
    expect(
      arena.every((item) => item.date === '2026-12-05' && item.event?.organizer === 'Eventos Arena'),
    ).toBe(true)
  })
})
