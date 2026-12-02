import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { GroupSessionItem, MySessionItem } from '../../data/mentor'
import type { AccountState } from '../../state/accountSync'
import { renderWithApp } from '../../test/render'
import { CareerSessions } from './CareerSessions'
import SessionsPage from './SessionsPage'

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7 } } as unknown as AccountState,
  open: [] as GroupSessionItem[],
  asked: [] as (string | undefined)[],
}))

vi.mock('../../data/account', async (original) => ({
  ...(await original<typeof import('../../data/account')>()),
  ACCOUNTS: true,
}))
vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  beginSignIn: vi.fn<(next?: string) => void>(),
}))
vi.mock('../../data/source', async (original) => ({
  ...(await original<typeof import('../../data/source')>()),
  listGroupSessions: (career?: string) => {
    mocks.asked.push(career)
    return Promise.resolve(mocks.open)
  },
}))

const session = (id: number, title: string, placesLeft = 4): GroupSessionItem => ({
  id,
  career: 'analista-de-ciberseguranca',
  title,
  description: 'Uma hora para perguntares tudo sobre o dia a dia.',
  startsAt: '2026-12-12T17:00:00Z',
  minutes: 60,
  placesLeft,
  mentor: { id: 'ana-costa', name: 'Ana Costa', role: 'Analista' },
})
const mine = (id: number, title: string, extra: Partial<MySessionItem> = {}): MySessionItem => ({
  ...session(id, title),
  status: 'scheduled',
  meetingUrl: 'https://meet.google.com/kay-ses-sao',
  ...extra,
})

/** The account's side: my sessions and what happens to a sign-up. */
function server(options: { mine?: MySessionItem[]; post?: number } = {}) {
  const calls: { url: string; method: string }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method })
      if (url === '/me/sessions') return Response.json(options.mine ?? [])
      if (method === 'POST') return Response.json({ status: 'registered' }, { status: options.post ?? 201 })
      if (method === 'DELETE') return new Response(null, { status: 204 })
      return Response.json([])
    }),
  )
  return calls
}

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
  mocks.open = []
  mocks.asked = []
})
afterEach(() => vi.unstubAllGlobals())

describe('SessionsPage', () => {
  it('lists the sessions to come, apart from mine, and mine with the link of the call', async () => {
    mocks.open = [session(1, 'Um dia num SOC'), session(2, 'Redes na prática')]
    server({ mine: [mine(2, 'Redes na prática')] })
    renderWithApp(<SessionsPage />)

    const mineSection = await screen.findByRole('region', { name: 'As minhas sessões' })
    expect(within(mineSection).getByText('Redes na prática')).toBeInTheDocument()
    expect(within(mineSection).getByRole('link', { name: 'Entrar na chamada' })).toHaveAttribute(
      'href',
      'https://meet.google.com/kay-ses-sao',
    )
    const upcoming = screen.getByRole('region', { name: 'Próximas sessões' })
    expect(within(upcoming).getByText('Um dia num SOC')).toBeInTheDocument()
    expect(within(upcoming).queryByText('Redes na prática')).not.toBeInTheDocument()
    expect(within(upcoming).getByText('4 vagas')).toBeInTheDocument()
    expect(within(upcoming).queryByRole('link', { name: 'Entrar na chamada' })).not.toBeInTheDocument()
  })

  it('signs up and out', async () => {
    mocks.open = [session(1, 'Um dia num SOC')]
    const calls = server({ mine: [mine(2, 'Redes na prática')] })
    renderWithApp(<SessionsPage />)

    await userEvent.click(await screen.findByRole('button', { name: 'Inscrever-me' }))
    await waitFor(() =>
      expect(calls).toContainEqual({ url: '/group-sessions/1/registration', method: 'POST' }),
    )
    await userEvent.click(screen.getByRole('button', { name: 'Sair da sessão' }))
    await waitFor(() =>
      expect(calls).toContainEqual({ url: '/group-sessions/2/registration', method: 'DELETE' }),
    )
  })

  it('says why a sign-up failed: full, not allowed (a minor without the guardian), closed or the network', async () => {
    for (const [status, message] of [
      [409, /Já não há vagas/],
      [403, /confirma no teu perfil que o teu encarregado sabe/],
      [404, /já não aceita inscrições/],
      [500, /Não foi possível/],
    ] as const) {
      mocks.open = [session(1, 'Um dia num SOC')]
      server({ post: status })
      const view = renderWithApp(<SessionsPage />)
      await userEvent.click(await screen.findByRole('button', { name: 'Inscrever-me' }))
      expect(await screen.findByText(message)).toBeInTheDocument()
      view.unmount()
    }
  })

  it('shows a full session without the button, and a cancelled one of mine without the link', async () => {
    mocks.open = [session(1, 'Cheia', 0)]
    server({ mine: [mine(2, 'Que foi cancelada', { status: 'cancelled', meetingUrl: null })] })
    renderWithApp(<SessionsPage />)

    expect(await screen.findByText('Cancelada')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Entrar na chamada' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sair da sessão' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Inscrever-me' })).toBeDisabled()
  })

  it('asks who is not signed in to sign in, and never asks for their sessions', async () => {
    mocks.account = { status: 'signedOut', me: null }
    mocks.open = [session(1, 'Um dia num SOC')]
    const calls = server()
    renderWithApp(<SessionsPage />)

    expect(await screen.findByRole('button', { name: 'Entrar para me inscrever' })).toBeInTheDocument()
    expect(calls.some((call) => call.url === '/me/sessions')).toBe(false)
  })

  it('says when there is none', async () => {
    server()
    renderWithApp(<SessionsPage />)
    expect(await screen.findByText(/Não há sessões marcadas de momento/)).toBeInTheDocument()
  })
})

describe('CareerSessions', () => {
  it('shows two of the career’s sessions and the way to all of them', async () => {
    mocks.open = [session(1, 'Primeira'), session(2, 'Segunda'), session(3, 'Terceira')]
    server()
    renderWithApp(<CareerSessions careerSlug="analista-de-ciberseguranca" />)
    expect(await screen.findByText('Primeira')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Ver todas as sessões' })).toHaveAttribute('href', '/sessoes')
    expect(mocks.asked).toEqual(['analista-de-ciberseguranca'])
  })

  it('shows nothing when the career has none', async () => {
    server()
    const view = renderWithApp(<CareerSessions careerSlug="analista-de-ciberseguranca" />)
    await vi.waitFor(() => expect(mocks.asked).toHaveLength(1))
    expect(view.container.querySelector('section')).toBeNull()
  })
})
