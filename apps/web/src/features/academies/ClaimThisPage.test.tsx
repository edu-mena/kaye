import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ClaimItem } from '../../data/institution'
import type { AccountState } from '../../state/accountSync'
import { renderWithApp } from '../../test/render'
import { ClaimThisPage } from './ClaimThisPage'

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7, minor: false } } as unknown as AccountState,
  accounts: true,
  signIn: [] as (string | undefined)[],
}))

vi.mock('../../data/account', async (original) => ({
  ...(await original<typeof import('../../data/account')>()),
  get ACCOUNTS() {
    return mocks.accounts
  },
}))
vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  beginSignIn: (next?: string) => mocks.signIn.push(next),
}))

type Options = { claims?: ClaimItem[]; institution?: string; post?: number }

function server({ claims = [], institution, post = 201 }: Options = {}) {
  const calls: { url: string; method: string; body: unknown }[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input).replace('/api/v1', '')
      const method = init?.method ?? 'GET'
      calls.push({ url, method, body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined })
      if (url === '/me/institution') {
        return institution
          ? Response.json({ id: institution, name: 'Outra', type: 'universidade' })
          : Response.json({}, { status: 403 })
      }
      if (url === '/me/institution-claims') return Response.json(claims)
      if (method === 'POST') return Response.json({ id: 1 }, { status: post })
      return Response.json([])
    }),
  )
  return calls
}

const claim = (status: ClaimItem['status'], note: string | null = null): ClaimItem => ({
  id: 1,
  institution: { id: 'isp', name: 'ISP Saúde' },
  status,
  note,
  sentAt: '2026-12-02T10:00:00Z',
})

const fill = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

/** Once the server answered (both reads), the box is still not there. */
async function stillHidden(calls: { url: string }[]) {
  await waitFor(() => expect(calls.map((call) => call.url)).toContain('/me/institution-claims'))
  await waitFor(() => expect(calls.map((call) => call.url)).toContain('/me/institution'))
  await new Promise((resolve) => setTimeout(resolve, 50))
  expect(screen.queryByText(/Trabalhas em/)).toBeNull()
}

const render = () => renderWithApp(<ClaimThisPage id="isp" name="ISP Saúde" />)

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7, minor: false } } as unknown as AccountState
  mocks.accounts = true
  mocks.signIn = []
})
afterEach(() => vi.unstubAllGlobals())

describe('ClaimThisPage', () => {
  it('asks to sign in first, and comes back to this page', async () => {
    mocks.account = { status: 'signedOut', me: null } as unknown as AccountState
    server()
    render()
    await userEvent.click(screen.getByRole('button', { name: 'Entrar para pedir' }))
    expect(mocks.signIn).toEqual(['/academias/isp'])
  })

  it('is not shown to a minor, without accounts, or to who speaks for another institution', async () => {
    mocks.account = { status: 'signedIn', me: { id: 7, minor: true } } as unknown as AccountState
    const asked = server()
    const minor = render()
    await stillHidden(asked)
    minor.unmount()

    mocks.account = { status: 'signedIn', me: { id: 7, minor: false } } as unknown as AccountState
    mocks.accounts = false
    const demo = render()
    expect(screen.queryByText(/Trabalhas em/)).toBeNull()
    demo.unmount()

    mocks.accounts = true
    const other = server({ institution: 'uan' })
    render()
    await stillHidden(other)
  })

  it('takes who speaks for it to the institution’s area', async () => {
    server({ institution: 'isp' })
    render()
    expect(await screen.findByRole('link', { name: 'Gerir a página da instituição' })).toHaveAttribute(
      'href',
      '/instituicao',
    )
  })

  it('checks the form, sends the ask and then says it waits', async () => {
    const calls = server()
    render()
    await userEvent.click(await screen.findByRole('button', { name: 'Trabalho aqui: pedir esta página' }))
    fill('O teu cargo', 'Di')
    fill('Porque falas pela instituição?', 'curta')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar pedido' }))
    expect(screen.getAllByText(/Escreve pelo menos/)).toHaveLength(2)
    expect(calls.some((call) => call.method === 'POST')).toBe(false)

    fill('O teu cargo', 'Responsável pela comunicação')
    fill('Porque falas pela instituição?', 'Trabalho no gabinete de comunicação e atualizo o site.')
    const later = server({ claims: [claim('received')] })
    await userEvent.click(screen.getByRole('button', { name: 'Enviar pedido' }))
    expect(await screen.findByText('O teu pedido está à espera da equipa do Kayé.')).toBeInTheDocument()
    expect(later.find((call) => call.method === 'POST')).toEqual({
      url: '/institutions/isp/claims',
      method: 'POST',
      body: {
        role: 'Responsável pela comunicação',
        message: 'Trabalho no gabinete de comunicação e atualizo o site.',
      },
    })
  })

  it('shows the note of a refused ask and lets the person ask again', async () => {
    server({ claims: [claim('refused', 'Não conseguimos confirmar.')] })
    render()
    expect(
      await screen.findByText('A equipa recusou o pedido anterior: Não conseguimos confirmar.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Trabalho aqui: pedir esta página' })).toBeInTheDocument()
  })

  it('says why the server said no', async () => {
    for (const [status, message] of [
      [422, /não aceita este texto/],
      [409, /Já tens um pedido à espera/],
      [403, /Só maiores de 18 anos/],
      [500, /Não foi possível enviar/],
    ] as const) {
      server({ post: status })
      const view = render()
      await userEvent.click(await screen.findByRole('button', { name: 'Trabalho aqui: pedir esta página' }))
      fill('O teu cargo', 'Diretor')
      fill('Porque falas pela instituição?', 'Sou o diretor-geral da instituição desde 2020.')
      await userEvent.click(screen.getByRole('button', { name: 'Enviar pedido' }))
      expect(await screen.findByText(message)).toBeInTheDocument()
      view.unmount()
    }
  })
})
