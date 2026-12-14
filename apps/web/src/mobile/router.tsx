import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { screens, signInRoute } from '../app/router'
import { AppLoading } from '../components/AppLoading'
import { AppLayout, SafeScreen } from './AppLayout'
import { AppRoot } from './AppRoot'
import { TabPage } from './TabPage'
import { TABS, type Tab } from './tabs'
import { TodayPage } from './TodayPage'

const tabRoute = (tab: Tab): RouteObject =>
  tab.path === '/'
    ? { index: true, element: <TodayPage tab={tab} /> }
    : { path: tab.path.slice(1), element: <TabPage tab={tab} /> }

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
        children: [...TABS.map(tabRoute), ...screens, { path: '*', element: <Navigate to="/" replace /> }],
      },
    ],
  },
]

export const createAppRouter = () => createBrowserRouter(appRoutes)
