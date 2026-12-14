import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const native = vi.hoisted(() => ({ value: false }))
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => native.value } }))

// The phone's secure storage and Google's sign-in screen, which only exist on the phone.
const phone = vi.hoisted(() => ({
  storage: new Map<string, string>(),
  signIn: vi.fn<() => Promise<{ idToken: string }>>(),
  signOut: vi.fn<() => Promise<void>>(),
  rmdir: vi.fn<(options: { path: string }) => Promise<void>>(),
}))
vi.mock('@capacitor/filesystem', () => ({
  Directory: { Cache: 'CACHE' },
  Filesystem: { rmdir: phone.rmdir },
}))
vi.mock('@aparajita/capacitor-secure-storage', () => ({
  SecureStorage: {
    getItem: async (key: string) => phone.storage.get(key) ?? null,
    setItem: async (key: string, value: string) => void phone.storage.set(key, value),
    removeItem: async (key: string) => void phone.storage.delete(key),
  },
}))
vi.mock('@capawesome/capacitor-google-sign-in', () => ({
  ErrorCode: { SignInCanceled: 'SIGN_IN_CANCELED' },
  GoogleSignIn: { initialize: async () => {}, signIn: phone.signIn, signOut: phone.signOut },
}))

// The sync with the account (VITE_DATA_SOURCE=api): offline first, merged at the first login, then each
// change goes up with its version; a 409 is merged, never overwritten. Each test loads fresh modules,
// so the store and the sync start as they do when the app opens.

type Modules = {
  sync: typeof import('./accountSync')
  store: typeof import('./userStore')
}

type Call = { method: string; path: string; body: unknown; bearer: string | null }
type Reply = { status?: number; body?: unknown } | 'offline'
type Routes = Record<string, Reply | Reply[]>

const ME = {
  id: 7,
  name: 'Joana',
  email: 'joana@example.com',
  avatarUrl: null,
  birthYear: 2008,
  minor: true,
  consents: [],
}
const PROFILE = {
  name: 'Joana',
  birthYear: 2008,
  province: 'Luanda',
  education: 'medio_tecnico',
  guardianInformed: true,
}

let calls: Call[] = []

/** Answers each "METHOD /path" with its reply; a list answers one call each, the last one repeats. */
function serve(routes: Routes) {
  calls = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit = {}) => {
      const method = init.method ?? 'GET'
      const path = url.replace('/api/v1', '')
      const bearer = new Headers(init.headers).get('Authorization')
      calls.push({ method, path, bearer, body: init.body ? JSON.parse(init.body as string) : undefined })
      const route = routes[`${method} ${path}`]
      const reply = Array.isArray(route) ? (route.length > 1 ? route.shift() : route[0]) : route
      if (reply === 'offline') throw new TypeError('Failed to fetch')
      const status = reply?.status ?? (reply ? 200 : 404)
      return status === 204 ? new Response(null, { status }) : Response.json(reply?.body ?? {}, { status })
    }),
  )
}

const sent = (method: string, path: string) =>
  calls.filter((call) => call.method === method && call.path === path)

async function load(source = 'api'): Promise<Modules> {
  vi.stubEnv('VITE_DATA_SOURCE', source)
  vi.resetModules()
  return { sync: await import('./accountSync'), store: await import('./userStore') }
}

function seedDevice(data: Record<string, unknown>) {
  localStorage.setItem('kaye.user.v1', JSON.stringify({ version: 1, ...data }))
}

const access = () => JSON.parse(localStorage.getItem('kaye.access.v1') ?? 'null') as unknown
const record = () => JSON.parse(localStorage.getItem('kaye.sync.v1') ?? 'null') as unknown

const SESSION_KEY = 'kaye.session'
const day = 24 * 60 * 60 * 1000
const session = (token: string, inMs = 30 * day) => ({
  token,
  expiresAt: new Date(Date.now() + inMs).toISOString(),
})
const stored = () => phone.storage.get(SESSION_KEY)
const keep = (value: { token: string; expiresAt: string }) =>
  phone.storage.set(SESSION_KEY, JSON.stringify(value))
const synced = () =>
  localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
