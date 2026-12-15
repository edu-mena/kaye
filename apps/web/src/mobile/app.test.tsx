import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { KURSOS } from '../data/kursos'
import { setAccess } from '../state/access'
import { seedUser } from '../test/user'
import { appRoutes } from './router'
import { tabOf } from './tabs'

// The Android app (docs/decisoes/0036): four tabs, no landing page, nothing for sale.
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }))
const phone = vi.hoisted(() => ({
  back: undefined as ((event: { canGoBack: boolean }) => void) | undefined,
  exits: 0,
}))
vi.mock('@capacitor/app', () => ({
  App: {
    addListener: (_event: string, listener: (event: { canGoBack: boolean }) => void) => {
      phone.back = listener
      return Promise.resolve({ remove: () => Promise.resolve() })
    },
    exitApp: () => {
      phone.exits += 1
      return Promise.resolve()
    },
  },
}))

const ADULT = {
  name: 'Ana',
  birthYear: 1990,
  province: 'Luanda',
  education: 'licenciatura' as const,
  guardianInformed: false,
}

const TAB_LINKS = {
  Praticar: [
    '/kursos',
    '/preparacao',
    '/testes',
    '/treino',
    '/exames-de-acesso',
    '/entrevistas',
    '/simulacoes',
  ],
  Explorar: [
    '/pesquisa',
    '/carreiras',
    '/cursos',
    '/academias',
    '/empresas',
    '/mercado',
    '/oportunidades',
    '/novidades',
    '/areas',
    '/sem-universidade',
  ],
  Eu: [
    '/entrar',
    '/perfil',
    '/plano',
    '/cv',
    '/prazos',
    '/ranking',
    '/notificacoes',
    '/suporte',
    '/configuracoes',
  ],
}

function open(...entries: string[]) {
  const router = createMemoryRouter(appRoutes, { initialEntries: entries.length > 0 ? entries : ['/'] })
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
  return router
}

const heading = (name: string) => screen.findByRole('heading', { level: 1, name })
const tabs = () => screen.getByRole('navigation', { name: 'Navegação principal' })
const at = (router: ReturnType<typeof open>) =>
  `${router.state.location.pathname}${router.state.location.search}`
const links = () =>
  within(screen.getByRole('main'))
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'))
/** The listener is registered just after the screen shows: wait for it, then press. */
async function pressBack(canGoBack = true) {
  await waitFor(() => expect(phone.back).toBeDefined())
  await act(async () => phone.back?.({ canGoBack }))
}

/** Clicks a link as a notice from the server would bring it; true when the app took it over. */
function click(href: string) {
  const link = Object.assign(document.createElement('a'), { href, textContent: 'ver' })
  let taken = false
  link.addEventListener('click', (event) => {
    taken = event.defaultPrevented
    // jsdom would try to open the address.
    event.preventDefault()
  })
  document.body.append(link)
  act(() => void link.click())
  link.remove()
  return taken
}

/** Nothing on the screen sells: no price, no "Plus", no link to it. */
function expectNothingForSale() {
  expect(document.body.textContent).not.toMatch(/Plus|1\.999|Kz por mês|\bpag(ar|amento)/i)
  expect(document.querySelector('a[href^="/plus"]')).toBeNull()
}

beforeEach(() => {
  phone.back = undefined
  phone.exits = 0
})

