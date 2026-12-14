import { SecureStorage } from '@aparajita/capacitor-secure-storage'

// The Android app's session (docs/decisoes/0003): the server's token, kept in the system's secure storage
// (encrypted with a key of the Android Keystore), never in the WebView's localStorage. The website has no
// token: its session is an HttpOnly cookie.

export type Session = { token: string; expiresAt: string }

const KEY = 'kaye.session'

/** The copy in memory; `undefined` while the phone's storage was not read yet. */
let session: Session | null | undefined
const endListeners = new Set<() => void>()

async function load(): Promise<Session | null> {
  try {
    const raw = await SecureStorage.getItem(KEY)
    const stored = raw ? (JSON.parse(raw) as Partial<Session>) : null
    return typeof stored?.token === 'string' && typeof stored.expiresAt === 'string'
      ? { token: stored.token, expiresAt: stored.expiresAt }
      : null
  } catch {
    // Unreadable (a backup restored on another phone has no key for it): sign in again.
    return null
  }
}

/** Called when the session stops being valid: it expired, or the server refused the token. */
export function onSessionEnd(listener: () => void): () => void {
  endListeners.add(listener)
  return () => {
    endListeners.delete(listener)
  }
}

export async function saveSession(next: Session): Promise<void> {
  session = next
  try {
    await SecureStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // The phone refused to store it: the session lasts while the app is open.
  }
}

export async function clearSession(): Promise<void> {
  session = null
  try {
    await SecureStorage.removeItem(KEY)
  } catch {
    // Nothing more to do: the token is no longer used by this run of the app.
  }
}

/** Forgets the token and says so. */
export async function endSession(): Promise<void> {
  await clearSession()
  endListeners.forEach((listener) => listener())
}

/** The token to send, or null. An expired one is forgotten here, without asking the server. */
export async function readToken(): Promise<string | null> {
  if (session === undefined) {
    const stored = await load()
    // A sign-in may have finished while the storage was being read.
    if (session === undefined) session = stored
  }
  // Written this way so that a date that cannot be read counts as expired.
  if (session && !(Date.parse(session.expiresAt) > Date.now())) await endSession()
  return session?.token ?? null
}
