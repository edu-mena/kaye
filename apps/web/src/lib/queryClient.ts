import { QueryClient } from '@tanstack/react-query'
import { keepForOffline } from './offlineCopy'
import { isNativeApp } from './platform'

/**
 * The app's query cache. The Android app keeps a copy of the content on the phone (offlineCopy.ts) and asks even
 * without network ('always'), where the default would leave the screen waiting.
 */
export function createQueryClient() {
  const native = isNativeApp()
  keepForOffline(native)
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        networkMode: native ? 'always' : 'online',
      },
    },
  })
}
