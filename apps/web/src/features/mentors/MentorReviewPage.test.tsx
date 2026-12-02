import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ReviewDetail, ReviewItem } from '../../data/mentor'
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

const item: ReviewItem = {
  id: 'abc123def456',
  career: { slug: 'enfermeiro', name: 'Enfermeiro' },
  area: 'saude',
  locale: 'pt',
  sentAt: '2026-12-01T10:00:00Z',
  firstName: 'Carlos',
  minor: false,
  answered: 5,
}
const detail: ReviewDetail = {
  ...item,
  answers: [{ question: 'Fala-me de ti', answer: 'Sou enfermeiro há dois anos.', seconds: 45 }],
}

/** The server: who is a mentor, the queue and what happens to a review. */
function server(
  options: { mentor?: boolean; queue?: ReviewItem[]; detail?: ReviewDetail | null; post?: number } = {},
) {
  const { mentor = true, queue = [item], post = 201 } = options
  const calls: { url: string; method: string; body: unknown }[] = []
  const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
    const url = String(input).replace('/api/v1', '')
    const method = init?.method ?? 'GET'
    calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
    if (url === '/me/mentor')
      return mentor ? Response.json({ name: 'Ana' }) : Response.json({ error: 'forbidden' }, { status: 403 })
    if (url === '/me/mentor/reviews') return Response.json(queue)
    if (method === 'POST')
      return Response.json(post === 201 ? { id: item.id } : { error: 'x' }, { status: post })
    if (options.detail === null) return Response.json({ error: 'not_found' }, { status: 404 })
    return Response.json(options.detail ?? detail)
  })
  vi.stubGlobal('fetch', fetchMock)
  return calls
}

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('MentorReviewPage', () => {
  it('tells who is not a mentor that the area is not theirs, without asking for the queue', async () => {
    const calls = server({ mentor: false })
    renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText(/só para mentores do Kayé/)).toBeInTheDocument()
    expect(calls.some((call) => call.url === '/me/mentor/reviews')).toBe(false)
  })

  it('does not ask the server without a session', async () => {
    mocks.account = { status: 'signedOut', me: null }
    const calls = server()
    renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText(/só para mentores do Kayé/)).toBeInTheDocument()
    expect(calls).toHaveLength(0)
  })

  it('lists the waiting practices with the first name only and flags a minor', async () => {
    server({ queue: [item, { ...item, id: 'minor0000001', firstName: 'Joana', minor: true }] })
    renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText('Carlos respondeu a 5 perguntas.')).toBeInTheDocument()
    expect(screen.getByText('Joana respondeu a 5 perguntas.')).toBeInTheDocument()
    expect(screen.getByText('Menor')).toBeInTheDocument()
  })

  it('says so when nothing is waiting, and when the queue cannot be loaded', async () => {
    server({ queue: [] })
    const first = renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText(/Não há entrevistas à espera/)).toBeInTheDocument()
    first.unmount()

    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async (input) =>
        String(input).endsWith('/me/mentor') ? Response.json({}) : Response.json({}, { status: 500 }),
      ),
    )
    renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText(/Não foi possível carregar as revisões/)).toBeInTheDocument()
  })

  it('opens a practice, refuses a review without a score or a long enough comment, then sends it', async () => {
    const calls = server()
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    expect(await screen.findByText('Sou enfermeiro há dois anos.')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('O teu comentário'), 'curto')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))
    expect(screen.getByText('Escolhe uma nota de 1 a 5.')).toBeInTheDocument()
    expect(screen.getByText('Escreve pelo menos 20 caracteres.')).toBeInTheDocument()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    await userEvent.click(screen.getByRole('button', { name: '4' }))
    await userEvent.type(screen.getByLabelText('O teu comentário'), ' e agora uma frase bem mais comprida')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))

    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')).toMatchObject({
      url: `/me/mentor/reviews/${item.id}`,
      body: { score: 4, comment: 'curto e agora uma frase bem mais comprida' },
    })
    expect(await screen.findByRole('heading', { name: 'Enfermeiro' })).toBeInTheDocument()
    expect(screen.queryByLabelText('O teu comentário')).not.toBeInTheDocument()
  })

  it('says another mentor was faster when the server answers 409, and keeps the text', async () => {
    server({ post: 409 })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    await userEvent.click(await screen.findByRole('button', { name: '5' }))
    await userEvent.type(
      screen.getByLabelText('O teu comentário'),
      'Uma revisão com mais de vinte caracteres.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))
    expect(await screen.findByText(/Outro mentor foi mais rápido/)).toBeInTheDocument()
    expect(screen.getByLabelText('O teu comentário')).toHaveValue('Uma revisão com mais de vinte caracteres.')
  })

  it('says it could not send on any other failure', async () => {
    server({ post: 500 })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    await userEvent.click(await screen.findByRole('button', { name: '3' }))
    await userEvent.type(
      screen.getByLabelText('O teu comentário'),
      'Uma revisão com mais de vinte caracteres.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))
    expect(await screen.findByText('Não foi possível enviar. Tenta outra vez.')).toBeInTheDocument()
  })

  it('says the filter refused the comment, and keeps the text to be changed', async () => {
    server({ post: 422 })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    await userEvent.click(await screen.findByRole('button', { name: '4' }))
    await userEvent.type(
      screen.getByLabelText('O teu comentário'),
      'Escreve-me para ana@gmail.com e falamos disto.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))
    expect(await screen.findByText(/não aceita este comentário/)).toBeInTheDocument()
    expect(screen.getByLabelText('O teu comentário')).toHaveValue(
      'Escreve-me para ana@gmail.com e falamos disto.',
    )
  })

  it('tells when the practice is gone and goes back to the queue', async () => {
    server({ detail: null })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    expect(await screen.findByText(/já foi revista por outro mentor/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Voltar' }))
    expect(await screen.findByText('Carlos respondeu a 5 perguntas.')).toBeInTheDocument()
  })

  it('reminds the mentor to be respectful with a minor, and of the rules', async () => {
    server({ queue: [{ ...item, minor: true }], detail: { ...detail, minor: true } })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    expect(await screen.findByText(/menos de 18 anos e o encarregado de educação sabe/)).toBeInTheDocument()
    expect(screen.getByText(/A equipa do Kayé lê a tua revisão antes de a pessoa a ver/)).toBeInTheDocument()
    expect(screen.getByText(/Não peças contactos nem dados pessoais/)).toBeInTheDocument()
  })
})
