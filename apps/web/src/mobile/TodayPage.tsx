import { Navigate } from 'react-router'
import { useAccount } from '../state/accountSync'
import { useUser } from '../state/userStore'
import { TabPage } from './TabPage'
import type { Tab } from './tabs'

/** Hoje opens with or without a profile (no landing page); a new Google account still goes to the onboarding. */
export function TodayPage({ tab }: { tab: Tab }) {
  const { profile } = useUser()
  const { status } = useAccount()
  if (!profile && status === 'signedIn') return <Navigate to="/entrar" replace />
  return <TabPage tab={tab} />
}
