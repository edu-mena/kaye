import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router'
import { Icon } from '../../components/icons'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { ThumbBar } from '../../components/ui/ThumbBar'
import { loadTopic, writtenTopics } from '../../data/prep'
import type { Exercise } from '../../domain/exercises/types'
import { ROUND_SECONDS, roundPicks } from '../../domain/prep'
import { todayIso } from '../../domain/scholarships'
import { isNativeApp } from '../../lib/platform'
import { userActions } from '../../state/userStore'
import { PracticeCard } from '../kursos/ExerciseCard'
import { VerdictReport } from '../kursos/verdictReport'
import { useDailySeed } from '../kursos/shared'
import { subjectHref, useSubject } from './shared'

type Bank = { topic: string; bank: ((seed: string) => Exercise)[] }

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/**
 * The round of 3 minutes (/preparacao/:cadeira/ronda), the daily minimum of "Melhora 1% por dia": a few exercises from
 * the topics already studied (the first topic when none is). Every exercise checked, or the time over, and the day
 * counts in the streak.
 */
export default function RoundPage() {
  const { t } = useTranslation()
  const { subject, progress } = useSubject()
  const seed = useDailySeed()
  const [banks, setBanks] = useState<Bank[] | null>(null)
  const [checked, setChecked] = useState<ReadonlySet<number>>(new Set())
  const [left, setLeft] = useState(ROUND_SECONDS)
  const done = progress.rounds.includes(todayIso())

  const studied = useMemo(() => {
    if (!subject) return []
    const topics = writtenTopics(subject).map((topic) => topic.id)
    const known = topics.filter((topic) => progress.scores[topic] !== undefined)
    return known.length > 0 ? known : topics.slice(0, 1)
  }, [subject, progress.scores])
  const key = studied.join()

  useEffect(() => {
    if (!subject) return
    let alive = true
    const load = async () => {
      const loaded = await Promise.all(
        key.split(',').map(async (topic) => ({ topic, bank: (await loadTopic(subject, topic)).bank ?? [] })),
      )
      if (alive) setBanks(loaded)
    }
    void load()
    return () => {
      alive = false
    }
  }, [subject, key])

  useEffect(() => {
    if (done) return
    const timer = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [done])

  const items = useMemo(
    () =>
      roundPicks(
        (banks ?? []).map((entry) => ({ topic: entry.topic, size: entry.bank.length })),
        `${seed}|ronda`,
      ).flatMap(({ topic, index }, at) => {
        const make = banks?.find((entry) => entry.topic === topic)?.bank[index]
        if (!make) return []
        return [
          {
            id: `${topic}-${index}`,
            make: (day: string) => make(`${day}|ronda`),
            report: () => setChecked((before) => (before.has(at) ? before : new Set(before).add(at))),
          },
        ]
      }),
    [banks, seed],
  )

  if (!subject) return <Navigate to="/preparacao" replace />
  const back = subjectHref(subject)

  if (done)
    return (
      <div className="space-y-6">
        <PageHeader title={t('prep.round')} back={{ to: back, label: subject.title }} />
        <Card tone="coal" className="space-y-3">
          <p className="flex items-center gap-2 text-xl font-extrabold text-gold">
            <Icon name="check" className="size-5" />
            {t('prep.roundFinished')}
          </p>
          <ButtonLink to={back} variant="onDark">
            {t('prep.backToSubject')}
          </ButtonLink>
        </Card>
      </div>
    )

  const ready = items.length > 0 && (checked.size >= items.length || left === 0)
  // On the website the count and the clock stay above the exercises; in the app they sit by the button.
  const native = isNativeApp()
  const counter = (
    <p className="flex flex-wrap gap-4 text-sm font-semibold text-night" aria-live="polite">
      <span>{t('prep.roundAnswered', { done: checked.size, total: items.length })}</span>
      <span>{t('prep.roundTime', { time: clock(left) })}</span>
    </p>
  )
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <PageHeader
        title={t('prep.round')}
        subtitle={t('prep.roundIntro', { count: items.length })}
        back={{ to: back, label: subject.title }}
      />
      {progress.doneOn.length === 0 && <p className="text-sm text-muted">{t('prep.roundFirst')}</p>}
      {!native && counter}
      {items.map((item) => (
        <VerdictReport.Provider key={item.id} value={item.report}>
          <PracticeCard make={item.make} />
        </VerdictReport.Provider>
      ))}
      <ThumbBar className="flex flex-wrap items-center justify-between gap-3">
        {native && counter}
        <Button disabled={!ready} onClick={() => userActions.finishPrepRound(subject.id)}>
          {t('prep.roundFinish')}
        </Button>
      </ThumbBar>
    </div>
  )
}
