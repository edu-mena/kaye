import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Challenge } from '../../data/ranking'
import { getUser } from '../../state/userStore'
import { mockFetchJson, renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { RankedChallenge } from './RankedChallenge'

const challenge: Challenge = {
  modality: 'general',
  day: '2026-12-05',
  attempted: false,
  points: null,
  questions: [
    { index: 0, kind: 'exam', subject: 'portuguese', text: 'Qual é a frase?', options: ['A', 'B'] },
  ],
}

const modalities = () => within(screen.getByRole('group', { name: 'Modalidades' })).getAllByRole('button')

describe('RankedChallenge', () => {
  beforeEach(() => {
    seedUser()
    mockFetchJson(challenge)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('shows every modality, wrapping instead of hiding the last one behind the card edge', async () => {
    renderWithApp(<RankedChallenge />)
    expect(await screen.findByRole('heading', { name: 'Qual é a frase?' })).toBeInTheDocument()

    expect(modalities().map((button) => button.textContent)).toEqual([
      'Geral',
      'Psicotécnico',
      'Matemática',
      'Português',
    ])
    const row = screen.getByRole('group', { name: 'Modalidades' })
    expect(row).toHaveClass('flex-wrap')
    expect(row).not.toHaveClass('overflow-x-auto')
  })

  it('marks the chosen modality and keeps the choice', async () => {
    renderWithApp(<RankedChallenge />)
    expect(modalities()[0]).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(screen.getByRole('button', { name: 'Português' }))

    expect(getUser().challengeModality).toBe('portuguese')
    expect(screen.getByRole('button', { name: 'Português' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Geral' })).toHaveAttribute('aria-pressed', 'false')
  })
})
