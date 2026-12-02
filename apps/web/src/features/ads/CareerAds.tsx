import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { ButtonLink } from '../../components/ui/Button'
import { useAds } from '../../data/queries'
import { useMinor } from '../mentors/useVisibleMentors'
import { AdsList } from './AdsList'

/** On the career page: two of its ads at most, marked, and the way to all of them. Nothing when there is none. */
export function CareerAds({ careerSlug }: { careerSlug: string }) {
  const { t } = useTranslation()
  const { data: ads = [] } = useAds(careerSlug, useMinor())
  if (ads.length === 0) return null

  return (
    <section aria-labelledby="career-ads" className="mt-6">
      <h3 id="career-ads" className="flex items-center gap-2 text-base font-semibold text-night">
        <Icon name="megaphone" className="size-5" />
        {t('ads.title')}
      </h3>
      <div className="mt-3">
        <AdsList careerSlug={careerSlug} limit={2} />
      </div>
      <ButtonLink to="/oportunidades?tab=ofertas" variant="secondary" size="sm" className="mt-3">
        {t('ads.seeAll')}
      </ButtonLink>
    </section>
  )
}
