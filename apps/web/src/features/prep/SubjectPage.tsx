import { useTranslation } from 'react-i18next'
import { Link, Navigate } from 'react-router'
import { Icon } from '../../components/icons'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import { PageHeader } from '../../components/ui/PageHeader'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { visibleModules, writtenTopics } from '../../data/prep'
import { mastery, nextTopic } from '../../domain/prep'
import { todayIso } from '../../domain/scholarships'
import { Credits } from '../kursos/Credits'
import { percent } from '../kursos/shared'
import { SloganCard } from './SloganCard'
import { isPrepLocked, subjectHref, usePrepGate, useSubject } from './shared'
import { StudyHourQuestion } from './StudyHour'

/** A subject (/preparacao/:cadeira): the map of modules with the mastery of each, and its topics in order. */
export default function SubjectPage() {
  const { t } = useTranslation()
  const { subject, progress } = useSubject()
  const gate = usePrepGate()
  if (!subject) return <Navigate to="/preparacao" replace />

  const modules = visibleModules(subject)
  const next = nextTopic(
    writtenTopics(subject).map((topic) => topic.id),
    progress.scores,
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title={subject.title}
        subtitle={subject.summary}
        back={{ to: '/preparacao', label: t('prep.title') }}
      />
      <SloganCard
        round={{ to: `${subjectHref(subject)}/ronda`, done: progress.rounds.includes(todayIso()) }}
      />
      <StudyHourQuestion />
      {gate.limited && (
        <p className="flex items-center gap-2 text-sm text-muted">
          <Icon name="lock" className="size-4 shrink-0" />
          {gate.promotable ? t('prep.limitFree') : t('prep.limitMinor')}
        </p>
      )}

      <section aria-labelledby="mapa" className="space-y-4">
        <div>
          <h2 id="mapa" className="text-lg font-semibold text-night">
            {t('prep.map')}
          </h2>
          <p className="text-sm text-muted">{t('prep.mapBody')}</p>
        </div>
        {modules.map((module) => {
          const share = mastery(
            module.topics.map((topic) => topic.id),
            progress.scores,
          )
          const number = subject.modules.findIndex((entry) => entry.id === module.id) + 1
          return (
            <Card key={module.id} as="article" className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-muted">{t('prep.moduleN', { n: number })}</p>
                  <h3 className="font-semibold text-night">{module.title}</h3>
                </div>
                <p className="text-sm font-semibold text-night">{percent(share)}%</p>
              </div>
              <ProgressBar value={share} label={t('prep.mastery', { value: percent(share) })} tone="gold" />
              <ol className="space-y-1">
                {module.topics.map((topic) => {
                  const score = progress.scores[topic.id]
                  const locked = isPrepLocked(gate, topic.id, progress)
                  const body = (
                    <>
                      <Icon
                        name={score !== undefined ? 'check' : locked ? 'lock' : 'book'}
                        className={`size-4 shrink-0 ${score !== undefined ? 'text-success' : 'text-muted'}`}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block">{topic.title}</span>
                        <span className="block text-xs text-muted">{topic.summary}</span>
                      </span>
                      {score !== undefined ? (
                        <span className="text-xs text-muted">{percent(score)}%</span>
                      ) : locked ? (
                        <Chip>{t('kursos.topicLockedChip')}</Chip>
                      ) : (
                        topic.id === next && <Chip tone="gold">{t('prep.next')}</Chip>
                      )}
                    </>
                  )
                  return (
                    <li key={topic.id}>
                      {locked ? (
                        <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-night opacity-70">
                          {body}
                        </div>
                      ) : (
                        <Link
                          to={`${subjectHref(subject)}/${topic.id}`}
                          className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-night hover:bg-ash-100"
                        >
                          {body}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ol>
              {module.topics.some((topic) => isPrepLocked(gate, topic.id, progress)) && (
                <p className="text-sm text-muted">
                  {gate.promotable ? t('kursos.topicLocked') : t('kursos.topicLockedMinor')}
                </p>
              )}
            </Card>
          )
        })}
      </section>

      <Credits credits={subject.credits} title={t('prep.credits')} body={t('prep.creditsBody')} />
    </div>
  )
}
