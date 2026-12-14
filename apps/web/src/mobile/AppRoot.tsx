import { App } from '@capacitor/app'
import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { siteOrigin } from '../lib/siteOrigin'
import { SignInNotice } from './SignInNotice'
import { TABS } from './tabs'

/**
 * Around every screen of the app: Android's "back" button. It closes an open dialog; on a tab's first screen it goes
 * to Hoje, and from Hoje it leaves the app; anywhere else it goes back one screen.
 *
 * And a link to the website (in a notice or a news item from the server) stays in the app: the website's pages may
 * lead to a payment (docs/decisoes/0036). Other addresses open outside, as Capacitor does by itself.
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

  useEffect(() => {
    const site = siteOrigin()
    const stayInApp = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a')
      // The app's own links have the app's origin, never the website's.
      if (!link || link.origin !== site || site === window.location.origin) return
      event.preventDefault()
      void navigate(`${link.pathname}${link.search}${link.hash}`)
    }
    document.addEventListener('click', stayInApp, true)
    return () => document.removeEventListener('click', stayInApp, true)
  }, [navigate])

  return (
    <>
      <Outlet />
      <SignInNotice />
    </>
  )
}
