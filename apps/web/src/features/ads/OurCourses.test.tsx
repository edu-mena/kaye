import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { offerChanges, type OwnOffer } from '../../data/institution'
import { renderWithApp } from '../../test/render'
import { FeeLine } from '../training/FeeLine'
import { OurCourses } from './OurCourses'

const nursing: OwnOffer = {
  id: 'isp--enfermagem--licenciatura',
  name: 'Enfermagem',
  level: 'licenciatura',
  faculty: null,
  durationMonths: 48,
  fee: { monthly: 65000, year: '2026/27', statedByInstitution: true },
}
const labs: OwnOffer = {
  id: 'isp--analises--licenciatura',
  name: 'Análises Clínicas',
  level: 'licenciatura',
  faculty: 'Ciências da Saúde',
  durationMonths: null,
  fee: null,
}

function server(post = 201) {
  const calls: { url: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      calls.push({
        url: String(input).replace('/api/v1', ''),
        body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
      })
      return Response.json({ id: 9 }, { status: post })
    }),
  )
  return calls
}

const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

afterEach(() => vi.unstubAllGlobals())

describe('offerChanges', () => {
  const draft = { faculty: '', duration_months: '48', monthly_fee: '65000', fee_year: '2026/27' }

  it('sends nothing when nothing changed', () => {
    expect(offerChanges(nursing, draft)).toEqual({})
  })

  it('sends the fee always with its year, and clears an empty length', () => {
    expect(offerChanges(nursing, { ...draft, monthly_fee: '70000' })).toEqual({
      monthly_fee: 70000,
      fee_year: '2026/27',
    })
    expect(offerChanges(nursing, { ...draft, fee_year: '2027/28', duration_months: '' })).toEqual({
      duration_months: null,
      monthly_fee: 65000,
      fee_year: '2027/28',
    })
    expect(offerChanges(labs, { ...draft, faculty: ' Saúde ', duration_months: '' })).toEqual({
      faculty: 'Saúde',
      monthly_fee: 65000,
      fee_year: '2026/27',
    })
  })
})

describe('OurCourses', () => {
  it('lists the courses with their length and fee, and says which fee is the institution’s', () => {
    renderWithApp(<OurCourses offers={[nursing, labs]} />)
    expect(
      screen.getByText(/48 meses · .*65.?000.*\/mês em 2026\/27 \(indicada por vocês\)/),
    ).toBeInTheDocument()
    expect(screen.getByText('Sem propina publicada')).toBeInTheDocument()
  })

  it('says when the catalogue has none of its courses', () => {
    renderWithApp(<OurCourses offers={[]} />)
    expect(screen.getByText(/ainda não tem cursos desta instituição/)).toBeInTheDocument()
  })

  it('checks the fee and its year, then proposes them for that course', async () => {
    const calls = server()
    renderWithApp(<OurCourses offers={[nursing, labs]} />)
    const [, second] = screen.getAllByRole('button', { name: 'Propor' })
    await userEvent.click(second!)

    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(screen.getByText('Muda pelo menos um campo antes de enviar.')).toBeInTheDocument()

    fill('Propina mensal (Kz)', '500')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(screen.getByText(/a partir de/)).toBeInTheDocument()

    fill('Propina mensal (Kz)', '55000')
    fill('Ano letivo da propina', '2026')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(screen.getByText('Escreve o ano letivo como 2026/27.')).toBeInTheDocument()
    expect(calls).toHaveLength(0)

    fill('Ano letivo da propina', '2026/27')
    fill(/Onde se confirma/, 'https://isp.ao/propinas')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    await waitFor(() => expect(calls).toHaveLength(1))
    expect(calls[0]).toEqual({
      url: '/me/institution/offers/isp--analises--licenciatura',
      body: { changes: { monthly_fee: 55000, fee_year: '2026/27' }, source: 'https://isp.ao/propinas' },
    })
    await waitFor(() => expect(screen.getAllByRole('button', { name: 'Propor' })).toHaveLength(2))
  })

  it('says why the reviewer cannot take it', async () => {
    server(422)
    renderWithApp(<OurCourses offers={[nursing]} />)
    await userEvent.click(screen.getByRole('button', { name: 'Propor' }))
    fill('Duração (meses)', '36')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(await screen.findByText(/não pode aceitar isto assim/)).toBeInTheDocument()
  })
})

describe('FeeLine', () => {
  const published = {
    monthly: 65000,
    basis: 'course' as const,
    year: '2026/27',
    source: { label: 'isp.ao', url: 'https://isp.ao' },
  }

  it('says when the institution stated the fee, and not otherwise', () => {
    const fee = { min: 65000, max: 65000, estimated: false }
    const view = render(<FeeLine fee={{ ...fee, published: { ...published, statedByInstitution: true } }} />)
    expect(screen.getByText(/indicada pela instituição e lida por um revisor/)).toBeInTheDocument()
    view.unmount()

    render(<FeeLine fee={{ ...fee, published }} />)
    expect(screen.queryByText(/indicada pela instituição/)).toBeNull()
    expect(screen.getByText(/Propina de 2026\/27, segundo o/)).toBeInTheDocument()
  })
})