describe('account sync', () => {
  // Each test's fresh module listens for "online" on the same window: removed after each test.
  let onlineListeners: EventListenerOrEventListenerObject[] = []

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    const add = window.addEventListener.bind(window)
    vi.spyOn(window, 'addEventListener').mockImplementation((type, listener, options) => {
      if (type === 'online' && listener) onlineListeners.push(listener)
      add(type, listener, options)
    })
  })

  afterEach(() => {
    onlineListeners.forEach((listener) => window.removeEventListener('online', listener))
    onlineListeners = []
    vi.useRealTimers()
    vi.unstubAllEnvs()
    native.value = false
    phone.storage.clear()
    phone.signIn.mockReset()
    phone.signOut.mockReset()
    phone.rmdir.mockReset()
  })

  it('does nothing on the demo site, which has no accounts', async () => {
    serve({})
    const { sync } = await load('demo')

    await sync.startAccountSync()

    expect(calls).toEqual([])
    expect(sync.getAccount().status).toBe('off')
  })

  it('a visitor who never signed in is not asked who they are (no 401 in the console)', async () => {
    serve({ 'GET /me': { status: 401 } })
    const { sync } = await load()

    await sync.startAccountSync()

    expect(sync.getAccount().status).toBe('signedOut')
    expect(calls).toEqual([])
  })

  it('coming back from Google without a session stays signed out and sends nothing', async () => {
    serve({ 'GET /me': { status: 401 } })
    const { sync } = await load()
    const assign = vi.fn<(url: string) => void>()
    vi.stubGlobal('location', { ...window.location, assign })
    sync.beginSignIn('/plano')
    expect(assign).toHaveBeenCalledWith('/auth/google/redirect?next=%2Fplano')

    await sync.startAccountSync()

    expect(sync.getAccount().status).toBe('signedOut')
    expect(calls.map((call) => call.path)).toEqual(['/me'])
    expect(localStorage.getItem('kaye.signingIn')).toBeNull()
  })

  it('at the first login merges this device into the account and records the accepted texts', async () => {
    localStorage.setItem('kaye.signingIn', '1')
    seedDevice({ profile: PROFILE, savedCareers: ['enfermeiro'], photo: 'data:image/jpeg;base64,AAAA' })
    serve({
      'GET /me': { body: ME },
      'POST /me/data/merge': {
        body: { version: 3, data: { version: 1, profile: PROFILE, savedCareers: ['medico', 'enfermeiro'] } },
      },
      'POST /me/consents': { status: 201 },
    })
    const { sync, store } = await load()

    await sync.startAccountSync()

    const merge = sent('POST', '/me/data/merge')[0]?.body as { data: Record<string, unknown> }
    expect(merge.data.savedCareers).toEqual(['enfermeiro'])
    expect(merge.data).not.toHaveProperty('photo')
    expect(store.getUser().savedCareers).toEqual(['medico', 'enfermeiro'])
    // The photo never left, and the account's copy did not take it away.
    expect(store.getUser().photo).toBe('data:image/jpeg;base64,AAAA')
    expect(sent('POST', '/me/consents').map((call) => (call.body as { kind: string }).kind)).toEqual([
      'terms',
      'privacy',
      'guardian_informed',
    ])
    expect(record()).toEqual({ user: 7, version: 3, dirty: false })
    expect(sync.getAccount()).toMatchObject({ status: 'signedIn', me: { email: 'joana@example.com' } })
  })

  it('sends each change a moment later with the version it was based on', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: { ...ME, consents: ['terms'] } },
      'GET /me/data': { body: { version: 3, data: null } },
      'PUT /me/data': { body: { version: 4, data: null } },
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    store.userActions.toggleSaved('medico')
    store.userActions.toggleSaved('advogado')
    expect(record()).toMatchObject({ dirty: true })
    await vi.runAllTimersAsync()

    const puts = sent('PUT', '/me/data')
    expect(puts).toHaveLength(1)
    expect(puts[0]?.body).toMatchObject({ version: 3, data: { savedCareers: ['medico', 'advogado'] } })
    expect(record()).toEqual({ user: 7, version: 4, dirty: false })
  })

  it('when another device wrote first, merges instead of overwriting', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: true }))
    seedDevice({ savedCareers: ['enfermeiro'] })
    serve({
      'GET /me': { body: ME },
      'PUT /me/data': { status: 409 },
      'POST /me/data/merge': {
        body: { version: 6, data: { version: 1, savedCareers: ['medico', 'enfermeiro'] } },
      },
    })
    const { sync, store } = await load()

    await sync.startAccountSync()

    expect(sent('POST', '/me/data/merge')).toHaveLength(1)
    expect(store.getUser().savedCareers).toEqual(['medico', 'enfermeiro'])
    expect(record()).toEqual({ user: 7, version: 6, dirty: false })
  })

  it('brings down what another device wrote while this one was closed', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 5, data: { version: 1, savedCareers: ['medico'] } } },
    })
    const { sync, store } = await load()

    await sync.startAccountSync()

    expect(store.getUser().savedCareers).toEqual(['medico'])
    expect(record()).toEqual({ user: 7, version: 5, dirty: false })
    // Bringing it down is not a change to send back.
    await vi.runAllTimersAsync()
    expect(sent('PUT', '/me/data')).toEqual([])
  })

  it('offline keeps the change on the device and sends it when the network is back', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 3, data: null } },
      'PUT /me/data': ['offline', { body: { version: 4, data: null } }],
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    store.userActions.toggleSaved('medico')
    await vi.runAllTimersAsync()
    expect(record()).toMatchObject({ version: 3, dirty: true })

    window.dispatchEvent(new Event('online'))
    await vi.runAllTimersAsync()

    expect(sent('PUT', '/me/data')).toHaveLength(2)
    expect(record()).toEqual({ user: 7, version: 4, dirty: false })
  })

  it('starting without network waits for it', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({ 'GET /me': ['offline', { status: 401 }] })
    const { sync } = await load()

    await sync.startAccountSync()
    expect(sync.getAccount().status).toBe('checking')

    window.dispatchEvent(new Event('online'))
    await vi.runAllTimersAsync()
    expect(sync.getAccount().status).toBe('signedOut')
  })

  it('a session that ended stops the sync', async () => {
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: true }))
    serve({ 'GET /me': { body: ME }, 'PUT /me/data': { status: 401 } })
    const { sync } = await load()

    await sync.startAccountSync()

    expect(sync.getAccount().status).toBe('signedOut')
    expect(record()).toBeNull()
  })

  it('signing out ends the session and keeps the data on the device', async () => {
    seedDevice({ savedCareers: ['medico'] })
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 3, data: null } },
      'POST /auth/logout': { status: 204 },
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    await sync.signOut()

    expect(sent('POST', '/auth/logout')).toHaveLength(1)
    expect(sync.getAccount().status).toBe('signedOut')
    expect(store.getUser().savedCareers).toEqual(['medico'])
  })

  it('erasing deletes the account first, then this device', async () => {
    seedDevice({ profile: PROFILE })
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 3, data: null } },
      'DELETE /me': { status: 204 },
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    await sync.eraseEverything()

    expect(sent('DELETE', '/me')).toHaveLength(1)
    expect(store.getUser().profile).toBeNull()
    expect(record()).toBeNull()
  })

  it('when the account cannot be deleted, nothing is erased', async () => {
    seedDevice({ profile: PROFILE })
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 3, data: null } },
      'DELETE /me': 'offline',
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    await expect(sync.eraseEverything()).rejects.toThrow('Failed to fetch')

    expect(store.getUser().profile).not.toBeNull()
    expect(sync.getAccount().status).toBe('signedIn')
  })

  it('pulls the topics finished on the account and reports a new one with the local day', async () => {
    seedDevice({ profile: PROFILE })
    localStorage.setItem('kaye.sync.v1', JSON.stringify({ user: 7, version: 3, dirty: false }))
    serve({
      'GET /me': { body: ME },
      'GET /me/data': { body: { version: 3, data: null } },
      'GET /kursos/progress': {
        body: {
          completions: [{ course: 'contabilidade', topic: 't1', completedOn: '2026-11-20', score: 1 }],
        },
      },
      'POST /kursos/contabilidade/topics/t2/complete': { status: 409, body: { code: 'daily_limit' } },
    })
    const { sync, store } = await load()
    await sync.startAccountSync()

    expect(store.getUser().kursos.contabilidade?.doneOn).toEqual([{ topic: 't1', day: '2026-11-20' }])

    await sync.reportKursoTopic('contabilidade', 't2', 0.9)
    const [call] = sent('POST', '/kursos/contabilidade/topics/t2/complete')
    expect(call?.body).toEqual({ day: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/), score: 0.9 })
  })

  it('reports nothing without an account', async () => {
    serve({})
    const { sync } = await load()

    await sync.reportKursoTopic('contabilidade', 't1', 1)

    expect(calls).toEqual([])
  })

  const PLUS_ME = {
    ...ME,
    birthYear: 1990,
    minor: false,
    plus: { active: true, until: '2099-01-01T00:00:00+00:00' },
    charging: true,
  }
  it('keeps what the account says about access, and drops the Plus on signing out', async () => {
    localStorage.setItem('kaye.signingIn', '1')
    serve({
      'GET /me': { body: PLUS_ME },
      'POST /me/data/merge': { body: { version: 1, data: null } },
      'POST /auth/logout': { status: 204 },
    })
    const { sync } = await load()

    await sync.startAccountSync()
    expect(access()).toEqual({ charging: true, plusUntil: '2099-01-01T00:00:00+00:00' })

    await sync.signOut()
    expect(access()).toEqual({ charging: true, plusUntil: null })
  })

  it('in the Android app asks whether the Plus is charged, even without an account', async () => {
    serve({ 'GET /access': { body: { charging: true } } })
    native.value = true
    const { sync } = await load()

    await sync.startAccountSync()

    await vi.waitFor(() => expect(access()).toEqual({ charging: true, plusUntil: null }))
  })

  it('without network the app keeps the last answer about access', async () => {
    localStorage.setItem('kaye.access.v1', JSON.stringify({ charging: true, plusUntil: null }))
    serve({ 'GET /access': 'offline' })
    native.value = true
    const { sync } = await load()

    await sync.startAccountSync()

    expect(sent('GET', '/access')).toHaveLength(1)
    expect(access()).toEqual({ charging: true, plusUntil: null })
  })

  it('the website does not ask: it has its own switch', async () => {
    serve({})
    const { sync } = await load()

    await sync.startAccountSync()

    expect(sent('GET', '/access')).toEqual([])
  })

  describe('in the Android app (ADR 0003)', () => {
    const ADULT = { ...ME, minor: false, consents: ['terms'] }
    const SIGNED_IN: Routes = {
      'GET /access': { body: { charging: false } },
      'GET /me': { body: ADULT },
      'GET /me/data': { body: { version: 3, data: null } },
    }

    beforeEach(() => {
      native.value = true
      phone.signIn.mockResolvedValue({ idToken: 'google-id' })
      phone.signOut.mockResolvedValue()
    })

    async function signIn(routes: Routes) {
      serve({ 'GET /access': { body: { charging: false } }, ...routes })
      const modules = await load()
      await modules.sync.startAccountSync()
      modules.sync.beginSignIn('/plano')
      return modules
    }

    async function open(routes: Routes = SIGNED_IN) {
      synced()
      keep(session('t1'))
      serve(routes)
      const modules = await load()
      await modules.sync.startAccountSync()
      return modules
    }

    it('trades Google’s ID token for the server’s and keeps it in secure storage only', async () => {
      seedDevice({ profile: PROFILE })
      const { sync } = await signIn({
        'POST /auth/google': { body: session('secret-token') },
        'GET /me': { body: ADULT },
        'POST /me/data/merge': { body: { version: 1, data: null } },
      })

      await vi.waitFor(() => expect(record()).toEqual({ user: 7, version: 1, dirty: false }))

      expect(sync.getAccount().status).toBe('signedIn')
      expect(sent('POST', '/auth/google')[0]?.body).toEqual({ id_token: 'google-id', device_name: 'android' })
      expect(sent('GET', '/me')[0]?.bearer).toBe('Bearer secret-token')
      expect(stored()).toContain('secret-token')
      expect(JSON.stringify({ ...localStorage })).not.toContain('secret-token')
    })

    it('opens Google once, however many times the button is pressed', async () => {
      phone.signIn.mockReturnValue(new Promise(() => {}))
      const { sync } = await signIn({})

      sync.beginSignIn()

      await vi.waitFor(() => expect(phone.signIn).toHaveBeenCalled())
      expect(phone.signIn).toHaveBeenCalledOnce()
    })

    it('does nothing when the person gives up on Google’s screen', async () => {
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      phone.signIn.mockRejectedValue(Object.assign(new Error('cancelled'), { code: 'SIGN_IN_CANCELED' }))
      const { sync } = await signIn({})

      await vi.waitFor(() => expect(console.warn).toHaveBeenCalled())

      expect(sent('POST', '/auth/google')).toEqual([])
      expect(sync.getAccount().status).toBe('signedOut')
      expect(stored()).toBeUndefined()
    })

    it.each([
      ['there is no network', 'offline' as const, 'offline'],
      ['the account was closed', { status: 403 }, 'closed'],
      ['the server refuses Google’s token', { status: 401 }, 'failed'],
    ])('stays signed out and says why when %s', async (_case, reply, problem) => {
      const { sync } = await signIn({ 'POST /auth/google': reply })
      const { renderHook } = await import('@testing-library/react')
      const { result, rerender } = renderHook(() => sync.useSignInProblem())

      await vi.waitFor(() => {
        rerender()
        expect(result.current).toBe(problem)
      })
      expect(sync.getAccount().status).toBe('signedOut')
      expect(stored()).toBeUndefined()
    })

    it('the next launch sends the kept token', async () => {
      const { sync } = await open()

      expect(sync.getAccount().status).toBe('signedIn')
      expect(sent('GET', '/me')[0]?.bearer).toBe('Bearer t1')
    })

    it('an expired token is forgotten without being sent', async () => {
      synced()
      keep(session('old', -1000))
      serve({ 'GET /access': { body: { charging: false } }, 'GET /me': { status: 401 } })
      const { sync } = await load()

      await sync.startAccountSync()

      await vi.waitFor(() => expect(stored()).toBeUndefined())
      expect(calls.filter((call) => call.bearer !== null)).toEqual([])
      expect(sync.getAccount().status).toBe('signedOut')
      expect(record()).toBeNull()
    })

    it.each([
      ['at launch', { 'GET /me': { status: 401 } }],
      ['later, on another request', { 'GET /me': { body: ADULT }, 'GET /me/data': { status: 401 } }],
    ])('a token the server refuses %s ends the session', async (_case, routes: Routes) => {
      synced()
      keep(session('revoked'))
      serve(routes)
      const { sync } = await load()

      await sync.startAccountSync()

      expect(sync.getAccount().status).toBe('signedOut')
      expect(stored()).toBeUndefined()
    })

    it('without network at launch keeps the token and signs in when the network is back', async () => {
      const { sync } = await open({
        'GET /me': ['offline', { body: ADULT }],
        'GET /me/data': { body: { version: 3 } },
      })
      expect(sync.getAccount().status).toBe('checking')
      expect(stored()).toBeDefined()

      window.dispatchEvent(new Event('online'))

      await vi.waitFor(() => expect(sync.getAccount().status).toBe('signedIn'))
    })

    it('a first merge that failed without network is done when the network is back', async () => {
      const { sync } = await signIn({
        'POST /auth/google': { body: session('t1') },
        'GET /me': { body: ADULT },
        'POST /me/data/merge': ['offline', { body: { version: 1, data: null } }],
      })
      await vi.waitFor(() => expect(sent('POST', '/me/data/merge')).toHaveLength(1))
      expect(sync.getAccount().status).toBe('signedIn')

      window.dispatchEvent(new Event('online'))

      await vi.waitFor(() => expect(record()).toMatchObject({ user: 7 }))
    })

    it('signing out revokes the token on the server and forgets it and the Google account', async () => {
      const { sync } = await open({ ...SIGNED_IN, 'POST /auth/logout': { status: 204 } })

      await sync.signOut()

      expect(sent('POST', '/auth/logout')[0]?.bearer).toBe('Bearer t1')
      expect(stored()).toBeUndefined()
      expect(phone.signOut).toHaveBeenCalledOnce()
      expect(phone.rmdir).toHaveBeenCalledWith(expect.objectContaining({ path: 'share' }))
      expect(sync.getAccount().status).toBe('signedOut')
    })

    it('signing out without network still forgets the token', async () => {
      const { sync } = await open({ ...SIGNED_IN, 'POST /auth/logout': 'offline' })

      await expect(sync.signOut()).rejects.toThrow('Failed to fetch')

      expect(stored()).toBeUndefined()
      expect(sync.getAccount().status).toBe('signedOut')
    })

    it('deleting the account erases it on the server, then the token and this device', async () => {
      seedDevice({ profile: PROFILE })
      const { sync, store } = await open({ ...SIGNED_IN, 'DELETE /me': { status: 204 } })

      await sync.eraseEverything()

      expect(sent('DELETE', '/me')[0]?.bearer).toBe('Bearer t1')
      expect(stored()).toBeUndefined()
      expect(store.getUser().profile).toBeNull()
      expect(phone.signOut).toHaveBeenCalledOnce()
      // The CV or the export handed over earlier goes too.
      expect(phone.rmdir).toHaveBeenCalledWith(expect.objectContaining({ path: 'share' }))
    })

    it.each([
      ['the app opened without network', { 'GET /me': 'offline', 'DELETE /me': 'offline' } as Routes],
      ['the network drops', { ...SIGNED_IN, 'DELETE /me': 'offline' } as Routes],
    ])('erases nothing when the account cannot be deleted because %s', async (_case, routes) => {
      seedDevice({ profile: PROFILE })
      const { sync, store } = await open(routes)

      await expect(sync.eraseEverything()).rejects.toThrow('Failed to fetch')

      expect(store.getUser().profile).not.toBeNull()
      expect(stored()).toBeDefined()
    })

    it('erases nothing when the token expired before the account could be deleted', async () => {
      seedDevice({ profile: PROFILE })
      const { sync, store } = await open({ ...SIGNED_IN, 'DELETE /me': { status: 401 } })

      await expect(sync.eraseEverything()).rejects.toMatchObject({ status: 401 })

      expect(store.getUser().profile).not.toBeNull()
      expect(stored()).toBeUndefined()
    })
  })
})
