import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { IconName } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { TextAreaField, TextField } from '../../components/ui/Field'
import { Toggles } from '../../components/ui/Toggles'
import {
  ACCOUNTS,
  answerSurvey,
  FOUNDERS_SURVEY,
  getSurvey,
  SURVEY_BLOCKERS,
  type SurveyBlocker,
} from '../../data/account'
import { ApiError } from '../../lib/api'
import { useAccount } from '../../state/accountSync'

/** "Agora não" hides it on this device for a few days; then it asks again until answered. */
export const SURVEY_LATER_KEY = 'kaye.survey.later'
const LATER_DAYS = 3
const MAX_BLOCKERS = 3

const ICONS: Record<SurveyBlocker, IconName> = {
  path: 'path',
  money: 'wallet',
  exams: 'pencil',
  experience: 'briefcase',
  contacts: 'users',
  jobs: 'search',
  other: 'plus',
}

function laterUntil(): number {
  try {
    return Number(localStorage.getItem(SURVEY_LATER_KEY) ?? 0)
  } catch {
    return 0
  }
}

function markLater() {
  try {
    localStorage.setItem(SURVEY_LATER_KEY, String(Date.now() + LATER_DAYS * 24 * 60 * 60 * 1000))
  } catch {
    // Without storage it only hides until the next visit.
  }
}

/**
 * The questionnaire of the first users, on the home page of whoever has an account, until they answer: what they want
 * to be, what stands in their way (up to three) and what Kayé should do next. A card, not a popup: it never covers the
 * news or the tour. The team reads the answers in the panel ("Pessoas → Questionário").
 */
export function FoundersSurvey() {
  const { t } = useTranslation()
  const { status } = useAccount()
  const queryClient = useQueryClient()
  const enabled = ACCOUNTS && status === 'signedIn'
  const query = useQuery({
    queryKey: ['survey', FOUNDERS_SURVEY],
    queryFn: () => getSurvey(FOUNDERS_SURVEY),
    enabled,
  })
  const [hidden, setHidden] = useState(() => laterUntil() > Date.now())
  const [goal, setGoal] = useState('')
  const [blockers, setBlockers] = useState<SurveyBlocker[]>([])
  const [next, setNext] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  if (!enabled || hidden || !query.data || (query.data.answered && state !== 'sent')) return null

  const toggle = (value: SurveyBlocker) =>
    setBlockers((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : current.length < MAX_BLOCKERS
          ? [...current, value]
          : current,
    )

  async function send() {
    setState('sending')
    try {
      await answerSurvey(FOUNDERS_SURVEY, { goal: goal.trim(), blockers, next: next.trim() })
      setState('sent')
    } catch (error) {
      // Answered on another device: the same thanks.
      setState(error instanceof ApiError && error.status === 409 ? 'sent' : 'failed')
    }
    void queryClient.invalidateQueries({ queryKey: ['survey', FOUNDERS_SURVEY] })
  }

  if (state === 'sent') {
    return (
      <Card as="section" aria-labelledby="founders-survey" className="space-y-2 p-5">
        <h2 id="founders-survey" className="font-semibold text-night">
          {t('foundersSurvey.thanksTitle')}
        </h2>
        <output className="block text-sm font-light text-copy">{t('foundersSurvey.thanks')}</output>
      </Card>
    )
  }

  const ready = goal.trim().length >= 2 && blockers.length > 0

  return (
    <Card as="section" aria-labelledby="founders-survey" className="space-y-4 p-5">
      <div>
        <p className="text-xs font-semibold text-blue">{t('foundersSurvey.badge')}</p>
        <h2 id="founders-survey" className="mt-1 text-lg font-semibold text-night">
          {t('foundersSurvey.title')}
        </h2>
        <p className="mt-1 text-sm font-light text-copy">{t('foundersSurvey.intro')}</p>
      </div>
      <TextField
        label={t('foundersSurvey.goal')}
        hint={t('foundersSurvey.goalHint')}
        maxLength={200}
        value={goal}
        onChange={(event) => setGoal(event.target.value)}
      />
      <Toggles
        legend={t('foundersSurvey.blockers', { max: MAX_BLOCKERS })}
        options={SURVEY_BLOCKERS.map((value) => ({
          value,
          label: t(`foundersSurvey.blocker_${value}`),
          icon: ICONS[value],
        }))}
        selected={blockers}
        onToggle={toggle}
      />
      <TextAreaField
        label={t('foundersSurvey.next')}
        hint={t('foundersSurvey.nextHint')}
        maxLength={500}
        value={next}
        onChange={(event) => setNext(event.target.value)}
      />
      {state === 'failed' && (
        <p role="alert" className="text-sm text-coral">
          {t('foundersSurvey.failed')}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" disabled={!ready || state === 'sending'} onClick={() => void send()}>
          {t('foundersSurvey.send')}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            markLater()
            setHidden(true)
          }}
        >
          {t('foundersSurvey.later')}
        </Button>
      </div>
    </Card>
  )
}
