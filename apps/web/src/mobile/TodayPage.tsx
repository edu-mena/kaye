import { useTranslation } from 'react-i18next'
import { Link, Navigate } from 'react-router'
import { Icon } from '../components/icons'
import { PageHeader } from '../components/ui/PageHeader'
import { DailyChallenge } from '../features/home/DailyChallenge'
import { Streak } from '../features/home/Streak'
import { stagger } from '../lib/ui'
import { useAccount } from '../state/accountSync'
import { useUnseenNotifications } from '../state/notifications'
import { useUser } from '../state/userStore'
import { DeadlinesCard } from './DeadlinesCard'
import { KursoCard } from './KursoCard'

/** The bell to the notifications, with a dot when there is something not seen. */
function Bell() {
  const { t } = useTranslation()
  const unseen = useUnseenNotifications()
  return (
    <Link
      to="/notificacoes"
      className="relative grid size-11 shrink-0 place-items-center rounded-full bg-surface text-night shadow-card"
    >
      <Icon name="bell" className="size-5" />
      {unseen > 0 && (
        <span className="absolute top-2 right-2 size-2.5 rounded-full bg-gold ring-2 ring-surface" />
      )}
      <span className="sr-only">{t('nav.notifications')}</span>
    </Link>
  )
}

/**
 * Hoje, what there is to do today: the Kurso left half-way, the day's challenge, the streak and the deadlines
 * coming up. It opens with or without a profile (no landing page); a new Google account still goes to the onboarding.
 */
export function TodayPage() {
  const { t } = useTranslation()
  const { profile } = useUser()
  const { status } = useAccount()
  if (!profile && status === 'signedIn') return <Navigate to="/entrar" replace />

  return (
    <>
      <PageHeader compact title={t('nav.tabToday')} action={<Bell />} />
      <div className="mx-auto max-w-xl space-y-4">
        {[KursoCard, DailyChallenge, Streak, DeadlinesCard].map((Part, index) => (
          // The challenge renders nothing while the catalogue loads: no gap for it then.
          <div key={Part.name} className="rise empty:hidden" style={stagger(index)}>
            <Part />
          </div>
        ))}
      </div>
    </>
  )
}
