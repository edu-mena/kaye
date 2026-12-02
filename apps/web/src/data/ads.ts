import { api, ApiError } from '../lib/api'
import type { MentorWorkItem } from './mentor'

// "Formações e ofertas" (ADR 0030): what institutions and mentors announce, with a link to their own site. Only the
// build with accounts has them; nothing paid changes their order and they never enter the recommendations.

/** Who announces: an institution or a mentor (a minor never sees a mentor's). */
export type Advertiser = 'institution' | 'mentor'

/** An ad as anyone sees it. */
export type PublicAd = {
  id: number
  title: string
  body: string
  url: string
  career: string | null
  endsOn: string
  by: { kind: Advertiser; id?: string; name?: string }
}

/** One of the advertiser's own ads, with what the team answered. */
export type MyAd = MentorWorkItem & {
  status: 'received' | 'published' | 'refused'
  url: string
  endsOn: string
}

export type AdInput = { career?: string; title: string; body: string; url: string; endsOn: string }

const route = (by: Advertiser) => (by === 'institution' ? '/me/institution/ads' : '/me/mentor/ads')

/** GET /me/institution/ads or /me/mentor/ads. */
export const listMyAds = (by: Advertiser) => api<MyAd[]>(route(by))

/** POST: 422 when it does not fit or the filter refuses it, 409 with three already waiting. */
export const sendAd = (by: Advertiser, input: AdInput) =>
  api<{ id: number }>(route(by), { method: 'POST', body: JSON.stringify(input) })

/** The institution the account speaks for. */
export type InstitutionProfile = { id: string; name: string; type: string }

/** GET /me/institution: null for an account that speaks for no institution. */
export async function getInstitutionProfile(): Promise<InstitutionProfile | null> {
  try {
    return await api<InstitutionProfile>('/me/institution')
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) return null
    throw error
  }
}
