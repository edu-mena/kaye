import { useSyncExternalStore } from 'react'
import { CV_EXAMPLES } from '../data/demo/cvExamples'
import { deletePublicCard } from '../data/source'
import type {
  CardModel,
  CardStyle,
  CvCard,
  CvArrangement,
  CvData,
  CvDocument,
  CvEntry,
  CvExample,
  CvStyle,
  CvTarget,
  CvTemplate,
  EducationLevel,
  Likert,
  MarketArea,
  PublicCard,
  RiasecKey,
  SkillLevel,
  Subscriptions,
} from '../data/types'
import { NEWS_KINDS } from '../data/types'
import { MODALITIES, type Modality } from '../data/ranking'
import { newEntry, newId } from '../domain/cv'
import { withCompletion, type TopicCompletion } from '../domain/dailyTopic'
import { todayIso } from '../domain/scholarships'
import type { Discovery } from '../domain/discovery'
import type { Studying } from '../domain/education'
import { MAX_SIMULATIONS, withResult, type SimulationResult } from '../domain/simulations'
import { EMPTY_STRENGTHS, withAllStrengths, type Strengths, type StrengthStep } from '../domain/strengths'
import type { PlusFeature } from '../lib/plan'
import type { Level, Mode, Scores } from '../domain/psychotech'
import type { ExamMode, TopicScores } from '../domain/accessExams'
import type { ExamSubject } from '../data/demo/accessExams'
import { afterAnswer, type Reviews } from '../domain/spacedReview'

// What the person has done in the app. Until the API exists it lives only on this
// device (localStorage); later each action becomes a /api/v1 call (docs/decisoes/0005).

export type Profile = {
  name: string
  birthYear: number
  province: string
  /** The last level finished; what the person studies now, if anything, is `studying`. */
  education: EducationLevel
  /** Optional: older copies lack it. */
  studying?: Studying
  guardianInformed: boolean
}

/** One step in the person's history ("Percurso"); `ref` names the career, course or CV model. */
export type HistoryEvent = {
  type: 'profile' | 'profileEdit' | 'test' | 'visit' | 'saved' | 'target' | 'cv' | 'compare'
  at: string
  ref?: string
}

/**
 * One finished psychotechnical session: only the scores, never the answers. `points` is the training's personal
 * points, fewer with each hint (ADR 0033); sessions from before the hints have none.
 */
export type PsychotechResult = { at: string; mode: Mode; level: Level; scores: Scores; points?: number }

/** One access-exam session (Exames de acesso): only the grades per topic, never the answers; `points` as above. */
export type AccessExamResult = {
  at: string
  subject: ExamSubject
  mode: ExamMode
  topics: TopicScores
  points?: number
}

/** One interview sent for review: only when and which area; the answers live with the Kayé team. */
/** `id` is what the server gave back: with it the person reads the mentor's review (older entries have none). */
export type InterviewResult = {
  at: string
  area: MarketArea
  questions: number
  career?: string
  id?: string
}

/** A CV sent to the mentors of a profession: the `id` the server gave reads the review (docs/mentores.md). */
export type CvReviewResult = { at: string; id: string; career: string }

/** One try at a course's final exam: the grade and the grade per unit, never the answers. */
export type KursoExamAttempt = { at: string; score: number; units: Record<string, number> }

/** Progress in one Kurso (docs/decisoes/0016): kept on this device only. */
export type KursoProgress = {
  /** Finished steps, as "unit/lesson" ("u1/revisao" for a unit's review). */
  done: string[]
  /** Grade of each unit's review, 0 to 1. */
  scores: Record<string, number>
  /** The last step opened, for "Continuar". */
  position: string | null
  /** Active study time: page visible and used in the last 2 minutes. */
  seconds: number
  /** Newest first. */
  exam: KursoExamAttempt[]
  completedAt?: string
  certificate?: string
  /** Topics (units) finished, with the local day (docs/decisoes/0025). Optional: older copies lack it. */
  doneOn?: TopicCompletion[]
}

export const EMPTY_KURSO: KursoProgress = { done: [], scores: {}, position: null, seconds: 0, exam: [] }

/** Progress in one subject of the Preparação (ADR 0033), kept in the account's copy like the rest. */
export type PrepProgress = {
  /** Best grade of each topic's review, 0 to 1: the mastery map. */
  scores: Record<string, number>
  /** Topics finished, with the local day: one a day on the free account, apart from the Kursos'. */
  doneOn: TopicCompletion[]
  /** The local days a round of 3 minutes was done ("Melhora 1% por dia"), at most MAX_DAYS. */
  rounds: string[]
}

