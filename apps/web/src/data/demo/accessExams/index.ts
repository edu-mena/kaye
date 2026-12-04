import { FISICA } from './fisica'
import { FISICA_HINTS } from './fisicaHints'
import { MATEMATICA } from './matematica'
import { MATEMATICA_HINTS } from './matematicaHints'
import { PORTUGUES } from './portugues'
import { PORTUGUES_HINTS } from './portuguesHints'
import { QUIMICA } from './quimica'
import { QUIMICA_HINTS } from './quimicaHints'
import type { ExamHints, ExamQuestion, ExamSubject } from './types'

export * from './types'

/** Each question with its clue and method, written apart so the questions stay easy to read. */
const withHints = (questions: ExamQuestion[], hints: ExamHints) =>
  questions.map((question) => (hints[question.id] ? { ...question, hints: hints[question.id] } : question))

/** The question bank, by subject. An empty list shows the subject as "em breve". */
export const ACCESS_EXAM_BANK: Record<ExamSubject, ExamQuestion[]> = {
  matematica: withHints(MATEMATICA, MATEMATICA_HINTS),
  portugues: withHints(PORTUGUES, PORTUGUES_HINTS),
  fisica: withHints(FISICA, FISICA_HINTS),
  quimica: withHints(QUIMICA, QUIMICA_HINTS),
  biologia: [],
  historia: [],
  geografia: [],
}
