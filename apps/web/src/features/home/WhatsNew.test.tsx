import { screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findSubject, writtenTopics } from '../../data/prep'
import { setDataSaver } from '../../lib/useDataSaver'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { WhatsNew } from './WhatsNew'
import { WHATS_NEW_DATE, WHATS_NEW_UNTIL } from './whatsNewItems'

const topics = (id: string) => {
  const subject = findSubject(id)
  return subject ? writtenTopics(subject).length : 0
}

const items = () =>
  [...document.querySelectorAll<HTMLElement>('[data-news]')].map((item) => item.dataset.news)

const at = (day: string) => vi.setSystemTime(new Date(`${day}T10:00:00`))

describe('WhatsNew', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    at(WHATS_NEW_DATE)
  })
  afterEach(() => {
    vi.useRealTimers()
    setDataSaver('off')
  })

  it('shows what came out, each with its picture and a link to try it', () => {
    seedUser()
    renderWithApp(<WhatsNew />)

    const section = screen.getByRole('region', { name: 'Novo no Kayé' })
    expect(within(section).getByText('Novidades de 5 de dezembro')).toBeInTheDocument()
    expect(items()).toEqual([
      'math',
      'physics',
      'round',
      'kursos',
      'certificate',
      'exams',
      'fairs',
      'ranking',
    ])
    expect(screen.getByRole('link', { name: 'Matemática para Engenharia' })).toHaveAttribute(
      'href',
      '/preparacao/matematica-engenharia',
    )
    expect(screen.getByRole('link', { name: 'Física para Engenharia' })).toHaveAttribute(
      'href',
      '/preparacao/fisica-engenharia',
    )
    expect(screen.getByRole('link', { name: 'Ronda de 3 minutos por dia' })).toHaveAttribute(
      'href',
      '/preparacao',
    )
    expect(screen.getByRole('link', { name: '+200 perguntas nos exames de acesso' })).toHaveAttribute(
      'href',
      '/exames-de-acesso',
    )
    expect(screen.getByRole('link', { name: 'Kursos arrumados por área' })).toHaveAttribute('href', '/kursos')
    expect(screen.getByRole('link', { name: 'Novo certificado dos Kursos' })).toHaveAttribute(
      'href',
      '/kursos',
    )
    expect(screen.getByRole('link', { name: 'Feiras de 2027 nos eventos' })).toHaveAttribute(
      'href',
      '/novidades?tipo=eventos',
    )
    expect(screen.getByRole('link', { name: 'Ranking com o desafio do dia' })).toHaveAttribute(
      'href',
      '/ranking',
    )

    // The number of topics comes from the catalogue, so it stays true as topics are written.
    expect(
      screen.getByText(`${topics('matematica-engenharia')} tópicos para o exame de acesso, um de cada vez.`),
    ).toBeInTheDocument()
    expect(
      screen.getByText(`${topics('fisica-engenharia')} tópicos com diagramas, para o exame de acesso.`),
    ).toBeInTheDocument()

    // Drawn pictures are decorative; the photos too (the title says what it is).
    const scenes = [...section.querySelectorAll('[data-scene]')]
    expect(scenes.map((scene) => scene.getAttribute('data-scene'))).toEqual([
      'formulas',
      'physics',
      'round',
      'certificate',
      'fairs',
      'league',
    ])
    for (const scene of scenes) expect(scene).toHaveAttribute('aria-hidden', 'true')
    const photos = [...section.querySelectorAll('img')]
    expect(photos).toHaveLength(2)
    for (const photo of photos) expect(photo).toHaveAttribute('alt', '')
  })

  it('leaves the ranking out for a minor: it is for adults', () => {
    seedUser({
      profile: {
        name: 'Rui',
        birthYear: 2012,
        province: 'Luanda',
        education: 'ii_ciclo',
        guardianInformed: true,
      },
    })
    renderWithApp(<WhatsNew />)

    expect(items()).toEqual(['math', 'physics', 'round', 'kursos', 'certificate', 'exams', 'fairs'])
    expect(screen.queryByRole('link', { name: 'Ranking com o desafio do dia' })).not.toBeInTheDocument()
  })

  it('shows the ranking to a visitor without a profile (the landing page)', () => {
    renderWithApp(<WhatsNew />)
    expect(items()).toContain('ranking')
  })

  it('still shows on its last day and goes away the day after', () => {
    seedUser()
    at(WHATS_NEW_UNTIL)
    const { unmount } = renderWithApp(<WhatsNew />)
    expect(screen.getByRole('region', { name: 'Novo no Kayé' })).toBeInTheDocument()
    unmount()

    at('2026-12-20')
    renderWithApp(<WhatsNew />)
    expect(screen.queryByRole('region', { name: 'Novo no Kayé' })).not.toBeInTheDocument()
  })

  it('in data saver mode, keeps the drawings and lets the photos load on a tap', () => {
    setDataSaver('on')
    seedUser()
    renderWithApp(<WhatsNew />)

    expect(screen.getAllByRole('button', { name: /foto/i })).toHaveLength(2)
    expect(document.querySelectorAll('[data-scene]')).toHaveLength(6)
  })
})
