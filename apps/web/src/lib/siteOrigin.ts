import { isNativeApp } from './platform'

/**
 * Where the website is, for links that leave the device (shared, in a QR, in a calendar). On the website it is
 * the page's own origin; the Android app's is `https://localhost`, so it takes the API's (.env.native).
 */
export const siteOrigin = (): string =>
  isNativeApp()
    ? new URL(import.meta.env.VITE_API_URL ?? '', window.location.origin).origin
    : window.location.origin
