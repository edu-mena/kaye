import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router/dom'
import { createQueryClient } from '../lib/queryClient'
import { createAppRouter } from '../mobile/router'
import { createWebRouter } from './router'

const queryClient = createQueryClient()

// `vite build --mode native` is the Android app: its own routes and tabs (docs/decisoes/0036).
const router = import.meta.env.MODE === 'native' ? createAppRouter() : createWebRouter()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
