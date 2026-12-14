import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { isNativeApp } from '../../lib/platform'
import { useIsMentor } from '../mentors/useIsMentor'
import { AdsList } from './AdsList'
import { useInstitution } from './useInstitution'

/**
 * The "Formações e ofertas" tab of Oportunidades (ADR 0030): what they are (ads, read by the team, never in the
 * recommendations), the list, and the way to announce for who can.
 */
export function AdsTab() {
  const { t } = useTranslation()
  const { institution } = useInstitution()
  const { isMentor } = useIsMentor()
  // Both screens are only on the website.
  const announceAt = isNativeApp()
    ? null
    : institution
      ? '/instituicao'
      : isMentor
        ? '/mentor/revisoes'
        : null

  return (
    <div className="space-y-4">
      <Card tone="gray" className="flex items-start gap-3">
        <Icon name="info" className="mt-0.5 size-5 shrink-0" />
        <p className="text-sm font-light text-copy">{t('ads.explain')}</p>
      </Card>
      {announceAt && (
        <ButtonLink to={announceAt} variant="secondary" size="sm">
          <Icon name="megaphone" className="size-4" />
          {t('ads.announce')}
        </ButtonLink>
      )}
      <AdsList empty={t('ads.noneNow')} />
    </div>
  )
}
