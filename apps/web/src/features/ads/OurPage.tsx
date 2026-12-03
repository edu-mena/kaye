import { useQuery } from '@tanstack/react-query'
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
  type OfferField,
  type PageField,
} from '../../data/institution'
import { OurCourses } from './OurCourses'
import { ProposalForm } from './ProposalForm'

/**
 * "A nossa página" (ADR 0031 and 0032): the institution proposes changes to its own facts (never its name or type)
 * and to its courses' length and fee. Each proposal waits for a Kayé reviewer, as the AI's do; the catalogue changes
 * only when it is approved.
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
      <OurCourses offers={page.data.offers} />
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
            {proposal.offer && `${proposal.offer}: `}
            {proposal.fields.map((field) => t(`ourPage.field_${field as PageField | OfferField}`)).join(', ')}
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
  const [draft, setDraft] = useState<Draft>(
    () => Object.fromEntries(PAGE_FIELDS.map((field) => [field, asText(page.values[field])])) as Draft,
  )
  const changes = changedFields(page.values, draft)
  const field = (name: PageField) => ({
    label: t(`ourPage.field_${name}`),
    value: draft[name],
    onChange: (event: { target: { value: string } }) => setDraft({ ...draft, [name]: event.target.value }),
  })

  return (
    <ProposalForm
      changed={Object.keys(changes).length}
      send={(extras) => proposeChanges({ changes, ...extras })}
      onDone={onDone}
    >
      <TextAreaField {...field('summary')} hint={t('ourPage.summaryHint')} rows={5} maxLength={2000} />
      <TextField {...field('website')} type="url" inputMode="url" placeholder="https://" />
      <TextField {...field('phone')} type="tel" />
      <TextField {...field('email')} type="email" />
      <TextField {...field('address')} />
      <TextField {...field('maps_url')} type="url" inputMode="url" placeholder="https://" />
      <TextField {...field('min_age')} type="number" min={10} max={99} />
    </ProposalForm>
  )
}
