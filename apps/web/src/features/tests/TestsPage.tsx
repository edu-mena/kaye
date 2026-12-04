import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, type IconName } from '../../components/icons'
import { PhotoImg } from '../../components/PhotoImg'
import { FormulaScene, InterviewScene, PuzzleScene } from '../../components/StudyScenes'
import { ButtonLink } from '../../components/ui/Button'
import { Chip } from '../../components/ui/Chip'
import { PageHeader } from '../../components/ui/PageHeader'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { KURSOS } from '../../data/kursos'
import type { Photo } from '../../data/types'
import type { CourseTone } from '../../data/kursos/types'
import { QUESTION_COUNT, READY_SUBJECTS } from '../../domain/accessExams'
import { AREA_COUNT, GENERAL_COUNT, INTERVIEWS_PER_DAY } from '../../domain/interviews'
import { EXAM_PASS, EXAM_SIZE } from '../../domain/kursos'
import { tracksWithContent } from '../../data/prep'
import { MODALITIES } from '../../data/ranking'
import { FULL_QUESTIONS, FULL_SECONDS, LEVELS, overall, SKILLS } from '../../domain/psychotech'
import { useUser } from '../../state/userStore'
import { useTestProgress } from '../../state/useTestProgress'
import { percent, TONE_CLASS } from '../kursos/shared'
import { TEST_PHOTOS } from './testPhotos'

/** The bento grid of the page: where each card sits, by its place in the list (see LAYOUT). */
type Layout = 'hero' | 'card' | 'wide' | 'banner'

/** What the card shows on top: a photo, or a drawn picture where a photo would be vague (StudyScenes). */
type Visual = { photo: Photo; scene?: never } | { scene: ReactNode; photo?: never }

type TestCardProps = Visual & {
  icon: IconName
  tone: CourseTone
  title: string
  body: string
  facts: string[]
  /** What the person already did here, when there is something. */
  status?: ReactNode
  action: { to: string; label: string }
  /** The tutorial points at this card (components/Tour.tsx). */
  tour?: string
  /** The career test, not done yet: "Começa por aqui" above the title. */
  featured?: boolean
}

/**
 * Eight cards on three columns (two on a tablet, one on a phone): the first is the big card, then
 * five cards with the picture on top, one wide card with the picture at the side and, last, a band
 * across the page. Each row fills up, so the grid has no holes.
 */
const LAYOUT: Layout[] = ['hero', 'card', 'card', 'card', 'card', 'card', 'wide', 'banner']

const ARTICLE: Record<Layout, string> = {
  hero: 'min-h-[22rem] bg-coal text-white shadow-lift sm:col-span-2 sm:min-h-[24rem]',
  card: 'border border-line bg-surface shadow-card',
  wide: 'border border-line bg-surface shadow-card lg:col-span-2 lg:flex-row',
  banner: 'border border-line bg-surface shadow-card sm:col-span-2 sm:flex-row lg:col-span-3',
}

const PHOTO_BOX: Record<Exclude<Layout, 'hero'>, string> = {
  card: 'aspect-video',
  wide: 'aspect-video lg:aspect-auto lg:w-1/2',
  banner: 'aspect-video sm:aspect-auto sm:w-2/5',
}

/** A drawn picture in the big card: on top on a phone, beside the text from a tablet up. */
const SIDE_BOX = 'aspect-video sm:aspect-auto sm:w-1/2'

/** Below the photo, the icon sits on its edge; next to the photo (wide and band, on larger screens), above the title. */
const BADGE: Record<Exclude<Layout, 'hero'>, string> = {
  card: 'absolute -top-6 left-5 ring-4 ring-surface sm:left-6',
  wide: 'absolute -top-6 left-5 ring-4 ring-surface sm:left-6 lg:static lg:mb-4',
  banner: 'absolute -top-6 left-5 ring-4 ring-surface sm:static sm:mb-4',
}

const CONTENT: Record<Layout, string> = {
  hero: 'justify-end sm:max-w-md',
  card: 'pt-9 sm:pt-9',
  wide: 'pt-9 sm:pt-9 lg:pt-6',
  banner: 'pt-9 sm:pt-6',
}

const SIZES: Record<Layout, string> = {
  hero: '(min-width: 640px) 66vw, 100vw',
  card: '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw',
  wide: '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw',
  banner: '(min-width: 640px) 40vw, 100vw',
}

/**
 * One test: a photo that says what it is at a glance, its icon on a block of colour, what it is,
 * real facts from the code and the next step.
 */
