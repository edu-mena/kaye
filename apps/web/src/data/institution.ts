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
export type PageProposal = {
  id: number
  fields: string[]
  status: 'pending' | 'approved' | 'rejected' | 'edited'
  reason: string | null
  sentAt: string
}

export type InstitutionPageData = {
  id: string
  name: string
  values: Record<PageField, string | number | null>
  proposals: PageProposal[]
}

/** GET /me/institution/page. */
export const getInstitutionPage = () => api<InstitutionPageData>('/me/institution/page')

/** POST /me/institution/page: 422 with `problems` when a reviewer could not take it. */
export const proposeChanges = (input: {
  changes: Partial<Record<PageField, string | number | null>>
  source?: string
  note?: string
}) => api<{ id: number }>('/me/institution/page', { method: 'POST', body: JSON.stringify(input) })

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
