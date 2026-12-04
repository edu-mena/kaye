import { useEffect, useState } from 'react'

/** The whole text is written in about this long, however long it is. */
const TOTAL_MS = 1600
const TICK_MS = 30

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Writes `text` letter by letter, as if someone were typing it; at once for whoever asked the
 * system for less motion. Give the component a `key` with the text to start again on a new one.
 */
export function useTypewriter(text: string) {
  const [count, setCount] = useState(() => (reducedMotion() ? text.length : 0))
  const done = count >= text.length

  useEffect(() => {
    if (done) return
    const step = Math.max(1, Math.ceil(text.length / (TOTAL_MS / TICK_MS)))
    const timer = window.setInterval(() => setCount((current) => current + step), TICK_MS)
    return () => window.clearInterval(timer)
  }, [done, text.length])

  return { shown: text.slice(0, count), done, skip: () => setCount(text.length) }
}