function TestCard({
  layout,
  icon,
  tone,
  photo,
  scene,
  title,
  body,
  facts,
  status,
  action,
  tour,
  featured = false,
}: TestCardProps & { layout: Layout }) {
  const { t } = useTranslation()
  const hero = layout === 'hero'
  const badge = (
    <span
      aria-hidden="true"
      className={`grid size-12 shrink-0 rotate-[-6deg] place-items-center rounded-2xl ${TONE_CLASS[tone]} ${
        hero ? '' : BADGE[layout]
      }`}
    >
      <Icon name={icon} className="size-6" />
    </span>
  )
  const image = photo ? (
    <PhotoImg
      photo={photo}
      sizes={SIZES[layout]}
      priority={hero}
      className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
    />
  ) : (
    scene
  )
  // The big card covers itself with a photo; a drawn picture sits beside the text instead.
  const cover = hero && photo !== undefined

  return (
    <article
      data-tour={tour}
      data-layout={layout}
      className={`group relative flex h-full flex-col overflow-hidden rounded-card ${ARTICLE[layout]} ${
        hero && !cover ? 'sm:flex-row-reverse' : ''
      }`}
    >
      {cover ? (
        <div className="absolute inset-0" aria-hidden="true">
          {image}
          <div className="absolute inset-0 bg-linear-to-t from-coal via-coal/75 to-coal/10 sm:bg-linear-to-r sm:from-coal/95 sm:via-coal/70 sm:to-coal/5" />
        </div>
      ) : (
        <div
          className={`relative shrink-0 overflow-hidden bg-ash-100 ${hero ? SIDE_BOX : PHOTO_BOX[layout]}`}
        >
          {image}
        </div>
      )}
      <div className={`relative flex flex-1 flex-col items-start p-5 sm:p-6 ${CONTENT[layout]}`}>
        {hero ? (
          <div className="flex items-end gap-4">
            {badge}
            <div className="min-w-0">
              {featured && (
                <p className="mb-1 text-xs font-semibold tracking-wide text-gold uppercase">
                  {t('tests.featured')}
                </p>
              )}
              <h2 className="text-xl leading-snug font-extrabold text-white sm:text-2xl">{title}</h2>
            </div>
          </div>
        ) : (
          <>
            {badge}
            <h2 className="text-lg leading-snug font-extrabold text-night">{title}</h2>
          </>
        )}
        <p className={`mt-3 text-sm font-light ${hero ? 'text-white/85' : 'text-copy'}`}>{body}</p>
        {facts.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {facts.map((fact) => (
              <li key={fact}>
                <Chip tone={hero ? 'onDark' : 'neutral'}>{fact}</Chip>
              </li>
            ))}
          </ul>
        )}
        <div className={hero ? 'pt-5' : 'mt-auto pt-5'}>
          {status && <div className={`mb-4 text-sm ${hero ? 'text-white' : 'text-night'}`}>{status}</div>}
          <ButtonLink to={action.to} variant={hero ? 'onDark' : 'primary'}>
            {action.label}
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}

/** A line of state with a tick: "Feito", "Melhor resultado: 80%". */
function Done({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-semibold">
      <Icon name="check" className="size-4 shrink-0 text-success" />
      {children}
    </p>
  )
}

