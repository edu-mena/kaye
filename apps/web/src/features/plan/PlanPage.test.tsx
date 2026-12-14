import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { setAccess } from '../../state/access'
import { getUser } from '../../state/userStore'
import { renderWithApp } from '../../test/render'
import { seedTested, seedUser } from '../../test/user'
import PlanPage from './PlanPage'

const native = vi.hoisted(() => ({ value: false }))
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => native.value } }))

const CYBER = 'analista-de-ciberseguranca'
const today = new Date().toISOString().slice(0, 10)

describe('PlanPage', () => {
  it('starts a plan from a career and a path, then shows its steps by phase', async () => {
    seedTested()
    renderWithApp(<PlanPage />, { route: '/plano' })
    expect(await screen.findByRole('heading', { name: 'Que carreira queres seguir?' })).toBeInTheDocument()

    await screen.findByRole('option', { name: 'Analista de Cibersegurança' })
    await userEvent.selectOptions(screen.getByLabelText('Outra carreira'), CYBER)
    expect(await screen.findByRole('heading', { name: 'Por que caminho?' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Começar o plano/ }))

    expect(getUser().plan).toMatchObject({ career: CYBER, done: [] })
    expect(getUser().targetCareer).toBe(CYBER)
    expect(await screen.findByRole('heading', { name: 'Esta semana' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'O plano completo' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Completa o teu CV a 100%' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: /^Preparar/ })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Simula uma entrevista da área' })[0]).toBeInTheDocument()
  })

  it('ticks a step, counts it and unticks it', async () => {
    seedUser({ plan: { career: CYBER, pathway: '', done: [], startedAt: today } })
    renderWithApp(<PlanPage />, { route: '/plano' })
    await screen.findByRole('heading', { name: 'O plano completo' })

    const all = screen.getByRole('heading', { name: 'O plano completo' }).closest('section') as HTMLElement
    const first = within(all).getAllByRole('button', { name: 'Marcar como feito' })[0] as HTMLElement
    await userEvent.click(first)
    expect(getUser().plan?.done).toHaveLength(1)
    expect(getUser().plan?.lastDoneAt).toBe(today)
    expect(screen.getByText(/^1 de \d+ passos feitos$/)).toBeInTheDocument()

    await userEvent.click(within(all).getAllByRole('button', { name: 'Desmarcar' })[0] as HTMLElement)
    expect(getUser().plan?.done).toEqual([])
    expect(getUser().plan?.lastDoneAt).toBe(today)
  })

  it('closes the practice steps on its own when the app saw them done', async () => {
    const at = `${today}T10:00:00.000Z`
    seedUser({
      plan: { career: CYBER, pathway: '', done: [], startedAt: today },
      psychotech: [{ at } as never],
      interviews: [{ at } as never],
    })
    renderWithApp(<PlanPage />, { route: '/plano' })
    await screen.findByRole('heading', { name: 'O plano completo' })
    expect(screen.getAllByText('Feito: a app viu')).toHaveLength(2)
  })

  it('changes career and can cancel, or clears the plan', async () => {
    seedUser({ plan: { career: CYBER, pathway: '', done: [], startedAt: today } })
    renderWithApp(<PlanPage />, { route: '/plano' })
    await userEvent.click(await screen.findByRole('button', { name: /Mudar de carreira ou caminho/ }))
    expect(await screen.findByText(/o que marcaste começa do zero/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(await screen.findByRole('heading', { name: 'Esta semana' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Apagar o plano/ }))
    expect(getUser().plan).toBeNull()
    expect(await screen.findByRole('heading', { name: 'Que carreira queres seguir?' })).toBeInTheDocument()
  })

  it.each([
    [1990, true],
    [2010, false],
  ])(
    'when the Plus is on, the reminder is marked Plus only for an adult (born %i)',
    async (birthYear, plus) => {
      vi.stubEnv('VITE_PLUS_ENABLED', 'true')
      seedUser({
        profile: {
          name: 'Ana',
          birthYear,
          province: 'Luanda',
          education: 'licenciatura',
          guardianInformed: false,
        },
        plan: { career: CYBER, pathway: '', done: [], startedAt: today },
      })
      renderWithApp(<PlanPage />, { route: '/plano' })
      await screen.findByRole('switch', { name: 'Lembrete semanal' })

      expect(screen.queryByText(/^Faz parte do Kayé Plus/) !== null).toBe(plus)
      expect(screen.queryByText(/^Se passar uma semana sem marcares um passo/) !== null).toBe(!plus)
    },
  )

  it('turns the weekly reminder off and on; an old plan without the field counts as on', async () => {
    seedUser({ plan: { career: CYBER, pathway: '', done: [], startedAt: today } })
    renderWithApp(<PlanPage />, { route: '/plano' })
    const reminder = await screen.findByRole('switch', { name: 'Lembrete semanal' })
    expect(reminder).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(reminder)
    expect(getUser().plan?.reminders).toBe(false)
    expect(reminder).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(reminder)
    expect(getUser().plan?.reminders).toBe(true)
  })

  it('in the app, says the reminder is not available to an adult without the Plus, with no way to buy it', async () => {
    native.value = true
    setAccess({ charging: true, plusUntil: null })
    seedUser({
      profile: {
        name: 'Ana',
        birthYear: 1990,
        province: 'Luanda',
        education: 'licenciatura',
        guardianInformed: false,
      },
      plan: { career: CYBER, pathway: '', done: [], startedAt: today },
    })
    renderWithApp(<PlanPage />, { route: '/plano' })
    const reminder = await screen.findByRole('switch', { name: 'Lembrete semanal' })
    expect(reminder).toBeDisabled()
    expect(reminder).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('Não está disponível na tua conta.')).toBeInTheDocument()
    expect(document.body.textContent).not.toContain('Kayé Plus')
    native.value = false
  })

  it('opens the picker on the career of the link, and marks the saved careers', async () => {
    seedUser({ savedCareers: [CYBER] })
    renderWithApp(<PlanPage />, { route: `/plano?carreira=${CYBER}` })
    expect(await screen.findByText('As tuas carreiras')).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Analista de Cibersegurança' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })
})
