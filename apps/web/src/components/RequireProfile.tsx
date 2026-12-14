import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { isNativeApp } from '../lib/platform'
import { useUser } from '../state/userStore'

/**
 * The app needs an account: someone without one sees the landing page ("Entra para ver isto") and, after signing in,
 * comes back to this very address, filters and card included. The Android app has no landing page: straight to signing in.
 */
export function RequireProfile({ children }: { children: ReactNode }) {
  const { profile } = useUser()
  const location = useLocation()

  if (!profile) {
    const here = `${location.pathname}${location.search}${location.hash}`
    const entry = isNativeApp() ? '/entrar' : '/'
    return <Navigate to={`${entry}?next=${encodeURIComponent(here)}`} replace />
  }
  return <>{children}</>
}
