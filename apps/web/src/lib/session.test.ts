import { beforeEach, describe, expect, it, vi } from 'vitest'

// The Android app's token in the phone's secure storage (ADR 0003): what happens when the phone or the
// date cannot be trusted. Each test loads a fresh module, as when the app opens.

const storage = vi.hoisted(() => ({
  getItem: vi.fn<(key: string) => Promise<string | null>>(),
  setItem: vi.fn<(key: string, value: string) => Promise<void>>(),
  removeItem: vi.fn<(key: string) => Promise<void>>(),
}))
vi.mock('@aparajita/capacitor-secure-storage', () => ({ SecureStorage: storage }))

const FUTURE = '2999-01-01T00:00:00+00:00'
const load = () => import('./session')

describe('session of the Android app', () => {
  beforeEach(() => {
    vi.resetModules()
    storage.getItem.mockReset().mockResolvedValue(null)
    storage.setItem.mockReset().mockResolvedValue()
    storage.removeItem.mockReset().mockResolvedValue()
  })

  it.each([
    ['nothing is kept', null],
    ['what is kept is not a session', '{"token":1}'],
    ['what is kept cannot be read', 'not json'],
  ])('has no token when %s', async (_case, raw) => {
    storage.getItem.mockResolvedValue(raw)
    const { readToken } = await load()

    await expect(readToken()).resolves.toBeNull()
  })

  it('has no token when the secure storage fails', async () => {
    storage.getItem.mockRejectedValue(new Error('keystore'))
    const { readToken } = await load()

    await expect(readToken()).resolves.toBeNull()
  })

  it.each(['2000-01-01T00:00:00+00:00', 'not a date'])(
    'forgets a token that expires at %s and says the session ended',
    async (expiresAt) => {
      storage.getItem.mockResolvedValue(JSON.stringify({ token: 't1', expiresAt }))
      const { readToken, onSessionEnd } = await load()
      const ended = vi.fn<() => void>()
      onSessionEnd(ended)

      await expect(readToken()).resolves.toBeNull()

      expect(storage.removeItem).toHaveBeenCalledWith('kaye.session')
      expect(ended).toHaveBeenCalledOnce()
    },
  )

  it('keeps the session while the app is open even when the phone refuses to store or remove it', async () => {
    storage.setItem.mockRejectedValue(new Error('full'))
    storage.removeItem.mockRejectedValue(new Error('keystore'))
    const { readToken, saveSession, clearSession } = await load()

    await saveSession({ token: 't1', expiresAt: FUTURE })
    await expect(readToken()).resolves.toBe('t1')

    await clearSession()
    await expect(readToken()).resolves.toBeNull()
  })

  it('stops telling who asked to stop listening', async () => {
    const { endSession, onSessionEnd } = await load()
    const ended = vi.fn<() => void>()
    onSessionEnd(ended)()

    await endSession()

    expect(ended).not.toHaveBeenCalled()
  })
})
