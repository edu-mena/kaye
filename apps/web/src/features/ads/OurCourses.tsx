import type { TFunction } from 'i18next'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/Field'
import {
  FEE_YEAR,
  offerChanges,
  offerDraft,
  proposeOfferChanges,
  type OfferField,
  type OwnOffer,
} from '../../data/institution'
import { formatKz } from '../../domain/format'
import { ProposalForm } from './ProposalForm'

/** The smallest fee the server takes, in kwanzas. */
const MIN_FEE = 1000

/**
 * "Os nossos cursos" (ADR 0032): each course of the institution with its length and its most recent fee, and a
 * form to propose the faculty, the length and the fee of an academic year. A reviewer approves each proposal.
 */
export function OurCourses({ offers }: { offers: OwnOffer[] }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section aria-labelledby="our-courses" className="mt-6">
      <h3 id="our-courses" className="text-sm font-semibold text-night">
        {t('ourPage.coursesTitle')}
      </h3>
      <p className="mt-1 text-sm font-light text-copy">{t('ourPage.coursesExplain')}</p>
      {offers.length === 0 ? (
        <p className="mt-3 text-sm font-light text-muted">{t('ourPage.noCourses')}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {offers.map((offer) => (
            <li key={offer.id} className="rounded-xl border border-line p-3 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-normal text-night">{offer.name}</p>
                  <p className="text-xs font-light text-muted">{summary(offer, t)}</p>
                </div>
                {open !== offer.id && (
                  <Button size="xs" variant="secondary" onClick={() => setOpen(offer.id)}>
                    {t('ourPage.proposeCourse')}
                  </Button>
                )}
              </div>
              {open === offer.id && <OfferForm offer={offer} onDone={() => setOpen(null)} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function summary(offer: OwnOffer, t: TFunction) {
  return [
    offer.durationMonths ? t('ourPage.months', { count: offer.durationMonths }) : null,
    offer.fee
      ? t(offer.fee.statedByInstitution ? 'ourPage.feeStated' : 'ourPage.feeShown', {
          value: formatKz(offer.fee.monthly),
          year: offer.fee.year,
        })
      : t('ourPage.noFee'),
  ]
    .filter(Boolean)
    .join(' · ')
}

function OfferForm({ offer, onDone }: { offer: OwnOffer; onDone: () => void }) {
  const { t } = useTranslation()
  const [draft, setDraft] = useState(() => offerDraft(offer))
  const changes = offerChanges(offer, draft)
  const fee = changes.monthly_fee
  const problem =
    'monthly_fee' in changes && (typeof fee !== 'number' || fee < MIN_FEE)
      ? t('ourPage.feeInvalid', { min: formatKz(MIN_FEE) })
      : 'fee_year' in changes && !FEE_YEAR.test(String(changes.fee_year))
        ? t('ourPage.yearInvalid')
        : null
  const field = (name: OfferField) => ({
    label: t(`ourPage.field_${name}`),
    value: draft[name],
    onChange: (event: { target: { value: string } }) => setDraft({ ...draft, [name]: event.target.value }),
  })

  return (
    <ProposalForm
      changed={Object.keys(changes).length}
      problem={problem}
      send={(extras) => proposeOfferChanges(offer.id, { changes, ...extras })}
      onDone={onDone}
    >
      <TextField {...field('faculty')} maxLength={191} />
      <TextField {...field('duration_months')} type="number" min={1} max={120} />
      <TextField {...field('monthly_fee')} hint={t('ourPage.feeHint')} type="number" min={MIN_FEE} />
      <TextField {...field('fee_year')} placeholder="2026/27" maxLength={7} />
    </ProposalForm>
  )
}
