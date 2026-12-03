import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { MyAd } from '../../data/ads'
import type { AccountState } from '../../state/accountSync'
import { renderWithApp } from '../../test/render'
import InstitutionPage from './InstitutionPage'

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

const sent: MyAd[] = [
  {
    id: 1,
    career: 'enfermeiro',
    title: 'Candidaturas abertas',
    url: 'https://ispsaude.ao/candidaturas',
    endsOn: '2027-01-15',
    status: 'refused',
    note: 'A ligação não abre.',
    sentAt: '2026-12-02T10:00:00Z',
  },
]
const page = {
  id: 'isp',
  name: 'ISP Saúde',
  values: {
    summary: null,
    website: 'https://ispsaude.ao',
    phone: null,
    email: null,
    address: null,
    maps_url: null,
    min_age: null,
  },
  offers: [],
  proposals: [],
}
/** `days` from today, as the date field gives it. */
const day = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10)

function server(options: { institution?: boolean; post?: number } = {}) {
  const { institution = true, post = 201 } = options
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/institution') {
        return institution
          ? Response.json({ id: 'isp', name: 'ISP Saúde', type: 'universidade' })
          : Response.json({}, { status: 403 })
      }
      if (url === '/me/institution/ads' && method === 'POST') {
        return Response.json(post === 201 ? { id: 2 } : { error: 'x' }, { status: post })
      }
      if (url === '/me/institution/ads') return Response.json(sent)
      if (url === '/me/institution/page') return Response.json(page)
      return Response.json([])
    }),
  )
  return calls
}

const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('InstitutionPage', () => {
  it('is only for an account linked to an institution', async () => {
    server({ institution: false })
    renderWithApp(<InstitutionPage />)
    expect(await screen.findByText(/só para contas de instituições/)).toBeInTheDocument()
  })

  it('lists the institution’s ads with the answer of the team', async () => {
    server()
    renderWithApp(<InstitutionPage />)
    expect(await screen.findByRole('heading', { name: 'ISP Saúde' })).toBeInTheDocument()
    expect(await screen.findByText('Candidaturas abertas')).toBeInTheDocument()
    expect(screen.getByText('Recusado')).toBeInTheDocument()
    expect(screen.getByText('Nota da equipa: A ligação não abre.')).toBeInTheDocument()
    expect(screen.getByText(/https:\/\/ispsaude\.ao\/candidaturas/)).toBeInTheDocument()
  })

  it('refuses a link that is not https and a date too far, then sends it without a career', async () => {
    const calls = server()
    renderWithApp(<InstitutionPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Escrever um anúncio' }))
    fill('Título', 'Candidaturas abertas: enfermagem')
    fill('O texto', 'O curso médio de enfermagem abre candidaturas para o próximo ano.')
    fill('Ligação para o teu site', 'http://ispsaude.ao')
    fill('Até quando', day(120))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(screen.getByText('Escreve uma ligação que comece por https://.')).toBeInTheDocument()
    expect(screen.getByText(/Escolhe um dia a partir de amanhã, até 90 dias/)).toBeInTheDocument()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    fill('Ligação para o teu site', 'https://ispsaude.ao/candidaturas')
    fill('Até quando', day(20))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')?.body).toEqual({
      title: 'Candidaturas abertas: enfermagem',
      body: 'O curso médio de enfermagem abre candidaturas para o próximo ano.',
      url: 'https://ispsaude.ao/candidaturas',
      endsOn: day(20),
    })
  })

  it('says why the server refused it', async () => {
    for (const [status, message] of [
      [422, /não aceita este texto/],
      [409, /Já tens 3 anúncios à espera/],
    ] as const) {
      server({ post: status })
      const view = renderWithApp(<InstitutionPage />)
      await userEvent.click(await screen.findByRole('button', { name: 'Escrever um anúncio' }))
      fill('Título', 'Candidaturas abertas: enfermagem')
      fill('O texto', 'O curso médio de enfermagem abre candidaturas para o próximo ano.')
      fill('Ligação para o teu site', 'https://ispsaude.ao/candidaturas')
      await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
      expect(await screen.findByText(message)).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
      view.unmount()
    }
  })
})
