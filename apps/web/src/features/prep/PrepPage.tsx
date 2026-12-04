import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../components/icons'
import { Card } from '../../components/ui/Card'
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
              return (
                <Card key={subject.id} as="article" className="relative flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid size-11 shrink-0 place-items-center rounded-2xl ${TONE_CLASS.blue}`}
                    >
                      <Icon name={subject.icon} className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-night">
                        <Link to={subjectHref(subject)} className="after:absolute after:inset-0">
                          {subject.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted">{subject.summary}</p>
                    </div>
                  </div>
                  <p className="text-sm text-night">
                    {t('prep.topicsCount', { count: topics.length })} ·{' '}
                    {t('prep.mastery', { value: percent(share) })}
                  </p>
                  <ProgressBar
                    value={share}
                    label={t('prep.mastery', { value: percent(share) })}
                    tone="gold"
                  />
                </Card>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
