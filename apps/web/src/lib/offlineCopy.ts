import { ApiError } from './api'
import { isNativeApp } from './platform'

// The Android app has no service worker: what was already seen opens without network from this copy of the public
// content (never anything about the person). The website has its own offline rules (vite.config.ts).

const CACHE = 'kaye-content'

/** No answer from the server, or a server that is failing: not a refusal. */
const unreachable = (error: unknown) =>
  error instanceof TypeError || (error instanceof ApiError && error.status >= 500)

async function keep(key: string, data: unknown) {
  try {
    const cache = await caches.open(CACHE)
    await cache.put(key, Response.json(data))
  } catch {
    // No room left: the content still shows, it just will not open offline.
  }
}

async function recall(key: string): Promise<{ data: unknown } | null> {
  try {
    const kept = await (await caches.open(CACHE)).match(key)
    return kept ? { data: await kept.json() } : null
  } catch {
    return null
  }
}

/** The network first; in the app, when it does not answer, the last copy of the same content. */
export async function offlineCopy<T>(key: string, load: () => Promise<T>): Promise<T> {
  if (!isNativeApp() || !('caches' in window)) return load()
  try {
    const data = await load()
    await keep(key, data)
    return data
  } catch (error) {
    const kept = unreachable(error) ? await recall(key) : null
    if (!kept) throw error
    return kept.data as T
  }
}
