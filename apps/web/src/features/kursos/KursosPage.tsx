import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../components/icons'
import { PhotoImg } from '../../components/PhotoImg'
import { EnglishScene } from '../../components/StudyScenes'
import { ButtonLink } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { ANNOUNCED, KURSOS } from '../../data/kursos'
import type { Course } from '../../data/kursos/types'
import { courseState } from '../../domain/kursos'
import { EMPTY_KURSO, useUser } from '../../state/userStore'
import { KURSO_GROUPS, KURSO_SHELF, type KursoGroup, shelfOf, type Tile, tilesFor } from './catalogue'
import { percent, TONE_CLASS, totalMinutes } from './shared'
import { TestBanner } from './TestBanner'

const GROUP_ICON: Record<KursoGroup, IconName> = {
  languages: 'globe',
  technology: 'code',
  business: 'briefcase',
}

/** Where each tile sits in the 6-column grid (2 on a tablet, 1 on a phone): no holes (catalogue.ts). */
const TILE: Record<Tile, string> = {
  full: 'sm:col-span-2 lg:col-span-6 sm:flex-row',
  half: 'lg:col-span-3',
  big: 'sm:col-span-2 lg:col-span-4 lg:row-span-2',
  wide: 'sm:col-span-2 lg:col-span-4 sm:flex-row',
  small: 'lg:col-span-2',
}

/** The picture's box: on top in a column card, beside the text in a row card. */
const PICTURE: Record<Tile, string> = {
  full: 'aspect-video sm:aspect-auto sm:w-2/5',
  half: 'aspect-video',
  big: 'aspect-video lg:aspect-auto lg:min-h-64 lg:flex-1',
  wide: 'aspect-video sm:aspect-auto sm:w-1/2',
  small: 'aspect-video',
}

const SIDE = new Set<Tile>(['full', 'wide'])

const SIZES: Record<Tile, string> = {
  full: '(min-width: 640px) 40vw, 100vw',
  half: '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw',
  big: '(min-width: 1024px) 55vw, 100vw',
  wide: '(min-width: 640px) 40vw, 100vw',
  small: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw',
}

function Picture({ course, sizes }: { course: Course; sizes: string }) {
  const { photo } = shelfOf(course.id)
  return photo ? (
    <PhotoImg photo={{ ...photo, alt: '' }} sizes={sizes} className="size-full object-cover" />
  ) : (
    <EnglishScene />
  )
}

/** The order of the courses inside an area: as written in KURSO_SHELF (the first one gets the big card). */
const SHELF_ORDER = Object.keys(KURSO_SHELF)
const shelfRank = (id: string) => {
  const at = SHELF_ORDER.indexOf(id)
  return at < 0 ? SHELF_ORDER.length : at
}

/** How far the person is in a course: 0 when never opened. */
function useShares() {
  const { kursos } = useUser()
  return (course: Course) => {
    const progress = kursos[course.id] ?? EMPTY_KURSO
    return progress.done.length > 0 ? courseState(course, progress.done).share : 0
  }
}

