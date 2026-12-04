import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { SelectField } from '../../components/ui/Field'
import { Segmented } from '../../components/ui/Segmented'
import { putStudyHour } from '../../data/account'
import { setMyStudyHour, useAccount } from '../../state/accountSync'

// The hour of the daily study reminder (ADR 0033, section 7). The server's kaye:study-reminders sends it at that
// hour, Angola time, only if the person did not study that day, at most once a day and never from 22h to 7h.

type Period = 'morning' | 'afternoon' | 'evening'

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

/** The hours of each part of the day: the same 7 to 21 the server accepts (StudyReminders). */
const PERIODS: Record<Period, number[]> = {
  morning: range(7, 11),
  afternoon: range(12, 17),
  evening: range(18, 21),
}
const PERIOD_NAMES = Object.keys(PERIODS) as Period[]

const periodOf = (hour: number | null): Period =>
  PERIOD_NAMES.find((period) => hour !== null && PERIODS[period].includes(hour)) ?? 'evening'

/** On this device, the question in the subject was answered "Agora não": it is not asked again. */
const ASKED_KEY = 'kaye.studyHourAsked'

function wasAsked(): boolean {
  try {
    return localStorage.getItem(ASKED_KEY) === '1'
  } catch {
    return false
  }
}

function markAsked() {
  try {
    localStorage.setItem(ASKED_KEY, '1')
  } catch {
    // Without storage the question may come back; nothing else breaks.
  }
}

/** The part of the day and the hour, saved on the account; with an hour already set, it can be turned off. */
function StudyHourForm({ current, onSaved }: { current: number | null; onSaved?: () => void }) {
  const { t } = useTranslation()
  const [period, setPeriod] = useState<Period>(periodOf(current))
  const [hour, setHour] = useState<number | null>(current)
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle')

  async function save(next: number | null) {
    setState('saving')
    try {
      const answer = await putStudyHour(next)
      setMyStudyHour(answer.studyHour)
      setHour(answer.studyHour)
      setState('saved')
      onSaved?.()
    } catch {
      setState('failed')
    }
  }

  const choose = (next: Period | null) => {
    if (!next) return
    setPeriod(next)
    if (hour !== null && !PERIODS[next].includes(hour)) setHour(null)
  }

  return (
    <div className="space-y-3">
      <Segmented
        label={t('studyHour.period')}
        options={PERIOD_NAMES.map((value) => ({ value, label: t(`studyHour.${value}`) }))}
        value={period}
        onChange={choose}
        wrap
      />
      <SelectField
        label={t('studyHour.hour')}
        placeholder={t('studyHour.pick')}
        options={PERIODS[period].map((value) => ({
          value: String(value),
          label: t('studyHour.hourOption', { hour: value }),
        }))}
        value={hour === null ? '' : String(hour)}
        onChange={(event) => setHour(event.target.value === '' ? null : Number(event.target.value))}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          disabled={hour === null || hour === current || state === 'saving'}
          onClick={() => void save(hour)}
        >
          {t('studyHour.save')}
        </Button>
        {current !== null && (
          <Button size="sm" variant="ghost" disabled={state === 'saving'} onClick={() => void save(null)}>
            {t('studyHour.off')}
          </Button>
        )}
      </div>
      <output className="block text-xs font-light text-muted">
        {state === 'saved' && t('studyHour.saved')}
      </output>
      {state === 'failed' && (
        <p role="alert" className="text-sm text-coral">
          {t('studyHour.failed')}
        </p>
      )}
    </div>
  )
}

/** In the settings and in the notifications: the current hour and the form, for whoever has an account. */
export function StudyHourSettings() {
  const { t } = useTranslation()
  const { status, me } = useAccount()
  if (status !== 'signedIn' || !me) return null
  return (
    <div className="space-y-3">
      <p className="text-xs font-light text-muted">
        {me.studyHour === null ? t('studyHour.none') : t('studyHour.current', { hour: me.studyHour })}{' '}
        {t('studyHour.consentHint')}
      </p>
      <StudyHourForm current={me.studyHour} />
    </div>
  )
}

/** On entering a subject: asked once, to whoever has an account and no hour yet. */
export function StudyHourQuestion() {
  const { t } = useTranslation()
  const { status, me } = useAccount()
  const [asked, setAsked] = useState(wasAsked)
  if (status !== 'signedIn' || !me || me.studyHour !== null || asked) return null

  const close = () => {
    markAsked()
    setAsked(true)
  }

  return (
    <Card as="section" aria-labelledby="study-hour" className="space-y-3">
      <div>
        <h2 id="study-hour" className="font-semibold text-night">
          {t('studyHour.question')}
        </h2>
        <p className="text-sm text-muted">{t('studyHour.body')}</p>
      </div>
      <StudyHourForm current={null} onSaved={markAsked} />
      <Button size="sm" variant="ghost" onClick={close}>
        {t('studyHour.later')}
      </Button>
    </Card>
  )
}
