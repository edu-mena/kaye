import { useTranslation } from 'react-i18next'
import type { Figure, Question, Statement } from '../../domain/psychotech'
import { type PsychotechHint, psychotechHints } from '../../domain/psychotechHints'

// The words of a psychotechnical question that are not plain text: a figure, a statement, the hints.

/** A figure in words: "2 × círculo, cheio". */
export function useFigureWords() {
  const { t } = useTranslation()
  return (figure: Figure) =>
    t('psychotech.figure', {
      count: figure.count,
      shape: t(`psychotech.shape_${figure.shape}`),
      fill: t(figure.filled ? 'psychotech.filled' : 'psychotech.empty'),
    })
}

/** A syllogism's statement in words. */
export function useStatement() {
  const { t } = useTranslation()
  return (statement: Statement) => t(`psychotech.q_${statement.q}`, { a: statement.a, b: statement.b })
}

/** The three hints of a question in words: the clue, the method and the solution. */
export function useHintTexts(question: Question): [string, string, string] {
  const { t } = useTranslation()
  const say = useStatement()
  const describe = useFigureWords()
  const words = (hint: PsychotechHint) =>
    t(`psychotech.hint_${hint.id}`, {
      ...hint.params,
      ...(hint.statement && { statement: say(hint.statement) }),
      ...(hint.figure && { figure: describe(hint.figure) }),
    })
  const [clue, method, solution] = psychotechHints(question)
  return [words(clue), words(method), words(solution)]
}
