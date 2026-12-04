import { screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { setDataSaver } from '../../lib/useDataSaver'
import { renderWithApp } from '../../test/render'
import { seedTested, seedUser } from '../../test/user'
import TestsPage from './TestsPage'
import { TEST_PHOTOS } from './testPhotos'

const LAYOUT = ['hero', 'card', 'card', 'card', 'card', 'card', 'wide', 'banner']

function cards() {
  return screen.getAllByRole('article')
}

function title(card: HTMLElement) {
  return within(card).getByRole('heading', { level: 2 }).textContent
}

describe('TestsPage', () => {
  afterEach(() => setDataSaver('off'))

  it('lays the tests out as a bento grid, each card with its photo, the career test first', async () => {
    seedUser()
    renderWithApp(<TestsPage />)

    const hero = (await screen.findByText('Começa por aqui')).closest('article')
    expect(hero).toHaveAttribute('data-layout', 'hero')
    expect(
      within(hero ?? document.body).getByRole('heading', { name: 'Teste vocacional' }),
    ).toBeInTheDocument()

    expect(cards().map((card) => card.dataset.layout)).toEqual(LAYOUT)
    for (const card of cards()) {
      const photo = card.querySelector('img')
      expect(photo).not.toBeNull()
      // Decorative: the title next to it says what it is.
      expect(photo).toHaveAttribute('alt', '')
      expect(photo?.getAttribute('srcset')).toMatch(/400w, .+ 800w, .+ 1600w$/)
    }
    // Only the big card's photo loads first; the others wait until they are near the screen.
    expect(hero?.querySelector('img')).toHaveAttribute('loading', 'eager')
    expect(cards()[1]?.querySelector('img')).toHaveAttribute('loading', 'lazy')
  })

  it('moves the career test out of the big card once it is done, with no "Começa por aqui"', async () => {
    seedTested()
    renderWithApp(<TestsPage />)

    await screen.findByRole('heading', { name: 'Teste vocacional' })
    expect(screen.queryByText('Começa por aqui')).not.toBeInTheDocument()
    const [first, second] = cards()
    expect(first).toHaveAttribute('data-layout', 'hero')
    expect(title(first ?? document.body)).toBe('Psicotécnicos')
    expect(second).toHaveAttribute('data-layout', 'card')
    expect(title(second ?? document.body)).toBe('Teste vocacional')
  })

  it('in data saver mode, keeps the big photo and lets the others load on a tap', async () => {
    setDataSaver('on')
    seedUser()
    renderWithApp(<TestsPage />)

    await screen.findByText('Começa por aqui')
    expect(cards()[0]?.querySelector('img')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /foto/i })).toHaveLength(LAYOUT.length - 1)
  })
})

describe('TEST_PHOTOS', () => {
  it.each(Object.entries(TEST_PHOTOS))(
    '%s has three widths, its author, licence and Commons page',
    (_, photo) => {
      expect(new Set([photo.thumb, photo.small, photo.large]).size).toBe(3)
      expect(photo.alt).not.toBe('')
      expect(photo.credit.author).not.toBe('')
      expect(photo.credit.license).toMatch(/^(CC BY(-SA)? \d\.0|CC0|Domínio público)$/)
      expect(photo.credit.url).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    },
  )
})
