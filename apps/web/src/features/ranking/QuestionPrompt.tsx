import { useTranslation } from 'react-i18next'
import type { ChallengeQuestion } from '../../data/ranking'

/** The question of a ranked challenge as words: an access-exam question (with its text, when it has one), an analogy or a synonym. */
export function QuestionPrompt({ question, id }: { question: ChallengeQuestion; id: string }) {
  const { t } = useTranslation()
  switch (question.kind) {
    case 'exam':
      return (
        <>
          {question.passage && (
            <p className="mt-2 max-h-40 overflow-y-auto rounded-xl bg-white/10 p-3 text-sm font-light whitespace-pre-line">
              {question.passage}
            </p>
          )}
          <h3 id={id} className="mt-2 text-lg leading-snug font-extrabold whitespace-pre-line">
            {question.text}
          </h3>
        </>
      )
    case 'analogy':
      return (
        <h3 id={id} className="mt-2 text-lg leading-snug font-extrabold">
          {t('psychotech.ask_analogy', { a: question.a, b: question.b, c: question.c })}
        </h3>
      )
    case 'synonym':
      return (
        <h3 id={id} className="mt-2 text-lg leading-snug font-extrabold">
          {t('psychotech.ask_synonym', { word: question.word })}
        </h3>
      )
  }
}
