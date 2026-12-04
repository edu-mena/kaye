import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '../../lib/i18n'
import { getUser } from '../../state/userStore'
import { fakeClock, jumpTime } from '../../test/clock'
import { renderWithApp } from '../../test/render'
import { seedUser } from '../../test/user'
import InterviewsPage from './InterviewsPage'

// The bank of questions can be swapped for "nothing for this career", to test the old interview.
// It can also fail to load (no network), and the career page can arrive late (`slowPage`).
const bank = vi.hoisted(() => ({
  missing: false,
  failing: false,
  noCareerPage: false,
  slowPage: null as Promise<void> | null,
  /** A career the list shows as not curated yet (only the API has those). */
  uncurated: null as string | null,
}))
vi.mock('../../data/interviews/bank', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../data/interviews/bank')>()
  return {
    loadCareerBank: (slug: string) =>
      bank.failing
        ? Promise.reject(new Error('chunk not loaded'))
        : bank.missing
          ? Promise.resolve(null)
          : actual.loadCareerBank(slug),
  }
})

// And the career's page can be missing too (an API without it, or no network).
vi.mock('../../data/source', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../data/source')>()
  return {
    ...actual,
    listCareers: async () =>
      (await actual.listCareers()).map((career) =>
        career.slug === bank.uncurated ? Object.assign({}, career, { detailed: false }) : career,
      ),
    getCareer: async (slug: string) => {
      if (bank.slowPage) await bank.slowPage
      return bank.noCareerPage ? null : actual.getCareer(slug)
    },
  }
})

const SLOW = { timeout: 30000 }
const CYBER = 'analista-de-ciberseguranca'
const year = new Date().getFullYear()
/** `days` days ago, as the app stores it. */
const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString()

