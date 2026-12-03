import { screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { PublicAd } from '../../data/ads'
import type { AccountState } from '../../state/accountSync'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { AdsTab } from './AdsTab'
import { CareerAds } from './CareerAds'

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7 } } as unknown as AccountState,
  ads: [] as PublicAd[],
  asked: [] as [string | undefined, boolean][],
}))

vi.mock('../../data/account', async (original) => ({
  ...(await original<typeof import('../../data/account')>()),
  ACCOUNTS: true,
}))
vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  beginSignIn: vi.fn<(next?: string) => void>(),
}))
vi.mock('../../data/source', async (original) => ({
  ...(await original<typeof import('../../data/source')>()),
  listAds: (career: string | undefined, minor: boolean) => {
    mocks.asked.push([career, minor])
    return Promise.resolve(mocks.ads)
  },
}))

const year = new Date().getFullYear()
const ad = (id: number, kind: 'institution' | 'mentor' = 'institution'): PublicAd => ({
  id,
  title: `Anúncio ${id}`,
  body: 'O curso médio de enfermagem abre candidaturas.',
  url: `https://exemplo.ao/${id}`,
  career: 'enfermeiro',
  endsOn: '2027-01-15',
  by: { kind, name: kind === 'institution' ? 'ISP Saúde' : 'Ana Costa' },
})

/** Who the account is for the team: a mentor, an institution or neither. */
function server(role: 'mentor' | 'institution' | null = null) {
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input) => {
      const url = String(input).replace('/api/v1', '')
      if (url === '/me/mentor')
        return role === 'mentor'
          ? Response.json({ name: 'Ana', careers: [] })
          : Response.json({}, { status: 403 })
      if (url === '/me/institution')
        return role === 'institution'
          ? Response.json({ id: 'isp', name: 'ISP Saúde', type: 'universidade' })
          : Response.json({}, { status: 403 })
      return Response.json([])
    }),
  )
}

beforeEach(() => {
  mocks.account = { status: 'signedIn', me: { id: 7 } } as unknown as AccountState
  mocks.ads = []
  mocks.asked = []
  seedUser()
})
afterEach(() => vi.unstubAllGlobals())

describe('AdsTab', () => {
  it('explains what an ad is and marks each one, with who announces and the way out', async () => {
    mocks.ads = [ad(1), ad(2, 'mentor')]
    server()
    renderWithApp(<AdsTab />)

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(within(cards[0] as HTMLElement).getByText('Anúncio')).toBeInTheDocument()
    expect(screen.getByText('Anunciado por ISP Saúde')).toBeInTheDocument()
    expect(screen.getByText('Anunciado pelo mentor Ana Costa')).toBeInTheDocument()
    const link = within(cards[0] as HTMLElement).getByRole('link', { name: /Ver no site/ })
    expect(link).toHaveAttribute('href', 'https://exemplo.ao/1')
    expect(link).toHaveAttribute('rel', 'sponsored noopener noreferrer')
    expect(screen.getByText(/nunca dependem de anúncios/)).toBeInTheDocument()
    expect(mocks.asked).toEqual([[undefined, false]])
  })

  it('asks only for the institutions’ ads for a minor, or when the age is unknown', async () => {
    seedUser({
      profile: {
        name: 'Joana',
        birthYear: year - 15,
        province: 'Luanda',
        education: 'medio_tecnico',
        guardianInformed: true,
      },
    })
    server()
    const view = renderWithApp(<AdsTab />)
    await screen.findByText('Não há anúncios de momento.')
    expect(mocks.asked).toEqual([[undefined, true]])
    view.unmount()

    seedUser({ profile: null })
    renderWithApp(<AdsTab />)
    await screen.findByText('Não há anúncios de momento.')
    expect(mocks.asked.at(-1)).toEqual([undefined, true])
  })

  it('offers to announce to an institution and to a mentor, and to nobody else', async () => {
    server('institution')
    const view = renderWithApp(<AdsTab />)
    expect(await screen.findByRole('link', { name: 'Anunciar uma oferta' })).toHaveAttribute(
      'href',
      '/instituicao',
    )
    view.unmount()

    server('mentor')
    const mentor = renderWithApp(<AdsTab />)
    expect(await screen.findByRole('link', { name: 'Anunciar uma oferta' })).toHaveAttribute(
      'href',
      '/mentor/revisoes',
    )
    mentor.unmount()

    server()
    renderWithApp(<AdsTab />)
    await screen.findByText('Não há anúncios de momento.')
    expect(screen.queryByRole('link', { name: 'Anunciar uma oferta' })).not.toBeInTheDocument()
  })
})

describe('CareerAds', () => {
  it('shows two of the career’s ads and the way to all of them, and nothing without any', async () => {
    mocks.ads = [ad(1), ad(2), ad(3)]
    server()
    const view = renderWithApp(<CareerAds careerSlug="enfermeiro" />)
    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Ver todas as formações e ofertas' })).toHaveAttribute(
      'href',
      '/oportunidades?tab=ofertas',
    )
    expect(mocks.asked[0]).toEqual(['enfermeiro', false])
    view.unmount()

    mocks.ads = []
    const empty = renderWithApp(<CareerAds careerSlug="enfermeiro" />)
    await vi.waitFor(() => expect(mocks.asked.length).toBeGreaterThan(1))
    expect(empty.container.querySelector('section')).toBeNull()
  })
})
