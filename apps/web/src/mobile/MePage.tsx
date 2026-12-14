import { useTranslation } from 'react-i18next'
import { Subheading } from '../components/DetailLayout'
import { PageHeader } from '../components/ui/PageHeader'
import { AccountCard } from './AccountCard'
import { LinkRows } from './LinkRows'
import type { Tab } from './tabs'

// What is the person's own comes first; the app's settings and help after.
const LINES = {
  '/perfil': 'profile',
  '/plano': 'plan',
  '/cv': 'cv',
  '/prazos': 'deadlines',
  '/ranking': 'ranking',
  '/notificacoes': 'notifications',
  '/suporte': 'support',
  '/configuracoes': 'settings',
} as const

const APP = new Set(['/notificacoes', '/suporte', '/configuracoes'])

/** Eu: the account, then the person's screens and the app's. */
export function MePage({ tab }: { tab: Tab }) {
  const { t } = useTranslation()
  const rows = tab.links.map((link) => ({
    ...link,
    title: t(`nav.${link.key}`),
    line: t(`app.me.${LINES[link.to as keyof typeof LINES]}`),
  }))
  const groups = [
    { label: t('app.me.journey'), rows: rows.filter((row) => !APP.has(row.to)) },
    { label: t('app.me.app'), rows: rows.filter((row) => APP.has(row.to)) },
  ]

  return (
    <>
      <PageHeader compact title={t(`nav.${tab.label}`)} />
      <div className="mx-auto max-w-xl">
        <AccountCard />
        {groups.map((group, index) => (
          <section key={group.label} className="mt-6">
            <Subheading className="px-1">{group.label}</Subheading>
            <LinkRows label={group.label} rows={group.rows} index={index + 1} />
          </section>
        ))}
      </div>
    </>
  )
}
