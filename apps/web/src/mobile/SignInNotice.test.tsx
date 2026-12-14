import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SignInNotice } from './SignInNotice'

const state = vi.hoisted(() => ({
  problem: null as 'offline' | null,
  dismiss: vi.fn<() => void>(),
}))
vi.mock('../state/accountSync', () => ({
  useSignInProblem: () => state.problem,
  dismissSignInProblem: state.dismiss,
}))

describe('SignInNotice', () => {
  beforeEach(() => {
    state.problem = null
    state.dismiss.mockReset()
  })

  it('shows nothing while there is no problem', () => {
    render(<SignInNotice />)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('says why the sign-in did not happen and can be closed', async () => {
    state.problem = 'offline'
    render(<SignInNotice />)

    expect(screen.getByRole('alert')).toHaveTextContent('Sem ligação')
    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(state.dismiss).toHaveBeenCalledOnce()
  })
})
