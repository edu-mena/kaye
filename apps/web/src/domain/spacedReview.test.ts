import { describe, expect, it } from 'vitest'
import { addDays, afterAnswer, dueKeys, isDue, type Reviews, withReviewBonus } from './spacedReview'

describe('spaced review', () => {
  it('brings a mistake back after 1, 3 and 7 days, then lets it go', () => {
    let reviews: Reviews = afterAnswer({}, 'q', false, '2026-12-04')
    expect(reviews.q).toEqual({ step: 0, due: '2026-12-05' })
    // Right before it is due: nothing moves (a lucky guess in normal play is not a review).
    expect(afterAnswer(reviews, 'q', true, '2026-12-04')).toBe(reviews)

    reviews = afterAnswer(reviews, 'q', true, '2026-12-05')
    expect(reviews.q).toEqual({ step: 1, due: '2026-12-08' })
    reviews = afterAnswer(reviews, 'q', true, '2026-12-08')
    expect(reviews.q).toEqual({ step: 2, due: '2026-12-15' })
    reviews = afterAnswer(reviews, 'q', true, '2026-12-20')
    expect(reviews).toEqual({})
  })

  it('starts again at 1 day when a review is wrong', () => {
    const reviews = afterAnswer({ q: { step: 2, due: '2026-12-15' } }, 'q', false, '2026-12-15')
    expect(reviews.q).toEqual({ step: 0, due: '2026-12-16' })
  })

  it('picks at most three due mistakes of one kind, the longest waiting first', () => {
    const reviews: Reviews = {
      'e:matematica:a': { step: 0, due: '2026-12-03' },
      'e:matematica:b': { step: 1, due: '2026-12-01' },
      'e:matematica:c': { step: 0, due: '2026-12-04' },
      'e:matematica:d': { step: 0, due: '2026-12-02' },
      'e:matematica:later': { step: 0, due: '2026-12-05' },
      'e:portugues:x': { step: 0, due: '2026-12-01' },
    }
    expect(dueKeys(reviews, '2026-12-04', 'e:matematica:')).toEqual([
      'e:matematica:b',
      'e:matematica:d',
      'e:matematica:a',
    ])
    expect(isDue(reviews, 'e:matematica:later', '2026-12-04')).toBe(false)
    expect(dueKeys(undefined, '2026-12-04', 'e:')).toEqual([])
  })

  it('crosses months and years, and gives the bonus only to a right review', () => {
    expect(addDays('2026-12-29', 7)).toBe('2027-01-05')
    expect(withReviewBonus(4, true)).toBe(6)
    expect(withReviewBonus(0, true)).toBe(0)
    expect(withReviewBonus(4, false)).toBe(4)
  })
})
