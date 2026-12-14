import { i18n } from './i18n'
import { isNativeApp } from './platform'
import { endSession, readToken } from './session'

// The web app talks to the API on the same domain; the native apps need the full URL.
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1'

export class ApiError extends Error {
  readonly status: number
  /** The `code` the API sends with a refusal (`already_attempted`, `taken`…), when there is one. */
  readonly code: string | null
  /** The rest of the refusal's body, for the details a screen shows (a date, a limit). */
  readonly body: Record<string, unknown>

  constructor(status: number, message: string, body: Record<string, unknown> = {}) {
    super(message)
    this.status = status
    this.body = body
    this.code = typeof body.code === 'string' ? body.code : null
  }
}

/** The JSON body of a refused request, or nothing when it has none. */
async function errorBody(response: Response): Promise<Record<string, unknown>> {
  try {
    const body: unknown = await response.json()
    return typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])

/**
 * The CSRF token Laravel leaves in the `XSRF-TOKEN` cookie (readable on purpose; the session cookie
 * is HttpOnly). Sent back as a header on every write, so no screen has to remember it (ADR 0003).
 */
function csrfToken(): string | null {
  const cookie = document.cookie.split('; ').find((entry) => entry.startsWith('XSRF-TOKEN='))
  return cookie ? decodeURIComponent(cookie.slice('XSRF-TOKEN='.length)) : null
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  // The app's language, unless the call asks for one (the test in another language).
  if (!headers.has('Accept-Language')) headers.set('Accept-Language', i18n.language)
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  // The Android app sends its token (ADR 0003); the website its session cookie and the CSRF token.
  const native = isNativeApp()
  let bearer: string | null = null
  if (native) {
    bearer = await readToken()
    if (bearer) headers.set('Authorization', `Bearer ${bearer}`)
  } else if (!SAFE_METHODS.has((init.method ?? 'GET').toUpperCase())) {
    const token = csrfToken()
    if (token) headers.set('X-XSRF-TOKEN', token)
  }

  // The session cookie goes only to this site, never to another origin; the app has none to send.
  const credentials = native ? 'omit' : 'same-origin'
  const response = await fetch(`${BASE_URL}${path}`, { credentials, ...init, headers })

  if (!response.ok) {
    // The server no longer accepts this token (revoked, account closed): the session is over.
    if (response.status === 401 && bearer && bearer === (await readToken())) await endSession()
    throw new ApiError(
      response.status,
      `${init.method ?? 'GET'} ${path} failed with ${response.status}`,
      await errorBody(response),
    )
  }

  if (response.status === 204) return undefined as T

  return (await response.json()) as T
}
