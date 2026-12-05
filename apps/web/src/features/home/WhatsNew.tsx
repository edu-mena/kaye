import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../../components/icons'
import { PhotoImg } from '../../components/PhotoImg'
import { FormulaScene, LeagueScene, PhysicsScene, RoundScene } from '../../components/StudyScenes'
import { findSubject, writtenTopics } from '../../data/prep'
import { isMinor } from '../../domain/education'
import { todayIso } from '../../domain/scholarships'
import { useUser } from '../../state/userStore'
import { TEST_PHOTOS } from '../tests/testPhotos'

/** The day of these news, and the last day they show: two weeks later they are no longer new. */
export const WHATS_NEW_DATE = '2026-12-05'
export const WHATS_NEW_UNTIL = '2026-12-19'

type Item = {
  id: string
  to: string
  title: string
  body: string
  picture: ReactNode
  /** False when there is nothing to show yet (a subject with no written topic) or the person may not use it. */
  show: boolean
}

const topicCount = (id: string) => {
  const subject = findSubject(id)
  return subject ? writtenTopics(subject).length : 0
}

/**
 * "Novo no Kayé": what came out on the last release day, each with its picture and a link to try it. On the home of
 * who has a profile and on the landing page; it goes away on its own after WHATS_NEW_UNTIL. The ranking is for adults,
 * so a minor does not see it.
 */
export function WhatsNew({ className = '' }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const { profile } = useUser()
  if (todayIso() > WHATS_NEW_UNTIL) return null

  const minor = profile ? isMinor(profile.birthYear) : false
  const math = topicCount('matematica-engenharia')
  const physics = topicCount('fisica-engenharia')
  const items: Item[] = [
    {
      id: 'math',
      to: '/preparacao/matematica-engenharia',
      title: t('whatsNew.mathTitle'),
      body: t('whatsNew.mathBody', { count: math }),
      picture: <FormulaScene />,
      show: math > 0,
    },
    {
      id: 'physics',
      to: '/preparacao/fisica-engenharia',
      title: t('whatsNew.physicsTitle'),
      body: t('whatsNew.physicsBody', { count: physics }),
      picture: <PhysicsScene />,
      show: physics > 0,
    },
    {
      id: 'round',
      to: '/preparacao',
      title: t('whatsNew.roundTitle'),
      body: t('whatsNew.roundBody'),
      picture: <RoundScene />,
      show: true,
    },
    {
      id: 'exams',
      to: '/exames-de-acesso',
      title: t('whatsNew.examsTitle'),
      body: t('whatsNew.examsBody'),
      picture: <PhotoImg photo={TEST_PHOTOS.accessExams} sizes="18rem" className="size-full object-cover" />,
      show: true,
    },
    {
      id: 'ranking',
      to: '/ranking',
      title: t('whatsNew.rankingTitle'),
      body: t('whatsNew.rankingBody'),
      picture: <LeagueScene />,
      show: !minor,
    },
  ]
  const date = new Intl.DateTimeFormat(i18n.language, { day: 'numeric', month: 'long' }).format(
    new Date(`${WHATS_NEW_DATE}T12:00:00`),
  )

  return (
    <section aria-labelledby="whats-new" className={`min-w-0 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2
          id="whats-new"
          className="flex items-center gap-2 text-lg font-extrabold whitespace-nowrap text-night"
        >
          <span className="grid size-8 place-items-center rounded-full bg-gold text-night">
            <Icon name="star" className="size-4" />
          </span>
          {t('whatsNew.title')}
        </h2>
        <p className="text-sm font-light text-muted">{t('whatsNew.date', { date })}</p>
      </div>
      <ul className="flex snap-x snap-mandatory [scrollbar-width:thin] gap-3 overflow-x-auto pb-2">
        {items
          .filter((item) => item.show)
          .map((item) => (
            <li key={item.id} data-news={item.id} className="w-64 shrink-0 snap-start sm:w-72">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                <div className="aspect-[16/10] shrink-0 overflow-hidden bg-ash-100">{item.picture}</div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-semibold text-night">
                    <Link to={item.to} className="after:absolute after:inset-0">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm font-light text-copy">{item.body}</p>
                  <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold text-blue">
                    {t('whatsNew.try')}
                    <Icon
                      name="arrowRight"
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </article>
            </li>
          ))}
      </ul>
    </section>
  )
}
