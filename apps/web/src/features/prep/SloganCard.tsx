import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ROUND_SECONDS } from '../../domain/prep'

/** "Melhora 1% por dia": the daily minimum is a round of 3 minutes, and it already counts the day. */
export function SloganCard({ round }: { round?: { to: string; done: boolean } }) {
  const { t } = useTranslation()
  return (
    <Card tone="coal" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xl font-extrabold text-gold">{t('prep.slogan')}</p>
        <p className="text-sm text-white/80">{t('prep.sloganBody', { count: ROUND_SECONDS / 60 })}</p>
      </div>
      {round &&
        (round.done ? (
          <p className="flex items-center gap-2 font-semibold text-white">
            <Icon name="check" className="size-4 text-success" />
            {t('prep.roundDone')}
          </p>
        ) : (
          <ButtonLink to={round.to} variant="onDark">
            {t('prep.roundStart')}
          </ButtonLink>
        ))}
    </Card>
  )
}
