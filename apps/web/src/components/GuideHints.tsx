import { useTranslation } from 'react-i18next'
import { hintCost, HINT_LEVELS } from '../domain/hints'
import type { GuideMood } from './guideMoods'
import { KayeGuide } from './KayeGuide'
import { Button } from './ui/Button'

/** After an answer: whether it was right and the points it kept. */
export type HintOutcome = { correct: boolean; points: number }

type Props = {
  /** The clue, the method and the solution, already in words. */
  hints: readonly [string, string, string]
  used: number
  onUse: () => void
  /** Null while the question is open. */
  outcome: HintOutcome | null
  /** The language of the hints, when it is not the app's (the access exams are in Portuguese). */
  hintsLang?: string
}

const moodOf = (used: number, outcome: HintOutcome | null): GuideMood => {
  if (outcome) return outcome.correct ? 'happy' : 'encouraging'
  return used > 0 ? 'thinking' : 'neutral'
}

/**
 * The guide with the hints of one question, in three levels: a clue, the method, the solution. Each costs part of
 * the question's points (ADR 0033). After the answer, the guide reacts and the solution shows.
 */
export function GuideHints({ hints, used, onUse, outcome, hintsLang }: Props) {
  const { t } = useTranslation()
  // After the answer the solution always shows, with the hints seen before it.
  const shown = outcome
    ? [...new Set([...HINT_LEVELS.slice(0, used), 'solution' as const])]
    : HINT_LEVELS.slice(0, used)
  const next = HINT_LEVELS[used]
  const cost = hintCost(used)

  return (
    <div className="mt-6 space-y-3">
      <KayeGuide mood={moodOf(used, outcome)}>
        {outcome ? (
          <p className="font-semibold text-night">
            {!outcome.correct
              ? t('guide.wrong')
              : outcome.points > 0
                ? t('guide.right', { count: outcome.points })
                : t('guide.rightNoPoints')}
          </p>
        ) : (
          shown.length === 0 && <p>{t('guide.ready')}</p>
        )}
        {shown.length > 0 && (
          <dl className={`space-y-2 ${outcome ? 'mt-2' : ''}`}>
            {shown.map((level) => (
              <div key={level}>
                <dt className="text-xs font-semibold text-muted">{t(`guide.level_${level}`)}</dt>
                <dd lang={hintsLang} className="text-night">
                  {hints[HINT_LEVELS.indexOf(level)]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </KayeGuide>
      {!outcome && next && (
        <Button variant="secondary" size="sm" onClick={onUse}>
          {t(`guide.ask_${next}`)}{' '}
          <span className="font-light">
            · {cost >= 1 ? t('guide.costAll') : t('guide.cost', { percent: Math.round(cost * 100) })}
          </span>
        </Button>
      )}
    </div>
  )
}
