import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import { TextAreaField } from '../../components/ui/Field'
import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'
import { Segmented } from '../../components/ui/Segmented'
import {
  getCvDetail,
  getReview,
  listCvReviews,
  listReviews,
  sendCvReview,
  sendReview,
  type CvEntryText,
  type CvText,
  type ReviewInput,
} from '../../data/mentor'
import { ApiError } from '../../lib/api'
import { MyAds } from '../ads/MyAds'
import { MentorPosts } from './MentorPosts'
import { MentorSessions } from './MentorSessions'
import { MentorSimulations } from './MentorSimulations'
import { useIsMentor } from './useIsMentor'

/** The shortest and longest comment the server takes (InterviewReview, CvReview). */
const MIN_COMMENT = 20
const MAX_COMMENT = 2000
const SCORES = ['1', '2', '3', '4', '5'] as const

type Kind = 'interview' | 'cv' | 'simulation' | 'post' | 'session' | 'ad'

/** What the two queues share: who, which profession, when. */
type QueueItem = {
  id: string
  career: { name: string | null }
  area?: string
  sentAt: string
  firstName: string
  minor: boolean
  answered?: number
}

/**
 * "Revisões" (/mentor/revisoes), for the mentors the team linked (ADR 0030): the interview practices and the CVs of
 * their professions waiting for a review. Of each person the mentor sees the first name and what they wrote, nothing
 * else.
 */
export default function MentorReviewPage() {
  const { t } = useTranslation()
  const { isMentor, isPending, profile } = useIsMentor()
  const [kind, setKind] = useState<Kind>('interview')
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <>
      <PageHeader title={t('mentorReview.title')} subtitle={t('mentorReview.subtitle')} />
      {isPending ? null : !isMentor ? (
        <Card tone="gray" className="mt-6 flex items-start gap-3">
          <Icon name="lock" className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm font-light text-copy">{t('mentorReview.notMentor')}</p>
        </Card>
      ) : (
        <>
          {!openId && (
            <Segmented
              label={t('mentorReview.kind')}
              className="mt-6"
              value={kind}
              onChange={(value) => value && setKind(value)}
              options={[
                { value: 'interview', label: t('mentorReview.kindInterview') },
                { value: 'cv', label: t('mentorReview.kindCv') },
                { value: 'simulation', label: t('mentorReview.kindSimulation') },
                { value: 'post', label: t('mentorReview.kindPost') },
                { value: 'session', label: t('mentorReview.kindSession') },
                { value: 'ad', label: t('mentorReview.kindAd') },
              ]}
            />
          )}
          {kind === 'simulation' ? (
            <MentorSimulations careers={profile?.careers ?? []} />
          ) : kind === 'post' ? (
            <MentorPosts careers={profile?.careers ?? []} />
          ) : kind === 'session' ? (
            <MentorSessions careers={profile?.careers ?? []} />
          ) : kind === 'ad' ? (
            <MyAds by="mentor" careers={profile?.careers ?? []} />
          ) : openId ? (
            kind === 'cv' ? (
              <CvReview id={openId} onBack={() => setOpenId(null)} />
            ) : (
              <InterviewReview id={openId} onBack={() => setOpenId(null)} />
            )
          ) : (
            <Queue kind={kind} onOpen={setOpenId} />
          )}
        </>
      )}
    </>
  )
}

