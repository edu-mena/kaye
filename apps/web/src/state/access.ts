import { useSyncExternalStore } from 'react'

/**
 * What the server last said about access (docs/decisoes/0036): whether the Plus is charged and until when this account
 * has it. Kept on the device, so without network the last answer holds; a Plus still ends on its own date.
 */
export type Access = { charging: boolean; plusUntil: string | null }

const KEY = 'kaye.access.v1'
const NONE: Access = { charging: false, plusUntil: null }

const listeners = new Set<() => void>()
let cached: { raw: string | null; access: Access } = { raw: null, access: NONE }

function parse(raw: string): Access {
  try {
    const saved = JSON.parse(raw) as Partial<Access>
    return {
      charging: saved.charging === true,
      plusUntil: typeof saved.plusUntil === 'string' ? saved.plusUntil : null,
    }
  } catch {
    return NONE
  }
}

/** The same object while nothing changed, as useSyncExternalStore needs. */
export function getAccess(): Access {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(KEY)
  } catch {
    return cached.access
  }
  if (raw !== cached.raw) cached = { raw, access: raw === null ? NONE : parse(raw) }
  return cached.access
}

export function setAccess(patch: Partial<Access>) {
  const access = { ...getAccess(), ...patch }
  const raw = JSON.stringify(access)
  try {
    localStorage.setItem(KEY, raw)
    cached = { raw, access }
  } catch {
    // Blocked storage: holds while the app is open.
    cached = { raw: null, access }
  }
  listeners.forEach((listener) => listener())
}

/** The account's Plus is still running at `now`. */
export const plusRunning = (plusUntil: string | null, now = Date.now()): boolean =>
  plusUntil !== null && Date.parse(plusUntil) > now

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useAccess(): Access {
  return useSyncExternalStore(subscribe, getAccess)
}
