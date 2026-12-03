import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { changedFields, type InstitutionPageData } from '../../data/institution'
import { renderWithApp } from '../../test/render'
import { OurPage } from './OurPage'

const values: InstitutionPageData['values'] = {
  summary: 'Ensino superior em saúde.',
  website: 'https://ispsaude.ao',
  phone: '+244 923 000 000',
  email: null,
  address: null,
  maps_url: null,
  min_age: 18,
}
const page: InstitutionPageData = {
  id: 'isp',
  name: 'ISP Saúde',
  values,
  offers: [
    {
      id: 'isp--enfermagem--licenciatura',
      name: 'Enfermagem',
      level: 'licenciatura',
      faculty: null,
      durationMonths: 48,
      fee: { monthly: 65000, year: '2026/27', statedByInstitution: true },
    },
    {
      id: 'isp--analises--licenciatura',
      name: 'Análises Clínicas',
      level: 'licenciatura',
      faculty: 'Ciências da Saúde',
      durationMonths: null,
      fee: null,
    },
  ],
  proposals: [
    {
      id: 1,
      offer: null,
      fields: ['phone', 'summary'],
      status: 'rejected',
      reason: 'O telefone não está no site.',
      sentAt: '2026-12-01T10:00:00Z',
    },
    {
      id: 2,
      offer: null,
      fields: ['website'],
      status: 'pending',
      reason: null,
      sentAt: '2026-12-02T10:00:00Z',
    },
    {
      id: 3,
      offer: 'Enfermagem',
      fields: ['monthly_fee', 'fee_year'],
      status: 'approved',
      reason: null,
      sentAt: '2026-12-02T11:00:00Z',
    },
  ],
}

function server(options: { post?: number; fail?: boolean } = {}) {
  const calls: { method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const method = init?.method ?? 'GET'
      calls.push({ method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (options.fail) return Response.json({}, { status: 500 })
      if (method === 'POST') {
        return Response.json({ id: 3 }, { status: options.post ?? 201 })
      }
      expect(String(input)).toContain('/me/institution/page')
      return Response.json(page)
    }),
  )
  return calls
}

const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

afterEach(() => vi.unstubAllGlobals())

describe('changedFields', () => {
  it('keeps only what changed: empty clears, the age is a number', () => {
    const draft = {
      summary: 'Ensino superior em saúde.',
      website: 'https://ispsaude.ao ',
      phone: '',
      email: 'geral@ispsaude.ao',
      address: '',
      maps_url: '',
      min_age: '16',
    }
    expect(changedFields(values, draft)).toEqual({ phone: null, email: 'geral@ispsaude.ao', min_age: 16 })
  })
})

describe('OurPage', () => {
  it('lists the proposals with what the reviewers answered', async () => {
    server()
    renderWithApp(<OurPage />)
    expect(await screen.findByText('Telefone, Descrição (em português)')).toBeInTheDocument()
    expect(screen.getByText(/Recusada/)).toBeInTheDocument()
    expect(screen.getByText('Nota da equipa: O telefone não está no site.')).toBeInTheDocument()
    expect(screen.getByText(/À espera do revisor/)).toBeInTheDocument()
  })

  it('says when the page could not be opened', async () => {
    server({ fail: true })
    renderWithApp(<OurPage />)
    expect(await screen.findByText(/Não foi possível abrir os dados/)).toBeInTheDocument()
  })

  it('sends only the changed fields, and nothing when nothing changed', async () => {
    const calls = server()
    renderWithApp(<OurPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Propor alterações' }))
    expect(screen.getByLabelText('Site oficial')).toHaveValue('https://ispsaude.ao')

    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(screen.getByText('Muda pelo menos um campo antes de enviar.')).toBeInTheDocument()
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    fill('Telefone', '+244 923 111 222')
    fill(/Onde se confirma/, 'https://ispsaude.ao/contactos')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    expect(calls.find((call) => call.method === 'POST')?.body).toEqual({
      changes: { phone: '+244 923 111 222' },
      source: 'https://ispsaude.ao/contactos',
    })
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Enviar proposta' })).toBeNull())
  })

  it('says why the reviewer cannot take it', async () => {
    server({ post: 422 })
    renderWithApp(<OurPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Propor alterações' }))
    fill('Site oficial', 'ispsaude.ao')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar proposta' }))
    expect(await screen.findByText(/não pode aceitar isto assim/)).toBeInTheDocument()
  })
})
