import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Dialog } from '../../components/ui/Dialog'
import {
  answerChallenge,
  getChallenge,
  MODALITIES,
  type Challenge,
  type ChallengeResult,
  type Modality,
} from '../../data/ranking'
import { ApiError } from '../../lib/api'
import { useWide } from '../../lib/useWide'
import { userActions, useUser } from '../../state/userStore'
import { QuestionPrompt } from '../ranking/QuestionPrompt'

const OPTION =
  'flex min-h-11 items-center justify-between gap-3 rounded-full px-5 py-2 text-left text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-coal'

/**
 * The modality of the day's challenge: buttons on the dark card, the chosen one in white. They wrap instead of
 * scrolling, so a narrow card never hides the last modality behind its edge.
 */
function ModalityPicker({ value }: { value: Modality }) {
  const { t } = useTranslation()
  return (
    <fieldset className="m-0 flex min-w-0 flex-wrap gap-2 border-0 p-0">
      <legend className="sr-only">{t('ranking.modalities')}</legend>
      {MODALITIES.map((modality) => (
        <button
          key={modality}
          type="button"
          aria-pressed={modality === value}
          onClick={() => userActions.chooseModality(modality)}
          className={`h-9 shrink-0 rounded-full px-4 text-xs font-semibold ${
            modality === value ? 'bg-white text-night' : 'border border-white/30 text-white hover:bg-white/10'
          }`}
        >
          {t(`ranking.modality_${modality}`)}
        </button>
      ))}
    </fieldset>
  )
}

function SeeRanking() {
  const { t } = useTranslation()
  return (
    <Link
      to="/ranking"
      className="inline-flex items-center gap-1 text-sm font-normal text-white underline underline-offset-4"
    >
      {t('ranking.seeRanking')}
      <Icon name="arrowRight" className="size-4" />
    </Link>
  )
}

/** What the server said: the points, how many were right, and the right option where the person missed. */
function Result({
  challenge,
  answers,
  result,
}: {
  challenge: Challenge
  answers: (number | null)[]
  result: ChallengeResult
}) {
  const { t } = useTranslation()
  const right = result.results.filter((item) => item.correct).length
  return (
    <div className="mt-4 space-y-3" aria-live="polite">
      <p className="text-lg font-extrabold">{t('ranking.resultPoints', { count: result.points })}</p>
      <p className="text-sm font-light text-white/80">
        {t('ranking.resultRight', { right, total: result.results.length })}
        {result.capped && ` ${t('ranking.resultCapped')}`}
      </p>
      <ol className="space-y-1.5 text-sm">
        {result.results.map((item) => {
          const question = challenge.questions.find((entry) => entry.index === item.index)
          return (
            <li key={item.index} className="flex items-start gap-2">
              <Icon
                name={item.correct ? 'check' : 'close'}
                className={`mt-0.5 size-4 shrink-0 ${item.correct ? 'text-success' : 'text-coral'}`}
              />
              <span className="font-light">
                {t('ranking.questionNumber', { number: item.index + 1 })}
                {!item.correct &&
                  question &&
                  ` · ${t('ranking.rightAnswer', { answer: question.options[item.answer] })}`}
                {!item.correct && answers[item.index] === null && ` (${t('ranking.unanswered')})`}
              </span>
            </li>
          )
        })}
      </ol>
      <SeeRanking />
    </div>
  )
}

/** The day's five questions one at a time; after the last one, the answers go to the server to be graded. */
function Play({ challenge }: { challenge: Challenge }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [answers, setAnswers] = useState<(number | null)[]>(() => challenge.questions.map(() => null))
  const [step, setStep] = useState(0)
  const send = useMutation({
    mutationFn: () =>
      answerChallenge(
        challenge.modality,
        challenge.day,
        // By position: a question that left the bank during the day keeps its place, unanswered.
        Array.from(
          { length: Math.max(...challenge.questions.map((question) => question.index)) + 1 },
          (_, index) => {
            const at = challenge.questions.findIndex((question) => question.index === index)
            return at === -1 ? null : (answers[at] ?? null)
          },
        ),
      ),
    onSuccess: (result) => {
      userActions.recordRanked(challenge.modality, challenge.day, result.points)
      void queryClient.invalidateQueries({ queryKey: ['ranking'] })
    },
    onError: (error) => {
      // Answered on another device, or the day changed: the challenge as the server sees it now.
      if (error instanceof ApiError && error.status === 409)
        void queryClient.invalidateQueries({ queryKey: ['challenge', challenge.modality] })
    },
  })

  if (send.data) return <Result challenge={challenge} answers={answers} result={send.data} />

  const question = challenge.questions[step]
  const total = challenge.questions.length
  const last = step === total - 1
  if (!question) return null
  const titleId = `ranked-question-${question.index}`

  return (
    <div className="mt-4">
      <p className="text-xs font-light text-white/80">
        {t('ranking.questionOf', { number: step + 1, total })}
      </p>
      <QuestionPrompt question={question} id={titleId} />
      <fieldset className="m-0 mt-4 grid min-w-0 gap-2 border-0 p-0" aria-labelledby={titleId}>
        {question.options.map((option, index) => {
          const picked = answers[step] === index
          return (
            <label
              key={option}
              className={`${OPTION} ${picked ? 'bg-white text-night' : 'cursor-pointer border border-white/30 text-white hover:bg-white/10'}`}
            >
              <input
                type="radio"
                name={titleId}
                className="sr-only"
                checked={picked}
                disabled={send.isPending}
                onChange={() => {
                  setAnswers((current) => current.map((value, at) => (at === step ? index : value)))
                  if (!last) setStep(step + 1)
                }}
              />
              {option}
            </label>
          )
        })}
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {step > 0 && (
          <Button
            variant="onDarkOutline"
            size="sm"
            onClick={() => setStep(step - 1)}
            disabled={send.isPending}
          >
            {t('ranking.previous')}
          </Button>
        )}
        {last && (
          <Button
            variant="onDark"
            size="sm"
            onClick={() => send.mutate()}
            disabled={send.isPending || answers[step] === null}
          >
            {send.isPending ? t('ranking.sending') : t('ranking.send')}
          </Button>
        )}
      </div>
      {send.isError && (
        <p role="alert" className="mt-3 text-sm font-semibold">
          {send.error instanceof ApiError && send.error.code === 'day_over'
            ? t('ranking.dayOver')
            : t('ranking.sendFailed')}
        </p>
      )}
    </div>
  )
}

