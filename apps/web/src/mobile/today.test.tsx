import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { courseSteps, KURSOS, stepKey } from '../data/kursos'
import type { DeadlineItem } from '../domain/deadlines'
import { todayIso } from '../domain/scholarships'
import { setAccess } from '../state/access'
import { EMPTY_KURSO } from '../state/userStore'
import { renderWithApp } from '../test/render'
import { seedUser } from '../test/user'
import { DeadlinesCard } from './DeadlinesCard'
import { KursoCard } from './KursoCard'
import { PracticePage } from './PracticePage'
import { TABS } from './tabs'
import { TodayPage } from './TodayPage'

// Hoje and Praticar in the Android app (docs/design.md, "A app Android").
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }))

const deadlines = vi.hoisted(() => ({
  value: { all: [] as unknown[], mine: [] as unknown[], today: '2026-12-14', loading: false },
}))
vi.mock('../state/useDeadlines', () => ({ useDeadlines: () => deadlines.value }))

const ADULT = {
  name: 'Ana',
  birthYear: 1990,
  province: 'Luanda',
  education: 'licenciatura' as const,
  guardianInformed: false,
}

const item = (id: string, date: string): DeadlineItem => ({
  id,
  kind: 'bolsa',
  title: `Bolsa ${id}`,
  date,
  to: `/oportunidades#${id}`,
  areas: [],
})

// The first course with a second unit to be closed for the day.
const course = KURSOS.find((each) => each.units.filter((unit) => unit.load).length > 1)!
const steps = courseSteps(course)
const firstUnit = steps.filter((step) => step.unit === steps[0]!.unit)
const next = steps[firstUnit.length]!
const halfWay = (day: string) => ({
  kursos: {
    [course.id]: {
      ...EMPTY_KURSO,
      done: firstUnit.map(stepKey),
      doneOn: [{ topic: firstUnit[0]!.unit, day }],
    },
  },
})

beforeEach(() => {
  deadlines.value = { all: [], mine: [], today: '2026-12-14', loading: false }
})

describe('Hoje', () => {
  it('has the Kurso, the challenge, the streak and the deadlines, in that order', async () => {
    seedUser({ profile: ADULT, ...halfWay('2026-01-01') })
    renderWithApp(<TodayPage />)
    await screen.findByText(/Desafio do dia/)
    const text = document.body.textContent ?? ''
    const order = ['Continua onde paraste', 'Desafio do dia', 'Começa a tua sequência', 'Próximos prazos']
    const places = order.map((part) => text.indexOf(part))
    expect(places).not.toContain(-1)
    expect(places).toEqual(places.toSorted((a, b) => a - b))
  })
})

describe('the Kurso on Hoje', () => {
  it('invites to start one when none is half-way', () => {
    seedUser()
    renderWithApp(<KursoCard />)
    expect(screen.getByRole('link', { name: 'Ver os Kursos' })).toHaveAttribute('href', '/kursos')
  })

  it('continues at the next lesson in one tap', () => {
    seedUser({ profile: ADULT, ...halfWay(todayIso()) })
    renderWithApp(<KursoCard />)
    expect(screen.getByRole('heading', { name: course.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Continuar' })).toHaveAttribute(
      'href',
      `/kursos/${course.id}/${next.unit}/${next.lesson}`,
    )
  })

  it('says the next unit opens tomorrow to a free account being charged, without selling', () => {
    setAccess({ charging: true, plusUntil: null })
    seedUser({ profile: ADULT, ...halfWay(todayIso()) })
    renderWithApp(<KursoCard />)
    expect(screen.getByText('Amanhã abre o próximo.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Abrir' })).toHaveAttribute('href', `/kursos/${course.id}`)
    expect(document.body.textContent).not.toMatch(/Plus/)
  })

  it('keeps it open for an account with the Plus', () => {
    setAccess({ charging: true, plusUntil: '2999-01-01T00:00:00Z' })
    seedUser({ profile: ADULT, ...halfWay(todayIso()) })
    renderWithApp(<KursoCard />)
    expect(screen.getByRole('link', { name: 'Continuar' })).toBeInTheDocument()
  })
})

describe('the deadlines on Hoje', () => {
  it('shows the next three of the person’s own, with the days left', () => {
    const mine = ['a', 'b', 'c', 'd'].map((id, index) => item(id, `2026-12-${16 + index}`))
    deadlines.value = { ...deadlines.value, mine, all: [item('other', '2026-12-15'), ...mine] }
    renderWithApp(<DeadlinesCard />)
    const rows = within(screen.getByRole('list')).getAllByRole('link')
    expect(rows.map((row) => row.getAttribute('href'))).toEqual([
      '/oportunidades#a',
      '/oportunidades#b',
      '/oportunidades#c',
    ])
    expect(rows[0]).toHaveTextContent('faltam 2 dias')
    expect(screen.getByRole('link', { name: 'Ver todos' })).toHaveAttribute('href', '/prazos')
  })

  it('shows all of them when none is the person’s, and says when there are none', () => {
    deadlines.value = { ...deadlines.value, all: [item('other', '2026-12-15')] }
    renderWithApp(<DeadlinesCard />)
    expect(screen.getByRole('link', { name: /Bolsa other/ })).toBeInTheDocument()

    deadlines.value = { ...deadlines.value, all: [] }
    renderWithApp(<DeadlinesCard />)
    expect(screen.getByText('Não há prazos a chegar.')).toBeInTheDocument()
  })

  it('shows nothing while they load', () => {
    deadlines.value = { ...deadlines.value, loading: true }
    renderWithApp(<DeadlinesCard />)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})

describe('Praticar', () => {
  it('shows each thing to practise as a picture with its name and one line', () => {
    renderWithApp(<PracticePage tab={TABS[1]!} />)
    const tiles = within(screen.getByRole('list', { name: 'Praticar' })).getAllByRole('article')
    expect(tiles).toHaveLength(TABS[1]!.links.length)
    for (const tile of tiles) {
      expect(tile.querySelectorAll('[data-scene], img')).toHaveLength(1)
      expect(tile.querySelector('p')).not.toBeEmptyDOMElement()
    }
  })
})
