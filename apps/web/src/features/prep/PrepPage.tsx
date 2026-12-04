import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../components/icons'
import { FormulaScene, PhysicsScene } from '../../components/StudyScenes'
import { PageHeader } from '../../components/ui/PageHeader'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { tracksWithContent, writtenTopics } from '../../data/prep'
import type { TrackId } from '../../data/prep/types'
import { mastery } from '../../domain/prep'
import { EMPTY_PREP, useUser } from '../../state/userStore'
import { percent, TONE_CLASS } from '../kursos/shared'
import { SloganCard } from './SloganCard'
import { subjectHref } from './shared'

const TRACK_ICON: Record<TrackId, IconName> = {
  engenharia: 'gear',
  direito: 'gavel',
  'economia-gestao': 'chart',
  trabalho: 'briefcase',
}

/** The drawn picture on top of each subject's card; a subject without one shows its icon on blue. */
const SUBJECT_SCENES: Partial<Record<string, typeof FormulaScene>> = {
  'matematica-engenharia': FormulaScene,
  'fisica-engenharia': PhysicsScene,
}

/** Preparação (/preparacao): the tracks that have content and their subjects (ADR 0033). */
export default function PrepPage() {
  const { t } = useTranslation()
  const { prep } = useUser()
  return (
    <div className="space-y-6">
      <PageHeader compact title={t('prep.title')} subtitle={t('prep.subtitle')} />
      <SloganCard />
      {tracksWithContent().map(({ track, subjects }) => (
        <section key={track} aria-labelledby={`track-${track}`} className="space-y-3">
          <h2 id={`track-${track}`} className="flex items-center gap-2 text-lg font-semibold text-night">
            <Icon name={TRACK_ICON[track]} className="size-5 text-gold" />
            {t(`prep.track_${track}`)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {subjects.map((subject) => {
              const topics = writtenTopics(subject).map((topic) => topic.id)
              const share = mastery(topics, (prep?.[subject.id] ?? EMPTY_PREP).scores)
              const Scene = SUBJECT_SCENES[subject.id]
              return (
                <article
                  key={subject.id}
                  className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card"
                >
                  <div className="aspect-[2/1] shrink-0 overflow-hidden bg-ash-100">
                    {Scene ? (
                      <Scene className="transition-transform duration-500 motion-safe:group-hover:scale-105" />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="grid size-full place-items-center bg-blue text-white/30"
                      >
                        <Icon name={subject.icon} className="size-16" />
                      </div>
                    )}
                  </div>
                  <div className="relative flex flex-1 flex-col gap-3 p-5 pt-9 sm:p-6 sm:pt-9">
                    <span
                      aria-hidden="true"
                      className={`absolute -top-6 left-5 grid size-12 rotate-[-6deg] place-items-center rounded-2xl ring-4 ring-surface sm:left-6 ${TONE_CLASS.blue}`}
                    >
                      <Icon name={subject.icon} className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug font-extrabold text-night">
                        <Link to={subjectHref(subject)} className="after:absolute after:inset-0">
                          {subject.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted">{subject.summary}</p>
                    </div>
                    <div className="mt-auto space-y-2 pt-1">
                      <p className="flex items-center justify-between gap-2 text-sm text-night">
                        <span>{t('prep.topicsCount', { count: topics.length })}</span>
                        <span className="font-semibold">{t('prep.mastery', { value: percent(share) })}</span>
                      </p>
                      <ProgressBar
                        value={share}
                        label={t('prep.mastery', { value: percent(share) })}
                        tone="gold"
                      />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
