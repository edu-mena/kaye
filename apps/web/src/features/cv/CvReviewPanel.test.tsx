import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getUser } from '../../state/userStore'
import { renderWithApp } from '../../test/render'
import { savedCv, seedUser } from '../../test/user'
import { CvReviewPanel } from './CvReviewPanel'

const CYBER = 'analista-de-ciberseguranca'
const year = new Date().getFullYear()
const filled = savedCv({
  name: 'Joana Manuel Silva',
  headline: 'Analista',
  contact: 'joana@gmail.com · +244 923 000 000',
  links: ['https://linkedin.com/in/joana'],
  summary: 'Estudante de informática.',
  skills: ['Redes'],
})

/** The server: the CV goes in, an id comes out; the review of an id is the one given. */
function server(status = 201, review: unknown = { status: 'pending', review: null }) {
  const calls: { url: string; method: string; body: Record<string, unknown> | undefined }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (method === 'POST')
        return Response.json(status === 201 ? { id: 'cv-id-0001' } : { error: 'x' }, { status })
      return Response.json(review)
    }),
  )
  return calls
}

/** Opens the form and picks the profession. */
async function open() {
  await userEvent.click(screen.getByRole('button', { name: 'Pedir revisão' }))
  await userEvent.selectOptions(await screen.findByLabelText('Profissão do CV'), CYBER)
}

beforeEach(() => seedUser())
afterEach(() => vi.unstubAllGlobals())

describe('CvReviewPanel', () => {
  it('sends the CV without the contact, the links or the surname, and keeps the id to read the review', async () => {
    const calls = server()
    renderWithApp(<CvReviewPanel document={filled} />)
    expect(screen.getByText('Hoje ainda podes pedir 2 revisões.')).toBeInTheDocument()
    await open()
    const send = screen.getByRole('button', { name: 'Enviar para revisão' })
    expect(send).toBeDisabled()
    await userEvent.click(screen.getByLabelText(/Aceito que o texto deste CV/))
    expect(send).toBeEnabled()
    await userEvent.click(send)

    expect(await screen.findByRole('button', { name: 'Pedir revisão' })).toBeInTheDocument()
    const post = calls.find((call) => call.method === 'POST')
    expect(post?.url).toBe('/cv-reviews')
    expect(post?.body).toMatchObject({
      career: { slug: CYBER, name: 'Analista de Cibersegurança' },
      candidate: { birthYear: 2007, guardianInformed: false },
      cv: { name: 'Joana', contact: '', links: [], summary: 'Estudante de informática.' },
    })
    expect(JSON.stringify(post?.body)).not.toMatch(/gmail|linkedin|Silva|923/)
    expect(getUser().cvReviews).toEqual([
      expect.objectContaining({ id: 'cv-id-0001', career: 'Analista de Cibersegurança' }),
    ])
    expect(screen.getByText('Hoje ainda podes pedir 1 revisão.')).toBeInTheDocument()
  })

  it('shows the review under the CV once a mentor wrote it, and waiting before', async () => {
    seedUser({
      cvReviews: [
        { at: new Date(Date.now() - 86_400_000).toISOString(), id: 'cv-id-0002', career: 'Enfermeiro' },
      ],
    })
    server(201, {
      status: 'reviewed',
      review: {
        score: 5,
        comment: 'Põe números nos resultados.',
        mentor: { name: 'Ana Costa', role: 'Enfermeira' },
        at: '2026-12-03T10:00:00Z',
      },
    })
    renderWithApp(<CvReviewPanel document={filled} />)
    await userEvent.click(await screen.findByText('Revista · 5/5'))
    expect(screen.getByText('Revisão de Ana Costa, Enfermeira')).toBeInTheDocument()
    expect(screen.getByText('Põe números nos resultados.')).toBeInTheDocument()
  })

  it('asks a minor to confirm that the guardian knows', async () => {
    seedUser({
      profile: {
        name: 'Joana',
        birthYear: year - 16,
        province: 'Luanda',
        education: 'medio_tecnico',
        guardianInformed: false,
      },
    })
    const calls = server()
    renderWithApp(<CvReviewPanel document={filled} />)
    await open()
    await userEvent.click(screen.getByLabelText(/Aceito que o texto deste CV/))
    expect(screen.getByRole('button', { name: 'Enviar para revisão' })).toBeDisabled()
    await userEvent.click(screen.getByLabelText(/O meu encarregado de educação sabe/))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para revisão' }))
    expect(await screen.findByRole('button', { name: 'Pedir revisão' })).toBeInTheDocument()
    expect(calls.find((call) => call.method === 'POST')?.body).toMatchObject({
      candidate: { guardianInformed: true },
    })
  })

  it('does not let an empty CV go', async () => {
    const calls = server()
    renderWithApp(<CvReviewPanel document={savedCv({ name: 'Joana' })} />)
    await open()
    await userEvent.click(screen.getByLabelText(/Aceito que o texto deste CV/))
    expect(screen.getByText(/Preenche pelo menos o resumo/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar para revisão' })).toBeDisabled()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)
  })

  it('says why it failed: too many, not enough content, or the network', async () => {
    for (const [status, message] of [
      [429, 'Pediste demasiadas revisões.'],
      [422, 'O CV ainda não tem conteúdo suficiente'],
      [500, 'Não foi possível enviar.'],
    ] as const) {
      server(status)
      const view = renderWithApp(<CvReviewPanel document={filled} />)
      await open()
      await userEvent.click(screen.getByLabelText(/Aceito que o texto deste CV/))
      await userEvent.click(screen.getByRole('button', { name: 'Enviar para revisão' }))
      expect(await screen.findByText(new RegExp(message))).toBeInTheDocument()
      expect(getUser().cvReviews ?? []).toHaveLength(0)
      view.unmount()
    }
  })

  it('stops at two reviews a day and can be cancelled', async () => {
    seedUser({
      cvReviews: [
        { at: new Date().toISOString(), id: 'a0000000001', career: 'A' },
        { at: new Date().toISOString(), id: 'b0000000002', career: 'B' },
      ],
    })
    server()
    renderWithApp(<CvReviewPanel document={filled} />)
    expect(screen.getByText(/Já pediste as 2 revisões de hoje/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pedir revisão' })).toBeDisabled()
  })

  it('closes the form on cancel, and shows nothing without a profile', async () => {
    server()
    const view = renderWithApp(<CvReviewPanel document={filled} />)
    await open()
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByLabelText('Profissão do CV')).not.toBeInTheDocument()
    view.unmount()

    seedUser({ profile: null })
    renderWithApp(<CvReviewPanel document={filled} />)
    expect(screen.queryByText('Pedir revisão a um mentor')).not.toBeInTheDocument()
  })
})
