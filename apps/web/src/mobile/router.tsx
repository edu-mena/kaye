import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { screens, signInRoute } from '../app/router'
import { AppLoading } from '../components/AppLoading'
import { AppLayout, SafeScreen, type AppHandle } from './AppLayout'
import { AppRoot } from './AppRoot'
import { ExplorePage } from './ExplorePage'
import { MePage } from './MePage'
import { PracticePage } from './PracticePage'
import { TABS, type Tab } from './tabs'
import { TodayPage } from './TodayPage'

function tabRoute(tab: Tab): RouteObject {
  if (tab.path === '/') return { index: true, element: <TodayPage /> }
  const Page = { '/praticar': PracticePage, '/explorar': ExplorePage, '/eu': MePage }[tab.path]
  return { path: tab.path.slice(1), element: <Page tab={tab} /> }
}

/** Exercises and readings without focus mode of their own: in the app they take the whole screen. */
const FULL_SCREEN = new Set([
  'teste',
  'teste/valencias',
  'preparacao/:cadeira/ronda',
  'preparacao/:cadeira/:topico',
  'simulacoes/:id',
])

const appScreens: RouteObject[] = screens.map((route) =>
  route.path && FULL_SCREEN.has(route.path)
    ? (Object.assign({}, route, { handle: { full: true } satisfies AppHandle }) as RouteObject)
    : route,
)

/**
 * The Android app (docs/decisoes/0036): the website's screens in four tabs. The landing page, the public card and
 * family pages, the institution's and the mentor's review screens and Kayé Plus are not here: their addresses lead
 * to Hoje.
 */
export const appRoutes: RouteObject[] = [
  {
    Component: AppRoot,
    HydrateFallback: AppLoading,
    children: [
      { Component: SafeScreen, children: [signInRoute] },
      {
        Component: AppLayout,
        children: [...TABS.map(tabRoute), ...appScreens, { path: '*', element: <Navigate to="/" replace /> }],
      },
    ],
  },
]

export const createAppRouter = () => createBrowserRouter(appRoutes)
