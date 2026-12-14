import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ClaimThisPage } from '../features/academies/ClaimThisPage'
import { AdsTab } from '../features/ads/AdsTab'
import { PublicPagePanel } from '../features/cv/PublicPagePanel'
import MentorsPage from '../features/mentors/MentorsPage'
import type { AccountState } from '../state/accountSync'
import { renderWithApp } from '../test/render'
import { seedUser } from '../test/user'

// The institution's and the mentor's review screens are not in the Android app: nothing there leads to them.
vi.mock('../lib/platform', () => ({ isNativeApp: () => true }))
vi.mock('../data/account', async (original) => ({
  ...(await original<typeof import('../data/account')>()),
  ACCOUNTS: true,
}))
vi.mock('../state/accountSync', () => ({
  useAccount: () => ({ status: 'signedIn', me: { id: 7, minor: false } }) as unknown as AccountState,
  beginSignIn: vi.fn<(next?: string) => void>(),
}))
vi.mock('../features/ads/useInstitution', () => ({
  useInstitution: () => ({ institution: { id: 'isp', name: 'ISP Saúde' }, isPending: false }),
}))
vi.mock('../features/mentors/useIsMentor', () => ({ useIsMentor: () => ({ isMentor: true }) }))

const leadsNowhere = () =>
  expect(document.querySelector('a[href^="/instituicao"], a[href^="/mentor/revisoes"]')).toBeNull()

describe('links to screens only the website has', () => {
  it('are not offered with the ads', async () => {
    renderWithApp(<AdsTab />)
    await waitFor(leadsNowhere)
    expect(screen.queryByRole('link', { name: 'Anunciar uma oferta' })).not.toBeInTheDocument()
  })

  it('are not offered on the institution’s page', () => {
    renderWithApp(<ClaimThisPage id="isp" name="ISP Saúde" />)
    expect(screen.queryByText(/Trabalhas em/)).not.toBeInTheDocument()
    leadsNowhere()
  })

  it('are not offered to a mentor', () => {
    renderWithApp(<MentorsPage />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    leadsNowhere()
  })

  it('are not offered to the person’s own public page, whose address stays to copy or share', () => {
    vi.stubEnv('VITE_API_URL', 'https://kayeangola.com/api/v1')
    seedUser({ publicPage: { slug: 'abc', secret: 's', card: { name: 'Ana', accent: '#000000' } } })
    renderWithApp(<PublicPagePanel details={{ name: 'Ana', headline: '', contacts: [] }} accent="#000000" />)
    expect(screen.getByText('https://kayeangola.com/c/abc')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
