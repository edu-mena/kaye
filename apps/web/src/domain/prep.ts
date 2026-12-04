import { seeded } from './daily'

// The Preparação (ADR 0033): the mastery map of a subject and the short round of "Melhora 1% por dia".

/** The daily minimum: a round of 3 minutes, which already counts the day in the streak. */
export const ROUND_SECONDS = 180
const ROUND_SIZE = 5

/** How much of a set of topics is mastered, 0 to 1: the mean of the best grade of each (0 when not done). */
export function mastery(topics: readonly string[], scores: Readonly<Record<string, number>>): number {
  if (topics.length === 0) return 0
  return topics.reduce((sum, topic) => sum + (scores[topic] ?? 0), 0) / topics.length
}

/** The first topic not done yet, in order; undefined when all are done. */
export const nextTopic = (topics: readonly string[], scores: Readonly<Record<string, number>>) =>
  topics.find((topic) => scores[topic] === undefined)

/**
 * The exercises of a round: `count` picks (topic, index in its bank), spread over the topics of `pool` in turn, never
 * the same exercise twice. The seed (day + device) decides, so the round is the same all day on a device.
 */
export function roundPicks(
  pool: readonly { topic: string; size: number }[],
  seed: string,
  count = ROUND_SIZE,
): { topic: string; index: number }[] {
  const random = seeded(seed)
  const available = pool.filter((entry) => entry.size > 0)
  const total = available.reduce((sum, entry) => sum + entry.size, 0)
  const picks: { topic: string; index: number }[] = []
  const used = new Set<string>()
  const start = Math.floor(random() * available.length)
  for (let turn = 0; picks.length < Math.min(count, total); turn += 1) {
    const entry = available[(start + turn) % available.length]
    if (!entry) break
    const free = Array.from({ length: entry.size }, (_, index) => index).filter(
      (index) => !used.has(`${entry.topic}#${index}`),
    )
    const index = free[Math.floor(random() * free.length)]
    if (index === undefined) continue
    used.add(`${entry.topic}#${index}`)
    picks.push({ topic: entry.topic, index })
  }
  return picks
}
