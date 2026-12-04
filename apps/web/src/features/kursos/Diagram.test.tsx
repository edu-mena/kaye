import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { DiagramBlock } from '../../data/kursos/types'
import { BlockView } from './Blocks'

const FIGURE: DiagramBlock = {
  type: 'diagram',
  caption: 'Duas forças num bloco',
  alt: 'Um bloco puxado para a direita por F e para baixo pelo peso P.',
  width: 200,
  height: 120,
  shapes: [
    { kind: 'rect', at: [80, 40], size: [40, 40], filled: true },
    { kind: 'line', from: [120, 60], to: [180, 60], arrow: true, tone: 'accent' },
    { kind: 'line', from: [100, 80], to: [100, 115], arrow: true },
    { kind: 'line', from: [0, 80], to: [200, 80], dashed: true, tone: 'faint' },
    {
      kind: 'path',
      points: [
        [0, 0],
        [20, 0],
        [20, 20],
      ],
    },
    {
      kind: 'path',
      points: [
        [30, 0],
        [50, 0],
        [50, 20],
      ],
      closed: true,
      dashed: true,
    },
    { kind: 'circle', at: [20, 100], r: 8, tone: 'alt' },
    { kind: 'text', at: [180, 45], text: 'F', anchor: 'end' },
    { kind: 'text', at: [110, 110], text: 'P' },
  ],
}

const show = () => render(<BlockView block={FIGURE} lang="pt" />)

describe('Diagram', () => {
  it('draws the figure as one image, named by its description, with the caption below', () => {
    show()
    expect(screen.getByRole('img', { name: FIGURE.alt })).toHaveAttribute('viewBox', '0 0 200 120')
    expect(screen.getByText('Duas forças num bloco').tagName).toBe('FIGCAPTION')
    expect(screen.getByText('F')).toHaveAttribute('text-anchor', 'end')
    expect(screen.getByText('P')).toHaveAttribute('text-anchor', 'middle')
  })

  it('puts a head only on the arrows, pointing at their end', () => {
    const { container } = show()
    const heads = [...container.querySelectorAll('polygon[fill="currentColor"]')]
    expect(heads).toHaveLength(2)
    // The arrow to the right ends at (180, 60): the tip is there and the base 10 units back.
    expect(heads[0]).toHaveAttribute('points', '180,60 170,65 170,55')
    expect(heads[1]).toHaveAttribute('points', '100,115 95,105 105,105')
  })

  it('dashes only the lines asked for, and closes only the closed paths', () => {
    const { container } = show()
    expect(container.querySelectorAll('[stroke-dasharray]')).toHaveLength(2)
    expect(container.querySelectorAll('polyline')).toHaveLength(1)
    expect(container.querySelectorAll('polygon[fill="none"]')).toHaveLength(1)
  })

  it('colours each piece by its tone, ink by default', () => {
    const { container } = show()
    expect(container.querySelector('rect')).toHaveClass('text-night')
    expect(container.querySelector('rect')).toHaveAttribute('fill', 'currentColor')
    expect(container.querySelector('circle')).toHaveClass('text-coral')
    expect(container.querySelector('circle')).toHaveAttribute('fill', 'none')
    expect(container.querySelectorAll('g')[0]).toHaveClass('text-gold-ink')
    expect(container.querySelectorAll('g')[2]).toHaveClass('text-muted')
  })
})