/** Testes (/testes): every test in the app, with where the person stands in each. */
export default function TestsPage() {
  const { t } = useTranslation()
  const { psychotech, interviews, kursos, accessExams, simulations } = useUser()
  const progress = useTestProgress()
  const { total, answered, stepsDone, stepsTotal } = progress

  const vocationalDone = progress.completed
  const part1 = vocationalDone ? (
    <Done>{t('tests.part1Done')}</Done>
  ) : answered > 0 && total > 0 ? (
    <>
      <p className="mb-1.5 text-xs font-light">{t('tests.answered', { done: answered, total })}</p>
      <ProgressBar value={answered / total} label={t('tests.answered', { done: answered, total })} />
    </>
  ) : undefined
  const part2 = progress.strengthsDone ? (
    <Done>{t('tests.part2Done')}</Done>
  ) : stepsDone > 0 || vocationalDone ? (
    <p className="mt-2 text-xs font-light">{t('tests.stepsDone', { done: stepsDone, total: stepsTotal })}</p>
  ) : undefined
  const vocationalStatus =
    part1 || part2 ? (
      <>
        {part1}
        {part2}
      </>
    ) : undefined

  const best = psychotech.length > 0 ? Math.max(...psychotech.map((entry) => overall(entry.scores))) : null
  const passed = KURSOS.filter((course) =>
    (kursos[course.id]?.exam ?? []).some((attempt) => attempt.score >= EXAM_PASS),
  ).length

  const vocational: TestCardProps = {
    icon: 'compass',
    tone: 'blue',
    photo: TEST_PHOTOS.vocational,
    title: t('tests.vocationalTitle'),
    body: t('tests.vocationalBody'),
    facts:
      total > 0
        ? [
            t('tests.questions', { count: total }),
            t('tests.steps', { count: stepsTotal }),
            t('tests.minutes', { count: progress.minutes1 + progress.minutes2 }),
          ]
        : [],
    status: vocationalStatus,
    action: !vocationalDone
      ? { to: '/teste', label: answered > 0 ? t('tests.continue') : t('tests.start') }
      : progress.strengthsDone
        ? { to: '/teste/resultado', label: t('tests.seeResult') }
        : { to: '/teste/valencias', label: t('tests.completeStrengths') },
    featured: !vocationalDone,
  }
  const others: TestCardProps[] = [
    {
      icon: 'brain',
      tone: 'gold',
      scene: <PuzzleScene />,
      title: t('tests.psychotechTitle'),
      body: t('tests.psychotechBody'),
      facts: [
        t('tests.questions', { count: FULL_QUESTIONS }),
        t('tests.minutes', { count: FULL_SECONDS / 60 }),
        t('tests.skills', { count: SKILLS.length }),
        t('tests.levels', { count: LEVELS.length }),
      ],
      status:
        best === null ? undefined : (
          <>
            <Done>{t('tests.best', { value: percent(best) })}</Done>
            <p className="mt-1 text-xs font-light opacity-80">
              {t('tests.sessions', { count: psychotech.length })}
            </p>
          </>
        ),
      action: { to: '/treino', label: best === null ? t('tests.start') : t('tests.trainAgain') },
      tour: 'psychotech',
    },
    {
      icon: 'pencil',
      tone: 'blue',
      photo: TEST_PHOTOS.accessExams,
      title: t('tests.accessTitle'),
      body: t('tests.accessBody'),
      facts: [
        t('tests.questions', { count: QUESTION_COUNT }),
        ...READY_SUBJECTS.map((subject) => t(`accessExams.subject_${subject}`)),
      ],
      status:
        accessExams.length === 0 ? undefined : (
          <Done>{t('tests.sessions', { count: accessExams.length })}</Done>
        ),
      action: {
        to: '/exames-de-acesso',
        label: accessExams.length === 0 ? t('tests.start') : t('tests.trainAgain'),
      },
    },
    {
      icon: 'target',
      tone: 'night',
      scene: <FormulaScene />,
      title: t('prep.title'),
      body: t('prep.testsBody'),
      facts: [
        t('prep.slogan'),
        ...tracksWithContent().flatMap((entry) => entry.subjects.map((subject) => subject.title)),
      ],
      action: { to: '/preparacao', label: t('prep.open') },
    },
    {
      icon: 'star',
      tone: 'gold',
      photo: TEST_PHOTOS.ranking,
      title: t('ranking.title'),
      body: t('ranking.testsBody'),
      facts: [
        t('ranking.questionsPerDay', { count: 5 }),
        t('ranking.modalityCount', { count: MODALITIES.length }),
        t('ranking.weekly'),
      ],
      action: { to: '/ranking', label: t('ranking.seeRanking') },
    },
    {
      icon: 'message',
      tone: 'coral',
      scene: <InterviewScene />,
      title: t('tests.interviewsTitle'),
      body: t('tests.interviewsBody'),
      facts: [
        t('tests.questions', { count: GENERAL_COUNT + AREA_COUNT }),
        t('tests.perDay', { count: INTERVIEWS_PER_DAY }),
      ],
      status:
        interviews.length === 0 ? undefined : <Done>{t('tests.sent', { count: interviews.length })}</Done>,
      action: { to: '/entrevistas', label: t('tests.train') },
      tour: 'interviews',
    },
    {
      icon: 'play',
      tone: 'blue',
      photo: TEST_PHOTOS.simulations,
      title: t('simulations.title'),
      body: t('simulations.tests'),
      facts: [t('simulations.minutes', { count: 8 })],
      status:
        simulations.length === 0 ? undefined : (
          <Done>{t('simulations.testsDone', { count: simulations.length })}</Done>
        ),
      action: {
        to: '/simulacoes',
        label: simulations.length === 0 ? t('tests.start') : t('simulations.otherDays'),
      },
    },
    {
      icon: 'award',
      tone: 'success',
      photo: TEST_PHOTOS.kursosExams,
      title: t('tests.examsTitle'),
      body: t('tests.examsBody'),
      facts: [
        t('tests.courses', { count: KURSOS.length }),
        t('tests.questions', { count: EXAM_SIZE }),
        t('tests.passMark', { value: percent(EXAM_PASS) }),
      ],
      status: passed === 0 ? undefined : <Done>{t('tests.passed', { count: passed })}</Done>,
      action: { to: '/kursos', label: t('tests.seeKursos') },
    },
  ]
  // Not done yet: the career test comes first, in the big photo card; done, it joins the others.
  const cards = vocationalDone
    ? [...others.slice(0, 1), vocational, ...others.slice(1)]
    : [vocational, ...others]

  return (
    <>
      <PageHeader compact title={t('nav.tests')} subtitle={t('tests.subtitle')} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <TestCard key={card.title} layout={LAYOUT[index] ?? 'card'} {...card} />
        ))}
      </div>
    </>
  )
}
