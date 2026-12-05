import { describe, expect, it } from 'vitest'
import { activeDays, currentStreak, weekView } from './streak'

describe('currentStreak', () => {
  it('is 0 without activity, or when the last one is older than yesterday', () => {
    expect(currentStreak([], '2026-11-24')).toBe(0)
    expect(currentStreak(['2026-11-20'], '2026-11-24')).toBe(0)
  })

  it('counts the days in a row up to today, or up to yesterday while today is not over', () => {
    expect(currentStreak(['2026-11-22', '2026-11-23', '2026-11-24'], '2026-11-24')).toBe(3)
    expect(currentStreak(['2026-11-22', '2026-11-23'], '2026-11-24')).toBe(2)
  })

  it('forgives one missed day, but not two in a row', () => {
    expect(currentStreak(['2026-11-21', '2026-11-23', '2026-11-24'], '2026-11-24')).toBe(3)
    expect(currentStreak(['2026-11-20', '2026-11-23', '2026-11-24'], '2026-11-24')).toBe(2)
  })

  it('goes across the end of a month and of a year', () => {
    expect(currentStreak(['2026-10-30', '2026-10-31', '2026-11-01'], '2026-11-01')).toBe(3)
    expect(currentStreak(['2026-12-31', '2027-01-01'], '2027-01-01')).toBe(2)
    // 2028 is a leap year.
    expect(currentStreak(['2028-02-28', '2028-02-29', '2028-03-01'], '2028-03-01')).toBe(3)
  })

  it('ignores the order and the repeats of the days', () => {
    expect(currentStreak(['2026-11-24', '2026-11-23', '2026-11-24'], '2026-11-24')).toBe(2)
  })
})

describe('weekView', () => {
  it('is Monday to Sunday, with done, today, rest and future', () => {
    // 2026-11-25 is a Wednesday.
    const week = weekView(['2026-11-23'], '2026-11-25')
    expect(week.map((entry) => entry.day)).toEqual([
      '2026-11-23',
      '2026-11-24',
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
    ])
    expect(week.map((entry) => entry.state)).toEqual([
      'done',
      'rest',
      'today',
      'future',
      'future',
      'future',
      'future',
    ])
  })

  it('shows today as done once something was done, and starts on Monday even on a Sunday', () => {
    const week = weekView(['2026-11-29'], '2026-11-29')
    expect(week[0]?.day).toBe('2026-11-23')
    expect(week[6]).toEqual({ day: '2026-11-29', state: 'done' })
  })
})

describe('activeDays', () => {
  it('is empty for a new copy', () => {
    expect(activeDays({})).toEqual([])
  })

  it('joins the days of everything dated, once each and in order', () => {
    const days = activeDays({
      activity: ['2026-11-30'],
      psychotech: [{ at: '2026-11-20T10:00:00' }],
      accessExams: [{ at: '2026-11-21T10:00:00' }],
      interviews: [{ at: '2026-11-22T10:00:00' }],
      cvReviews: [{ at: '2026-11-23T10:00:00' }],
      simulations: [{ at: '2026-11-24T10:00:00' }],
      history: [{ type: 'saved', at: '2026-11-25T10:00:00' }],
      kursos: {
        economia: { doneOn: [{ day: '2026-11-26' }], exam: [{ at: '2026-11-27T10:00:00' }] },
        // An older copy, from before the days of the topics.
        ingles: {},
      },
      prep: { 'matematica-engenharia': { doneOn: [{ day: '2026-11-28' }], rounds: ['2026-11-29'] } },
      daily: { '2026-11-30': { picked: 0, correct: true } },
      ranked: { '2026-12-01:logica': 30, '2026-12-01:numerico': 20 },
      plan: { lastDoneAt: '2026-12-02' },
    })
    expect(days).toEqual([
      '2026-11-20',
      '2026-11-21',
      '2026-11-22',
      '2026-11-23',
      '2026-11-24',
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
    ])
  })

  it('does not count editing the profile, a plan never ticked or a broken date', () => {
    expect(
      activeDays({
        history: [
          { type: 'profileEdit', at: '2026-11-25T10:00:00' },
          { type: 'visit', at: 'not a date' },
        ],
        plan: {},
      }),
    ).toEqual([])
  })

  it('turns a moment into the local day it happened', () => {
    const moment = new Date(2026, 10, 24, 23, 30).toISOString()
    expect(activeDays({ interviews: [{ at: moment }] })).toEqual(['2026-11-24'])
  })

  it('fills the week with the days done elsewhere, not only today', () => {
    const user = {
      activity: ['2026-11-26'],
      kursos: { economia: { doneOn: [{ day: '2026-11-25' }] } },
      psychotech: [{ at: '2026-11-24T09:00:00' }],
    }
    const done = weekView(activeDays(user), '2026-11-26').filter((entry) => entry.state === 'done')
    expect(done.map((entry) => entry.day)).toEqual(['2026-11-24', '2026-11-25', '2026-11-26'])
    expect(currentStreak(activeDays(user), '2026-11-26')).toBe(3)
  })
})
