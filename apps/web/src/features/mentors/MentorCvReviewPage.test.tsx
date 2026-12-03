import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { CvDetail, CvItem } from '../../data/mentor'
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

const item: CvItem = {
  id: 'cvabc123def4',
  career: { slug: 'enfermeiro', name: 'Enfermeiro' },
  locale: 'pt',
  sentAt: '2026-12-02T10:00:00Z',
  firstName: 'Carlos',
  minor: false,
}
const entry = {
  title: 'Enfermeiro',
  place: 'Clínica Sagrada Esperança',
  period: '2024-2026',
  description: 'Cuidados gerais.',
}
const detail: CvDetail = {
  ...item,
  cv: {
    headline: 'Enfermeiro',
    summary: 'Dois anos em enfermaria.',
    experience: [entry],
    education: [],
    projects: [],
    certifications: [],
    skills: ['Triagem', 'Curativos'],
    languages: ['Português'],
  },
}

/** The server: the mentor, the two queues and what happens to a review. */
function server(options: { queue?: CvItem[]; detail?: CvDetail | null; post?: number } = {}) {
  const { queue = [item], post = 201 } = options
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/mentor') return Response.json({ name: 'Ana' })
      if (url === '/me/mentor/reviews') return Response.json([])
      if (url === '/me/mentor/cv-reviews') return Response.json(queue)
      if (method === 'POST')
        return Response.json(post === 201 ? { id: item.id } : { error: 'x' }, { status: post })
      if (options.detail === null) return Response.json({ error: 'not_found' }, { status: 404 })
      return Response.json(options.detail ?? detail)
    }),
  )
  return calls
}

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('MentorReviewPage, CVs', () => {
  it('has the CVs in their own tab, with the first name and nothing else', async () => {
    server({ queue: [item, { ...item, id: 'cvminor00001', firstName: 'Joana', minor: true }] })
    renderWithApp(<MentorReviewPage />)
    expect(await screen.findByText(/Não há entrevistas à espera/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'CVs' }))
    expect(await screen.findByText('Carlos enviou o CV.')).toBeInTheDocument()
    expect(screen.getByText('Joana enviou o CV.')).toBeInTheDocument()
    expect(screen.getByText('Menor')).toBeInTheDocument()
  })

  it('says when no CV is waiting', async () => {
    server({ queue: [] })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'CVs' }))
    expect(await screen.findByText(/Não há CVs à espera/)).toBeInTheDocument()
  })

  it('reads the CV section by section and sends the review to the CV route', async () => {
    const calls = server()
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'CVs' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))

    expect(await screen.findByText('Dois anos em enfermaria.')).toBeInTheDocument()
    expect(screen.getByText('Enfermeiro · Clínica Sagrada Esperança')).toBeInTheDocument()
    expect(screen.getByText('2024-2026')).toBeInTheDocument()
    expect(screen.getByText('Triagem, Curativos')).toBeInTheDocument()
    expect(screen.getByText('Experiência')).toBeInTheDocument()
    expect(screen.queryByText('Formação')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: '4' }))
    await userEvent.type(
      screen.getByLabelText('O teu comentário'),
      'Põe números nos resultados da experiência.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))

    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')).toMatchObject({
      url: `/me/mentor/cv-reviews/${item.id}`,
      body: { score: 4, comment: 'Põe números nos resultados da experiência.' },
    })
    expect(await screen.findByText('Carlos enviou o CV.')).toBeInTheDocument()
  })

  it('says another mentor was faster when the server answers 409', async () => {
    server({ post: 409 })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'CVs' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    await userEvent.click(await screen.findByRole('button', { name: '5' }))
    await userEvent.type(
      screen.getByLabelText('O teu comentário'),
      'Uma revisão com mais de vinte caracteres.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar revisão' }))
    expect(await screen.findByText(/Outro mentor foi mais rápido/)).toBeInTheDocument()
  })

  it('tells when the CV is gone and goes back to the queue', async () => {
    server({ detail: null })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'CVs' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    expect(await screen.findByText(/já foi revista por outro mentor/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Voltar' }))
    expect(await screen.findByText('Carlos enviou o CV.')).toBeInTheDocument()
  })

  it('shows the CV sections that exist: a CV with only a summary has no empty headings', async () => {
    server({
      detail: { ...detail, cv: { ...detail.cv, headline: '', experience: [], skills: [], languages: [] } },
    })
    renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'CVs' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Ler e rever' }))
    expect(await screen.findByText('Resumo')).toBeInTheDocument()
    for (const heading of ['Experiência', 'Competências', 'Línguas']) {
      expect(screen.queryByText(heading)).not.toBeInTheDocument()
    }
  })
})
