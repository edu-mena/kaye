import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { OUTFITS } from '../../domain/interviewBank'
import { Interviewer } from './Interviewer'

/** How many pieces the drawing has: a hat or a helmet is one more. */
const parts = (outfit: (typeof OUTFITS)[number]) =>
  render(<Interviewer outfit={outfit} />).container.querySelectorAll('svg > *').length

describe('Interviewer', () => {
  it('dresses for every area, and is hidden from screen readers', () => {
    for (const outfit of OUTFITS) {
      const { container, unmount } = render(<Interviewer outfit={outfit} />)
      const figure = container.querySelector(`[data-outfit="${outfit}"]`)
      expect(figure).toHaveAttribute('aria-hidden', 'true')
      expect(figure?.querySelector('svg')).toBeInTheDocument()
      unmount()
    }
  })

  it('wears a helmet on a site and a hat in the kitchen, but not at the office', () => {
    expect(parts('obra')).toBeGreaterThan(parts('fato'))
    expect(parts('cozinha')).toBeGreaterThan(parts('casual'))
  })

  it('moves the mouth only while speaking', () => {
    const { container, rerender } = render(<Interviewer outfit="bata" speaking />)
    expect(container.querySelector('.animate-talk')).toBeInTheDocument()
    rerender(<Interviewer outfit="bata" />)
    expect(container.querySelector('.animate-talk')).not.toBeInTheDocument()
  })
})
