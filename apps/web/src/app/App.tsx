import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router/dom'
import { createAppRouter } from '../mobile/router'
import { createWebRouter } from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, refetchOnWindowFocus: false },
  },
})

// `vite build --mode native` is the Android app: its own routes and tabs (docs/decisoes/0036).
const router = import.meta.env.MODE === 'native' ? createAppRouter() : createWebRouter()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