/** The Kursos catalogue (/kursos): the course in progress first, then the courses by area, then the ones to come. */
export default function KursosPage() {
  const { t } = useTranslation()
  const shareOf = useShares()
  const current = KURSOS.map((course) => ({ course, share: shareOf(course) }))
    .filter(({ share }) => share > 0 && share < 1)
    .toSorted((a, b) => b.share - a.share)[0]

  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <PageHeader compact title={t('kursos.title')} subtitle={t('kursos.subtitle')} />
        <div className="-mx-3 overflow-hidden lg:mx-0 lg:rounded-2xl">
          <TestBanner />
        </div>
      </div>

      {current && <ContinueCard course={current.course} share={current.share} />}

      {KURSO_GROUPS.map((group) => {
        const courses = KURSOS.filter((course) => shelfOf(course.id).group === group).toSorted(
          (a, b) => shelfRank(a.id) - shelfRank(b.id),
        )
        if (courses.length === 0) return null
        const tiles = tilesFor(courses.length)
        return (
          <section key={group} aria-labelledby={`kursos-${group}`} className="space-y-4">
            <h2 id={`kursos-${group}`} className="flex items-center gap-3 text-xl font-extrabold text-night">
              <span className="grid size-9 place-items-center rounded-full bg-blue text-white">
                <Icon name={GROUP_ICON[group]} className="size-4" />
              </span>
              {t(`kursos.group_${group}`)}
              <span className="text-sm font-light text-muted">
                {t('kursos.coursesCount', { count: courses.length })}
              </span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {courses.map((course, index) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  tile={tiles[index] ?? 'small'}
                  share={shareOf(course)}
                />
              ))}
            </div>
          </section>
        )
      })}

      {ANNOUNCED.length > 0 && (
        <section aria-labelledby="kursos-soon" className="space-y-3">
          <h2 id="kursos-soon" className="text-base font-semibold text-muted">
            {t('kursos.soon')}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ANNOUNCED.map((course) => (
              <li
                key={course.id}
                className="flex items-center gap-3 rounded-card border border-dashed border-ash-300 p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ash-100 text-muted">
                  <Icon name={course.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-night">{course.title}</span>
                  <span className="block text-sm font-light text-copy">{course.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

/** One course: its picture, the icon over the edge, the level, the title (the link), the size and the progress. */
function CourseCard({ course, tile, share }: { course: Course; tile: Tile; share: number }) {
  const { t } = useTranslation()
  const side = SIDE.has(tile)
  return (
    <article
      data-tile={tile}
      className={`group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift ${TILE[tile]}`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-ash-100 ${PICTURE[tile]}`}>
        <div className="size-full transition-transform duration-500 motion-safe:group-hover:scale-105">
          <Picture course={course} sizes={SIZES[tile]} />
        </div>
      </div>
      <div
        className={`relative flex flex-col p-5 ${tile === 'big' ? '' : 'flex-1'} ${side ? 'pt-9 sm:justify-center sm:pt-5' : 'pt-9'}`}
      >
        <span
          className={`absolute -top-6 left-5 grid size-12 place-items-center rounded-2xl ring-4 ring-surface ${TONE_CLASS[course.tone]} ${
            side ? 'sm:static sm:mb-4' : ''
          }`}
        >
          <Icon name={course.icon} className="size-6" />
        </span>
        <span className="self-start rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-night">
          {course.level}
        </span>
        <h3
          className={`mt-2 leading-snug font-extrabold text-night ${tile === 'big' ? 'text-2xl' : 'text-lg'}`}
        >
          <Link to={`/kursos/${course.id}`} className="after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>
        {(tile === 'big' || side) && <p className="mt-1 text-sm font-light text-copy">{course.subtitle}</p>}
        <p className="mt-2 text-sm font-light text-muted">
          {t('kursos.unitsCount', { count: course.units.length })} ·{' '}
          {t('kursos.minutes', { count: totalMinutes(course) })}
        </p>
        {share > 0 && (
          <div className="mt-auto pt-4">
            <ProgressBar value={share} label={t('kursos.progress', { value: percent(share) })} />
            <p className="mt-1 text-xs text-muted">{t('kursos.progress', { value: percent(share) })}</p>
          </div>
        )}
      </div>
    </article>
  )
}

/** The course the person is furthest in and has not finished: a dark card on top, with its picture and "Continuar". */
function ContinueCard({ course, share }: { course: Course; share: number }) {
  const { t } = useTranslation()
  return (
    <section
      aria-labelledby="kursos-continue"
      data-continue={course.id}
      className="flex flex-col overflow-hidden rounded-card bg-coal text-white shadow-lift sm:flex-row-reverse"
    >
      <div className="aspect-video shrink-0 overflow-hidden sm:aspect-auto sm:w-2/5">
        <Picture course={course} sizes="(min-width: 640px) 40vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 p-6 sm:p-8">
        <p id="kursos-continue" className="text-sm font-semibold text-gold">
          {t('kursos.continueTitle')}
        </p>
        <h2 className="text-2xl leading-tight font-extrabold sm:text-3xl">{course.title}</h2>
        <div className="max-w-sm">
          <ProgressBar
            value={share}
            tone="gold"
            track="bg-white/15"
            label={t('kursos.progress', { value: percent(share) })}
          />
          <p className="mt-1 text-xs text-white/80">{t('kursos.progress', { value: percent(share) })}</p>
        </div>
        <ButtonLink to={`/kursos/${course.id}`} variant="onDark" className="mt-2 self-start">
          {t('kursos.continue')}
          <Icon name="arrowRight" className="size-4" />
        </ButtonLink>
      </div>
    </section>
  )
}