export const EMPTY_PREP: PrepProgress = { scores: {}, doneOn: [], rounds: [] }

/**
 * "O meu plano": the career and path the person follows, and the steps they ticked (domain/plan.ts).
 * `reminders`: the weekly reminder when no step was ticked in 7 days (the server's kaye:plan-reminders); a plan
 * from before it has none, and counts as on. `lastDoneAt`: the day a step was last ticked.
 */
export type Plan = {
  career: string
  pathway: string
  done: string[]
  startedAt: string
  reminders?: boolean
  lastDoneAt?: string
}

export type PublicPage = { slug: string; secret: string; card: PublicCard }

export type UserData = {
  version: 1
  profile: Profile | null
  /** What the person told the guide on their first visit. */
  discovery: Discovery | null
  /**
   * The areas the person wants to see (domain/relevance.ts): null before they were asked, [] when they
   * skipped ("Saltar": everything shows), otherwise their choice, edited in Definições.
   */
  interestAreas: MarketArea[] | null
  /** The statements of the test, 1–5, by question id. */
  answers: Record<string, Likert>
  /** The card picked in each situation of the test (ADR 0017): the interest it points to, by question id. */
  choices: Record<string, RiasecKey>
  assessmentCompletedAt: string | null
  skills: Record<string, SkillLevel>
  savedCareers: string[]
  /** Academies saved with the bookmark, by id. */
  savedAcademies: string[]
  /** Companies saved with the bookmark, by id: their news counts as "Para ti". */
  savedCompanies: string[]
  /** Deadlines starred with "Lembrar-me", by DeadlineItem id: they join "Só para mim" and the notifications. */
  remindedDeadlines: string[]
  visitedCareers: string[]
  targetCareer: string | null
  /** All the person's CVs; `activeCvId` is the one open in the editor. */
  cvs: CvDocument[]
  activeCvId: string | null
  /** The person's public page, while on; `secret` is what lets this device change or delete it. */
  publicPage: PublicPage | null
  compare: string[]
  /** Newest first, at most MAX_HISTORY. */
  history: HistoryEvent[]
  /** What the person searched for and opened (Pesquisa), newest first, at most MAX_SEARCHES. */
  searches: string[]
  /** Profile photo and cover, as small JPEG data URLs (they never leave the device). */
  photo: string | null
  cover: string | null
  /** When the notifications were last opened (ISO), so the bell knows what is new. */
  notificationsSeenAt: string | null
  /** Psychotechnical practice, newest first, at most MAX_PSYCHOTECH. */
  psychotech: PsychotechResult[]
  /** Access-exam practice, newest first, at most MAX_ACCESS_EXAMS. */
  accessExams: AccessExamResult[]
  /** Interview practice, newest first, at most MAX_INTERVIEWS. */
  interviews: InterviewResult[]
  /** CVs sent to mentors, newest first, at most MAX_CV_REVIEWS. Optional: older copies lack it. */
  cvReviews?: CvReviewResult[]
  /** The work-day simulations lived, newest first, one per simulation: liked or not (feeds the interest profile). */
  simulations: SimulationResult[]
  /** The topics followed on Novidades; filled at the end of onboarding, null before. */
  subscriptions: Subscriptions | null
  /** Kursos progress, by course id. */
  kursos: Record<string, KursoProgress>
  /** Preparação progress, by subject id. Optional: older copies lack it. */
  prep?: Record<string, PrepProgress>
  /** Part 2 of the career test: languages, skills, experience, how and where they want to work. */
  strengths: Strengths
  plan: Plan | null
  /** The days (local, "2026-11-24") with at least one useful action: the streak. Unique, newest last, at most MAX_DAYS. Optional: older copies lack it. */
  activity?: string[]
  /** The challenge of the day, by date: what was picked and whether it was right. At most MAX_DAYS days. */
  daily?: Record<string, DailyAnswer>
  /** The modality of the daily challenge the person plays on the home (ADR 0033). */
  challengeModality?: Modality
  /**
   * The points the server gave for each ranked daily challenge, by "day:modality" (the server's word,
   * kept here so the XP adds them without asking). At most MAX_DAYS days of every modality.
   */
  ranked?: Record<string, number>
  /** The ids of the feed cards the person hid ("Não me interessa"), at most MAX_DISMISSED. */
  dismissed?: string[]
  /** When Novidades on the home were last seen (ISO), so the newest are marked "Novo". */
  newsSeenAt?: string | null
  /**
   * The psychotechnical and access-exam questions answered wrong, by key, and when each comes back (1, 3 and
   * 7 days, domain/spacedReview.ts). Only which question, never the answer given. Optional: older copies lack it.
   */
  reviews?: Reviews
  /** The Kayé Plus features the person already tried once for free (lib/plan.ts). */
  plusTrials?: Partial<Record<PlusFeature, true>>
}

