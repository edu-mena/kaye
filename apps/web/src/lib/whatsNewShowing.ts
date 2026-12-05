import { useSyncExternalStore } from 'react'

// Whether the guide is presenting the news (features/home/WhatsNewPopup.tsx): the guided tour waits for it to
// close, so the two never cover each other.

let showing = false
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setWhatsNewShowing(next: boolean) {
  if (showing === next) return
  showing = next
  listeners.forEach((listener) => listener())
}

export const useWhatsNewShowing = () => useSyncExternalStore(subscribe, () => showing)
