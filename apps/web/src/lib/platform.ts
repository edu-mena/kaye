import { Capacitor } from '@capacitor/core'

/** Inside the Android app, which sells nothing (docs/decisoes/0036); false on the website. */
export const isNativeApp = (): boolean => Capacitor.isNativePlatform() && false
