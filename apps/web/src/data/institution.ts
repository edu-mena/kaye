import { api } from '../lib/api'

// Institutions claim their page and propose changes to it (ADR 0031). Only the build with accounts has them.

/** An ask to speak for an institution, with what the team answered. */
export type ClaimItem = {
  id: number
  institution: { id: string; name: string }
  status: 'received' | 'accepted' | 'refused'
  note: string | null
  sentAt: string
}

/** POST /institutions/{slug}/claims: 403 for a minor, 409 when already linked or one waits, 422 when refused. */
export const sendClaim = (slug: string, input: { role: string; message: string }) =>
  api<{ id: number }>(`/institutions/${encodeURIComponent(slug)}/claims`, {
    method: 'POST',
    body: JSON.stringify(input),
  })

/** GET /me/institution-claims. */
export const listMyClaims = () => api<ClaimItem[]>('/me/institution-claims')

/** What an institution may change about itself (its name, type and ownership stay with the team). */
export const PAGE_FIELDS = ['summary', 'website', 'phone', 'email', 'address', 'maps_url', 'min_age'] as const
export type PageField = (typeof PAGE_FIELDS)[number]

/** A proposal, as the reviewers answered it. */
type PageProposal = {
  id: number
  /** The course it is about (ADR 0032); null for the page itself. */
  offer: string | null
  fields: string[]
  status: 'pending' | 'approved' | 'rejected' | 'edited'
  reason: string | null
  sentAt: string
}

export type InstitutionPageData = {
  id: string
  name: string
  values: Record<PageField, string | number | null>
  offers: OwnOffer[]
  proposals: PageProposal[]
}

/** What an institution may change about each of its courses (ADR 0032): the fee always with its year. */
const OFFER_FIELDS = ['faculty', 'duration_months', 'monthly_fee', 'fee_year'] as const
export type OfferField = (typeof OFFER_FIELDS)[number]

/** One of the institution's courses, with the fee of its most recent academic year. */
export type OwnOffer = {
  id: string
  name: string
  level: string
  faculty: string | null
  durationMonths: number | null
  fee: { monthly: number; year: string; statedByInstitution: boolean } | null
}

/** "2026/27". */
export const FEE_YEAR = /^20\d{2}\/\d{2}$/

/** A proposal's extras: where it can be checked and a word for the reviewer. */
export type ProposalExtras = { source?: string; note?: string }

/** GET /me/institution/page. */
export const getInstitutionPage = () => api<InstitutionPageData>('/me/institution/page')

/** POST /me/institution/page: 422 with `problems` when a reviewer could not take it. */
export const proposeChanges = (
  input: { changes: Partial<Record<PageField, string | number | null>> } & ProposalExtras,
) => api<{ id: number }>('/me/institution/page', { method: 'POST', body: JSON.stringify(input) })

/** POST /me/institution/offers/{slug}: 404 when the course is not the institution's, 422 when it does not fit. */
export const proposeOfferChanges = (
  slug: string,
  input: { changes: Partial<Record<OfferField, string | number | null>> } & ProposalExtras,
) =>
  api<{ id: number }>(`/me/institution/offers/${encodeURIComponent(slug)}`, {
    method: 'POST',
    body: JSON.stringify(input),
  })

/** The form's text, field by field. */
export type Draft = Record<PageField, string>

export const asText = (value: string | number | null) => (value === null ? '' : String(value))

/** Only the fields the person changed, as the server takes them: empty clears, the age is a number. */
export function changedFields(values: InstitutionPageData['values'], draft: Draft) {
  const changes: Partial<Record<PageField, string | number | null>> = {}
  for (const field of PAGE_FIELDS) {
    const next = draft[field].trim()
    if (next === asText(values[field]).trim()) continue
    changes[field] = next === '' ? null : field === 'min_age' ? Number(next) : next
  }
  return changes
}

/** A course's form, field by field. */
type OfferDraft = Record<OfferField, string>

export const offerDraft = (offer: OwnOffer): OfferDraft => ({
  faculty: offer.faculty ?? '',
  duration_months: asText(offer.durationMonths),
  monthly_fee: asText(offer.fee?.monthly ?? null),
  fee_year: offer.fee?.year ?? '',
})

/**
 * What changed in a course: empty clears the faculty or the length; the fee and its year always go together, and
 * a fee cannot be cleared here (the team removes one in the panel).
 */
export function offerChanges(offer: OwnOffer, draft: OfferDraft) {
  const before = offerDraft(offer)
  const changes: Partial<Record<OfferField, string | number | null>> = {}
  const faculty = draft.faculty.trim()
  if (faculty !== before.faculty) changes.faculty = faculty || null
  const months = draft.duration_months.trim()
  if (months !== before.duration_months) changes.duration_months = months ? Number(months) : null
  const fee = draft.monthly_fee.trim()
  const year = draft.fee_year.trim()
  if (fee !== before.monthly_fee || year !== before.fee_year) {
    changes.monthly_fee = fee ? Number(fee) : null
    changes.fee_year = year
  }
  return changes
}