export type DailyAnswer = { picked: number; correct: boolean }

export const EMPTY_CV: CvData = {
  name: '',
  headline: '',
  contact: '',
  links: [],
  summary: '',
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  skills: [],
  languages: [],
}

const INITIAL: UserData = {
  version: 1,
  profile: null,
  discovery: null,
  interestAreas: null,
  answers: {},
  choices: {},
  assessmentCompletedAt: null,
  skills: {},
  savedCareers: [],
  savedAcademies: [],
  savedCompanies: [],
  remindedDeadlines: [],
  visitedCareers: [],
  targetCareer: null,
  cvs: [],
  activeCvId: null,
  publicPage: null,
  compare: [],
  history: [],
  searches: [],
  photo: null,
  cover: null,
  notificationsSeenAt: null,
  psychotech: [],
  accessExams: [],
  interviews: [],
  simulations: [],
  subscriptions: null,
  kursos: {},
  strengths: EMPTY_STRENGTHS,
  plan: null,
}

export const MAX_COMPARE = 3
export const MAX_HISTORY = 100
export const MAX_SEARCHES = 6
const MAX_PSYCHOTECH = 30
const MAX_INTERVIEWS = 30
const MAX_CV_REVIEWS = 10
const MAX_ACCESS_EXAMS = 60
const MAX_DAYS = 60
const MAX_DISMISSED = 200
const KEY = 'kaye.user.v1'
const listeners = new Set<() => void>()
let state: UserData = load()

/** What devices saved when a person had a single CV. */
type LegacyCv = { cv?: Partial<CvData>; cvBasedOn?: string | null }

/** A device with the old single CV gets it as the first of the list, with the layout it had. */
function migrateCvs({ cv, cvBasedOn = null }: LegacyCv): CvDocument[] {
  const content = { ...EMPTY_CV, ...cv }
  if (!cvBasedOn && JSON.stringify(content) === JSON.stringify(EMPTY_CV)) return []
  const template = CV_EXAMPLES.find((example) => example.id === cvBasedOn)?.template ?? 'classico'
  return [{ id: newId(), title: '', cv: content, template, style: {}, basedOn: cvBasedOn }]
}

/** A function declaration, not a const: load() runs at import time, above this line. */
function withAllFields(document: CvDocument): CvDocument {
  return { ...document, cv: { ...EMPTY_CV, ...document.cv } }
}

function load(): UserData {
  try {
    const raw = localStorage.getItem(KEY)
    return fromSaved(raw ? (JSON.parse(raw) as Partial<UserData> & LegacyCv) : null)
  } catch {
    // Blocked storage or a corrupted value: start fresh rather than break the app.
    return INITIAL
  }
}

/** Saved data (this device's, or the account's) with every field the app expects today. */
function fromSaved(saved: (Partial<UserData> & LegacyCv) | null): UserData {
  if (saved?.version !== 1) return INITIAL
  const { cv, cvBasedOn, ...rest } = saved
  // CVs saved before a field existed get it empty, so old data keeps working.
  const cvs = (saved.cvs ?? migrateCvs({ cv, cvBasedOn })).map(withAllFields)
  return {
    ...INITIAL,
    ...rest,
    cvs,
    activeCvId: saved.activeCvId ?? cvs[0]?.id ?? null,
    strengths: withAllStrengths(saved.strengths),
    // Devices from before academies could be saved have none.
    savedAcademies: saved.savedAcademies ?? [],
    savedCompanies: saved.savedCompanies ?? [],
    // Devices from before "O meu plano" have none.
    plan: saved.plan ?? null,
    // Devices from before the work-day simulations have none.
    simulations: saved.simulations ?? [],
  }
}

