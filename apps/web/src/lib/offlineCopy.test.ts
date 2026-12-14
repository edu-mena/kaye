import { onlineManager } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from './api'
import { keepForOffline, offlineCopy } from './offlineCopy'
import { createQueryClient } from './queryClient'

// Without network, what the Android app already showed opens again.
const native = vi.hoisted(() => ({ value: true }))
vi.mock('./platform', () => ({ isNativeApp: () => native.value }))

const kept = new Map<string, Response>()
type Store = {
  put: (key: string, response: Response) => Promise<void>
  match: (key: string) => Promise<Response | undefined>
}
const open = vi.fn<() => Promise<Store>>(async () => ({
  put: async (key: string, response: Response) => void kept.set(key, response),
  match: async (key: string) => kept.get(key)?.clone(),
}))

const offline = () => Promise.reject(new TypeError('Failed to fetch'))
const refused = (status: number) => () => Promise.reject(new ApiError(status, 'refused'))

beforeEach(() => {
  native.value = true
  keepForOffline()
  kept.clear()
  open.mockClear()
  vi.stubGlobal('caches', { open })
})

describe('offline copy', () => {
  it('opens what was seen when there is no network or the server is failing', async () => {
    await expect(offlineCopy('/news', async () => ['a'])).resolves.toEqual(['a'])

    await expect(offlineCopy('/news', offline)).resolves.toEqual(['a'])
    await expect(offlineCopy('/news', refused(503))).resolves.toEqual(['a'])
  })

  it('takes the network’s answer whenever there is one', async () => {
    await offlineCopy('/news', async () => ['old'])

    await expect(offlineCopy('/news', async () => ['new'])).resolves.toEqual(['new'])
    await expect(offlineCopy('/news', offline)).resolves.toEqual(['new'])
  })

  it('does not hide a refusal behind the copy', async () => {
    await offlineCopy('/news', async () => ['a'])

    await expect(offlineCopy('/news', refused(404))).rejects.toMatchObject({ status: 404 })
  })

  it('fails for what was never seen, or when the copy cannot be read', async () => {
    await expect(offlineCopy('/courses', offline)).rejects.toThrow('Failed to fetch')

    open.mockRejectedValueOnce(new Error('blocked'))
    await expect(offlineCopy('/courses', offline)).rejects.toThrow('Failed to fetch')
  })

  it('still shows the content when there is no room to keep it', async () => {
    open.mockRejectedValueOnce(new Error('QuotaExceededError'))

    await expect(offlineCopy('/news', async () => ['a'])).resolves.toEqual(['a'])
  })

  it('is only the app’s: the website has its own offline rules', async () => {
    native.value = false
    createQueryClient()

    await offlineCopy('/news', async () => ['a'])

    await expect(offlineCopy('/news', offline)).rejects.toThrow('Failed to fetch')
    expect(open).not.toHaveBeenCalled()
  })

  it('is asked for without network too, instead of leaving the screen waiting', async () => {
    onlineManager.setOnline(false)
    try {
      await expect(
        createQueryClient().fetchQuery({ queryKey: ['news'], queryFn: async () => 'copy' }),
      ).resolves.toBe('copy')
      expect(createQueryClient().getDefaultOptions().queries?.networkMode).toBe('always')

      native.value = false
      expect(createQueryClient().getDefaultOptions().queries?.networkMode).toBe('online')
    } finally {
      onlineManager.setOnline(true)
    }
  })
})
