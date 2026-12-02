import type { SimulationProposalBody } from '../domain/simulationDraft'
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

/** What the app needs of the mentor's own profile: the professions they can review and write for. */
export type MentorProfile = { name: string; careers: string[] }

/** GET /me/mentor: the profile of an account the team linked to a published mentor; null for everyone else. */
export const getMentorProfile = () => orNull(api<MentorProfile>('/me/mentor'), 401, 403)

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

/** A CV waiting for a mentor: the same as a practice, with the profession and no answers. */
export type CvItem = {
  id: string
  career: { slug: string; name: string }
  locale: string
  sentAt: string
  firstName: string
  minor: boolean
}

/** The text of the CV the mentor reads (the server never kept a contact or links). */
export type CvText = {
  headline: string
  summary: string
  experience: CvEntryText[]
  education: CvEntryText[]
  projects: CvEntryText[]
  certifications: CvEntryText[]
  skills: string[]
  languages: string[]
}
export type CvEntryText = { title: string; place: string; period: string; description: string }
export type CvDetail = CvItem & { cv: CvText }

export type CvSubmission = {
  career: { slug: string; name: string }
  locale: string
  candidate: { birthYear: number; guardianInformed: boolean }
  /** What the person typed; the server keeps only the text of the CV and the first name. */
  cv: Record<string, unknown>
}

/** POST /cv-reviews: the CV goes to the mentors of a profession; only the id comes back. */
export const sendCv = (submission: CvSubmission) =>
  api<{ id: string }>('/cv-reviews', { method: 'POST', body: JSON.stringify(submission) })

/** GET /cv-reviews/{id}: the review of a CV the person sent (null = unknown id). */
export const getCvReview = (id: string) =>
  orNull(api<InterviewReview>(`/cv-reviews/${encodeURIComponent(id)}`), 404)

/** GET /me/mentor/cv-reviews: the CVs waiting for this mentor, oldest first. */
export const listCvReviews = () => api<CvItem[]>('/me/mentor/cv-reviews')

/** GET /me/mentor/cv-reviews/{id} (null = taken by someone else or not theirs). */
export const getCvDetail = (id: string) =>
  orNull(api<CvDetail>(`/me/mentor/cv-reviews/${encodeURIComponent(id)}`), 404)

/** POST /me/mentor/cv-reviews/{id}: the first review wins (409 when another mentor was first). */
export const sendCvReview = (id: string, input: ReviewInput) =>
  api<{ id: string }>(`/me/mentor/cv-reviews/${encodeURIComponent(id)}`, {
    method: 'POST',
    body: JSON.stringify(input),
  })

/** What a mentor sent to the team (a post or a proposal of a simulation), and what the team answered. */
export type MentorWorkItem = {
  id: number
  career: string
  title: string
  status: 'received' | 'accepted' | 'published' | 'refused'
  note: string | null
  sentAt: string
}

/** A working day the mentor proposed, and what the team answered. */
export type SimulationProposalItem = MentorWorkItem & { status: 'received' | 'accepted' | 'refused' }

/** GET /me/mentor/simulations: the mentor's proposals, newest first. */
export const listSimulationProposals = () => api<SimulationProposalItem[]>('/me/mentor/simulations')

/** POST /me/mentor/simulations: 422 when the filter refuses it, 409 with three already waiting. */
export const sendSimulationProposal = (body: SimulationProposalBody) =>
  api<{ id: number }>('/me/mentor/simulations', { method: 'POST', body: JSON.stringify(body) })

/** A post the mentor sent, and what the team answered. */
export type MentorPostItem = MentorWorkItem & { status: 'received' | 'published' | 'refused' }

/** GET /me/mentor/posts: the mentor's posts, newest first. */
export const listMyPosts = () => api<MentorPostItem[]>('/me/mentor/posts')

/** POST /me/mentor/posts: 422 when the filter refuses it, 409 with three already waiting. */
export const sendMentorPost = (body: { career: string; title: string; body: string }) =>
  api<{ id: number }>('/me/mentor/posts', { method: 'POST', body: JSON.stringify(body) })

/** A post the team published, as the career page shows it. */
export type PublishedPost = {
  id: number
  career: string
  title: string
  body: string
  mentor: { id?: string; name?: string; role?: string; company?: string }
  publishedAt: string
}
