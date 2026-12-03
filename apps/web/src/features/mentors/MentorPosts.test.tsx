import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { MentorPostItem } from '../../data/mentor'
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
const BODY = 'Que o primeiro estágio conta mais do que a nota final. Procura cedo e aprende com quem já faz.'
const sent: MentorPostItem[] = [
  {
    id: 2,
    career: CYBER,
    title: 'O meu primeiro ano',
    status: 'refused',
    note: 'Tira o nome da empresa.',
    sentAt: '2026-12-02T10:00:00Z',
  },
  {
    id: 1,
    career: CYBER,
    title: 'O que eu queria saber aos 18',
    status: 'published',
    note: null,
    sentAt: '2026-12-01T10:00:00Z',
  },
]

/** The server: the mentor of one career, their posts and what happens to a new one. */
function server(options: { posts?: MentorPostItem[]; post?: number } = {}) {
  const { posts = sent, post = 201 } = options
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/mentor') return Response.json({ name: 'Ana', careers: [CYBER] })
      if (url === '/me/mentor/posts' && method === 'POST') {
        return Response.json(post === 201 ? { id: 3 } : { error: 'x' }, { status: post })
      }
      if (url === '/me/mentor/posts') return Response.json(posts)
      return Response.json([])
    }),
  )
  return calls
}

async function openForm() {
  renderWithApp(<MentorReviewPage />)
  await userEvent.click(await screen.findByRole('button', { name: 'Publicações' }))
  await userEvent.click(await screen.findByRole('button', { name: 'Escrever uma publicação' }))
}

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('MentorReviewPage, posts', () => {
  it('lists the mentor’s posts with the answer and the note of the team', async () => {
    server()
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Publicações' }))
    expect(await screen.findByText('O meu primeiro ano')).toBeInTheDocument()
    expect(screen.getByText('Publicada')).toBeInTheDocument()
    expect(screen.getByText('Recusada')).toBeInTheDocument()
    expect(screen.getByText('Nota da equipa: Tira o nome da empresa.')).toBeInTheDocument()
  })

  it('says when there is none yet', async () => {
    server({ posts: [] })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Publicações' }))
    expect(await screen.findByText('Ainda não escreveste nenhuma publicação.')).toBeInTheDocument()
  })

  it('does not send a short one, then sends it for the mentor’s only career', async () => {
    const calls = server()
    await openForm()
    expect(screen.getByLabelText('Profissão')).toHaveValue(CYBER)
    fill('Título', 'Olá')
    fill('O texto', 'Curto.')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(screen.getByText('Escreve pelo menos 5 caracteres.')).toBeInTheDocument()
    expect(screen.getByText('Escreve pelo menos 50 caracteres.')).toBeInTheDocument()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    fill('Título', '  O que eu queria saber aos 18  ')
    fill('O texto', BODY)
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')?.body).toEqual({
      career: CYBER,
      title: 'O que eu queria saber aos 18',
      body: BODY,
    })
    expect(await screen.findByRole('button', { name: 'Escrever uma publicação' })).toBeInTheDocument()
  })

  it('says why the server refused it, and can be cancelled', async () => {
    for (const [status, message] of [
      [422, /não aceita este texto/],
      [409, /Já tens 3 publicações à espera/],
      [500, /Não foi possível enviar/],
    ] as const) {
      server({ post: status })
      const view = renderWithApp(<MentorReviewPage />)
      await userEvent.click(await screen.findByRole('button', { name: 'Publicações' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Escrever uma publicação' }))
      fill('Título', 'O que eu queria saber aos 18')
      fill('O texto', BODY)
      await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
      expect(await screen.findByText(message)).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
      expect(await screen.findByRole('button', { name: 'Escrever uma publicação' })).toBeInTheDocument()
      view.unmount()
    }
  })
})
