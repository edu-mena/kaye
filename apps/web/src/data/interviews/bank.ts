import type { BankGroup, BankIndex, Level } from '../../domain/interviewBank'

// The interview bank (docs/entrevistas → npm run interviews:build). Each area is its own chunk:
// an interview loads the index and the one area its career is in.

const AREAS = import.meta.glob<Record<string, BankGroup>>(['./*.json', '!./index.json'], {
  import: 'default',
})

export type CareerBank = { group: BankGroup; titles: Record<Level, string> }

/** The group of interview questions for a career, or null when the bank has none for it. */
export async function loadCareerBank(slug: string): Promise<CareerBank | null> {
  const index = (await import('./index.json')).default as BankIndex
  const id = index.careers[slug]
  const meta = id ? index.groups[id] : undefined
  const load = meta ? AREAS[`./${meta.file}.json`] : undefined
  if (!id || !meta || !load) return null
  const group = (await load())[id]
  return group ? { group, titles: meta.titles } : null
}
