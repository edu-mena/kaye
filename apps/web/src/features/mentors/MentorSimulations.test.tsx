import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { SimulationProposalItem } from '../../data/mentor'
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
const sent: SimulationProposalItem[] = [
  {
    id: 2,
    career: CYBER,
    title: 'Um dia num SOC',
    status: 'refused',
    note: 'Falta uma decisão difícil.',
    sentAt: '2026-12-02T10:00:00Z',
  },
  {
    id: 1,
    career: CYBER,
    title: 'Um turno de noite',
    status: 'accepted',
    note: null,
    sentAt: '2026-12-01T10:00:00Z',
  },
]

/** The server: the mentor of one career, their proposals and what happens to a new one. */
function server(options: { proposals?: SimulationProposalItem[]; post?: number } = {}) {
  const { proposals = sent, post = 201 } = options
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/mentor') return Response.json({ name: 'Ana', careers: [CYBER] })
      if (url === '/me/mentor/simulations' && method === 'POST') {
        return Response.json(post === 201 ? { id: 3 } : { error: 'x' }, { status: post })
      }
      if (url === '/me/mentor/simulations') return Response.json(proposals)
      return Response.json([])
    }),
  )
  return calls
}

/** Types without the keystrokes: the form is long. */
const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

/** Every required field, with a decision in the second moment. */
async function fillAll() {
  fill('Título', 'Um dia num centro de operações')
  fill('Introdução', 'Vive um turno de vigilância de segurança informática.')
  for (let number = 1; number <= 5; number++) {
    fill(`Hora do momento ${number}`, `${String(number + 7).padStart(2, '0')}:00`)
    fill(`Título do momento ${number}`, `Momento ${number}`)
    fill(`O que acontece no momento ${number}`, 'Chegas ao centro e lês os alertas da noite.')
  }
  await userEvent.click(screen.getByLabelText('O momento 2 tem uma decisão'))
  fill('A pergunta da decisão do momento 2', 'Um alerta vermelho às 08:00. O que fazes?')
  for (const option of [1, 2]) {
    fill(`Momento 2, opção ${option}: o que a pessoa escolhe`, `Escolha ${option}`)
    fill(`Momento 2, opção ${option}: o que acontece`, 'Isto acontece.')
    fill(`Momento 2, opção ${option}: porquê`, 'Por isto.')
  }
  fill('O que pede (1)', 'Atenção ao detalhe.')
  fill('O que pede (2)', 'Calma sob pressão.')
  fill('O que fazer a seguir', 'Um curso de redes.')
}

async function openTab() {
  renderWithApp(<MentorReviewPage />)
  await userEvent.click(await screen.findByRole('button', { name: 'Simulações' }))
}

beforeEach(() => {
  localStorage.clear()
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
})
afterEach(() => vi.unstubAllGlobals())

