import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { SelectField, TextAreaField, TextField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { listMyAds, sendAd, type Advertiser } from '../../data/ads'
import { useCareers } from '../../data/queries'
import { ApiError } from '../../lib/api'
import { MentorWorkList } from '../mentors/MentorWorkList'

/** What the server takes (WritesAds). */
const TITLE = { min: 5, max: 100 }
const BODY = { min: 20, max: 500 }
const MAX_DAYS = 90
const DAY = 86_400_000

/** "2026-12-02", today in Luanda's calendar, plus `days`. */
const isoDay = (days: number) => new Date(Date.now() + 3_600_000 + days * DAY).toISOString().slice(0, 10)

/**
 * The ads of an institution or a mentor (ADR 0030): the ones sent, with what the team answered, and the form for a
 * new one with a link to their own site. A mentor announces only for their careers; an institution for any.
 */
export function MyAds({ by, careers }: { by: Advertiser; careers?: string[] }) {
  const { t, i18n } = useTranslation()
  const [writing, setWriting] = useState(false)
  const ads = useQuery({ queryKey: ['my-ads', by], queryFn: () => listMyAds(by) })
  const { data: catalogue = [] } = useCareers()
  const nameOf = (slug: string) => catalogue.find((career) => career.slug === slug)?.name ?? slug
  const options = (careers ?? catalogue.filter((career) => career.detailed).map((career) => career.slug))
    .map((slug) => ({ value: slug, label: nameOf(slug) }))
    .toSorted((a, b) => a.label.localeCompare(b.label))
  const items = ads.data?.map((ad) => ({
    ...ad,
    detail: t('ads.detail', {
      date: new Date(`${ad.endsOn}T12:00:00Z`).toLocaleDateString(i18n.language),
      url: ad.url,
    }),
  }))

  return writing ? (
    <AdForm by={by} careers={options} onDone={() => setWriting(false)} />
  ) : (
    <MentorWorkList
      items={items}
      failed={ads.isError}
      careerName={(slug) => (slug ? nameOf(slug) : t('ads.anyCareer'))}
      prefix="ads"
      onWrite={() => setWriting(true)}
    />
  )
}

type AdFormProps = { by: Advertiser; careers: { value: string; label: string }[]; onDone: () => void }

function AdForm({ by, careers, onDone }: AdFormProps) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [career, setCareer] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [url, setUrl] = useState('')
  const [endsOn, setEndsOn] = useState(isoDay(30))
  const [tried, setTried] = useState(false)
  const ok = {
    title: title.trim().length >= TITLE.min,
    body: body.trim().length >= BODY.min,
    url: /^https:\/\/[^\s/]+\.[^\s]+$/.test(url.trim()),
    endsOn: endsOn > isoDay(0) && endsOn <= isoDay(MAX_DAYS),
  }
  const send = useMutation({
    mutationFn: () =>
      sendAd(by, {
        ...(career ? { career } : {}),
        title: title.trim(),
        body: body.trim(),
        url: url.trim(),
        endsOn,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['my-ads', by] })
      onDone()
    },
  })
  const status = send.error instanceof ApiError ? send.error.status : 0

  return (
    <Panel id="ad-write" icon="megaphone" title={t('ads.write')} className="mt-6">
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
          label={t('ads.career')}
          placeholder={t('ads.anyCareer')}
          options={careers}
          value={career}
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
          label={t('ads.body')}
          value={body}
          rows={4}
          maxLength={BODY.max}
          error={tried && !ok.body ? t('mentorSim.tooShort', { min: BODY.min }) : null}
          onChange={(event) => setBody(event.target.value)}
        />
        <TextField
          label={t('ads.url')}
          hint={t('ads.urlHint')}
          type="url"
          inputMode="url"
          placeholder="https://"
          value={url}
          error={tried && !ok.url ? t('ads.urlInvalid') : null}
          onChange={(event) => setUrl(event.target.value)}
        />
        <TextField
          label={t('ads.endsOn')}
          type="date"
          min={isoDay(1)}
          max={isoDay(MAX_DAYS)}
          value={endsOn}
          error={tried && !ok.endsOn ? t('ads.endsOnRange', { days: MAX_DAYS }) : null}
          onChange={(event) => setEndsOn(event.target.value)}
        />
        <p className="text-xs font-light text-muted">{t('ads.rules')}</p>
        {send.isError && (
          <p className="text-sm font-normal text-coral">
            {t(status === 422 ? 'ads.refused' : status === 409 ? 'ads.tooMany' : 'mentorSim.sendFailed')}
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
