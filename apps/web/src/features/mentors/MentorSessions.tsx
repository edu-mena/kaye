import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { SelectField, TextAreaField, TextField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { listMySessions, proposeSession } from '../../data/mentor'
import { useCareers } from '../../data/queries'
import { ApiError } from '../../lib/api'
import { inSessionWindow, luandaIso, sessionTime } from '../sessions/sessionTime'
import { MentorWorkList } from './MentorWorkList'

/** What the server takes (MentorSessionController). */
const TITLE = { min: 5, max: 120 }
const DESCRIPTION = { min: 50, max: 1000 }
const CAPACITY = { min: 3, max: 30 }
const DURATIONS = ['30', '45', '60', '90', '120'] as const

/**
 * The mentor's group sessions (ADR 0030): the ones proposed, with what the team answered and how many signed up
 * (never who), and the form to propose one. The team schedules it with the call; the mentor never shares a contact.
 */
export function MentorSessions({ careers }: { careers: string[] }) {
  const { t, i18n } = useTranslation()
  const [writing, setWriting] = useState(false)
  const sessions = useQuery({ queryKey: ['mentor', 'sessions'], queryFn: listMySessions })
  const { data: catalogue = [] } = useCareers()
  const nameOf = (slug: string) => catalogue.find((career) => career.slug === slug)?.name ?? slug
  const items = sessions.data?.map((session) => ({
    ...session,
    detail: t('mentorSession.detail', {
      when: sessionTime(session.startsAt, i18n.language),
      registered: session.registered,
      capacity: session.capacity,
    }),
  }))

  return writing ? (
    <SessionForm
      careers={careers.map((slug) => ({ value: slug, label: nameOf(slug) }))}
      onDone={() => setWriting(false)}
    />
  ) : (
    <MentorWorkList
      items={items}
      failed={sessions.isError}
      careerName={nameOf}
      prefix="mentorSession"
      onWrite={() => setWriting(true)}
    />
  )
}

function SessionForm({
  careers,
  onDone,
}: {
  careers: { value: string; label: string }[]
  onDone: () => void
}) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [career, setCareer] = useState(careers.length === 1 ? (careers[0]?.value ?? '') : '')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [when, setWhen] = useState('')
  const [minutes, setMinutes] = useState<string>('60')
  const [capacity, setCapacity] = useState('10')
  const [tried, setTried] = useState(false)
  const startsAt = luandaIso(when)
  const people = Number(capacity)
  const ok = {
    career: career !== '',
    title: title.trim().length >= TITLE.min,
    description: description.trim().length >= DESCRIPTION.min,
    when: startsAt !== null && inSessionWindow(startsAt),
    capacity: Number.isInteger(people) && people >= CAPACITY.min && people <= CAPACITY.max,
  }
  const send = useMutation({
    mutationFn: () =>
      proposeSession({
        career,
        title: title.trim(),
        description: description.trim(),
        startsAt: startsAt ?? '',
        minutes: Number(minutes),
        capacity: people,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['mentor', 'sessions'] })
      onDone()
    },
  })
  const status = send.error instanceof ApiError ? send.error.status : 0

  return (
    <Panel id="session-write" icon="calendar" title={t('mentorSession.write')} className="mt-6">
      <form
        noValidate
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setTried(true)
          if (Object.values(ok).every(Boolean)) send.mutate()
        }}
      >
        <SelectField
          label={t('mentorSim.career')}
          placeholder={t('mentorSim.pickCareer')}
          options={careers}
          value={career}
          error={tried && !ok.career ? t('mentorSim.required') : null}
          onChange={(event) => setCareer(event.target.value)}
        />
        <TextField
          label={t('mentorSim.title')}
          value={title}
          maxLength={TITLE.max}
          error={tried && !ok.title ? t('mentorSim.tooShort', { min: TITLE.min }) : null}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextAreaField
          label={t('mentorSession.description')}
          hint={t('mentorSession.descriptionHint')}
          value={description}
          rows={5}
          maxLength={DESCRIPTION.max}
          error={tried && !ok.description ? t('mentorSim.tooShort', { min: DESCRIPTION.min }) : null}
          onChange={(event) => setDescription(event.target.value)}
        />
        <TextField
          label={t('mentorSession.when')}
          hint={t('mentorSession.whenHint')}
          type="datetime-local"
          value={when}
          error={tried && !ok.when ? t('mentorSession.whenRange') : null}
          onChange={(event) => setWhen(event.target.value)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label={t('mentorSession.minutes')}
            placeholder={t('mentorSession.minutes')}
            options={DURATIONS.map((value) => ({
              value,
              label: t('sessions.minutes', { count: Number(value) }),
            }))}
            value={minutes}
            onChange={(event) => setMinutes(event.target.value)}
          />
          <TextField
            label={t('mentorSession.capacity')}
            type="number"
            inputMode="numeric"
            min={CAPACITY.min}
            max={CAPACITY.max}
            value={capacity}
            error={tried && !ok.capacity ? t('mentorSession.capacityRange', CAPACITY) : null}
            onChange={(event) => setCapacity(event.target.value)}
          />
        </div>
        <p className="text-xs font-light text-muted">{t('mentorSession.rules')}</p>
        {send.isError && (
          <p className="text-sm font-normal text-coral">
            {t(
              status === 422
                ? 'mentorSim.refused'
                : status === 409
                  ? 'mentorSession.tooMany'
                  : 'mentorSim.sendFailed',
            )}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={send.isPending}>
            {t(send.isPending ? 'mentorSim.sending' : 'mentorSim.send')}
          </Button>
          <Button type="button" variant="ghost" onClick={onDone} disabled={send.isPending}>
            {t('mentorSim.cancel')}
          </Button>
        </div>
      </form>
    </Panel>
  )
}
