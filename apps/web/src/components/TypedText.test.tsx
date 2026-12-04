import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useTypewriter } from '../lib/useTypewriter'
import { TypedText } from './TypedText'

const TEXT = 'Explica a diferença entre TCP e UDP.'

function Typed({ text = TEXT }: { text?: string }) {
  const typing = useTypewriter(text)
  return <TypedText text={text} shown={typing.shown} done={typing.done} onSkip={typing.skip} />
}

const reduceMotion = (reduce: boolean) =>
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: reduce } as MediaQueryList)

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('TypedText', () => {
  it('types the text letter by letter, with the whole text for screen readers', () => {
    vi.useFakeTimers()
    reduceMotion(false)
    const { container } = render(<Typed />)
    expect(screen.getByText(TEXT)).toHaveClass('sr-only')
    expect(container.querySelector('[aria-hidden="true"]')?.textContent).toBe('')
    act(() => vi.advanceTimersByTime(300))
    const shown = container.querySelector('[aria-hidden="true"]')?.textContent ?? ''
    expect(shown.length).toBeGreaterThan(0)
    expect(TEXT.startsWith(shown)).toBe(true)
    act(() => vi.advanceTimersByTime(2000))
    expect(screen.getByText(TEXT)).not.toHaveClass('sr-only')
    expect(screen.queryByRole('button', { name: 'Mostrar tudo' })).not.toBeInTheDocument()
  })

  it('shows everything at once on "Mostrar tudo"', async () => {
    reduceMotion(false)
    render(<Typed />)
    await userEvent.click(screen.getByRole('button', { name: 'Mostrar tudo' }))
    expect(screen.getByText(TEXT)).not.toHaveClass('sr-only')
  })

  it('writes it at once for whoever asked for less motion', () => {
    reduceMotion(true)
    render(<Typed />)
    expect(screen.getByText(TEXT)).not.toHaveClass('sr-only')
    expect(screen.queryByRole('button', { name: 'Mostrar tudo' })).not.toBeInTheDocument()
  })
})
