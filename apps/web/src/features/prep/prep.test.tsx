import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { todayIso } from '../../domain/scholarships'
import { EMPTY_PREP, getUser } from '../../state/userStore'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import PrepPage from './PrepPage'
import RoundPage from './RoundPage'
import SubjectPage from './SubjectPage'
import TopicPage from './TopicPage'

// Smoke test of the Preparação (ADR 0033, section 8): the tracks, the map with the daily lock, a topic finished and
// the round of 3 minutes that counts the day.

const SUBJECT = 'matematica-engenharia'
const SLOW = { timeout: 30000 }
const prep = () => getUser().prep?.[SUBJECT] ?? EMPTY_PREP

beforeEach(() => {
  seedUser()
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('Preparação', () => {
  it('shows only the track with content, with its subject', () => {
    renderWithApp(<PrepPage />)
    expect(screen.getByRole('heading', { name: 'Engenharia' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Direito' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Matemática para Engenharia' })).toHaveAttribute(
      'href',
      `/preparacao/${SUBJECT}`,
    )
    expect(screen.getByText('Melhora 1% por dia')).toBeInTheDocument()
  })

  it('shows each subject with its drawing and the slogan with its floating formulas', () => {
    renderWithApp(<PrepPage />)
    const scenes = [...document.querySelectorAll('[data-scene]')].map((scene) =>
      scene.getAttribute('data-scene'),
    )
    expect(scenes).toEqual(['slogan', 'formulas', 'physics'])
    for (const scene of document.querySelectorAll('[data-scene]')) {
      expect(scene).toHaveAttribute('aria-hidden', 'true')
    }
    const physics = screen.getByRole('link', { name: 'Física para Engenharia' }).closest('article')
    expect(physics?.querySelector('[data-scene="physics"]')).toBeInTheDocument()
  })

  it('closes a second topic on the same day for a free adult, with the Plus mentioned', () => {
    vi.stubEnv('VITE_PLUS_ENABLED', 'true')
    seedUser({
      prep: { [SUBJECT]: { ...EMPTY_PREP, scores: { t01: 1 }, doneOn: [{ topic: 't01', day: todayIso() }] } },
    })
    renderWithApp(<SubjectPage />, { route: `/preparacao/${SUBJECT}`, path: 'preparacao/:cadeira' })

    expect(screen.getByRole('heading', { name: 'Números e cálculo' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /A ordem das operações/ })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Frações/ })).not.toBeInTheDocument()
    expect(screen.getAllByText('Fechado hoje').length).toBeGreaterThan(0)
    expect(screen.getByText(/No Kayé Plus, sem limite/)).toBeInTheDocument()
  })

  it('finishes a topic with the grade of its review', SLOW, async () => {
    renderWithApp(<TopicPage />, { route: `/preparacao/${SUBJECT}/t01`, path: 'preparacao/:cadeira/:topico' })
    await screen.findByRole('heading', { name: 'Revisão do tópico' }, SLOW)

    for (const radio of screen.getAllByRole('radio', { name: '14' })) await userEvent.click(radio)
    const checks = screen.getAllByRole('button', { name: 'Verificar' })
    await userEvent.click(checks.at(-1) as HTMLElement)
    await userEvent.click(screen.getByRole('button', { name: 'Guardar a nota e seguir' }))

    expect(prep().doneOn).toEqual([{ topic: 't01', day: todayIso() }])
    expect(prep().scores.t01).toBeGreaterThan(0)
  })

  it('counts the day once every exercise of the round is checked', SLOW, async () => {
    renderWithApp(<RoundPage />, { route: `/preparacao/${SUBJECT}/ronda`, path: 'preparacao/:cadeira/ronda' })
    await waitFor(() => expect(screen.getAllByRole('button', { name: 'Verificar' })).toHaveLength(5), SLOW)
    const finish = screen.getByRole('button', { name: 'Concluir a ronda' })
    expect(finish).toBeDisabled()

    for (const check of screen.getAllByRole('button', { name: 'Verificar' })) await userEvent.click(check)
    await userEvent.click(finish)

    expect(prep().rounds).toEqual([todayIso()])
    expect(getUser().activity).toContain(todayIso())
    expect(screen.getByText('Dia feito. Amanhã, mais 1%.')).toBeInTheDocument()
  })
})