describe('MentorReviewPage, simulations', () => {
  it('lists what the mentor proposed, with the answer and the note of the team', async () => {
    server()
    await openTab()
    expect(await screen.findByText('Um dia num SOC')).toBeInTheDocument()
    expect(screen.getByText('Recusada')).toBeInTheDocument()
    expect(screen.getByText('Aceite')).toBeInTheDocument()
    expect(screen.getByText('Nota da equipa: Falta uma decisão difícil.')).toBeInTheDocument()
  })

  it('says when there is none yet', async () => {
    server({ proposals: [] })
    await openTab()
    expect(await screen.findByText('Ainda não propuseste nenhuma simulação.')).toBeInTheDocument()
  })

  it('does not send an unfinished one and says how many things are missing', async () => {
    const calls = server()
    await openTab()
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(screen.getByRole('alert')).toHaveTextContent(/Faltam corrigir \d+ coisas antes de enviar/)
    expect(screen.getAllByText('Escreve a hora assim: 08:00.')).toHaveLength(5)
    expect(calls.some((call) => call.method === 'POST')).toBe(false)
  })

  it('sends a complete one for the mentor’s career and goes back to the list', async () => {
    const calls = server()
    await openTab()
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    await fillAll()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))

    await waitFor(() => expect(calls.find((call) => call.method === 'POST')).toBeDefined())
    const body = calls.find((call) => call.method === 'POST')?.body as Record<string, unknown>
    expect(body).toMatchObject({
      career: CYBER,
      title: 'Um dia num centro de operações',
      minutes: 10,
      asks: ['Atenção ao detalhe.', 'Calma sob pressão.'],
      next: [{ kind: 'course', text: 'Um curso de redes.' }],
    })
    expect(body.moments).toHaveLength(5)
    expect((body.moments as { decision?: { options: unknown[] } }[])[1]?.decision?.options).toHaveLength(2)
    expect(await screen.findByRole('button', { name: 'Propor uma simulação' })).toBeInTheDocument()
  })

  it('adds and removes moments and options within the limits', async () => {
    server()
    await openTab()
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    expect(screen.queryByRole('button', { name: /Tirar o momento/ })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Acrescentar um momento' }))
    expect(screen.getByLabelText('Hora do momento 6')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tirar o momento 6' }))
    expect(screen.queryByLabelText('Hora do momento 6')).not.toBeInTheDocument()

    await userEvent.click(screen.getByLabelText('O momento 1 tem uma decisão'))
    expect(screen.queryByRole('button', { name: 'Tirar a última opção' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Acrescentar uma opção' }))
    expect(screen.getByLabelText('Momento 1, opção 3: porquê')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tirar a última opção' }))
    expect(screen.queryByLabelText('Momento 1, opção 3: porquê')).not.toBeInTheDocument()
    await userEvent.click(screen.getByLabelText('O momento 1 tem uma decisão'))
    expect(screen.queryByLabelText('A pergunta da decisão do momento 1')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Acrescentar' }))
    expect(screen.getByLabelText('O que pede (3)')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Acrescentar um passo' }))
    expect(screen.getAllByLabelText('O que fazer a seguir')).toHaveLength(2)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(await screen.findByRole('button', { name: 'Propor uma simulação' })).toBeInTheDocument()
  })

  it('keeps the draft when the mentor leaves, brings it back, and starts over on request', async () => {
    localStorage.clear()
    server()
    const first = renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Simulações' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    fill('Título', 'Um dia num centro de operações')
    fill('Hora do momento 1', '08:00')
    first.unmount()

    const second = renderWithApp(<MentorReviewPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Simulações' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    expect(screen.getByText(/Continuas de onde ficaste/)).toBeInTheDocument()
    expect(screen.getByLabelText('Título')).toHaveValue('Um dia num centro de operações')
    expect(screen.getByLabelText('Hora do momento 1')).toHaveValue('08:00')

    await userEvent.click(screen.getByRole('button', { name: 'Começar de novo' }))
    expect(screen.getByLabelText('Título')).toHaveValue('')
    expect(screen.queryByText(/Continuas de onde ficaste/)).not.toBeInTheDocument()
    expect(localStorage.getItem('kaye.simulationDraft.v1')).toBeNull()
    second.unmount()
  })

  it('forgets the draft once it is sent', async () => {
    localStorage.clear()
    server()
    await openTab()
    await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
    await fillAll()
    expect(localStorage.getItem('kaye.simulationDraft.v1')).not.toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
    expect(await screen.findByRole('button', { name: 'Propor uma simulação' })).toBeInTheDocument()
    expect(localStorage.getItem('kaye.simulationDraft.v1')).toBeNull()
  })

  it('says why the server refused it: the filter, three waiting, or the network', async () => {
    for (const [status, message] of [
      [422, /não aceita este texto/],
      [409, /Já tens 3 propostas à espera/],
      [500, /Não foi possível enviar/],
    ] as const) {
      // A failed send keeps the draft: each round starts from a clean device.
      localStorage.clear()
      server({ post: status })
      const view = renderWithApp(<MentorReviewPage />)
      await userEvent.click(await screen.findByRole('button', { name: 'Simulações' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Propor uma simulação' }))
      await fillAll()
      await userEvent.click(screen.getByRole('button', { name: 'Enviar para a equipa' }))
      expect(await screen.findByText(message)).toBeInTheDocument()
      view.unmount()
    }
  })
})
