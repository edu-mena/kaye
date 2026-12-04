import type { TopicMeta } from '../kursos/topicCourse'
import type { ChoiceItem, CourseIcon, UnitContent } from '../kursos/types'

// Preparação para a Universidade e o Trabalho (ADR 0033): tracks > subjects > modules > topics. A topic is a Kurso
// topic (data/kursos/topicUnit.ts): a lesson of about 5 minutes and a bank of engine exercises. Topic ids run
// through the whole subject (t01, t02, …), so the bank check of the Kursos (bankSuite.ts) works as it is.

export type TrackId = 'engenharia' | 'direito' | 'economia-gestao' | 'trabalho'

export type PrepModule = {
  id: string
  title: string
  topics: TopicMeta[]
  /** Two questions of this module for the subject's diagnostic (prompt 9), written with the module. */
  diagnostic?: ChoiceItem[]
}

type Credit = { title: string; author: string; license: string; url: string; use: string }

export type Subject = {
  id: string
  track: TrackId
  title: string
  summary: string
  icon: CourseIcon
  /** All the modules planned, in order; one without a written topic is not shown. */
  modules: PrepModule[]
  /** The written topics: an `import.meta.glob` of `./t[0-9][0-9].ts`. */
  files: Record<string, () => Promise<{ default: UnitContent }>>
  credits: Credit[]
}
