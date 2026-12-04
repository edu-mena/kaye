import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { questionPoints } from '../domain/hints'
import { renderWithApp } from '../test/render'
import { GuideHints, type HintOutcome } from './GuideHints'
import { GUIDE_MOODS } from './guideMoods'
import { KayeFigure } from './KayeGuide'

const HINTS = ['A pista.', 'O método.', 'A resolução.'] as const

/** The hints of one question, answered right or wrong with the button below. */
function Question({ correct }: { correct: boolean }) {
  const [used, setUsed] = useState(0)
  const [outcome, setOutcome] = useState<HintOutcome | null>(null)
  return (
    <>
      <GuideHints hints={HINTS} used={used} onUse={() => setUsed(used + 1)} outcome={outcome} />
      <button type="button" onClick={() => setOutcome({ correct, points: questionPoints(correct, used) })}>
        Responder
      </button>
    </>
  )
}

describe('KayeGuide and its hints (smoke)', () => {
  it('has four still-when-asked moods and is hidden from screen readers', () => {
    for (const mood of GUIDE_MOODS) {
      const { container, unmount } = render(<KayeFigure mood={mood} />)
      expect(container.querySelector(`[data-mood="${mood}"]`)).toHaveAttribute('aria-hidden', 'true')
      // Every movement is motion-safe: none with reduced motion.
      for (const moving of container.querySelectorAll('[class*="animate-"]'))
        expect(moving.getAttribute('class')).not.toMatch(/(^|\s)animate-/)
      unmount()
    }
  })

  it('gives the hints one level at a time, each one costing points, and reacts to the answer', async () => {
    renderWithApp(<Question correct />)
    expect(screen.getByText(/Tenta primeiro sem ajuda/)).toBeInTheDocument()
    expect(document.querySelector('[data-mood="neutral"]')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Pedir uma pista · −25% dos pontos/ }))
    expect(screen.getByText('A pista.')).toBeInTheDocument()
    expect(screen.queryByText('O método.')).not.toBeInTheDocument()
    expect(document.querySelector('[data-mood="thinking"]')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Ver o método · −50% dos pontos/ })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Responder' }))
    expect(screen.getByText('Muito bem! Ganhas 3 pontos.')).toBeInTheDocument()
    expect(screen.getByText('A resolução.')).toBeInTheDocument()
    expect(document.querySelector('[data-mood="happy"]')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Ver o método/ })).not.toBeInTheDocument()
  })

  it('encourages after a wrong answer, and the solution leaves no points', async () => {
    renderWithApp(<Question correct={false} />)
    await userEvent.click(screen.getByRole('button', { name: 'Responder' }))
    expect(screen.getByText(/Desta vez não/)).toBeInTheDocument()
    expect(document.querySelector('[data-mood="encouraging"]')).toBeInTheDocument()
    expect([0, 1, 2, 3].map((used) => questionPoints(true, used))).toEqual([4, 3, 2, 0])
  })
})
