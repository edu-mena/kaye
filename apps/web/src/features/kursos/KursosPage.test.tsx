import { screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { courseSteps, KURSOS, stepKey } from '../../data/kursos'
import { setDataSaver } from '../../lib/useDataSaver'
import { EMPTY_KURSO } from '../../state/userStore'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import { KURSO_SHELF, tilesFor } from './catalogue'
import KursosPage from './KursosPage'

const area = (name: string) => screen.getByRole('region', { name: new RegExp(`^${name}`) })
const tiles = (section: HTMLElement) =>
  within(section)
    .getAllByRole('article')
    .map((card) => card.dataset.tile)
const titles = (section: HTMLElement) =>
  within(section)
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent)

const progress = (id: string, done: string[]) => ({ kursos: { [id]: { ...EMPTY_KURSO, done } } })
const allSteps = (id: string) => {
  const course = KURSOS.find((each) => each.id === id)
  return course ? courseSteps(course).map(stepKey) : []
}

describe('KursosPage', () => {
  afterEach(() => setDataSaver('off'))

  it('arranges the courses by area, each area as a bento with no holes', () => {
    seedUser()
    renderWithApp(<KursosPage />)

    expect(screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.id)).toEqual([
      'kursos-languages',
      'kursos-technology',
      'kursos-business',
      'kursos-soon',
    ])
    expect(within(area('Línguas')).getByText('1 curso')).toBeInTheDocument()
    expect(tiles(area('Línguas'))).toEqual(['full'])
    expect(tiles(area('Tecnologia'))).toEqual(['big', 'small', 'small'])
    expect(titles(area('Tecnologia'))[0]).toBe('Programação: Nível Iniciante (Python)')
    expect(tiles(area('Gestão e negócios'))).toEqual(['wide', 'small', 'small', 'wide'])

    // Every written course is on the page once, as a link to its overview.
    for (const course of KURSOS) {
      expect(screen.getByRole('link', { name: course.title })).toHaveAttribute('href', `/kursos/${course.id}`)
    }
  })

  it('gives every course a picture: a photo, or the drawn conversation for English', () => {
    seedUser()
    renderWithApp(<KursosPage />)

    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(KURSOS.length)
    // Each card has one picture: a drawn scene or a photo, never both or none.
    expect(
      cards.map(
        (card) => Number(Boolean(card.querySelector('[data-scene]'))) + card.querySelectorAll('img').length,
      ),
    ).toEqual(cards.map(() => 1))
    for (const scene of document.querySelectorAll('[data-scene]')) {
      expect(scene).toHaveAttribute('aria-hidden', 'true')
    }
    // Photos are decorative: the title beside them says what the course is.
    for (const photo of document.querySelectorAll('article img')) {
      expect(photo).toHaveAttribute('alt', '')
      expect(photo.getAttribute('srcset')).toMatch(/400w, .+ 800w, .+ 1600w$/)
    }
    expect(
      within(area('Línguas')).getByRole('article').querySelector('[data-scene="english"]'),
    ).not.toBeNull()
  })

  it('shows the courses to come apart, without a link', () => {
    seedUser()
    renderWithApp(<KursosPage />)
    const soon = screen.getByRole('region', { name: 'Em breve' })
    expect(within(soon).getByText('Economia')).toBeInTheDocument()
    expect(within(soon).queryByRole('link')).not.toBeInTheDocument()
  })

  it('puts the course in progress on top, with its progress and "Continuar"', () => {
    seedUser(progress('programacao', allSteps('programacao').slice(0, 3)))
    renderWithApp(<KursosPage />)

    const card = screen.getByRole('region', { name: 'Continua onde paraste' })
    expect(
      within(card).getByRole('heading', { name: 'Programação: Nível Iniciante (Python)' }),
    ).toBeInTheDocument()
    expect(within(card).getByRole('link', { name: /Continuar/ })).toHaveAttribute(
      'href',
      '/kursos/programacao',
    )
    expect(within(card).getByRole('progressbar')).toBeInTheDocument()
  })

  it('has no "Continua onde paraste" before a course is started or once it is finished', () => {
    seedUser()
    const { unmount } = renderWithApp(<KursosPage />)
    expect(screen.queryByRole('region', { name: 'Continua onde paraste' })).not.toBeInTheDocument()
    unmount()

    seedUser(progress('ingles-a1', allSteps('ingles-a1')))
    renderWithApp(<KursosPage />)
    expect(screen.queryByRole('region', { name: 'Continua onde paraste' })).not.toBeInTheDocument()
  })

  it('in data saver mode, keeps the drawing and lets each photo load on a tap', () => {
    setDataSaver('on')
    seedUser()
    renderWithApp(<KursosPage />)
    const photos = Object.values(KURSO_SHELF).filter((shelf) => shelf.photo).length
    expect(screen.getAllByRole('button', { name: /foto/i })).toHaveLength(photos)
    expect(document.querySelectorAll('[data-scene]')).toHaveLength(1)
  })
})

describe('KURSO_SHELF', () => {
  it('places every written course in an area', () => {
    expect(KURSOS.filter((course) => !KURSO_SHELF[course.id]).map((course) => course.id)).toEqual([])
  })

  it.each(Object.entries(KURSO_SHELF).filter(([, shelf]) => shelf.photo))(
    '%s has three widths, its author, licence and Commons page',
    (_, shelf) => {
      const photo = shelf.photo
      expect(new Set([photo?.thumb, photo?.small, photo?.large]).size).toBe(3)
      expect(photo?.credit.author).not.toBe('')
      expect(photo?.credit.license).toMatch(/^(CC BY(-SA)? \d\.0|CC0|Domínio público)$/)
      expect(photo?.credit.url).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    },
  )
})

describe('tilesFor', () => {
  it.each([
    [1, ['full']],
    [2, ['half', 'half']],
    [3, ['big', 'small', 'small']],
    [4, ['wide', 'small', 'small', 'wide']],
    [5, ['small', 'small', 'small', 'small', 'small']],
  ])('lays out %i courses as %j', (count, expected) => {
    expect(tilesFor(count)).toEqual(expected)
  })
})
