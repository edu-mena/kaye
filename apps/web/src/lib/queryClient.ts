import { QueryClient } from '@tanstack/react-query'
import { isNativeApp } from './platform'

/**
 * The app's query cache. The Android app asks even without network ('always'): its answer then comes from the copy
 * on the phone (offlineCopy.ts), where the default would leave the screen waiting.
 */
export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        networkMode: isNativeApp() ? 'always' : 'online',
      },
    },
  })
