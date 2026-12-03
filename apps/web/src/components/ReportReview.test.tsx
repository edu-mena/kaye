import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithApp } from '../test/render'
import { ReviewState } from './ReviewState'

const REVIEW = {
  status: 'reviewed',
  review: {
    score: 2,
    comment: 'Fala comigo fora daqui.',
    mentor: { name: 'Ana Costa', role: 'Enfermeira' },
    at: '2026-12-02T10:00:00Z',
  },
}

function server(post = 202) {
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      return method === 'POST'
        ? Response.json({ status: 'reported' }, { status: post })
        : Response.json(REVIEW)
    }),
  )
  return calls
}

async function openReport(kind: 'interview' | 'cv' = 'interview') {
  renderWithApp(<ReviewState kind={kind} id="abc123def456" />)
  await userEvent.click(await screen.findByText('Revista · 2/5'))
  await userEvent.click(screen.getByRole('button', { name: 'Denunciar esta revisão' }))
}

afterEach(() => vi.unstubAllGlobals())

describe('ReportReview', () => {
  it('reports an interview review with why and a few words, then thanks', async () => {
    const calls = server()
    await openReport()
    const send = screen.getByRole('button', { name: 'Enviar denúncia' })
    expect(send).toBeDisabled()
    await userEvent.selectOptions(screen.getByLabelText('Porquê?'), 'contact')
    await userEvent.type(
      screen.getByLabelText(/Queres dizer mais alguma coisa/),
      ' Quer falar fora do Kayé. ',
    )
    await userEvent.click(send)

    expect(await screen.findByText(/A revisão fica escondida até a equipa do Kayé a ler/)).toBeInTheDocument()
    expect(calls.find((call) => call.method === 'POST')).toEqual({
      url: '/interviews/abc123def456/review/report',
      method: 'POST',
      body: { reason: 'contact', text: 'Quer falar fora do Kayé.' },
    })
  })

  it('reports a CV review at its own address, without words, and can be closed', async () => {
    const calls = server()
    await openReport('cv')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    await userEvent.click(screen.getByRole('button', { name: 'Denunciar esta revisão' }))
    await userEvent.selectOptions(screen.getByLabelText('Porquê?'), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar denúncia' }))
    await waitFor(() =>
      expect(calls.find((call) => call.method === 'POST')).toEqual({
        url: '/cv-reviews/abc123def456/report',
        method: 'POST',
        body: { reason: 'wrong' },
      }),
    )
  })

  it('says when it could not be sent', async () => {
    server(500)
    await openReport()
    await userEvent.selectOptions(screen.getByLabelText('Porquê?'), 'other')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar denúncia' }))
    expect(await screen.findByText('Não foi possível enviar. Tenta outra vez.')).toBeInTheDocument()
  })
})
