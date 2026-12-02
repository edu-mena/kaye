import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { MentorSessionItem } from '../../data/mentor'
import type { AccountState } from '../../state/accountSync'
import { renderWithApp } from '../../test/render'
import MentorReviewPage from './MentorReviewPage'

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7 } } as unknown as AccountState,
}))

vi.mock('../../data/account', async (original) => ({
  ...(await original<typeof import('../../data/account')>()),
  ACCOUNTS: true,
}))
vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  beginSignIn: vi.fn<(next?: string) => void>(),
}))

const CYBER = 'analista-de-ciberseguranca'
const DESCRIPTION = 'Uma hora para perguntares tudo sobre o dia a dia, os turnos e como lá chegar.'
const sent: MentorSessionItem[] = [
  {
    id: 1,
    career: CYBER,
    title: 'Um dia num SOC',
    status: 'scheduled',
    note: null,
    sentAt: '2026-12-01T10:00:00Z',
    startsAt: '2026-12-12T17:00:00Z',
    minutes: 60,
    capacity: 10,
    registered: 3,
  },
]

/** A day in the form's format, `days` from now. */
const daysAhead = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 11) + '18:00'

function server(post = 201) {
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/mentor') return Response.json({ name: 'Ana', careers: [CYBER] })
      if (url === '/me/mentor/sessions' && method === 'POST') {
        return Response.json(post === 201 ? { id: 2 } : { error: 'x' }, { status: post })
      }
      if (url === '/me/mentor/sessions') return Response.json(sent)
      return Response.json([])
    }),
  )
  return calls
}

const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

async function openForm() {
  renderWithApp(<MentorReviewPage />)
  await userEvent.click(await screen.findByRole('button', { name: 'Sessões' }))
  await userEvent.click(await screen.findByRole('button', { name: 'Propor uma sessão' }))
}

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('MentorReviewPage, sessions', () => {
  it('lists the mentor’s sessions with when and how many signed up', async () => {
    server()
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Sessões' }))
    expect(await screen.findByText('Um dia num SOC')).toBeInTheDocument()
    expect(screen.getByText('Marcada')).toBeInTheDocument()
    expect(screen.getByText(/18:00 · 3 de 10 inscritos/)).toBeInTheDocument()
  })

  it('refuses a day too soon and sends a good one in Luanda’s time', async () => {
    const calls = server()
    await openForm()
    fill('Título', 'Um dia num centro de operações')
    fill('Sobre o que vão conversar', DESCRIPTION)
    fill(/Dia e hora/, daysAhead(1))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(screen.getByText('Escolhe um dia entre 3 e 90 dias a partir de hoje.')).toBeInTheDocument()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    const day = daysAhead(10)
    fill(/Dia e hora/, day)
    fill('Vagas', '8')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')?.body).toEqual({
      career: CYBER,
      title: 'Um dia num centro de operações',
      description: DESCRIPTION,
      startsAt: new Date(`${day}:00+01:00`).toISOString(),
      minutes: 60,
      capacity: 8,
    })
  })

  it('checks the places and says why the server refused it', async () => {
    server(409)
    await openForm()
    fill('Título', 'Um dia num centro de operações')
    fill('Sobre o que vão conversar', DESCRIPTION)
    fill(/Dia e hora/, daysAhead(10))
    fill('Vagas', '2')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(screen.getByText('Entre 3 e 30 pessoas.')).toBeInTheDocument()
    fill('Vagas', '10')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(await screen.findByText(/Já tens 3 sessões à espera/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(await screen.findByRole('button', { name: 'Propor uma sessão' })).toBeInTheDocument()
  })
})