describe('the Android app', () => {
  it('opens on Hoje without a profile, with no landing page', async () => {
    const router = open()
    await heading('Hoje')
    expect(at(router)).toBe('/')
    expect(screen.getByRole('link', { name: 'Ver os Kursos' })).toHaveAttribute('href', '/kursos')
    expect(screen.getByRole('link', { name: 'Notificações' })).toHaveAttribute('href', '/notificacoes')
    expect(
      within(tabs())
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Hoje', 'Praticar', 'Explorar', 'Eu'])
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument()
  })

  it('has four tabs, Hoje with its cards and the others with what they hold, and sells nothing to a free account being charged', async () => {
    setAccess({ charging: true, plusUntil: null })
    seedUser({ profile: ADULT })
    open()
    await heading('Hoje')
    expectNothingForSale()
    for (const [name, expected] of Object.entries(TAB_LINKS)) {
      await userEvent.click(within(tabs()).getByRole('link', { name }))
      await heading(name)
      expect(links()).toEqual(expected)
      expect(within(tabs()).getByRole('link', { name })).toHaveAttribute('aria-current', 'page')
      expectNothingForSale()
    }
  })

  it.each(['/plus', '/c/abc', '/familia', '/instituicao', '/mentor/revisoes'])(
    'does not have %s: it leads to Hoje',
    async (path) => {
      setAccess({ charging: true, plusUntil: null })
      seedUser({ profile: ADULT })
      const router = open(path)
      await heading('Hoje')
      expect(at(router)).toBe('/')
      expectNothingForSale()
    },
  )

  it('sends a personal screen without a profile to signing in, coming back after', async () => {
    const router = open('/perfil')
    await waitFor(() => expect(at(router)).toBe('/entrar?next=%2Fperfil'))
  })

  it('keeps the tab of a screen lit and goes back from its header', async () => {
    const router = open()
    await userEvent.click(await screen.findByRole('link', { name: 'Notificações' }))
    await waitFor(() => expect(at(router)).toBe('/entrar?next=%2Fnotificacoes'))
    await act(() => router.navigate('/suporte'))
    expect(await screen.findByRole('button', { name: 'Voltar' })).toBeInTheDocument()
    expect(within(tabs()).getByRole('link', { name: 'Eu' })).toHaveAttribute('aria-current', 'page')
    expectNothingForSale()
  })

  it('goes back from the header, or to the tab when the app opened on that screen', async () => {
    const router = open('/suporte')
    await userEvent.click(await screen.findByRole('button', { name: 'Voltar' }))
    await heading('Eu')
    expect(at(router)).toBe('/eu')

    await act(() => router.navigate('/suporte'))
    await userEvent.click(await screen.findByRole('button', { name: 'Voltar' }))
    await heading('Eu')
  })

  it('answers Android’s back: one screen back, then Hoje, then out', async () => {
    seedUser({ profile: ADULT })
    const router = open()
    await heading('Hoje')
    await userEvent.click(within(tabs()).getByRole('link', { name: 'Eu' }))
    await heading('Eu')
    await act(() => router.navigate('/suporte'))
    await screen.findByRole('button', { name: 'Voltar' })

    await pressBack()
    await heading('Eu')
    await pressBack()
    await heading('Hoje')
    expect(phone.exits).toBe(0)
    await pressBack()
    expect(phone.exits).toBe(1)
  })

  it('goes to Hoje from a screen with nothing behind it', async () => {
    seedUser({ profile: ADULT })
    const router = open('/suporte')
    await screen.findByRole('button', { name: 'Voltar' })
    await pressBack(false)
    await heading('Hoje')
    expect(at(router)).toBe('/')
  })

  it('closes an open dialog before leaving the screen', async () => {
    // Nothing saved yet: the question about the areas is open over Hoje.
    open()
    const question = await screen.findByRole('dialog')
    await pressBack()
    expect(question).not.toHaveAttribute('open')
    expect(phone.exits).toBe(0)
    await pressBack()
    expect(phone.exits).toBe(1)
  })

  it.each([
    '/teste',
    '/teste/valencias',
    '/preparacao/matematica-engenharia/ronda',
    '/preparacao/matematica-engenharia/t01',
  ])('gives %s the whole screen, with only the way back', async (path) => {
    seedUser({ profile: ADULT })
    open(path)
    expect(await screen.findByRole('button', { name: 'Voltar' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Navegação principal' })).not.toBeInTheDocument()
  })

  it('leaves a Kurso lesson to the reader’s own bars', async () => {
    seedUser({ profile: ADULT })
    open(`/kursos/${KURSOS[0]!.id}/u1/l1`)
    await waitFor(() => expect(screen.getByRole('link', { name: 'Voltar' })).toBeInTheDocument())
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Navegação principal' })).not.toBeInTheDocument()
  })

  it('puts a screen reached from a tab under that tab', () => {
    expect(tabOf('/kursos/ingles').path).toBe('/praticar')
    expect(tabOf('/teste/resultado').path).toBe('/praticar')
    expect(tabOf('/carreiras/enfermeiro').path).toBe('/explorar')
    expect(tabOf('/cv/editar').path).toBe('/eu')
    expect(tabOf('/qualquer').path).toBe('/')
  })
})

describe('the native build', () => {
  it('starts the app’s routes instead of the website’s', async () => {
    vi.stubEnv('MODE', 'native')
    const { App } = await import('../app/App')
    render(<App />)
    expect(await heading('Hoje')).toBeInTheDocument()
  })

  it('keeps a link to the website inside the app, and leaves the others to the phone', async () => {
    vi.stubEnv('VITE_API_URL', 'https://kayeangola.com/api/v1')
    setAccess({ charging: true, plusUntil: null })
    seedUser({ profile: ADULT })
    const router = open('/suporte')
    await screen.findByRole('button', { name: 'Voltar' })
    expect(click('https://example.com/vaga')).toBe(false)
    expect(at(router)).toBe('/suporte')
    expect(click('mailto:ola@kayeangola.com')).toBe(false)

    // The listener is attached by an effect, which can run after the screen shows: wait for it.
    await waitFor(() => expect(click('https://kayeangola.com/kursos?ref=aviso')).toBe(true))
    await waitFor(() => expect(at(router)).toBe('/kursos?ref=aviso'))

    // A page only the website has, such as the one that sells, ends on Hoje.
    expect(click('https://kayeangola.com/plus')).toBe(true)
    await waitFor(() => expect(at(router)).toBe('/'))
    expectNothingForSale()
  })
})
