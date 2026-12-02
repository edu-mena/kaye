import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { MyAds } from './MyAds'
import { OurPage } from './OurPage'
import { useInstitution } from './useInstitution'

/**
 * "A minha instituição" (/instituicao, ADR 0030 and 0031): for the accounts the team linked to an institution, the
 * changes it proposes to its page and its ads in "Formações e ofertas". Nobody else sees anything here.
 */
export default function InstitutionPage() {
  const { t } = useTranslation()
  const { institution, isPending } = useInstitution()

  return (
    <>
      <PageHeader
        title={institution?.name ?? t('ads.institutionTitle')}
        subtitle={t('ads.institutionSubtitle')}
      />
      {isPending ? null : institution ? (
        <>
          <OurPage />
          <MyAds by="institution" />
        </>
      ) : (
        <Card tone="gray" className="mt-6 flex items-start gap-3">
          <Icon name="lock" className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm font-light text-copy">{t('ads.notInstitution')}</p>
        </Card>
      )}
    </>
  )
}
