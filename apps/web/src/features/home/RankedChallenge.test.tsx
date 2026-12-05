import { screen, waitFor, within } from '@testing-library/react'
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

  describe('on desktop', () => {
    beforeEach(() => {
      vi.spyOn(window, 'matchMedia').mockReturnValue({
        matches: true,
        addEventListener: () => {},
        removeEventListener: () => {},
      } as unknown as MediaQueryList)
    })
    afterEach(() => vi.restoreAllMocks())

    it('keeps the card to an invitation and opens the questions in a popup', async () => {
      const fetchMock = mockFetchJson(challenge)
      renderWithApp(<RankedChallenge />)

      expect(await screen.findByText('1 pergunta de Geral, a mesma para todos hoje.')).toBeInTheDocument()
      expect(screen.queryByRole('group', { name: 'Modalidades' })).not.toBeInTheDocument()
      expect(screen.queryByRole('heading', { name: 'Qual é a frase?' })).not.toBeInTheDocument()

      await userEvent.click(screen.getByRole('button', { name: 'Fazer o desafio' }))

      const popup = screen.getByRole('dialog', { name: 'Desafio do dia' })
      expect(within(popup).getByRole('group', { name: 'Modalidades' })).toBeInTheDocument()
      expect(within(popup).getByRole('heading', { name: 'Qual é a frase?' })).toBeInTheDocument()

      const calls = fetchMock.mock.calls.length
      await userEvent.click(within(popup).getByRole('button', { name: 'Fechar' }))

      expect(screen.queryByRole('heading', { name: 'Qual é a frase?' })).not.toBeInTheDocument()
      // Closing asks the server again, so an attempt made in the popup shows on the card.
      await waitFor(() => expect(fetchMock.mock.calls.length).toBeGreaterThan(calls))
    })

    it('shows the attempt already made on the card', async () => {
      mockFetchJson({ ...challenge, attempted: true, points: 30 })
      renderWithApp(<RankedChallenge />)

      expect(await screen.findByText('Já fizeste o desafio de Geral hoje: 30 pontos.')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Ver o desafio' })).toBeInTheDocument()
    })

    it('says why there is no challenge', async () => {
      mockFetchJson({ message: 'no bank' }, 404)
      renderWithApp(<RankedChallenge />)

      expect(
        await screen.findByText('Esta modalidade ainda não tem perguntas. Escolhe outra.'),
      ).toBeInTheDocument()
    })
  })
})
