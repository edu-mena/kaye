import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet, ScrollRestoration, useLocation, useMatches, useNavigate } from 'react-router'
import { AppStatus } from '../app/AppStatus'
import type { RouteHandle } from '../app/Layout'
import logo from '../assets/kaye-logo.png'
import { AccountPrompt } from '../components/AccountPrompt'
import { asksForAreas } from '../components/asksForAreas'
import { Icon } from '../components/icons'
import { InterestGate } from '../components/InterestGate'
import { WhatsNewPopup } from '../features/home/WhatsNewPopup'
import { useFocusMode } from '../lib/focusMode'
import { useUser } from '../state/userStore'
import { TABS, tabOf } from './tabs'

// The phone's own bars (safe areas). Capacitor sets the --safe-area-inset-* variables where the Android WebView
// does not fill env() in.
const TOP = 'pt-[var(--safe-area-inset-top,env(safe-area-inset-top))]'
const BOTTOM = 'pb-[var(--safe-area-inset-bottom,env(safe-area-inset-bottom))]'
const SIDES =
  'pr-[var(--safe-area-inset-right,env(safe-area-inset-right))] pl-[var(--safe-area-inset-left,env(safe-area-inset-left))]'

const END = 'pb-[calc(1.5rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]'
const FOCUS = `max-w-3xl pt-[calc(1.5rem+var(--safe-area-inset-top,env(safe-area-inset-top,0px)))] ${END}`
const TABBED = 'max-w-5xl pt-3 pb-[calc(6rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]'

/** For a screen outside the layout (signing in): only the safe areas. */
export function SafeScreen() {
  return (
    <div className={`${TOP} ${BOTTOM} ${SIDES}`}>
      <Outlet />
    </div>
  )
}

/**
 * What the app adds to a route's `handle`. `full`: an exercise or a reading that takes the whole screen, with only
 * "back" above it (no tabs at the bottom).
 */
export type AppHandle = RouteHandle & { full?: boolean }

/** The app's frame: a header with "back" off the tabs, and the four tabs at the bottom. */
export function AppLayout() {
  const { t } = useTranslation()
  const user = useUser()
  const navigate = useNavigate()
  const { pathname, key } = useLocation()
  const handles = useMatches().map((match) => match.handle as AppHandle | undefined)
  const reader = handles.some((handle) => handle?.reader)
  const full = handles.some((handle) => handle?.full)
  const focus = useFocusMode() || reader
  const isTab = TABS.some((tab) => tab.path === pathname)
  const current = tabOf(pathname)

  // Sticky bars inside the screens sit under the header.
  const space = focus ? '0px' : 'calc(var(--safe-area-inset-top,env(safe-area-inset-top,0px)) + 3.5rem)'

  return (
    <div className={`min-h-dvh ${SIDES}`} style={{ '--topbar-space': space } as CSSProperties}>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-night px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('common.skipToContent')}
      </a>
      {!focus && (
        <header className={`sticky top-0 z-30 bg-surface shadow-card ${TOP}`}>
          <div className="flex h-14 items-center px-3">
            {isTab ? (
              <img src={logo} alt="Kayé" className="h-7 w-auto" />
            ) : (
              <button
                type="button"
                // The first screen opened has nowhere to go back to: its tab.
                onClick={() => void (key === 'default' ? navigate(current.path) : navigate(-1))}
                className="flex h-11 items-center gap-2 rounded-full pr-3 text-sm font-semibold text-night"
              >
                <Icon name="arrowLeft" className="size-5" />
                {t('common.back')}
              </button>
            )}
          </div>
        </header>
      )}
      <main
        id="conteudo"
        // The reader brings its own bars, safe areas included.
        className={reader ? '' : `mx-auto px-3 ${focus ? FOCUS : full ? `max-w-3xl pt-3 ${END}` : TABBED}`}
      >
        <Outlet />
      </main>
      {!focus && !full && (
        <nav
          aria-label={t('nav.label')}
          className={`fixed inset-x-0 bottom-0 z-20 bg-surface shadow-lift ${BOTTOM} ${SIDES}`}
        >
          <ul className="mx-auto grid max-w-lg grid-cols-4">
            {TABS.map((tab) => {
              const active = tab === current
              return (
                <li key={tab.path}>
                  <Link
                    to={tab.path}
                    // Moving between tabs does not pile up history: "back" from a tab goes to Hoje.
                    replace
                    aria-current={active ? 'page' : undefined}
                    className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-night"
                  >
                    <span
                      className={`grid h-8 w-14 place-items-center rounded-full ${active ? 'bg-night text-white' : ''}`}
                    >
                      <Icon name={tab.icon} className="size-5" />
                    </span>
                    {t(`nav.${tab.label}`)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
      <InterestGate />
      <WhatsNewPopup paused={focus || full || asksForAreas(user)} />
      <AccountPrompt />
      <AppStatus />
      <ScrollRestoration />
    </div>
  )
}
