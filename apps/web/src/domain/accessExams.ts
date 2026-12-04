import {
  ACCESS_EXAM_BANK,
  EXAM_SUBJECTS,
  EXAM_TOPICS,
  type ExamQuestion,
  type ExamSubject,
  type ExamTopic,
} from '../data/demo/accessExams'
import { seeded, shuffle } from './psychotech'

// Exames de acesso: practice by subject, from the bank of original questions. "Ronda" (mode `practice`) is short,
// untimed, corrected at each answer and starts with the mistakes due for review; "Simulação" is longer, against
// the clock and corrected at the end. Only the grades per topic are kept, never the answers.

export type ExamMode = 'practice' | 'simulation'

/** A round: about 5 to 7 minutes (ADR 0033). */
export const ROUND_SIZE = 8
export const SIMULATION_SIZE = 30
export const SIMULATION_SECONDS = 60 * 60
/** Below this share of right answers a topic is one to review. */
const REVIEW_BELOW = 0.6

/** A question as asked: its options in this session's order; `review` when it is a mistake that came back. */
export type ExamItem = ExamQuestion & { review?: true }

/** The key of a question in the spaced review (domain/spacedReview.ts). */
export const examReviewKey = (subject: ExamSubject, id: string) => `e:${subject}:${id}`

export const bankOf = (subject: ExamSubject) => ACCESS_EXAM_BANK[subject]

/** The subjects that already have questions, in their order. */
export const READY_SUBJECTS = EXAM_SUBJECTS.filter((subject) => bankOf(subject).length > 0)

export const QUESTION_COUNT = READY_SUBJECTS.reduce((sum, subject) => sum + bankOf(subject).length, 0)

export const topicsOf = (subject: ExamSubject): readonly ExamTopic[] => EXAM_TOPICS[subject]

/** The same question with its options shuffled and the answer following the right one. */
function shuffled(question: ExamQuestion, random: () => number): ExamItem {
  const order = shuffle(random, [0, 1, 2, 3] as const)
  return {
    ...question,
    options: order.map((index) => question.options[index]) as ExamQuestion['options'],
    answer: order.indexOf(question.answer) as ExamQuestion['answer'],
  }
}

/**
 * The questions of one session, without repeats. The simulation takes the topics in turn, so every one is there;
 * a round can stay on one topic (the one to review), and starts with the mistakes due (`reviews`, their keys).
 */
export function buildExamSession(
  subject: ExamSubject,
  mode: ExamMode,
  seed: number,
  topic?: ExamTopic,
  reviews: string[] = [],
): ExamItem[] {
  const random = seeded(seed)
  const due = new Set(mode === 'practice' ? reviews : [])
  const first = bankOf(subject).filter(
    (question) => due.has(examReviewKey(subject, question.id)) && (!topic || question.topic === topic),
  )
  const bank = bankOf(subject).filter(
    (question) => (!topic || question.topic === topic) && !first.includes(question),
  )
  const size = (mode === 'practice' ? ROUND_SIZE : SIMULATION_SIZE) - first.length
  const pools = topicsOf(subject)
    .map((name) =>
      shuffle(
        random,
        bank.filter((question) => question.topic === name),
      ),
    )
    .filter((pool) => pool.length > 0)
  const picked: ExamQuestion[] = []
  for (let round = 0; picked.length < size && pools.some((pool) => pool.length > round); round++) {
    for (const pool of shuffle(random, pools)) {
      if (picked.length < size && pool[round]) picked.push(pool[round])
    }
  }
  return [
    ...first.map((question) => Object.assign(shuffled(question, random), { review: true as const })),
    ...shuffle(random, picked).map((question) => shuffled(question, random)),
  ]
}

// ---------- Hints (ADR 0033) ----------

/** For a question still without its own clue and method: what works on any exam question. */
const ANY_QUESTION = [
  'Relê a pergunta devagar e sublinha o que é pedido.',
  'Afasta as opções que de certeza estão erradas e compara as que sobram.',
] as const

/** The clue, the method and the solution (the explanation) of a question, in Portuguese like the questions. */
export const examHints = (item: ExamItem): [string, string, string] => {
  const [clue, method] = item.hints ?? ANY_QUESTION
  return [clue, method, item.explanation]
}

// ---------- Grades by topic ----------

export type TopicScore = { correct: number; total: number }
export type TopicScores = Partial<Record<ExamTopic, TopicScore>>

export function scoreByTopic(answers: { topic: ExamTopic; correct: boolean }[]): TopicScores {
  const scores: TopicScores = {}
  for (const { topic, correct } of answers) {
    const current = scores[topic] ?? { correct: 0, total: 0 }
    scores[topic] = { correct: current.correct + (correct ? 1 : 0), total: current.total + 1 }
  }
  return scores
}

/** Every session's grades added up (a subject's progress over time). */
export function addScores(list: TopicScores[]): TopicScores {
  const sum: TopicScores = {}
  for (const scores of list) {
    for (const [topic, entry] of Object.entries(scores) as [ExamTopic, TopicScore][]) {
      const current = sum[topic] ?? { correct: 0, total: 0 }
      sum[topic] = { correct: current.correct + entry.correct, total: current.total + entry.total }
    }
  }
  return sum
}

export const topicShare = (entry: TopicScore) => (entry.total ? entry.correct / entry.total : 0)

export function examOverall(scores: TopicScores): number {
  const entries = Object.values(scores)
  const total = entries.reduce((sum, entry) => sum + entry.total, 0)
  return total ? entries.reduce((sum, entry) => sum + entry.correct, 0) / total : 0
}

/** The topics with answers, weakest first. */
export function rankedTopics(scores: TopicScores): ExamTopic[] {
  return (Object.keys(scores) as ExamTopic[]).toSorted(
    (a, b) => topicShare(scores[a] as TopicScore) - topicShare(scores[b] as TopicScore),
  )
}

/** The topics below REVIEW_BELOW, weakest first. */
export const topicsToReview = (scores: TopicScores) =>
  rankedTopics(scores).filter((topic) => topicShare(scores[topic] as TopicScore) < REVIEW_BELOW)

// ---------- From the admissions' subject names ----------

const SUBJECT_NAMES: [RegExp, ExamSubject][] = [
  [/matem/i, 'matematica'],
  [/portugu/i, 'portugues'],
  [/f[ií]sica/i, 'fisica'],
  [/qu[ií]mica/i, 'quimica'],
  [/biolog/i, 'biologia'],
  [/hist[oó]ria/i, 'historia'],
  [/geograf/i, 'geografia'],
]

/** The bank's subject for a name in an admission record ("Língua Portuguesa"), or null (Desenho, Cultura Geral). */
export const subjectOf = (name: string): ExamSubject | null =>
  SUBJECT_NAMES.find(([words]) => words.test(name))?.[1] ?? null