function Queue({ kind, onOpen }: { kind: Kind; onOpen: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const queue = useQuery<QueueItem[]>({
    queryKey: ['mentor', 'queue', kind],
    queryFn: kind === 'cv' ? listCvReviews : listReviews,
  })

  if (queue.isPending) return null
  if (queue.isError)
    return <p className="mt-6 text-sm font-normal text-coral">{t('mentorReview.loadFailed')}</p>
  if (queue.data.length === 0) {
    return (
      <Card tone="gray" className="mt-6 flex items-start gap-3">
        <Icon name="check" className="mt-0.5 size-5 shrink-0" />
        <p className="text-sm font-light text-copy">
          {t(kind === 'cv' ? 'mentorReview.emptyCv' : 'mentorReview.empty')}
        </p>
      </Card>
    )
  }
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {queue.data.map((item) => (
        <li key={item.id}>
          <Card className="flex h-full flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-night">{item.career.name ?? item.area}</h2>
              {item.minor && <Chip tone="gold">{t('mentorReview.minor')}</Chip>}
            </div>
            <p className="text-sm font-light text-copy">
              {kind === 'cv'
                ? t('mentorReview.fromCv', { name: item.firstName })
                : t('mentorReview.from', { name: item.firstName, count: item.answered })}
            </p>
            <p className="text-xs font-light text-muted">
              {new Date(item.sentAt).toLocaleDateString(i18n.language)}
            </p>
            <Button size="sm" className="mt-auto self-start" onClick={() => onOpen(item.id)}>
              {t('mentorReview.open')}
            </Button>
          </Card>
        </li>
      ))}
    </ul>
  )
}

/** The page of one waiting item: loading, gone (taken by someone else), or what to read and the form. */
function Detail<T extends QueueItem>({
  query,
  onBack,
  children,
}: {
  query: { isPending: boolean; isError: boolean; data: T | null | undefined }
  onBack: () => void
  children: (item: T) => ReactNode
}) {
  const { t } = useTranslation()
  if (query.isPending) return null
  if (!query.data || query.isError) {
    return (
      <div className="mt-6 space-y-4">
        <p className="text-sm font-normal text-coral">{t('mentorReview.gone')}</p>
        <Button variant="secondary" onClick={onBack}>
          {t('mentorReview.back')}
        </Button>
      </div>
    )
  }
  return <div className="mt-6 space-y-4">{children(query.data)}</div>
}

function InterviewReview({ id, onBack }: { id: string; onBack: () => void }) {
  const { t } = useTranslation()
  const detail = useQuery({ queryKey: ['mentor', 'detail', 'interview', id], queryFn: () => getReview(id) })

  return (
    <Detail query={detail} onBack={onBack}>
      {(interview) => (
        <>
          <Who
            item={interview}
            text={t('mentorReview.from', { name: interview.firstName, count: interview.answered })}
          />
          <Panel id="review-answers" icon="message" title={t('mentorReview.answers')}>
            <ol className="space-y-4">
              {interview.answers.map((answer) => (
                <li key={answer.question}>
                  <p className="text-sm font-semibold text-night">{answer.question}</p>
                  <p className="mt-1 text-sm font-light whitespace-pre-wrap text-copy">
                    {answer.answer || t('mentorReview.noAnswer')}
                  </p>
                  <p className="mt-1 text-xs font-light text-muted">
                    {t('mentorReview.seconds', { count: answer.seconds })}
                  </p>
                </li>
              ))}
            </ol>
          </Panel>
          <ReviewForm send={(input) => sendReview(id, input)} kind="interview" onBack={onBack} />
        </>
      )}
    </Detail>
  )
}

function CvReview({ id, onBack }: { id: string; onBack: () => void }) {
  const { t } = useTranslation()
  const detail = useQuery({ queryKey: ['mentor', 'detail', 'cv', id], queryFn: () => getCvDetail(id) })

  return (
    <Detail query={detail} onBack={onBack}>
      {(item) => (
        <>
          <Who item={item} text={t('mentorReview.fromCv', { name: item.firstName })} />
          <Panel id="review-cv" icon="document" title={t('mentorReview.theCv')}>
            <CvView cv={item.cv} />
          </Panel>
          <ReviewForm send={(input) => sendCvReview(id, input)} kind="cv" onBack={onBack} />
        </>
      )}
    </Detail>
  )
}

function Who({ item, text }: { item: QueueItem; text: string }) {
  const { t } = useTranslation()
  return (
    <Panel id="review-who" icon="user" title={item.career.name ?? item.area ?? ''}>
      <p className="text-sm font-light text-copy">{text}</p>
      {item.minor && <p className="mt-2 text-sm font-light text-copy">{t('mentorReview.minorNote')}</p>}
    </Panel>
  )
}

const CV_ENTRY_SECTIONS = ['experience', 'education', 'projects', 'certifications'] as const

