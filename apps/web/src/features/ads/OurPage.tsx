import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { TextAreaField, TextField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import {
  asText,
  changedFields,
  getInstitutionPage,
  PAGE_FIELDS,
  proposeChanges,
  type Draft,
  type InstitutionPageData,
  type PageField,
} from '../../data/institution'
import { ApiError } from '../../lib/api'

/**
 * "A nossa página" (ADR 0031): the institution proposes changes to its own facts (never its name or type). Each
 * proposal waits for a Kayé reviewer, as the AI's do; the page changes only when it is approved.
 */
export function OurPage() {
  const { t } = useTranslation()
  const page = useQuery({ queryKey: ['institution-page'], queryFn: getInstitutionPage })
  const [editing, setEditing] = useState(false)

  if (page.isPending) return null
  if (!page.data) return <p className="mt-6 text-sm font-normal text-coral">{t('ourPage.failed')}</p>

  return (
    <Panel
      id="our-page"
      icon="building"
      title={t('ourPage.title')}
      className="mt-6"
      action={
        editing ? null : (
          <Button size="xs" variant="secondary" onClick={() => setEditing(true)}>
            {t('ourPage.propose')}
          </Button>
        )
      }
    >
      <p className="text-sm font-light text-copy">{t('ourPage.explain')}</p>
      {editing && <PageForm page={page.data} onDone={() => setEditing(false)} />}
      <Proposals page={page.data} />
    </Panel>
  )
}

function Proposals({ page }: { page: InstitutionPageData }) {
  const { t, i18n } = useTranslation()
  if (page.proposals.length === 0) {
    return <p className="mt-4 text-sm font-light text-muted">{t('ourPage.none')}</p>
  }
  return (
    <ul className="mt-4 space-y-3">
      {page.proposals.map((proposal) => (
        <li key={proposal.id} className="rounded-xl border border-line p-3 text-sm">
          <p className="font-normal text-night">
            {proposal.fields.map((field) => t(`ourPage.field_${field as PageField}`)).join(', ')}
          </p>
          <p className="text-xs font-light text-muted">
            {new Date(proposal.sentAt).toLocaleDateString(i18n.language)} ·{' '}
            {t(`ourPage.status_${proposal.status}`)}
          </p>
          {proposal.reason && (
            <p className="mt-1 text-xs font-light text-copy">{t('ads.note', { note: proposal.reason })}</p>
          )}
        </li>
      ))}
    </ul>
  )
}

function PageForm({ page, onDone }: { page: InstitutionPageData; onDone: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [draft, setDraft] = useState<Draft>(
    () => Object.fromEntries(PAGE_FIELDS.map((field) => [field, asText(page.values[field])])) as Draft,
  )
  const [source, setSource] = useState('')
  const [note, setNote] = useState('')
  const [empty, setEmpty] = useState(false)
  const changes = changedFields(page.values, draft)
  const send = useMutation({
    mutationFn: () =>
      proposeChanges({
        changes,
        ...(source.trim() ? { source: source.trim() } : {}),
        ...(note.trim() ? { note: note.trim() } : {}),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['institution-page'] })
      onDone()
    },
  })
  const status = send.error instanceof ApiError ? send.error.status : 0
  const failure = empty
    ? t('ourPage.nothingChanged')
    : !send.error
      ? null
      : status === 422
        ? t('ourPage.invalid')
        : t('mentorSim.sendFailed')
  const field = (name: PageField) => ({
    label: t(`ourPage.field_${name}`),
    value: draft[name],
    onChange: (event: { target: { value: string } }) => setDraft({ ...draft, [name]: event.target.value }),
  })

  return (
    <form
      noValidate
      className="mt-4 space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        const nothing = Object.keys(changes).length === 0
        setEmpty(nothing)
        if (!nothing) send.mutate()
      }}
    >
      <TextAreaField {...field('summary')} hint={t('ourPage.summaryHint')} rows={5} maxLength={2000} />
      <TextField {...field('website')} type="url" inputMode="url" placeholder="https://" />
      <TextField {...field('phone')} type="tel" />
      <TextField {...field('email')} type="email" />
      <TextField {...field('address')} />
      <TextField {...field('maps_url')} type="url" inputMode="url" placeholder="https://" />
      <TextField {...field('min_age')} type="number" min={10} max={99} />
      <TextField
        label={t('ourPage.source')}
        hint={t('ourPage.sourceHint')}
        type="url"
        inputMode="url"
        placeholder="https://"
        value={source}
        onChange={(event) => setSource(event.target.value)}
      />
      <TextAreaField
        label={t('ourPage.note')}
        value={note}
        rows={2}
        maxLength={500}
        onChange={(event) => setNote(event.target.value)}
      />
      {failure && <p className="text-sm font-normal text-coral">{failure}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={send.isPending}>
          {t(send.isPending ? 'mentorSim.sending' : 'ourPage.send')}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone} disabled={send.isPending}>
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </form>
  )
}
