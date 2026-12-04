import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithApp } from '../../test/render'
import { StudyHourQuestion } from './StudyHour'

// Smoke test of the study hour (ADR 0033, section 8): asked on entering a subject, saved on the account.

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7, minor: false, studyHour: null } } as {
    status: string
    me: unknown
  },
  putStudyHour: vi.fn<(hour: number | null) => Promise<{ studyHour: number | null }>>(),
  setMyStudyHour: vi.fn<(hour: number | null) => void>(),
}))

vi.mock('../../state/accountSync', () => ({
  useAccount: () => mocks.account,
  setMyStudyHour: mocks.setMyStudyHour,
}))
vi.mock('../../data/account', () => ({ putStudyHour: mocks.putStudyHour }))

describe('StudyHourQuestion', () => {
  beforeEach(() => {
    localStorage.clear()
    mocks.putStudyHour.mockReset().mockResolvedValue({ studyHour: 15 })
    mocks.setMyStudyHour.mockReset()
  })

  it('asks the free hour and saves the one picked in the afternoon', async () => {
    renderWithApp(<StudyHourQuestion />)

    expect(screen.getByRole('heading', { name: 'A que horas estás livre para estudar?' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tarde' }))
    await userEvent.selectOptions(screen.getByLabelText('Hora'), '15')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar a hora' }))

    expect(mocks.putStudyHour).toHaveBeenCalledWith(15)
    expect(mocks.setMyStudyHour).toHaveBeenCalledWith(15)
  })
})
