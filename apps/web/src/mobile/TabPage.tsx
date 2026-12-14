import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../components/icons'
import { PageHeader } from '../components/ui/PageHeader'
import type { Tab } from './tabs'

/** A tab's first screen: what it holds, as a list. */
export function TabPage({ tab }: { tab: Tab }) {
  const { t } = useTranslation()
  const title = t(`nav.${tab.label}`)

  return (
    <>
      <PageHeader title={title} />
      <ul aria-label={title} className="space-y-2">
        {tab.links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex min-h-14 items-center gap-3 rounded-card bg-surface px-4 py-3 text-sm font-normal text-night shadow-card"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-night text-gold">
                <Icon name={link.icon} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">{t(`nav.${link.key}`)}</span>
              <Icon name="arrowRight" className="size-4 shrink-0 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
