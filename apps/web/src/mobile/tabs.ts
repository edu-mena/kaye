import type { IconName } from '../components/icons'
import { FOOTER, NAV_GROUPS, type NavKey } from '../components/navItems'

type TabLink = { to: string; key: NavKey; icon: IconName }

export type Tab = {
  path: '/' | '/praticar' | '/explorar' | '/eu'
  label: 'tabToday' | 'tabPractice' | 'tabExplore' | 'tabMe'
  icon: IconName
  links: TabLink[]
  /** Screens reached from inside this tab, which keep it lit. */
  also?: string[]
}

const WEB_LINKS: TabLink[] = [...NAV_GROUPS.flatMap((group) => group.items), ...FOOTER]

/** The same names and icons as the website's menu; an address the menu does not show now (mentors) is left out. */
const fromMenu = (...paths: string[]): TabLink[] =>
  paths.flatMap((path) => WEB_LINKS.filter((item) => item.to === path))

// Each tab is a plain list for now; Hoje and Praticar get their design in step 4, Explorar and Eu in step 5.
const TODAY: Tab = {
  path: '/',
  label: 'tabToday',
  icon: 'home',
  links: fromMenu('/kursos', '/preparacao', '/prazos', '/notificacoes'),
}

export const TABS: Tab[] = [
  TODAY,
  {
    path: '/praticar',
    label: 'tabPractice',
    icon: 'target',
    links: [
      ...fromMenu('/kursos', '/preparacao', '/testes'),
      { to: '/treino', key: 'psychotech', icon: 'brain' },
      { to: '/exames-de-acesso', key: 'accessExams', icon: 'cap' },
      { to: '/entrevistas', key: 'interviews', icon: 'users' },
      ...fromMenu('/simulacoes'),
    ],
    also: ['/teste', '/agentes'],
  },
  {
    path: '/explorar',
    label: 'tabExplore',
    icon: 'compass',
    links: fromMenu(
      '/pesquisa',
      '/carreiras',
      '/areas',
      '/cursos',
      '/academias',
      '/empresas',
      '/mercado',
      '/oportunidades',
      '/sem-universidade',
      '/mentores',
      '/novidades',
    ),
    also: ['/sessoes', '/bolsas', '/estagios'],
  },
  {
    path: '/eu',
    label: 'tabMe',
    icon: 'user',
    links: fromMenu(
      '/perfil',
      '/plano',
      '/cv',
      '/prazos',
      '/ranking',
      '/notificacoes',
      '/suporte',
      '/configuracoes',
    ),
    also: ['/termos', '/privacidade'],
  },
]

const covers = (path: string, pathname: string) => pathname === path || pathname.startsWith(`${path}/`)

/**
 * The tab a screen belongs to. A screen listed in two places (Kursos, Prazos) belongs to Praticar or Eu rather than
 * Hoje, which is where anything unlisted ends up.
 */
export function tabOf(pathname: string): Tab {
  const owner = TABS.slice(1).find(
    (tab) =>
      tab.path === pathname ||
      [...tab.links.map((link) => link.to), ...(tab.also ?? [])].some((path) => covers(path, pathname)),
  )
  return owner ?? TODAY
}
