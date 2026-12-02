import { api, ApiError } from '../lib/api'

// The mentor's side of the interview reviews (ADR 0030) and what a person gets back. Only the build with accounts
// has them (docs/arquitetura.md, section 6).

/** What the mentor sees of a waiting practice: never a contact, a birth year or a surname. */
export type ReviewItem = {
  id: string
  career: { slug: string | null; name: string | null }
  area: string
  locale: string
  sentAt: string
  firstName: string
  minor: boolean
  answered: number
}

export type ReviewDetail = ReviewItem & {
  answers: { question: string; answer: string; seconds: number }[]
}

export type ReviewInput = { score: number; comment: string }

/** What the person reads about a practice they sent. */
export type InterviewReview = {
  status: 'pending' | 'reviewed'
  review: {
    score: number
    comment: string
    mentor: { name: string; role: string }
    at: string
  } | null
}

const orNull = async <T>(request: Promise<T>, ...statuses: number[]): Promise<T | null> => {
  try {
    return await request
  } catch (error) {
    if (error instanceof ApiError && statuses.includes(error.status)) return null
    throw error
  }
}

/** GET /me/mentor: true for an account the team linked to a published mentor; false for everyone else. */
export async function isMentor(): Promise<boolean> {
  return (await orNull(api<unknown>('/me/mentor'), 401, 403)) !== null
}

/** GET /me/mentor/reviews: the practices waiting for this mentor, oldest first. */
export const listReviews = () => api<ReviewItem[]>('/me/mentor/reviews')

/** GET /me/mentor/reviews/{id}: one practice with its answers (null = taken by someone else or not theirs). */
export const getReview = (id: string) =>
  orNull(api<ReviewDetail>(`/me/mentor/reviews/${encodeURIComponent(id)}`), 404)

/** POST /me/mentor/reviews/{id}: the first review wins (409 when another mentor was first). */
export const sendReview = (id: string, input: ReviewInput) =>
  api<{ id: string }>(`/me/mentor/reviews/${encodeURIComponent(id)}`, {
    method: 'POST',
    body: JSON.stringify(input),
  })

/** GET /interviews/{id}/review: with the id the person got when they sent the practice (null = unknown id). */
export const getInterviewReview = (id: string) =>
  orNull(api<InterviewReview>(`/interviews/${encodeURIComponent(id)}/review`), 404)
