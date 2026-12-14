import { ErrorCode, GoogleSignIn } from '@capawesome/capacitor-google-sign-in'

// Google's sign-in of the phone (Android's Credential Manager). The app asks for an ID token for the
// website's client: the server accepts no other audience (GoogleIdTokenVerifier). The client ID is public;
// Google also checks the app's package and signing key (the Android client in Google Cloud).

/** The ID token of the account the person chose, or null when they gave up. */
export async function googleIdToken(): Promise<string | null> {
  await GoogleSignIn.initialize({ clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '' })
  try {
    return (await GoogleSignIn.signIn()).idToken
  } catch (error) {
    if ((error as { code?: string }).code !== ErrorCode.SignInCanceled) throw error
    // Google also reports a wrong signing key as "cancelled": the log is where that shows.
    console.warn(error)
    return null
  }
}

/** After signing out, the next sign-in asks which account again. */
export async function forgetGoogleAccount(): Promise<void> {
  try {
    await GoogleSignIn.signOut()
  } catch {
    // The Kayé session is already over; Google remembering the account changes nothing.
  }
}
