import { beforeEach, describe, expect, it, vi } from 'vitest'
import { forgetGoogleAccount, googleIdToken } from './googleSignIn'

const google = vi.hoisted(() => ({
  initialize: vi.fn<(options: { clientId: string }) => Promise<void>>(),
  signIn: vi.fn<() => Promise<{ idToken: string }>>(),
  signOut: vi.fn<() => Promise<void>>(),
}))
vi.mock('@capawesome/capacitor-google-sign-in', () => ({
  ErrorCode: { SignInCanceled: 'SIGN_IN_CANCELED' },
  GoogleSignIn: google,
}))

describe('Google sign-in on the phone', () => {
  beforeEach(() => {
    google.initialize.mockReset().mockResolvedValue()
    google.signIn.mockReset().mockResolvedValue({ idToken: 'google-id' })
    google.signOut.mockReset().mockResolvedValue()
  })

  it('asks for a token made for the website’s client, the only one the server accepts', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'web-client')

    await expect(googleIdToken()).resolves.toBe('google-id')

    expect(google.initialize).toHaveBeenCalledWith({ clientId: 'web-client' })
  })

  it('passes on any failure that is not the person giving up', async () => {
    google.signIn.mockRejectedValue(new Error('NO_CREDENTIAL_AVAILABLE'))

    await expect(googleIdToken()).rejects.toThrow('NO_CREDENTIAL_AVAILABLE')
  })

  it('does not fail when Google cannot forget the account', async () => {
    google.signOut.mockRejectedValue(new Error('provider'))

    await expect(forgetGoogleAccount()).resolves.toBeUndefined()
  })
})
