import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { WHATS_NEW_SEEN, WhatsNewPopup } from './WhatsNewPopup'
import { WHATS_NEW_DATE, WHATS_NEW_UNTIL } from './whatsNewItems'

const at = (day: string) => vi.setSystemTime(new Date(`${day}T10:00:00`))
const dialog = () => screen.queryByRole('dialog', { name: 'Novo no Kayé' })
const balloon = () => document.querySelector('[aria-live="polite"]')

describe('WhatsNewPopup', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    at(WHATS_NEW_DATE)
    localStorage.setItem('kaye.tour.done', '1')
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('has the guide greet the person and list what is new', () => {
    seedUser()
    renderWithApp(<WhatsNewPopup />)

    const popup = dialog()
    expect(popup).toBeInTheDocument()
    expect(balloon()).toHaveTextContent('Olá, Joana! Há 8 novidades no Kayé. Mostro-tas uma de cada vez?')
    expect(within(popup as HTMLElement).getByText('Novo certificado dos Kursos')).toBeInTheDocument()
    expect(popup?.querySelector('[data-mood="happy"]')).not.toBeNull()
  })

  it('goes through the news one at a time, back and forth, and closes at the end', async () => {
    const user = userEvent.setup()
    seedUser()
    renderWithApp(<WhatsNewPopup />)
    const popup = dialog() as HTMLElement

    await user.click(within(popup).getByRole('button', { name: 'Mostrar' }))
    expect(within(popup).getByRole('heading', { name: 'Matemática para Engenharia' })).toBeInTheDocument()
    expect(within(popup).getByText('1 de 8')).toBeInTheDocument()
    expect(balloon()).toHaveTextContent(/tópicos para o exame de acesso/)
    expect(popup.querySelector('[data-step="math"] [data-scene="formulas"]')).not.toBeNull()

    await user.click(within(popup).getByRole('button', { name: 'Seguinte' }))
    expect(within(popup).getByRole('heading', { name: 'Física para Engenharia' })).toBeInTheDocument()
    // The guide changes face from one piece to the next.
    expect(popup.querySelector('[data-mood="thinking"]')).not.toBeNull()

    await user.click(within(popup).getByRole('button', { name: 'Anterior' }))
    expect(within(popup).getByRole('heading', { name: 'Matemática para Engenharia' })).toBeInTheDocument()

    for (let step = 1; step < 8; step += 1)
      await user.click(within(popup).getByRole('button', { name: 'Seguinte' }))
    expect(within(popup).getByRole('heading', { name: 'Ranking com o desafio do dia' })).toBeInTheDocument()
    expect(within(popup).queryByRole('button', { name: 'Seguinte' })).not.toBeInTheDocument()

    await user.click(within(popup).getByRole('button', { name: 'Terminar' }))
    expect(dialog()).not.toBeInTheDocument()
    expect(localStorage.getItem(WHATS_NEW_SEEN)).toBe(WHATS_NEW_DATE)
  })

  it('takes the person to try a piece, and does not come back', async () => {
    const user = userEvent.setup()
    seedUser()
    const { unmount } = renderWithApp(<WhatsNewPopup />)
    const popup = dialog() as HTMLElement
    await user.click(within(popup).getByRole('button', { name: 'Mostrar' }))
    await user.click(within(popup).getByRole('link', { name: 'Experimentar' }))

    expect(screen.getByTestId('location')).toHaveTextContent('/preparacao/matematica-engenharia')
    expect(dialog()).not.toBeInTheDocument()
    expect(localStorage.getItem(WHATS_NEW_SEEN)).toBe(WHATS_NEW_DATE)
    unmount()

    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('closes with the close button and is not shown again for the same news', async () => {
    const user = userEvent.setup()
    seedUser()
    const { unmount } = renderWithApp(<WhatsNewPopup />)
    await user.click(within(dialog() as HTMLElement).getByRole('button', { name: 'Fechar' }))
    expect(dialog()).not.toBeInTheDocument()
    unmount()

    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('comes back for newer news than the ones seen', () => {
    localStorage.setItem(WHATS_NEW_SEEN, '2026-11-20')
    seedUser()
    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).toBeInTheDocument()
  })

  it('waits for the guided tour to be done', () => {
    localStorage.removeItem('kaye.tour.done')
    seedUser()
    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('needs a profile, and news still new', () => {
    const { unmount } = renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
    unmount()

    seedUser()
    at('2026-12-20')
    expect(WHATS_NEW_UNTIL).toBe('2026-12-19')
    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('tells a minor about 7 news: the ranking is for adults', () => {
    seedUser({
      profile: {
        name: 'Rui',
        birthYear: 2012,
        province: 'Luanda',
        education: 'ii_ciclo',
        guardianInformed: true,
      },
    })
    renderWithApp(<WhatsNewPopup />)
    expect(balloon()).toHaveTextContent('Há 7 novidades no Kayé.')
    expect(
      within(dialog() as HTMLElement).queryByText('Ranking com o desafio do dia'),
    ).not.toBeInTheDocument()
  })

  it('is not shown when storage is blocked: it would come back at every visit', () => {
    seedUser()
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    renderWithApp(<WhatsNewPopup />)
    expect(dialog()).not.toBeInTheDocument()
  })
})
