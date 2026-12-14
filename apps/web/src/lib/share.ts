import { Share } from '@capacitor/share'
import { isNativeApp } from './platform'
import { gaveUp } from './saveFile'
import { siteOrigin } from './siteOrigin'

/** The whole address of a page of the website, for a shared link. */
export const appUrl = (path: string) => `${siteOrigin()}${path}`

/** The link that opens WhatsApp with the text ready to send (the way in when the phone has no share sheet). */
const whatsAppUrl = (text: string, url: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`

const openWhatsApp = (text: string, url: string) => {
  window.open(whatsAppUrl(text, url), '_blank', 'noopener')
}

/** The phone's share sheet when there is one; otherwise WhatsApp, the channel most people use. */
export async function shareLink(text: string, url: string): Promise<void> {
  // The Android WebView has no navigator.share: the plugin opens the phone's share sheet.
  if (isNativeApp()) {
    try {
      await Share.share({ text, url })
    } catch (error) {
      if (!gaveUp(error)) openWhatsApp(text, url)
    }
    return
  }
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ text, url })
      return
    } catch (error) {
      // Closed on purpose: nothing else to do. Any other failure falls back to WhatsApp.
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
  }
  openWhatsApp(text, url)
}
