import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../lib/api'
import { renderWithApp } from '../../test/render'
import { FoundersSurvey, SURVEY_LATER_KEY } from './FoundersSurvey'

// The questionnaire of the first users: on the home page of whoever has an account, until they answer.

const mocks = vi.hoisted(() => ({
  account: { status: 'signedIn', me: { id: 7 } } as { status: string; me: unknown },
  getSurvey: vi.fn<() => Promise<{ survey: string; answered: boolean }>>(),
  answerSurvey: vi.fn<(survey: string, answers: unknown) => Promise<{ survey: string; answered: boolean }>>(),
}))

vi.mock('../../state/accountSync', () => ({ useAccount: () => mocks.account }))
vi.mock('../../data/account', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../data/account')>()),
  ACCOUNTS: true,
  getSurvey: mocks.getSurvey,
  answerSurvey: mocks.answerSurvey,
}))

const TITLE = 'Ajuda-nos a construir o Kayé'

async function fillIn() {
  await userEvent.type(
    await screen.findByLabelText('O que queres ser ou fazer no teu trabalho?'),
    ' Enfermeira ',
  )
  await userEvent.click(screen.getByRole('button', { name: 'Dinheiro ou uma bolsa' }))
  await userEvent.click(screen.getByRole('button', { name: 'Preparação para os exames' }))
}

describe('FoundersSurvey', () => {
  beforeEach(() => {
    localStorage.clear()
    mocks.account = { status: 'signedIn', me: { id: 7 } }
    mocks.getSurvey.mockReset().mockResolvedValue({ survey: 'founders-2026-12', answered: false })
    mocks.answerSurvey.mockReset().mockResolvedValue({ survey: 'founders-2026-12', answered: true })
  })

  it('sends the three answers and thanks the person', async () => {
    renderWithApp(<FoundersSurvey />)
    const send = await screen.findByRole('button', { name: 'Enviar respostas' })
    expect(send).toBeDisabled()

    await fillIn()
    await userEvent.type(
      screen.getByLabelText('O que queres que o Kayé faça a seguir? (opcional)'),
      'Kurso de Física',
    )
    await userEvent.click(send)

    expect(mocks.answerSurvey).toHaveBeenCalledWith('founders-2026-12', {
      goal: 'Enfermeira',
      blockers: ['money', 'exams'],
      next: 'Kurso de Física',
    })
    expect(await screen.findByRole('status')).toHaveTextContent('A tua resposta chegou à equipa do Kayé')
  })

  it('takes at most three answers to "o que te falta"', async () => {
    renderWithApp(<FoundersSurvey />)
    await fillIn()
    await userEvent.click(screen.getByRole('button', { name: 'Encontrar vagas' }))
    const fourth = screen.getByRole('button', { name: 'Saber que caminho seguir' })
    await userEvent.click(fourth)

    expect(fourth).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(screen.getByRole('button', { name: 'Encontrar vagas' }))
    await userEvent.click(fourth)
    expect(fourth).toHaveAttribute('aria-pressed', 'true')
  })

  it('says so when the answer does not reach the server', async () => {
    mocks.answerSurvey.mockRejectedValue(new ApiError(500, 'down'))
    renderWithApp(<FoundersSurvey />)
    await fillIn()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar respostas' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível enviar')
  })

  it('thanks whoever already answered on another device', async () => {
    mocks.answerSurvey.mockRejectedValue(new ApiError(409, 'conflict'))
    renderWithApp(<FoundersSurvey />)
    await fillIn()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar respostas' }))

    expect(await screen.findByRole('heading', { name: 'Obrigado!' })).toBeInTheDocument()
  })

  it('hides for a few days with "Agora não"', async () => {
    const { unmount } = renderWithApp(<FoundersSurvey />)
    await userEvent.click(await screen.findByRole('button', { name: 'Agora não' }))

    expect(screen.queryByRole('heading', { name: TITLE })).not.toBeInTheDocument()
    expect(Number(localStorage.getItem(SURVEY_LATER_KEY))).toBeGreaterThan(Date.now())
    unmount()
    renderWithApp(<FoundersSurvey />)
    await vi.waitFor(() => expect(mocks.getSurvey).toHaveBeenCalledTimes(2))
    expect(screen.queryByRole('heading', { name: TITLE })).not.toBeInTheDocument()
  })

  it('is not shown to whoever answered', async () => {
    mocks.getSurvey.mockResolvedValue({ survey: 'founders-2026-12', answered: true })
    renderWithApp(<FoundersSurvey />)

    await vi.waitFor(() => expect(mocks.getSurvey).toHaveBeenCalled())
    expect(screen.queryByRole('heading', { name: TITLE })).not.toBeInTheDocument()
  })

  it('is not shown without an account', () => {
    mocks.account = { status: 'signedOut', me: null }
    renderWithApp(<FoundersSurvey />)

    expect(mocks.getSurvey).not.toHaveBeenCalled()
    expect(screen.queryByRole('heading', { name: TITLE })).not.toBeInTheDocument()
  })
})
