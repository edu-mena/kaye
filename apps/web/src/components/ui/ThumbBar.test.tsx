import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ThumbBar } from './ThumbBar'

const platform = vi.hoisted(() => ({ native: false }))
vi.mock('../../lib/platform', () => ({ isNativeApp: () => platform.native }))

const bar = () => {
  const view = render(
    <ThumbBar className="mt-4">
      <button type="button">Seguinte</button>
    </ThumbBar>,
  )
  const box = screen.getByRole('button').parentElement!
  view.unmount()
  return box.className
}

describe('ThumbBar', () => {
  it('keeps the buttons at the bottom in the app, and leaves the website as it was', () => {
    expect(bar()).not.toContain('sticky')
    platform.native = true
    expect(bar()).toContain('sticky')
    expect(bar()).toContain('mt-4')
  })
})