function update(change: (current: UserData) => UserData) {
  state = change(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Not critical: progress just won't survive a reload.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getUser(): UserData {
  return state
}

export function useUser(): UserData {
  return useSyncExternalStore(subscribe, getUser)
}

/** Calls `listener` after every change (the account sync sends them to the server). */
export const subscribeUser = subscribe

/** What goes to the account: everything except the photo and the cover, which never leave the device. */
export function toAccount(user: UserData): Omit<UserData, 'photo' | 'cover'> {
  const { photo: _photo, cover: _cover, ...rest } = user
  return rest
}

/**
 * The account's copy replaces this device's (after a merge or another device's write). The photo and
 * the cover stay; the lists the app caps are cut to their size, since a merge joins two of them.
 */
export function replaceUser(data: Partial<UserData>) {
  // A copy from another version of the app is not understood: this device keeps its own.
  if (data.version !== 1) return
  update((current) => {
    const next = fromSaved(data)
    return {
      ...next,
      photo: current.photo,
      cover: current.cover,
      compare: next.compare.slice(0, MAX_COMPARE),
      history: next.history.slice(0, MAX_HISTORY),
      searches: next.searches.slice(0, MAX_SEARCHES),
      psychotech: next.psychotech.slice(0, MAX_PSYCHOTECH),
      accessExams: next.accessExams.slice(0, MAX_ACCESS_EXAMS),
      interviews: next.interviews.slice(0, MAX_INTERVIEWS),
      cvReviews: next.cvReviews?.slice(0, MAX_CV_REVIEWS),
      simulations: next.simulations.slice(0, MAX_SIMULATIONS),
      activity: capDays(next.activity),
      daily: capDaily(next.daily),
      ranked: capRanked(next.ranked),
      dismissed: next.dismissed?.slice(-MAX_DISMISSED),
    }
  })
}

/** The newest MAX_DAYS days, oldest first (a merge of two devices joins two lists). */
function capDays(days: string[] = []): string[] {
  return [...new Set(days)].toSorted().slice(-MAX_DAYS)
}

function capDaily(daily: Record<string, DailyAnswer> = {}): Record<string, DailyAnswer> {
  return Object.fromEntries(
    Object.entries(daily)
      .toSorted(([a], [b]) => a.localeCompare(b))
      .slice(-MAX_DAYS),
  )
}

function capRanked(ranked: Record<string, number> = {}): Record<string, number> {
  return Object.fromEntries(
    Object.entries(ranked)
      .toSorted(([a], [b]) => a.localeCompare(b))
      .slice(-MAX_DAYS * MODALITIES.length),
  )
}

/** The user with today counted as a day of activity (idempotent). */
function withActivity(user: UserData): UserData {
  const today = todayIso()
  return user.activity?.includes(today)
    ? user
    : { ...user, activity: capDays([...(user.activity ?? []), today]) }
}

/** The user with one subject of the Preparação changed. */
function withPrep(
  user: UserData,
  subject: string,
  change: (progress: PrepProgress) => PrepProgress,
): UserData {
  return { ...user, prep: { ...user.prep, [subject]: change({ ...EMPTY_PREP, ...user.prep?.[subject] }) } }
}

/** Reloads from storage (tests, and after "apagar os meus dados"). */
export function reloadUser() {
  state = load()
  listeners.forEach((listener) => listener())
}

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item]

/** The user with one more step in their history (removals and repeats are not steps). */
function logged(user: UserData, type: HistoryEvent['type'], ref?: string): UserData {
  const event: HistoryEvent = { type, at: new Date().toISOString(), ...(ref ? { ref } : {}) }
  return { ...user, history: [event, ...user.history].slice(0, MAX_HISTORY) }
}

/** The CV open in the editor. */
export function activeCv(user: UserData): CvDocument | null {
  return user.cvs.find((document) => document.id === user.activeCvId) ?? user.cvs[0] ?? null
}

/** A change to the open CV. */
function updateActive(change: (document: CvDocument) => CvDocument) {
  update((user) => {
    const active = activeCv(user)
    return {
      ...user,
      cvs: user.cvs.map((document) => (document === active ? change(document) : document)),
    }
  })
}

function blankCv(user: UserData): CvDocument {
  return {
    id: newId(),
    title: '',
    cv: { ...EMPTY_CV, name: user.profile?.name ?? '' },
    template: 'classico',
    style: {},
    basedOn: null,
  }
}

/** A change to the card of one CV. */
function updateCard(id: string, change: (card: CvCard) => CvCard) {
  update((user) => ({
    ...user,
    cvs: user.cvs.map((document) =>
      document.id === id ? { ...document, card: change(document.card ?? {}) } : document,
    ),
  }))
}

