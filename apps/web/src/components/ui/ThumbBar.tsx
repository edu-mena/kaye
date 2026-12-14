import type { ReactNode } from 'react'
import { isNativeApp } from '../../lib/platform'

// Over the phone's own bottom bar; the variable is Capacitor's, where the WebView does not fill env() in.
const STUCK =
  'sticky bottom-[calc(var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px))+0.5rem)] z-10 rounded-2xl bg-surface p-2 shadow-lift'

/** An exercise's main buttons. In the app they stay at the bottom, under the thumb, while the content scrolls. */
export function ThumbBar({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`${className} ${isNativeApp() ? STUCK : ''}`}>{children}</div>
}
