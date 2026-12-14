import { api, ApiError } from '../lib/api'

// The account on the Laravel API (docs/arquitetura.md, 5.1 and 6). Only the build the Laravel serves
// (VITE_DATA_SOURCE=api) has accounts; the demo site keeps everything on the device.

export const ACCOUNTS = import.meta.env.VITE_DATA_SOURCE === 'api'

/** Where the web login starts; Google sends the person back to `next` with the session cookie. */
export function signInUrl(next = '/'): string {
  return `/auth/google/redirect?next=${encodeURIComponent(next)}`
}

/** "Os meus dados" from the server: a JSON file, downloaded with the session cookie (the website). */
export const EXPORT_URL = '/api/v1/me/export'

/** The same file for the Android app, which has no cookie to download it with. */
export const getExport = () => api<unknown>('/me/export')

/** Android: Google's ID token in, the app's token out (ADR 0003). */
export const signInWithIdToken = (idToken: string) =>
  api<{ token: string; expiresAt: string }>('/auth/google', {
    method: 'POST',
    ...json({ id_token: idToken, device_name: 'android' }),
  })

export type Me = {
  id: number
  name: string
  email: string
  avatarUrl: string | null
  birthYear: number | null
  /** The public name in the ranking (ADR 0033): always null for a minor. */
  pseudonym: string | null
  /** The hour (Angola, 7 to 21) of the daily study reminder (ADR 0033); null: no reminder. */
  studyHour: number | null
  /** Under 18, or no birth year: no ranking and no pseudonym. */
  minor: boolean
  consents: string[]
  /** Kayé Plus on this account, and until when; never for a minor. */
  plus?: { active: boolean; until: string | null }
  /** The Plus is being charged: only then is anything closed in the app (ADR 0036). */
  charging?: boolean
}

/** The account's copy of the data and its version; `data` is null before the first write. */
export type Remote<T> = { version: number; data: T | null }

export type ConsentKind = 'terms' | 'privacy' | 'guardian_informed' | 'community_count' | NoticeConsent

/** The notices, one consent per channel and purpose: service (saved deadlines) or marketing (the news). */
export type NoticeConsent = 'email_service' | 'email_marketing' | 'push_service' | 'push_marketing'

const json = (body: unknown): RequestInit => ({ body: JSON.stringify(body) })

/** The signed-in person, or null without a session. */
export async function getMe(): Promise<Me | null> {
  try {
    return await api<Me>('/me')
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}

/** Public: whether the Plus is being charged, for who has no account. */
export const getAccessRules = () => api<{ charging: boolean }>('/access')

export const getData = <T>() => api<Remote<T>>('/me/data')

/** Replaces the account's copy; a stale `version` fails with 409. */
export const putData = <T>(version: number, data: unknown) =>
  api<Remote<T>>('/me/data', { method: 'PUT', ...json({ version, data }) })

/** Merges this device's copy into the account's: nothing on either side is lost. */
export const mergeData = <T>(data: unknown) =>
  api<Remote<T>>('/me/data/merge', { method: 'POST', ...json({ data }) })

export const giveConsent = (kind: ConsentKind, version: string) =>
  api<unknown>('/me/consents', { method: 'POST', ...json({ kind, version }) })

export const revokeConsent = (kind: ConsentKind) => api<void>(`/me/consents/${kind}`, { method: 'DELETE' })

/** The hour of the daily study reminder (7 to 21, Angola), or null to turn it off; 422 outside those hours. */
export const putStudyHour = (hour: number | null) =>
  api<{ studyHour: number | null }>('/me/study-hour', { method: 'PUT', ...json({ hour }) })

/** The in-app questionnaire of the first users; the server refuses any other (404). */
export const FOUNDERS_SURVEY = 'founders-2026-12'

/** "O que te falta?": the same values the server accepts (SurveyAnswer::BLOCKERS). */
export const SURVEY_BLOCKERS = ['path', 'money', 'exams', 'experience', 'contacts', 'jobs', 'other'] as const
export type SurveyBlocker = (typeof SURVEY_BLOCKERS)[number]

export type SurveyAnswers = { goal: string; blockers: SurveyBlocker[]; next: string }

/** Whether the person answered it already. */
export const getSurvey = (survey: string) =>
  api<{ survey: string; answered: boolean }>(`/me/surveys/${survey}`)

/** Answers it, once: a second answer is a 409. */
export const answerSurvey = (survey: string, answers: SurveyAnswers) =>
  api<{ survey: string; answered: boolean }>(`/me/surveys/${survey}`, { method: 'POST', ...json(answers) })

/** The public VAPID key for Web Push; null while the server has push off. */
export const getPushKey = () => api<{ key: string | null }>('/push/key').then((answer) => answer.key)

export type PushSubscriptionBody = {
  endpoint: string
  keys: { p256dh: string; auth: string }
  contentEncoding: 'aes128gcm'
}

/** Keeps this browser's subscription; the server refuses it without a push consent. */
export const savePushSubscription = (subscription: PushSubscriptionBody) =>
  api<unknown>('/me/push-subscriptions', { method: 'POST', ...json(subscription) })

export const deletePushSubscription = (endpoint: string) =>
  api<void>('/me/push-subscriptions', { method: 'DELETE', ...json({ endpoint }) })

/** A topic of a Kurso finished on the account (`topic` is a unit, or `exam`), on a local day (ADR 0025). */
export type KursoDone = { course: string; topic: string; completedOn: string; score: number | null }

export const getKursoProgress = () => api<{ completions: KursoDone[] }>('/kursos/progress')

/** The server refuses a second topic a day without Plus: 409 with `code: 'daily_limit'`. */
export const completeKursoTopic = (course: string, topic: string, day: string, score?: number) =>
  api<{ completedOn: string }>(`/kursos/${course}/topics/${topic}/complete`, {
    method: 'POST',
    ...json({ day, score }),
  })

/** A topic of the Preparação finished on the account (ADR 0033): `topic` is "t01", one a day without Plus. */
export type PrepDone = { subject: string; topic: string; completedOn: string; score: number | null }

export const getPrepProgress = () => api<{ completions: PrepDone[] }>('/preparacao/progress')

export const completePrepTopic = (subject: string, topic: string, day: string, score: number) =>
  api<{ completedOn: string }>(`/preparacao/${subject}/topics/${topic}/complete`, {
    method: 'POST',
    ...json({ day, score }),
  })

export const logout = () => api<void>('/auth/logout', { method: 'POST' })

export const deleteAccount = () => api<void>('/me', { method: 'DELETE' })

/** How a person relates to an area. Self-declared, never verified (ADR 0025). */
export const COMMUNITY_LEVELS = ['student', 'aspirant', 'graduate', 'professional'] as const
export type CommunityLevel = (typeof COMMUNITY_LEVELS)[number]
export type Membership = { level: CommunityLevel | null; pioneerNumber: number | null }

/** The people in an area's community: null while there are fewer than 50, so nothing is invented. */
export const getCommunityCount = (area: string) =>
  api<{ count: number | null }>(`/areas/${area}/community`).then((answer) => answer.count)

export const getMembership = (area: string) => api<Membership>(`/me/communities/${area}`)

export const setMembership = (area: string, level: CommunityLevel) =>
  api<Membership>(`/me/communities/${area}`, { method: 'PUT', ...json({ level }) })
