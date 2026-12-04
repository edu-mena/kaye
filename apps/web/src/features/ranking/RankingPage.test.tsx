import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { AccountState } from '../../state/accountSync'
import { mockFetchJson, renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import RankingPage from './RankingPage'

// Smoke test of /ranking (ADR 0033, section 8: one per page): the league of an adult, and a minor who never
// asks the server for one.

const mocks = vi.hoisted(() => ({
  account: {
    status: 'signedIn',
    me: { id: 7, minor: false, pseudonym: 'joana_k' },
  } as unknown as AccountState,
}))

vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  beginSignIn: vi.fn<() => void>(),
  setMyPseudonym: vi.fn<() => void>(),
}))

const league = {
  status: 'ok',
  xp: 0,
  modality: 'general',
  week: '2026-11-30',
  endsAt: new Date(Date.now() + (2 * 24 + 5) * 3_600_000 + 60_000).toISOString(),
  tier: 2,
  moves: 1,
  position: 2,
  points: 30,
  toPromote: 11,
  league: [
    { position: 1, pseudonym: 'leao_92', points: 40, me: false },
    { position: 2, pseudonym: 'joana_k', points: 30, me: true },
    { position: 3, pseudonym: 'kwanza', points: 0, me: false },
  ],
}

describe('RankingPage', () => {
  beforeEach(() => {
    seedUser()
  })

  it("shows an adult's league with their row marked, what is missing to go up and the countdown", async () => {
    mocks.account = {
      status: 'signedIn',
      me: { id: 7, minor: false, pseudonym: 'joana_k' },
    } as unknown as AccountState
    const fetchMock = mockFetchJson(league)

    renderWithApp(<RankingPage />)

    const mine = (await screen.findByText('joana_k')).closest('li') as HTMLElement
    expect(mine).toHaveAttribute('aria-current', 'true')
    expect(within(mine).getByText('(tu)')).toBeInTheDocument()
    expect(screen.getByText('Faltam 11 pontos para subir')).toBeInTheDocument()
    expect(screen.getByText('A semana fecha daqui a 2 d e 5 h')).toBeInTheDocument()
    expect(
      within(screen.getByText('leao_92').closest('li') as HTMLElement).getByText('Sobe'),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/ranking/general', expect.any(Object))
  })

  it('tells a minor the ranking is for adults, with their own XP, without asking the server', () => {
    mocks.account = {
      status: 'signedIn',
      me: { id: 8, minor: true, pseudonym: null },
    } as unknown as AccountState
    const fetchMock = mockFetchJson(league)

    renderWithApp(<RankingPage />)

    expect(
      screen.getByText('O ranking é para maiores de 18. Os teus pontos continuam a contar para ti.'),
    ).toBeInTheDocument()
    expect(screen.getByText(/Os teus pontos: \d+ XP/)).toBeInTheDocument()
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
