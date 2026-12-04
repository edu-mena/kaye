import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams } from 'react-router'
import { PageHeader } from '../../components/ui/PageHeader'
import { loadTopic, writtenTopics } from '../../data/prep'
import type { Unit } from '../../data/kursos/types'
import { reportPrepTopic } from '../../state/accountSync'
import { userActions } from '../../state/userStore'
import { BlockView } from '../kursos/Blocks'
import { Review } from '../kursos/Review'
import { useUnitContent } from '../kursos/shared'
import { isPrepLocked, subjectHref, usePrepGate, useSubject } from './shared'

/** One topic of a subject (/preparacao/:cadeira/:topico): the lesson of about 5 minutes and its graded review. */
export default function TopicPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { topico } = useParams()
  const { subject, progress } = useSubject()
  const gate = usePrepGate()
  const meta = subject && writtenTopics(subject).find((topic) => topic.id === topico)
  const unit = useMemo<Unit | undefined>(
    () =>
      subject && meta
        ? {
            id: meta.id,
            number: 0,
            title: meta.title,
            summary: meta.summary,
            load: () => loadTopic(subject, meta.id),
          }
        : undefined,
    [subject, meta],
  )
  const content = useUnitContent(unit)

  if (!subject) return <Navigate to="/preparacao" replace />
  // Not written, or today's topic is done and this one waits for tomorrow (a finished topic can be read again).
  if (!meta || isPrepLocked(gate, meta.id, progress)) return <Navigate to={subjectHref(subject)} replace />

  const finish = (score: number) => {
    userActions.completePrepTopic(subject.id, meta.id, score)
    void reportPrepTopic(subject.id, meta.id, score)
    void navigate(subjectHref(subject))
  }

  return (
    <article className="mx-auto max-w-3xl">
      <PageHeader
        title={meta.title}
        subtitle={meta.summary}
        back={{ to: subjectHref(subject), label: subject.title }}
      />
      {!content ? (
        <p className="text-muted">…</p>
      ) : (
        <>
          {content.lessons[0]?.blocks.map((block) => (
            <BlockView key={JSON.stringify(block)} block={block} lang="pt" />
          ))}
          <Review
            blocks={content.review}
            lang="pt"
            saved={progress.scores[meta.id]}
            onDone={finish}
            isLast={false}
            title={t('prep.topicReview')}
          />
        </>
      )}
    </article>
  )
}