/** Today's attempt was already graded (here or on another device): its points, kept for the XP. */
function Done({ challenge }: { challenge: Challenge }) {
  const { t } = useTranslation()
  const points = challenge.points ?? 0
  useEffect(() => {
    userActions.recordRanked(challenge.modality, challenge.day, points)
  }, [challenge.modality, challenge.day, points])
  return (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-semibold">
        {t('ranking.doneToday', { modality: t(`ranking.modality_${challenge.modality}`), count: points })}
      </p>
      <p className="text-xs font-light text-white/80">{t('ranking.doneOther')}</p>
      <SeeRanking />
    </div>
  )
}

/** The modality picker and, below it, today's questions (or why there are none, or the attempt already made). */
function ChallengeBody({ modality }: { modality: Modality }) {
  const { t } = useTranslation()
  const challenge = useChallenge(modality)

  let body
  if (challenge.isPending)
    body = <p className="mt-4 text-sm font-light text-white/80">{t('ranking.loading')}</p>
  else if (challenge.isError) body = <Unavailable error={challenge.error} className="mt-4" />
  else if (challenge.data.attempted) body = <Done challenge={challenge.data} />
  else body = <Play key={`${challenge.data.modality}:${challenge.data.day}`} challenge={challenge.data} />

  return (
    <>
      <ModalityPicker value={modality} />
      {body}
    </>
  )
}

const useChallenge = (modality: Modality) =>
  useQuery({ queryKey: ['challenge', modality], queryFn: () => getChallenge(modality) })

function Unavailable({ error, className }: { error: Error; className: string }) {
  const { t } = useTranslation()
  return (
    <p className={`text-sm font-light text-white/80 ${className}`}>
      {error instanceof ApiError && error.status === 404 ? t('ranking.noBank') : t('ranking.offline')}
    </p>
  )
}

/**
 * On desktop the home card only invites: the picker and the questions open in a popup, where they have room.
 * Closing it refreshes the challenge, so the card (and the popup next time) shows the attempt just made.
 */
function ChallengeTeaser({ modality }: { modality: Modality }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const challenge = useChallenge(modality)
  const name = t(`ranking.modality_${modality}`)

  let summary
  if (challenge.isPending)
    summary = <p className="text-sm font-light text-white/80">{t('ranking.loading')}</p>
  else if (challenge.isError) summary = <Unavailable error={challenge.error} className="" />
  else if (challenge.data.attempted)
    summary = (
      <p className="text-lg leading-snug font-extrabold">
        {t('ranking.doneToday', { modality: name, count: challenge.data.points ?? 0 })}
      </p>
    )
  else
    summary = (
      <p className="text-lg leading-snug font-extrabold">
        {t('ranking.teaser', { modality: name, count: challenge.data.questions.length })}
      </p>
    )

  return (
    <Card as="section" tone="coal" aria-labelledby="home-daily" className="relative p-5">
      <h2 id="home-daily" className="mb-3 text-xs font-light text-white/80">
        {t('ranking.challengeLabel')}
      </h2>
      {summary}
      <Button
        variant="onDark"
        size="sm"
        className="mt-4 after:absolute after:inset-0 after:rounded-card"
        onClick={() => setOpen(true)}
      >
        {challenge.data?.attempted ? t('ranking.teaserSee') : t('ranking.teaserStart')}
      </Button>
      <Dialog
        open={open}
        variant="dark"
        title={t('ranking.challengeTitle')}
        onClose={() => {
          setOpen(false)
          void queryClient.invalidateQueries({ queryKey: ['challenge'] })
        }}
      >
        {open && <ChallengeBody modality={modality} />}
      </Dialog>
    </Card>
  )
}

/**
 * The daily challenge with an account (ADR 0033): the modality the person chose, five questions that are the
 * same for everyone today, graded on the server. Only these points count for the ranking. On a phone it is
 * answered in the card; on desktop, in a popup opened from it.
 */
export function RankedChallenge() {
  const { t } = useTranslation()
  const { challengeModality } = useUser()
  const modality = challengeModality ?? 'general'
  const wide = useWide()

  if (wide) return <ChallengeTeaser modality={modality} />
  return (
    <Card as="section" tone="coal" aria-labelledby="home-daily" className="p-5">
      <h2 id="home-daily" className="mb-3 text-xs font-light text-white/80">
        {t('ranking.challengeLabel')}
      </h2>
      <ChallengeBody modality={modality} />
    </Card>
  )
}
