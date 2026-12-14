import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { setAccess } from '../state/access'
import type { AccountState } from '../state/accountSync'
import { renderWithApp } from '../test/render'
import { seedUser } from '../test/user'
import { ExplorePage } from './ExplorePage'
import { MePage } from './MePage'
import { TABS } from './tabs'

// Explorar and Eu in the Android app (docs/design.md, "A app Android").
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }))

const account = vi.hoisted(() => ({
  value: { status: 'signedOut', me: null } as { status: string; me: unknown },
  signIn: [] as string[],
}))
vi.mock('../data/account', async (original) => ({
  ...(await original<typeof import('../data/account')>()),
  ACCOUNTS: true,
}))
vi.mock('../state/accountSync', async (original) => ({
  ...(await original<typeof import('../state/accountSync')>()),
  useAccount: () => account.value as AccountState,
  beginSignIn: (next: string) => account.signIn.push(next),
}))

const ADULT = {
  name: 'Ana',
  birthYear: 1990,
  province: 'Luanda',
  education: 'licenciatura' as const,
  guardianInformed: false,
}
const SIGNED_IN = { status: 'signedIn', me: { id: 7, name: 'Ana Silva', email: 'ana@example.com' } }
const PLUS_UNTIL = '2099-03-03T12:00:00Z'

const tab = (path: string) => TABS.find((each) => each.path === path)!
const card = () => screen.getByRole('region', { name: 'A minha conta' })
const open = () => renderWithApp(<MePage tab={tab('/eu')} />)
const hrefs = (name: string) =>
  within(screen.getByRole('list', { name }))
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'))

beforeEach(() => {
  account.value = { status: 'signedOut', me: null }
  account.signIn = []
})

describe('Explorar', () => {
  it('has the search on top, the catalogue as pictures and the rest as lines', () => {
    renderWithApp(<ExplorePage tab={tab('/explorar')} />)
    const search = screen.getByRole('link', { name: 'Carreiras, cursos, empresas…' })
    expect(search).toHaveAttribute('href', '/pesquisa')
    const pictures = within(screen.getByRole('list', { name: 'Explorar' }))
    expect(pictures.getAllByRole('heading').map((heading) => heading.textContent)).toEqual([
      'Carreiras',
      'Cursos',
      'Academias',
      'Empresas',
    ])
    expect(pictures.getByText('Onde estudar')).toBeInTheDocument()
    const more = within(screen.getByRole('list', { name: 'Mais para explorar' }))
    expect(more.getByRole('link', { name: /Mercado/ })).toHaveAttribute('href', '/mercado')
    expect(more.getByText('Bolsas e estágios')).toBeInTheDocument()
  })
})

describe('Eu', () => {
  it('splits the person’s screens from the app’s', () => {
    open()
    expect(hrefs('O meu caminho')).toEqual(['/perfil', '/plano', '/cv', '/prazos', '/ranking'])
    expect(hrefs('A app')).toEqual(['/notificacoes', '/suporte', '/configuracoes'])
  })

  it('offers to sign in to someone without an account, coming back to Eu', async () => {
    open()
    expect(within(card()).getByText('Ainda sem conta')).toBeInTheDocument()
    await userEvent.click(within(card()).getByRole('button', { name: 'Entrar' }))
    expect(account.signIn).toEqual(['/eu'])
  })

  it('shows nothing to press while the session is being checked', () => {
    account.value = { status: 'checking', me: null }
    open()
    expect(within(card()).queryByRole('button')).not.toBeInTheDocument()
    expect(within(card()).queryByRole('link')).not.toBeInTheDocument()
  })

  it('names the Plus and its date only to who has it, with no price and nothing to renew', () => {
    seedUser({ profile: ADULT })
    account.value = SIGNED_IN
    setAccess({ charging: true, plusUntil: PLUS_UNTIL })
    open()
    expect(within(card()).getByText('ana@example.com')).toBeInTheDocument()
    expect(within(card()).getByText('Kayé Plus')).toBeInTheDocument()
    expect(within(card()).getByText('Válido até 3 de março de 2099')).toBeInTheDocument()
    expect(within(card()).getByRole('link', { name: 'Gerir conta' })).toHaveAttribute(
      'href',
      '/configuracoes',
    )
    expect(card().textContent).not.toMatch(/1\.999|Kz|renovar|\bpag/i)
    expect(card().querySelector('a[href^="/plus"]')).toBeNull()
  })

  it.each([
    ['a free account', ADULT, null],
    ['a Plus that ran out', ADULT, '2020-01-01T00:00:00Z'],
    ['a minor', { ...ADULT, birthYear: new Date().getFullYear() - 15 }, PLUS_UNTIL],
  ])('does not mention the Plus to %s', (_who, profile, plusUntil) => {
    seedUser({ profile })
    account.value = SIGNED_IN
    setAccess({ charging: true, plusUntil })
    open()
    expect(card().textContent).not.toMatch(/Plus|Válido até/)
  })
})
