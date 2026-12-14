import { useTranslation } from 'react-i18next'
import { Icon } from './icons'
import { Card } from './ui/Card'

/**
 * Where the app has something this account cannot use (docs/decisoes/0036): it says so and nothing else. No price, no
 * button, no link, no name of a plan.
 */
export function Unavailable({ card = false }: { card?: boolean }) {
  const { t } = useTranslation()
  const note = (
    <p className="flex items-center justify-center gap-2 text-sm font-semibold text-muted">
      <Icon name="lock" className="size-4 shrink-0" />
      {t('access.unavailable')}
    </p>
  )
  return card ? (
    <Card tone="gray" className="p-5">
      {note}
    </Card>
  ) : (
    <div className="mt-2">{note}</div>
  )
}
