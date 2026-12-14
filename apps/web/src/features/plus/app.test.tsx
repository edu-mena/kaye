import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PlusBadge } from '../../components/PlusBadge'
import { usePlus } from '../../lib/plan'
import { setAccess } from '../../state/access'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { CvDownloadButton } from '../cv/CvDownloadButton'
import { useTopicGate } from '../kursos/shared'
import { PlansSection } from '../landing/PlansSection'
import RankingPage from '../ranking/RankingPage'
import SupportPage from '../support/SupportPage'
import { PlusCard } from './PlusCard'
import { PlusGate } from './PlusGate'
import PlusPage from './PlusPage'

// The Android app sells nothing (docs/decisoes/0036): no price, no name of the plan, no way to pay.
const native = vi.hoisted(() => ({ value: true }))
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => native.value } }))

const profile = (birthYear: number) => ({
  name: 'Ana',
  birthYear,
  province: 'Luanda',
  education: 'licenciatura' as const,
  guardianInformed: birthYear > 2008,
})
const ADULT = profile(1990)
const MINOR = profile(2010)
const UNAVAILABLE = 'Não está disponível na tua conta.'
const LATER = '2099-01-01T00:00:00+00:00'

const charging = (plusUntil: string | null = null) => setAccess({ charging: true, plusUntil })

/** Nothing on the screen sells: no price, no "Plus", no link to it. */
function expectNothingForSale() {
  expect(document.body.textContent).not.toMatch(/Plus|1\.999|Kz por mês|\bpag(ar|amento)/i)
  expect(document.querySelector('a[href^="/plus"]')).toBeNull()
}

const Feature = () => (
  <PlusGate feature="training">
    <p>aberto</p>
  </PlusGate>
)

function Gate() {
  const gate = useTopicGate()
  return <output>{`${gate.limited} ${gate.promotable} ${gate.closedNote}`}</output>
}

function Probe() {
  return <output>{String(usePlus().promotable)}</output>
}

beforeEach(() => {
  native.value = true
})

describe('access in the Android app', () => {
  it('closes nothing while the server is not charging, whatever the build says', () => {
    vi.stubEnv('VITE_PLUS_ENABLED', 'true')
    seedUser({ profile: ADULT, plusTrials: { training: true } })
    renderWithApp(<Feature />)
    expect(screen.getByText('aberto')).toBeInTheDocument()
  })

  it('charging, a used free try only says it is not available', () => {
    charging()
    seedUser({ profile: ADULT, plusTrials: { training: true } })
    renderWithApp(<Feature />)
    expect(screen.queryByText('aberto')).not.toBeInTheDocument()
    expect(screen.getByText(UNAVAILABLE)).toBeInTheDocument()
    expectNothingForSale()
  })

  it('opens what the account paid for, until the day it ends', () => {
    charging(LATER)
    seedUser({ profile: ADULT, plusTrials: { training: true } })
    const paid = renderWithApp(<Feature />)
    expect(screen.getByText('aberto')).toBeInTheDocument()
    paid.unmount()

    charging('2020-01-01T00:00:00+00:00')
    renderWithApp(<Feature />)
    expect(screen.getByText(UNAVAILABLE)).toBeInTheDocument()
  })

  it('keeps the features of ADR 0024 open for a minor, as on the site', () => {
    charging()
    seedUser({ profile: MINOR, plusTrials: { training: true } })
    renderWithApp(<Feature />)
    expect(screen.getByText('aberto')).toBeInTheDocument()
  })

  it('shows the download it cannot use, without leading anywhere', () => {
    charging()
    seedUser({ profile: ADULT, plusTrials: { cv_pdf: true } })
    renderWithApp(<CvDownloadButton size="sm" onDownload={() => {}} />)
    expect(screen.getByRole('button', { name: /Descarregar/ })).toBeDisabled()
    expect(screen.getByText(UNAVAILABLE)).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expectNothingForSale()
  })

  it('has no badge, card, price table or Plus page', () => {
    charging()
    seedUser({ profile: ADULT })
    renderWithApp(
      <>
        <PlusBadge />
        <PlusCard />
        <PlansSection signIn="/entrar" />
      </>,
    )
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expectNothingForSale()
  })

  it('leads home from /plus', () => {
    charging()
    seedUser({ profile: ADULT })
    renderWithApp(<PlusPage />, { route: '/plus' })
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/$/)
  })

  it('tells the Kursos to limit the day and to call the certificate unavailable', () => {
    charging()
    seedUser({ profile: ADULT })
    renderWithApp(<Gate />)
    expect(screen.getByText('true false access.unavailable')).toBeInTheDocument()
  })

  it('never promotes, for an adult with everything charged', () => {
    charging()
    seedUser({ profile: ADULT })
    renderWithApp(<Probe />)
    expect(screen.getByText('false')).toBeInTheDocument()
  })

  it('explains support and ranking without naming the Plus', () => {
    charging()
    seedUser({ profile: ADULT })
    const support = renderWithApp(<SupportPage />)
    expectNothingForSale()
    support.unmount()

    renderWithApp(<RankingPage />)
    expect(screen.getByText('Há um máximo de pontos por dia, igual para toda a gente.')).toBeInTheDocument()
    expectNothingForSale()
  })
})
