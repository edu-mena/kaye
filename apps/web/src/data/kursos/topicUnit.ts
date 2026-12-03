import type { Exercise } from '../../domain/exercises/types'
import type { Block, ChoiceItem, UnitContent } from './types'

/** An exercise made for a seed (day + device): the seed picks the variant. */
type Make = (seed: string) => Exercise

type TopicUnit = {
  id: string
  title: string
  /** Paragraphs of the lesson, in plain Portuguese. */
  intro: string[]
  /** The one rule to remember. */
  rule: string
  /** What the course shows between the rule and the exercises: code, a table, examples, a case. */
  blocks: Block[]
  points: string[]
  /** Three questions for the unit review and the final exam. */
  quiz: ChoiceItem[]
  /** 8 or more: the first 5 are in the lesson, all of them are in the bank (training and exam). */
  bank: Make[]
}

/**
 * One topic of a daily Kurso (ADR 0025), the same in every course: a lesson of about 5 minutes (the text, the rule,
 * the course's own blocks, five exercises to practise and the summary), the quiz of the unit review and the whole bank.
 * Each course's kit builds the exercises; this only puts them in place.
 */
export function topicUnit({ id, title, intro, rule, blocks, points, quiz, bank }: TopicUnit): UnitContent {
  return {
    lessons: [
      {
        id: 'l1',
        title,
        estimatedMinutes: 5,
        blocks: [
          { type: 'text', title, body: intro },
          { type: 'rule', title: 'Regra', body: rule },
          ...blocks,
          ...bank.slice(0, 5).map((make, at): Block => ({ type: 'practice', id: `${id}-p${at + 1}`, make })),
          { type: 'summary', points },
        ],
      },
    ],
    review: [
      {
        type: 'exercise',
        id: `${id}-r`,
        kind: 'choice',
        instruction: 'Escolhe a resposta certa.',
        items: quiz,
      },
    ],
    bank,
  }
}