/** The Kayé team's inbox: answers as the server does, or with the status given. */
function inbox(status = 201) {
  const fetchMock = vi.fn<typeof fetch>(async () => Response.json({ id: 'int-1' }, { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

/** The browser's speech recognition, driven by the test. */
class FakeRecognition {
  static last: FakeRecognition | null = null
  lang = ''
  continuous = false
  interimResults = false
  listeners: Record<string, ((event: never) => void)[]> = {}
  start = vi.fn<() => void>()
  stop = vi.fn<() => void>()
  constructor() {
    FakeRecognition.last = this
  }
  addEventListener(type: string, listener: (event: never) => void) {
    ;(this.listeners[type] ??= []).push(listener)
  }
  emit(type: string, event: unknown = {}) {
    for (const listener of this.listeners[type] ?? []) listener(event as never)
  }
}

/** Answers every question in writing (the first with the text given), up to the last. */
async function answerAll(first = 'Organizei a equipa e cumprimos o prazo.') {
  for (let index = 0; ; index++) {
    await userEvent.click(await screen.findByRole('button', { name: 'Já sei, responder' }))
    if (index === 0) await userEvent.type(screen.getByLabelText('A tua resposta'), first)
    const finish = screen.queryByRole('button', { name: 'Terminar' })
    if (finish) return userEvent.click(finish)
    await userEvent.click(screen.getByRole('button', { name: 'Próxima pergunta' }))
  }
}

beforeEach(() => {
  seedUser()
})

afterEach(() => {
  FakeRecognition.last = null
  bank.missing = false
  bank.noCareerPage = false
  bank.failing = false
  bank.slowPage = null
  bank.uncurated = null
})

describe('InterviewsPage', () => {
  it('runs an area interview and sends it to the team with the consent', SLOW, async () => {
    const fetchMock = inbox()
    renderWithApp(<InterviewsPage />, { route: '/entrevistas?area=health' })
    expect(await screen.findByText('Hoje ainda podes fazer 2 entrevistas.')).toBeInTheDocument()
    const areas = screen.getByRole('region', { name: 'Escolhe a área da entrevista' })
    const health = within(areas).getAllByRole('button')[0] as HTMLElement
    expect(health).toHaveTextContent('Saúde')
    expect(health).toHaveTextContent('Para ti')
    await userEvent.click(health)

    expect(screen.getByRole('timer')).toHaveTextContent('0:30')
    await answerAll()

    expect(await screen.findByText(/Respondeste a 1 de 6 perguntas de Saúde/)).toBeInTheDocument()
    const send = screen.getByRole('button', { name: 'Enviar respostas' })
    await userEvent.type(screen.getByLabelText(/Email ou WhatsApp/), 'nao-e-contacto')
    expect(screen.getByText('Escreve um email ou um número de telefone válido.')).toBeInTheDocument()
    await userEvent.clear(screen.getByLabelText(/Email ou WhatsApp/))
    await userEvent.type(screen.getByLabelText(/Email ou WhatsApp/), '+244 923 000 000')
    expect(send).toBeDisabled()
    await userEvent.click(screen.getByLabelText(/Aceito enviar à equipa do Kayé/))
    await userEvent.click(send)

    expect(await screen.findByRole('heading', { name: 'Entrevista enviada' })).toBeInTheDocument()
    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as Record<string, unknown>
    expect(body).toMatchObject({ area: 'health', candidate: { name: 'Joana', contact: '+244 923 000 000' } })
    expect(getUser().interviews).toHaveLength(1)
    // The id the server gave is kept: with it the person reads the mentor's review later.
    expect(getUser().interviews[0]).toMatchObject({ id: 'int-1' })

    await userEvent.click(screen.getByRole('button', { name: 'Voltar às entrevistas' }))
    expect(await screen.findByRole('heading', { name: 'Entrevistas enviadas' })).toBeInTheDocument()
    expect(screen.getByText('Hoje ainda podes fazer 1 entrevista.')).toBeInTheDocument()
  })

  it(
    'introduces the interview of a profession and asks the questions of the level picked',
    SLOW,
    async () => {
      const fetchMock = inbox()
      seedUser({ targetCareer: CYBER })
      renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
      const careers = await screen.findByRole('region', { name: 'Por profissão' })
      const card = await within(careers).findByRole('button', { name: /Analista de Cibersegurança/ })
      expect(card).toHaveTextContent('O teu destino')
      expect(card).toHaveTextContent('7 perguntas do nível que escolheres')
      await userEvent.click(card)

      // The guide introduces it: the career, what to prepare for and the three levels with their titles.
      const brief = await screen.findByRole('region', { name: 'Antes de começar' })
      expect(
        await within(brief).findByText(/Vamos treinar uma entrevista para Analista de Cibersegurança/),
      ).toBeInTheDocument()
      expect(within(brief).getByText(/ameaças comuns, análise de alertas/)).toBeInTheDocument()
      expect(within(brief).getByRole('radio', { name: /Júnior.*Analista SOC Júnior/ })).toBeChecked()
      await userEvent.click(within(brief).getByRole('radio', { name: /Sénior/ }))
      await userEvent.click(within(brief).getByRole('button', { name: 'Começar a entrevista' }))

      expect(await screen.findByRole('region', { name: 'Pergunta 1 de 7' })).toBeInTheDocument()
      expect(document.querySelector('[data-outfit="casual"]')).toBeInTheDocument()
      await answerAll()
      // After sending, the model answers are the bank's: the senior questions of the group are there.
      await userEvent.type(await screen.findByLabelText(/Email ou WhatsApp/), 'joana@exemplo.ao')
      await userEvent.click(screen.getByLabelText(/Aceito enviar à equipa do Kayé/))
      await userEvent.click(screen.getByRole('button', { name: 'Enviar respostas' }))

      await screen.findByRole('heading', { name: 'Entrevista enviada' })
      const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as {
        career: unknown
        answers: { questionId: string }[]
      }
      expect(body.career).toEqual({ slug: CYBER, name: 'Analista de Cibersegurança · Sénior' })
      const ids = body.answers.map((answer) => answer.questionId)
      expect(ids.filter((id) => /^TEC-10-s\d+$/.test(id))).toHaveLength(3)
      expect(ids.some((id) => /^TEC-10-[jp]\d+$/.test(id))).toBe(false)
      expect(getUser().interviews[0]).toMatchObject({ career: 'Analista de Cibersegurança · Sénior' })
    },
  )

  it('comes from a company: its careers first, and the guide sets the interview there', SLOW, async () => {
    renderWithApp(<InterviewsPage />, { route: '/entrevistas?empresa=unitel' })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    const cards = await within(careers).findAllByRole('button', { name: /Empresa: Unitel/ })
    expect(cards.length).toBeGreaterThan(0)
    await userEvent.click(cards[0] as HTMLElement)

    const brief = await screen.findByRole('region', { name: 'Antes de começar' })
    expect(await within(brief).findByRole('combobox', { name: 'Empresa (opcional)' })).toHaveValue('unitel')
    expect(
      within(brief).getByText(/Imagina que a entrevista é para Unitel \(Telecomunicações\)/),
    ).toBeInTheDocument()
    await userEvent.selectOptions(within(brief).getByRole('combobox', { name: 'Empresa (opcional)' }), '')
    expect(within(brief).queryByText(/Imagina que a entrevista é para Unitel/)).not.toBeInTheDocument()

    await userEvent.click(within(brief).getByRole('button', { name: 'Voltar às entrevistas' }))
    expect(await screen.findByRole('heading', { name: 'Como funciona' })).toBeInTheDocument()
  })

  it('speaks one language: in English the guide leaves out the Portuguese briefing', SLOW, async () => {
    await i18n.changeLanguage('en')
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'By profession' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Analista de Cibersegurança/ }))
    const brief = await screen.findByRole('region', { name: 'Before you start' })
    expect(await within(brief).findByText(/Let's practise an interview for/)).toBeInTheDocument()
    expect(within(brief).queryByText(/Prepara-te/)).not.toBeInTheDocument()
  })

  it('goes back to the list, saying so, when an interview cannot be prepared at all', SLOW, async () => {
    bank.missing = true
    // No questions in the bank and no career page to build them from.
    bank.noCareerPage = true
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível preparar esta entrevista')
    expect(screen.getByRole('heading', { name: 'Como funciona' })).toBeInTheDocument()
  })

  it('opens the briefing with the keyboard focus in it', SLOW, async () => {
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    const brief = await screen.findByRole('region', { name: 'Antes de começar' })
    expect(document.activeElement?.contains(brief)).toBe(true)
  })

  it(
    "keeps the person's destination among the cards when a company hires for many careers",
    SLOW,
    async () => {
      seedUser({ targetCareer: 'enfermeiro' })
      renderWithApp(<InterviewsPage />, { route: '/entrevistas?empresa=unitel' })
      const careers = await screen.findByRole('region', { name: 'Por profissão' })
      expect(await within(careers).findByRole('button', { name: /O teu destino/ })).toBeInTheDocument()
      expect(within(careers).getAllByRole('button', { name: /Empresa: Unitel/ }).length).toBeGreaterThan(0)
    },
  )

  it('falls back at once when the questions fail to load', SLOW, async () => {
    bank.failing = true
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    // No retries: the page's questions within a second, not after seconds of "A preparar".
    expect(
      await screen.findByRole('region', { name: 'Pergunta 1 de 8' }, { timeout: 1500 }),
    ).toBeInTheDocument()
  })

  it('does not start an interview the person went back from', SLOW, async () => {
    bank.missing = true
    let release: (() => void) | undefined
    bank.slowPage = new Promise<void>((resolve) => {
      release = resolve
    })
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    await userEvent.click(await screen.findByRole('button', { name: 'Voltar às entrevistas' }))
    release?.()
    expect(await screen.findByRole('heading', { name: 'Como funciona' })).toBeInTheDocument()
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(screen.queryByRole('region', { name: /Pergunta 1 de/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('does not build questions from a page that is not curated', SLOW, async () => {
    bank.missing = true
    bank.uncurated = CYBER
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível preparar esta entrevista')
    expect(screen.queryByRole('region', { name: /Pergunta 1 de/ })).not.toBeInTheDocument()
  })

  it('falls back to the questions built from the career page when the bank has none', SLOW, async () => {
    bank.missing = true
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))
    expect(await screen.findByRole('region', { name: 'Pergunta 1 de 8' })).toBeInTheDocument()
  })

  it('leaves the salary question out for a minor, who also confirms the guardian', SLOW, async () => {
    inbox()
    seedUser({
      profile: {
        name: 'Edson',
        birthYear: year - 15,
        province: 'Luanda',
        education: 'medio_tecnico',
        guardianInformed: false,
      },
    })
    renderWithApp(<InterviewsPage />, { route: `/entrevistas?carreira=${CYBER}` })
    const careers = await screen.findByRole('region', { name: 'Por profissão' })
    // The questions built from the career page have one on salary: a minor never gets it.
    bank.missing = true
    await userEvent.click(await within(careers).findByRole('button', { name: /Vieste daqui/ }))

    const kinds: string[] = []
    for (;;) {
      await userEvent.click(await screen.findByRole('button', { name: 'Já sei, responder' }))
      kinds.push(screen.getByRole('region').querySelector('p')?.textContent ?? '')
      if (kinds.length === 1) await userEvent.type(screen.getByLabelText('A tua resposta'), 'Gosto de redes.')
      const finish = screen.queryByRole('button', { name: 'Terminar' })
      if (finish) {
        await userEvent.click(finish)
        break
      }
      await userEvent.click(screen.getByRole('button', { name: 'Próxima pergunta' }))
    }
    expect(screen.queryByText('Pretensão salarial')).not.toBeInTheDocument()

    await userEvent.type(await screen.findByLabelText(/Email ou WhatsApp/), 'edson@exemplo.ao')
    await userEvent.click(screen.getByLabelText(/Aceito enviar à equipa do Kayé/))
    expect(screen.getByRole('button', { name: 'Enviar respostas' })).toBeDisabled()
    await userEvent.click(screen.getByLabelText(/O meu encarregado de educação sabe/))
    expect(screen.getByRole('button', { name: 'Enviar respostas' })).toBeEnabled()
  })

  it('says when the team has had too many, and when the network failed', SLOW, async () => {
    inbox(429)
    renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
    const areas = await screen.findByRole('region', { name: 'Escolhe a área da entrevista' })
    await userEvent.click(within(areas).getAllByRole('button')[0] as HTMLElement)
    await answerAll()
    await userEvent.type(await screen.findByLabelText(/Email ou WhatsApp/), 'joana@exemplo.ao')
    await userEvent.click(screen.getByLabelText(/Aceito enviar à equipa do Kayé/))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar respostas' }))
    expect(await screen.findByText(/Enviaste muitas entrevistas seguidas/)).toBeInTheDocument()

    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async () => Promise.reject(new TypeError('offline'))),
    )
    await userEvent.click(screen.getByRole('button', { name: 'Enviar respostas' }))
    expect(await screen.findByText(/Não foi possível enviar/)).toBeInTheDocument()
    expect(getUser().interviews).toHaveLength(0)

    await userEvent.click(screen.getByRole('button', { name: 'Não enviar' }))
    expect(await screen.findByRole('heading', { name: 'Como funciona' })).toBeInTheDocument()
  })

  it('shows a mentor review in the history, and waiting when there is none yet', async () => {
    seedUser({
      interviews: [
        { at: daysAgo(2), area: 'health', questions: 6, id: 'revisada0001', career: 'Enfermeiro' },
        { at: daysAgo(3), area: 'legal', questions: 6, id: 'espera000002' },
        { at: daysAgo(4), area: 'legal', questions: 6 },
      ],
    })
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async (input) =>
        String(input).includes('revisada0001')
          ? Response.json({
              status: 'reviewed',
              review: {
                score: 4,
                comment: 'Boa estrutura; dá um exemplo concreto.',
                mentor: { name: 'Ana Costa', role: 'Enfermeira' },
                at: '2026-12-02T10:00:00Z',
              },
            })
          : Response.json({ status: 'pending', review: null }),
      ),
    )
    renderWithApp(<InterviewsPage />, { route: '/entrevistas' })

    expect(await screen.findByText('Revista · 4/5')).toBeInTheDocument()
    await userEvent.click(screen.getByText('Revista · 4/5'))
    expect(screen.getByText('Revisão de Ana Costa, Enfermeira')).toBeInTheDocument()
    expect(screen.getByText('Boa estrutura; dá um exemplo concreto.')).toBeInTheDocument()
    expect(screen.getAllByText('Em análise')).toHaveLength(2)
    vi.unstubAllGlobals()
  })

  it('keeps the practice as waiting when the review cannot be read', async () => {
    seedUser({
      interviews: [
        {
          at: new Date(Date.now() - 86_400_000).toISOString(),
          area: 'health',
          questions: 6,
          id: 'falha0000003',
        },
      ],
    })
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async () => Response.json({}, { status: 500 })),
    )
    renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
    expect(await screen.findByText('Em análise')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('stops at two interviews a day', async () => {
    const at = new Date().toISOString()
    seedUser({
      interviews: [
        { at, area: 'health', questions: 6 },
        { at: new Date(Date.now() - 1000).toISOString(), area: 'legal', questions: 6 },
      ],
    })
    renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
    expect(await screen.findByText(/Já fizeste as 2 entrevistas de hoje/)).toBeInTheDocument()
    const areas = screen.getByRole('region', { name: 'Escolhe a área da entrevista' })
    for (const button of within(areas).getAllByRole('button')) expect(button).toBeDisabled()
  })

  it('dictates the answer, and says when the microphone is refused', SLOW, async () => {
    vi.stubGlobal('SpeechRecognition', FakeRecognition)
    renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
    const areas = await screen.findByRole('region', { name: 'Escolhe a área da entrevista' })
    await userEvent.click(within(areas).getAllByRole('button')[0] as HTMLElement)
    await userEvent.click(screen.getByRole('button', { name: 'Já sei, responder' }))

    await userEvent.click(screen.getByRole('button', { name: 'Ditar' }))
    const recognition = FakeRecognition.last as FakeRecognition
    expect(recognition.lang).toBe('pt-PT')
    expect(recognition.start).toHaveBeenCalledOnce()
    await vi.waitFor(() =>
      recognition.emit('result', { resultIndex: 0, results: [{ isFinal: false, 0: { transcript: 'eu' } }] }),
    )
    expect(await screen.findByDisplayValue('eu')).toBeInTheDocument()
    recognition.emit('result', {
      resultIndex: 0,
      results: [{ isFinal: true, 0: { transcript: 'Eu liderei. ' } }],
    })
    expect(await screen.findByDisplayValue('Eu liderei.')).toBeInTheDocument()

    // A phone ends the session after a pause: it starts again while the person still wants it.
    recognition.emit('end')
    expect(recognition.start).toHaveBeenCalledTimes(2)
    await userEvent.click(screen.getByRole('button', { name: 'Parar de ditar' }))
    expect(recognition.stop).toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Ditar' }))
    ;(FakeRecognition.last as FakeRecognition).emit('error', { error: 'not-allowed' })
    expect(await screen.findByText(/Não foi possível usar o microfone/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ditar' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('moves on by itself when the time to think and to answer runs out', SLOW, async () => {
    fakeClock()
    try {
      renderWithApp(<InterviewsPage />, { route: '/entrevistas' })
      const areas = await screen.findByRole('region', { name: 'Escolhe a área da entrevista' })
      await userEvent.click(within(areas).getAllByRole('button')[0] as HTMLElement)
      await jumpTime(31_000)
      expect(await screen.findByLabelText('A tua resposta')).toBeInTheDocument()
      await jumpTime(121_000)
      expect(await screen.findByRole('region', { name: /Pergunta 2 de/ })).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Sair da entrevista' }))
      expect(await screen.findByRole('heading', { name: 'Como funciona' })).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
