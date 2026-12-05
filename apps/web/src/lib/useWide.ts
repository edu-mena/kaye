import { useEffect, useState } from 'react'

const QUERY = '(min-width: 1024px)'

/** Whether the screen is desktop-wide (Tailwind's `lg`), following resizes. */
export function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(QUERY).matches)
  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const change = () => setWide(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  return wide
}
