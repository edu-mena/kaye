import { App } from '@capacitor/app'
import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { SignInNotice } from './SignInNotice'
import { TABS } from './tabs'

/**
 * Around every screen of the app: Android's "back" button. It closes an open dialog; on a tab's first screen it goes
 * to Hoje, and from Hoje it leaves the app; anywhere else it goes back one screen.
 */
export function AppRoot() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const listener = App.addListener('backButton', ({ canGoBack }) => {
      // The last one in the page is the one on top; closing it runs its own onClose.
      const dialog = [...document.querySelectorAll<HTMLDialogElement>('dialog[open]')].at(-1)
      if (dialog) dialog.close()
      else if (pathname === '/') void App.exitApp()
      else if (canGoBack && !TABS.some((tab) => tab.path === pathname)) void navigate(-1)
      else void navigate('/', { replace: true })
    })
    return () => {
      void listener.then((handle) => handle.remove())
    }
  }, [navigate, pathname])

  return (
    <>
      <Outlet />
      <SignInNotice />
    </>
  )
}