/** The CV as plain text, section by section: what the mentor reviews, in the order a recruiter reads it. */
function CvView({ cv }: { cv: CvText }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4 text-sm font-light text-copy">
      {cv.headline && <p className="text-base font-semibold text-night">{cv.headline}</p>}
      {cv.summary && (
        <CvBlock title={t('mentorReview.cvSummary')}>
          {<p className="whitespace-pre-wrap">{cv.summary}</p>}
        </CvBlock>
      )}
      {CV_ENTRY_SECTIONS.map((section) =>
        cv[section].length > 0 ? (
          <CvBlock key={section} title={t(`mentorReview.cv_${section}`)}>
            <ul className="space-y-3">
              {cv[section].map((entry: CvEntryText) => (
                <li key={`${entry.title}|${entry.place}|${entry.period}`}>
                  <p className="font-normal text-night">
                    {[entry.title, entry.place].filter(Boolean).join(' · ')}
                  </p>
                  {entry.period && <p className="text-xs text-muted">{entry.period}</p>}
                  {entry.description && <p className="mt-1 whitespace-pre-wrap">{entry.description}</p>}
                </li>
              ))}
            </ul>
          </CvBlock>
        ) : null,
      )}
      {cv.skills.length > 0 && <CvBlock title={t('mentorReview.cv_skills')}>{cv.skills.join(', ')}</CvBlock>}
      {cv.languages.length > 0 && (
        <CvBlock title={t('mentorReview.cv_languages')}>{cv.languages.join(', ')}</CvBlock>
      )}
    </div>
  )
}

function CvBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-xs font-semibold tracking-wide text-muted uppercase">{title}</h3>
      <div className="mt-1">{children}</div>
    </section>
  )
}

/** The score and the comment, the same for an interview and a CV. */
function ReviewForm({
  send,
  kind,
  onBack,
}: {
  send: (input: ReviewInput) => Promise<unknown>
  kind: Kind
  onBack: () => void
}) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [score, setScore] = useState<(typeof SCORES)[number] | null>(null)
  const [comment, setComment] = useState('')
  const [tried, setTried] = useState(false)
  const mutation = useMutation({
    mutationFn: () => send({ score: Number(score), comment: comment.trim() }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['mentor', 'queue', kind] })
      onBack()
    },
  })
  const status = mutation.error instanceof ApiError ? mutation.error.status : 0
  // 409 and 404: another mentor was first. 422 after the checks above: the filter refused the text (a contact, a link, swearing).
  const failure =
    status === 409 || status === 404 ? 'alreadyTaken' : status === 422 ? 'refused' : 'sendFailed'
  const valid = score !== null && comment.trim().length >= MIN_COMMENT

  return (
    <Panel id="review-write" icon="check" title={t('mentorReview.writeTitle')}>
      <form
        noValidate
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setTried(true)
          if (valid) mutation.mutate()
        }}
      >
        <Segmented
          label={t('mentorReview.score')}
          options={SCORES.map((value) => ({ value, label: t('mentorReview.scoreOption', { value }) }))}
          value={score}
          onChange={setScore}
          wrap
        />
        {tried && score === null && (
          <p className="text-sm font-normal text-coral">{t('mentorReview.scoreRequired')}</p>
        )}
        <TextAreaField
          label={t('mentorReview.comment')}
          hint={t('mentorReview.commentHint', { min: MIN_COMMENT })}
          value={comment}
          maxLength={MAX_COMMENT}
          rows={6}
          error={
            tried && comment.trim().length < MIN_COMMENT
              ? t('mentorReview.commentShort', { min: MIN_COMMENT })
              : null
          }
          onChange={(event) => setComment(event.target.value)}
        />
        <p className="text-xs font-light text-muted">{t('mentorReview.rules')}</p>
        {mutation.isError && <p className="text-sm font-normal text-coral">{t(`mentorReview.${failure}`)}</p>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={mutation.isPending}>
            {t(mutation.isPending ? 'mentorReview.sending' : 'mentorReview.send')}
          </Button>
          <Button type="button" variant="ghost" onClick={onBack} disabled={mutation.isPending}>
            {t('mentorReview.back')}
          </Button>
        </div>
      </form>
    </Panel>
  )
}
