import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import type { PublicAd } from '../../data/ads'
import { useAds } from '../../data/queries'
import { useMinor } from '../mentors/useVisibleMentors'

/** One ad, always marked as one, with who announces it and the way out to their site. */
function AdCard({ ad }: { ad: PublicAd }) {
  const { t, i18n } = useTranslation()
  return (
    <Card as="article" className="flex h-full flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Chip tone="gold">{t('ads.label')}</Chip>
        <span className="text-xs font-light text-muted">
          {t('ads.until', { date: new Date(`${ad.endsOn}T12:00:00Z`).toLocaleDateString(i18n.language) })}
        </span>
      </div>
      <h3 className="text-base font-semibold text-night">{ad.title}</h3>
      <p className="text-sm leading-relaxed font-light whitespace-pre-wrap text-copy">{ad.body}</p>
      <p className="text-xs font-light text-muted">{t(`ads.by_${ad.by.kind}`, { name: ad.by.name ?? '' })}</p>
      <a
        href={ad.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1 self-start text-sm font-semibold text-blue underline underline-offset-2"
      >
        {t('ads.open')}
        <Icon name="arrowRight" className="size-4" />
      </a>
    </Card>
  )
}

type AdsListProps = {
  careerSlug?: string
  /** How many to show at most (all when absent). */
  limit?: number
  /** Said when there is none; nothing at all when absent. */
  empty?: string
}

/**
 * "Formações e ofertas" (ADR 0030): the ads the team published, of a career or all. A minor (or someone whose age is
 * unknown) gets only the institutions'. They never decide anything else the app shows.
 */
export function AdsList({ careerSlug, limit, empty }: AdsListProps) {
  const minor = useMinor()
  const { data: ads = [], isPending } = useAds(careerSlug, minor)
  if (isPending) return null
  if (ads.length === 0) return empty ? <p className="text-sm font-light text-muted">{empty}</p> : null

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {ads.slice(0, limit).map((ad) => (
        <li key={ad.id}>
          <AdCard ad={ad} />
        </li>
      ))}
    </ul>
  )
}