/** A change to the progress in one Kurso. */
function updateKurso(course: string, change: (progress: KursoProgress) => KursoProgress) {
  update((user) => ({
    ...user,
    kursos: { ...user.kursos, [course]: change(user.kursos[course] ?? EMPTY_KURSO) },
  }))
}

function withEducation(document: CvDocument, entry: Omit<CvEntry, 'id'>): CvDocument {
  return {
    ...document,
    cv: { ...document.cv, education: [{ id: newId(), ...entry }, ...document.cv.education] },
  }
}

function withNewCv(user: UserData, document: CvDocument): UserData {
  return { ...user, cvs: [document, ...user.cvs], activeCvId: document.id }
}

export const userActions = {
  /** The notifications were opened: what is dated until today stops being new. */
  seeNotifications: () => update((user) => ({ ...user, notificationsSeenAt: new Date().toISOString() })),

  saveProfile: (profile: Profile) =>
    update((user) => logged({ ...user, profile }, user.profile ? 'profileEdit' : 'profile')),

  /** The end of the first visit: the account, what the guide learned and the careers the person liked. */
  completeOnboarding: (profile: Profile, discovery: Discovery, liked: string[]) =>
    update((user) =>
      logged(
        {
          ...user,
          profile,
          discovery,
          interestAreas: discovery.areas,
          savedCareers: [...new Set([...user.savedCareers, ...liked])],
          subscriptions: user.subscriptions ?? { areas: discovery.areas, kinds: [...NEWS_KINDS] },
        },
        'profile',
      ),
    ),

  /** The areas the lists show by default (the entry screen, Definições); [] skips the question. */
  setInterestAreas: (interestAreas: MarketArea[]) => update((user) => ({ ...user, interestAreas })),

  /** The topics the person follows on Novidades (in the app only, until there is a server). */
  subscribe: (subscriptions: Subscriptions) => update((user) => ({ ...user, subscriptions })),

  answer: (questionId: string, value: Likert) =>
    update((user) => withActivity({ ...user, answers: { ...user.answers, [questionId]: value } })),

  /** The card picked in a situation question. */
  choose: (questionId: string, dimension: RiasecKey) =>
    update((user) => withActivity({ ...user, choices: { ...user.choices, [questionId]: dimension } })),

  completeAssessment: () =>
    update((user) => logged({ ...user, assessmentCompletedAt: new Date().toISOString() }, 'test')),

  restartAssessment: () =>
    update((user) => ({ ...user, answers: {}, choices: {}, assessmentCompletedAt: null })),

  /** An answer in part 2; with `step`, that step counts as done (answered or skipped). */
  saveStrengths: (change: Partial<Strengths>, step?: StrengthStep) =>
    update((user) => {
      const next = { ...user.strengths, ...change }
      const done = step && !next.done.includes(step) ? [...next.done, step] : next.done
      return { ...user, strengths: { ...next, done } }
    }),

  /** "Apagar as valências": part 2 only; the skills marked there stay, they belong to the fit too. */
  clearStrengths: () => update((user) => ({ ...user, strengths: EMPTY_STRENGTHS })),

  setSkill: (skillId: string, level: SkillLevel | null) =>
    update((user) => {
      const skills = { ...user.skills }
      if (level) skills[skillId] = level
      else delete skills[skillId]
      return { ...user, skills }
    }),

  toggleSaved: (slug: string) =>
    update((user) => {
      const next = { ...user, savedCareers: toggle(user.savedCareers, slug) }
      return user.savedCareers.includes(slug) ? next : withActivity(logged(next, 'saved', slug))
    }),

  toggleSavedAcademy: (id: string) =>
    update((user) => {
      const next = { ...user, savedAcademies: toggle(user.savedAcademies, id) }
      return user.savedAcademies.includes(id) ? next : withActivity(next)
    }),

  toggleSavedCompany: (id: string) =>
    update((user) => {
      const next = { ...user, savedCompanies: toggle(user.savedCompanies, id) }
      return user.savedCompanies.includes(id) ? next : withActivity(next)
    }),

  toggleReminder: (id: string) =>
    update((user) => ({ ...user, remindedDeadlines: toggle(user.remindedDeadlines, id) })),

  visitCareer: (slug: string) =>
    update((user) =>
      user.visitedCareers.includes(slug)
        ? user
        : withActivity(logged({ ...user, visitedCareers: [...user.visitedCareers, slug] }, 'visit', slug)),
    ),

  setTarget: (slug: string | null) =>
    update((user) =>
      slug ? logged({ ...user, targetCareer: slug }, 'target', slug) : { ...user, targetCareer: null },
    ),

  /** The editor always has a CV to work on. */
  ensureCv: () => update((user) => (user.cvs.length > 0 ? user : withNewCv(user, blankCv(user)))),

  createCv: () => update((user) => withNewCv(user, blankCv(user))),

  /** Same content, model and style, as a CV of its own. */
  duplicateCv: (id: string, title: string) =>
    update((user) => {
      const source = user.cvs.find((document) => document.id === id)
      return source ? withNewCv(user, { ...source, id: newId(), title }) : user
    }),

  renameCv: (id: string, title: string) =>
    update((user) => ({
      ...user,
      cvs: user.cvs.map((document) => (document.id === id ? { ...document, title } : document)),
    })),

  deleteCv: (id: string) =>
    update((user) => {
      const cvs = user.cvs.filter((document) => document.id !== id)
      return { ...user, cvs, activeCvId: user.activeCvId === id ? (cvs[0]?.id ?? null) : user.activeCvId }
    }),

  openCv: (id: string) => update((user) => ({ ...user, activeCvId: id })),

  updateCv: (cv: CvData) => updateActive((document) => ({ ...document, cv })),

  /** The guide started this CV from what the app knows: it is marked, so it never starts it twice. */
  autofillCv: (cv: CvData) => updateActive((document) => ({ ...document, cv, autofilled: true })),

  /** Order, columns and formats of the open CV; `{}` puts everything back as the model has it. */
  setCvArrangement: (arrangement: CvArrangement) =>
    updateActive((document) => ({ ...document, arrangement })),

  setCvTemplate: (template: CvTemplate) => updateActive((document) => ({ ...document, template })),

  setCvStyle: (change: Partial<CvStyle>) =>
    updateActive((document) => ({ ...document, style: { ...document.style, ...change } })),

  setCvTarget: (target: CvTarget) => updateActive((document) => ({ ...document, target })),

  setCvCardModel: (id: string, model: CardModel) => updateCard(id, (card) => ({ ...card, model })),

  setCvCardStyle: (id: string, style: Partial<CardStyle>) =>
    updateCard(id, (card) => ({ ...card, style: { ...card.style, ...style } })),

  setCvCardDetails: (id: string, details: NonNullable<CvCard['details']>) =>
    updateCard(id, (card) => ({ ...card, details: { ...card.details, ...details } })),

  /** Back to the CV's data, or to the CV's look. */
  resetCvCard: (id: string, part: 'details' | 'style') => updateCard(id, (card) => ({ ...card, [part]: {} })),

  setPublicPage: (publicPage: PublicPage | null) => update((user) => ({ ...user, publicPage })),

  /** "Repor modelo": back to the template's look; the content stays. */
  resetCvStyle: () => updateActive((document) => ({ ...document, style: {} })),

  /** A new CV with the structure of a model, never its data (docs/arquitetura.md, 5.5). */
  startCvFrom: (example: CvExample) =>
    update((user) =>
      logged(
        withNewCv(user, {
          ...blankCv(user),
          title: example.cv.headline,
          template: example.template,
          basedOn: example.id,
          cv: {
            ...EMPTY_CV,
            name: user.profile?.name ?? '',
            experience: example.cv.experience.map(newEntry),
            education: example.cv.education.map(newEntry),
            projects: example.cv.projects.map(newEntry),
            certifications: example.cv.certifications.map(newEntry),
          },
        }),
        'cv',
        example.id,
      ),
    ),

  toggleCompare: (programId: string) =>
    update((user) => {
      if (user.compare.includes(programId)) return { ...user, compare: toggle(user.compare, programId) }
      return user.compare.length >= MAX_COMPARE
        ? user
        : logged({ ...user, compare: [...user.compare, programId] }, 'compare', programId)
    }),

  /** Keeps a search the person used; the same words again move to the top, whatever their case. */
  addSearch: (query: string) =>
    update((user) => {
      const search = query.trim().replace(/\s+/g, ' ')
      if (!search) return user
      const others = user.searches.filter((entry) => entry.toLowerCase() !== search.toLowerCase())
      return { ...user, searches: [search, ...others].slice(0, MAX_SEARCHES) }
    }),

  addPsychotech: (result: PsychotechResult) =>
    update((user) =>
      withActivity({ ...user, psychotech: [result, ...user.psychotech].slice(0, MAX_PSYCHOTECH) }),
    ),

  addAccessExam: (result: AccessExamResult) =>
    update((user) =>
      withActivity({ ...user, accessExams: [result, ...user.accessExams].slice(0, MAX_ACCESS_EXAMS) }),
    ),

  /** The answers of a finished session move each question in the spaced review (`key`: domain/spacedReview.ts). */
  reviewAnswers: (answers: { key: string; correct: boolean }[]) =>
    update((user) => {
      const today = todayIso()
      const reviews = answers.reduce(
        (current, { key, correct }) => afterAnswer(current, key, correct, today),
        user.reviews ?? {},
      )
      return reviews === user.reviews ? user : { ...user, reviews }
    }),

  /** "Gostei / não gostei" after a simulation; answering again replaces the earlier answer. */
  rateSimulation: (result: SimulationResult) =>
    update((user) => withActivity({ ...user, simulations: withResult(user.simulations, result) })),

  addCvReview: (result: CvReviewResult) =>
    update((user) =>
      withActivity({ ...user, cvReviews: [result, ...(user.cvReviews ?? [])].slice(0, MAX_CV_REVIEWS) }),
    ),

  addInterview: (result: InterviewResult) =>
    update((user) =>
      withActivity({ ...user, interviews: [result, ...user.interviews].slice(0, MAX_INTERVIEWS) }),
    ),

  /** "Concluir e seguir": the step is done, with its grade when it is a unit review. */
  completeKursoStep: (course: string, step: string, score?: { unit: string; value: number }) => {
    updateKurso(course, (progress) => ({
      ...progress,
      done: progress.done.includes(step) ? progress.done : [...progress.done, step],
      scores: score ? { ...progress.scores, [score.unit]: score.value } : progress.scores,
      // A unit's review is its last step: finishing it finishes the topic, and the day counts.
      ...(score ? { doneOn: withCompletion(progress.doneOn, score.unit, todayIso()) } : {}),
    }))
    update(withActivity)
  },

  /** Topics finished on the account (maybe on another device) join this device's list. */
  mergeKursoCompletions: (done: { course: string; topic: string; completedOn: string }[]) => {
    for (const entry of done)
      updateKurso(entry.course, (progress) => {
        const doneOn = withCompletion(progress.doneOn, entry.topic, entry.completedOn)
        return doneOn.length === (progress.doneOn?.length ?? 0) ? progress : { ...progress, doneOn }
      })
  },

  /** A topic of the Preparação finished with the grade of its review (the best grade stays). */
  completePrepTopic: (subject: string, topic: string, score: number) =>
    update((user) =>
      withActivity(
        withPrep(user, subject, (progress) => ({
          ...progress,
          scores: { ...progress.scores, [topic]: Math.max(score, progress.scores[topic] ?? 0) },
          doneOn: withCompletion(progress.doneOn, topic, todayIso()),
        })),
      ),
    ),

  /** Topics of the Preparação finished on the account (maybe on another device) join this device's. */
  mergePrepCompletions: (
    done: { subject: string; topic: string; completedOn: string; score: number | null }[],
  ) =>
    update((user) =>
      done.reduce(
        (next, entry) =>
          withPrep(next, entry.subject, (progress) => ({
            ...progress,
            scores:
              entry.score === null || (progress.scores[entry.topic] ?? -1) >= entry.score
                ? progress.scores
                : { ...progress.scores, [entry.topic]: entry.score },
            doneOn: withCompletion(progress.doneOn, entry.topic, entry.completedOn),
          })),
        user,
      ),
    ),

  /** The round of 3 minutes is done: today counts in the streak. */
  finishPrepRound: (subject: string) =>
    update((user) =>
      withActivity(
        withPrep(user, subject, (progress) => ({
          ...progress,
          rounds: progress.rounds.includes(todayIso())
            ? progress.rounds
            : capDays([...progress.rounds, todayIso()]),
        })),
      ),
    ),

  openKursoStep: (course: string, step: string) =>
    updateKurso(course, (progress) =>
      progress.position === step ? progress : { ...progress, position: step },
    ),

  addKursoTime: (course: string, seconds: number) =>
    updateKurso(course, (progress) => ({ ...progress, seconds: progress.seconds + seconds })),

  addKursoExam: (course: string, attempt: KursoExamAttempt, certificate?: string) => {
    updateKurso(course, (progress) => ({
      ...progress,
      exam: [attempt, ...progress.exam].slice(0, 20),
      ...(certificate && !progress.completedAt ? { completedAt: attempt.at, certificate } : {}),
    }))
    update(withActivity)
  },

  /** "Adicionar ao CV": a suggestion in the education of the open CV (one is made if there is none). */
  addCvEducation: (entry: Omit<CvEntry, 'id'>) =>
    update((user) => {
      const base = user.cvs.length > 0 ? user : withNewCv(user, blankCv(user))
      const active = activeCv(base)
      return {
        ...base,
        cvs: base.cvs.map((document) => (document === active ? withEducation(document, entry) : document)),
      }
    }),

  /** A new plan, or another career or path: what was ticked starts again. */
  startPlan: (career: string, pathway: string) =>
    update((user) => ({
      ...user,
      plan: { career, pathway, done: [], startedAt: new Date().toISOString().slice(0, 10), reminders: true },
      targetCareer: career,
    })),

  /** Ticking a step keeps its day (`lastDoneAt`), which holds the weekly reminder back; unticking keeps it. */
  togglePlanStep: (id: string) =>
    update((user) => {
      if (!user.plan) return user
      const done = toggle(user.plan.done, id)
      const ticked = done.includes(id)
      const next = {
        ...user,
        plan: {
          ...user.plan,
          done,
          ...(ticked ? { lastDoneAt: new Date().toISOString().slice(0, 10) } : {}),
        },
      }
      // Ticking a step is doing something; unticking is not.
      return ticked ? withActivity(next) : next
    }),

  setPlanReminders: (on: boolean) =>
    update((user) => (user.plan ? { ...user, plan: { ...user.plan, reminders: on } } : user)),

  clearPlan: () => update((user) => ({ ...user, plan: null })),

  /** Counts today for the streak. Opening the home does not count: only doing something does. */
  recordActivity: () => update(withActivity),

  /** The answer to the challenge of `date`; the first answer stands (it is not a quiz to retry). */
  answerDaily: (date: string, picked: number, correct: boolean) =>
    update((user) =>
      user.daily?.[date]
        ? user
        : withActivity({ ...user, daily: capDaily({ ...user.daily, [date]: { picked, correct } }) }),
    ),

  chooseModality: (modality: Modality) => update((user) => ({ ...user, challengeModality: modality })),

  /** The points the server gave for a ranked challenge (or said it gave, on another device). */
  recordRanked: (modality: Modality, day: string, points: number) =>
    update((user) =>
      user.ranked?.[`${day}:${modality}`] === points
        ? user
        : withActivity({ ...user, ranked: capRanked({ ...user.ranked, [`${day}:${modality}`]: points }) }),
    ),

  /** "Não me interessa": the card never comes back to the feed. */
  dismiss: (id: string) =>
    update((user) =>
      user.dismissed?.includes(id)
        ? user
        : { ...user, dismissed: [...(user.dismissed ?? []), id].slice(-MAX_DISMISSED) },
    ),

  /** The news on the home were seen: what is dated until now stops being "Novo". */
  markNewsSeen: () => update((user) => ({ ...user, newsSeenAt: new Date().toISOString() })),

  /** The free try of a Plus feature was used. */
  spendPlusTrial: (feature: PlusFeature) =>
    update((user) =>
      user.plusTrials?.[feature] ? user : { ...user, plusTrials: { ...user.plusTrials, [feature]: true } },
    ),

  clearSearches: () => update((user) => ({ ...user, searches: [] })),

  setPhoto: (photo: string | null) => update((user) => ({ ...user, photo })),

  setCover: (cover: string | null) => update((user) => ({ ...user, cover })),

  /** "Apagar os meus dados": everything the app keeps about the person. */
  eraseAll: () => {
    // The public page lives on the server: without this, it would outlive the data that made it.
    if (state.publicPage)
      void deletePublicCard(state.publicPage.slug, state.publicPage.secret).catch(() => {})
    try {
      localStorage.removeItem(KEY)
    } catch {
      // Nothing stored, nothing to erase.
    }
    // The offline copies (code, photos seen): no personal data, but "erase everything" means everything.
    if (typeof caches !== 'undefined')
      void caches
        .keys()
        .then((names) => Promise.all(names.map((name) => caches.delete(name))))
        .catch(() => {})
    reloadUser()
  },
}
