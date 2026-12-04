import { api } from '../lib/api'

// The ranking on the Laravel API (ADR 0033): only the daily challenge of a modality, graded on the
// server, gives ranked points. Weekly leagues of ~30 people; only the pseudonym and the points are shown.

/** The modalities with a question bank on the server, in the order the screens show them. English waits for one. */
export const MODALITIES = ['general', 'psychotech', 'math', 'portuguese'] as const
export type Modality = (typeof MODALITIES)[number]

/** What the person sees of a question: never its answer, which stays on the server. */
export type ChallengeQuestion = { index: number; options: string[]; level?: string } & (
  | { kind: 'exam'; subject: string; topic?: string; passage?: string; text: string }
  | { kind: 'analogy'; a: string; b: string; c: string }
  | { kind: 'synonym'; word: string }
)

export type Challenge = {
  modality: Modality
  /** The Angolan day of the challenge: the answers must be sent for this same day. */
  day: string
  attempted: boolean
  /** The points of today's attempt, once there is one. */
  points: number | null
  questions: ChallengeQuestion[]
}

export type ChallengeResult = {
  points: number
  /** The daily cap (the same with and without Plus) took some points away. */
  capped: boolean
  results: { index: number; correct: boolean; answer: number; explanation?: string }[]
}

type Refusal = { xp: number }

type Standing = { position: number; pseudonym: string; points: number; me: boolean }

export type Ranking =
  | (Refusal & { status: 'adults_only' | 'pseudonym_needed' | 'growing' })
  | (Refusal & {
      status: 'ok'
      modality: Modality
      week: string
      /** When the week closes: Monday 00:00 in Angola, as ISO 8601. */
      endsAt: string
      tier: number
      /** How many go up and how many go down when the week closes (0 in a league too small to move). */
      moves: number
      position: number
      points: number
      /** Points still needed to go up: 0 when already among them, null at the top level or with no moves. */
      toPromote: number | null
      league: Standing[]
    })

const json = (body: unknown): RequestInit => ({ body: JSON.stringify(body) })

export const getChallenge = (modality: Modality) => api<Challenge>(`/challenges/${modality}`)

/** One option index per question, null for none. 409: `already_attempted`, or `day_over` when the day changed. */
export const answerChallenge = (modality: Modality, day: string, answers: (number | null)[]) =>
  api<ChallengeResult>(`/challenges/${modality}/answers`, { method: 'POST', ...json({ day, answers }) })

export const getRanking = (modality: Modality) => api<Ranking>(`/ranking/${modality}`)

/** Adults only. Refusals: 403 `adults_only`, 422 `taken` / `forbidden` / invalid, 409 `too_soon` with `opensOn`. */
export const putPseudonym = (pseudonym: string) =>
  api<{ pseudonym: string; changesOn: string | null }>('/me/pseudonym', {
    method: 'PUT',
    ...json({ pseudonym }),
  })

/** The same rule as the server (App\Ranking\Pseudonym::PATTERN), so most mistakes are caught before sending. */
export const PSEUDONYM_PATTERN = /^[A-Za-z0-9_]{3,20}$/
