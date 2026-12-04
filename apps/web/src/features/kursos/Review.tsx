import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import type { ExerciseBlock } from '../../data/kursos/types'
import { itemCorrect, type Answer } from '../../domain/kursos'
import { ExerciseView } from './Blocks'
import { percent } from './shared'

type ReviewProps = {
  blocks: ExerciseBlock[]
  lang: string
  saved?: number
  onDone: (score: number) => void
  isLast: boolean
  /** The heading; a unit's review by default. */
  title?: string
}

/** The end of a unit: every answer counts towards the grade. */
export function Review({ blocks, lang, saved, onDone, isLast, title }: ReviewProps) {
  const { t } = useTranslation()
  const [answers, setAnswers] = useState<Record<string, Answer[]>>(() =>
    Object.fromEntries(blocks.map((block) => [block.id, block.items.map(() => null)])),
  )
  const [checked, setChecked] = useState(false)
  const total = blocks.reduce((sum, block) => sum + block.items.length, 0)
  const right = blocks.reduce(
    (sum, block) =>
      sum +
      block.items.filter((_, index) => itemCorrect(block, index, answers[block.id]?.[index] ?? null)).length,
    0,
  )
  const score = total ? right / total : 0

  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold text-night sm:text-3xl">{title ?? t('kursos.review')}</h1>
      <p className="mb-2 text-muted">{t('kursos.reviewIntro')}</p>
      {saved !== undefined && (
        <p className="mb-4 text-sm font-semibold text-night">
          {t('kursos.reviewScore', { value: percent(saved) })}
        </p>
      )}
      {blocks.map((block) => (
        <ExerciseView
          key={block.id}
          block={block}
          lang={lang}
          answers={answers[block.id] ?? []}
          onChange={(next) => {
            setAnswers({ ...answers, [block.id]: next })
            setChecked(false)
          }}
          checked={checked}
          showKey={false}
        />
      ))}
      <div className="flex flex-wrap items-center gap-3">
        {checked ? (
          <>
            <p className="text-lg font-semibold text-night">
              {t('kursos.reviewScore', { value: percent(score) })}
            </p>
            <Button onClick={() => onDone(score)}>
              {isLast ? t('kursos.finishUnit') : t('kursos.reviewSave')}
            </Button>
          </>
        ) : (
          <Button onClick={() => setChecked(true)}>{t('kursos.check')}</Button>
        )}
      </div>
    </>
  )
}
