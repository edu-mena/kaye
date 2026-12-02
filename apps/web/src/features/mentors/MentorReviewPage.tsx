import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import { TextAreaField } from '../../components/ui/Field'
import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'
import { Segmented } from '../../components/ui/Segmented'
import { getReview, listReviews, sendReview, type ReviewItem } from '../../data/mentor'
import { ApiError } from '../../lib/api'
import { useIsMentor } from './useIsMentor'

/** The shortest and longest comment the server takes (InterviewReview). */
const MIN_COMMENT = 20
const MAX_COMMENT = 2000
const SCORES = ['1', '2', '3', '4', '5'] as const

/**
 * "Revisões" (/mentor/revisoes), for the mentors the team linked (ADR 0030): the interview practices of their
 * professions waiting for a review. Of each person the mentor sees the first name and the answers, nothing else.
 */
export default function MentorReviewPage() {
  const { t } = useTranslation()
  const { isMentor, isPending } = useIsMentor()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <>
      <PageHeader title={t('mentorReview.title')} subtitle={t('mentorReview.subtitle')} />
      {isPending ? null : !isMentor ? (
        <Card tone="gray" className="mt-6 flex items-start gap-3">
          <Icon name="lock" className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm font-light text-copy">{t('mentorReview.notMentor')}</p>
        </Card>
      ) : openId ? (
        <Review id={openId} onBack={() => setOpenId(null)} />
      ) : (
        <Queue onOpen={setOpenId} />
      )}
    </>
  )
}

function Queue({ onOpen }: { onOpen: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const queue = useQuery({ queryKey: ['mentor', 'reviews'], queryFn: listReviews })

  if (queue.isPending) return null
  if (queue.isError)
    return <p className="mt-6 text-sm font-normal text-coral">{t('mentorReview.loadFailed')}</p>
  if (queue.data.length === 0) {
    return (
      <Card tone="gray" className="mt-6 flex items-start gap-3">
        <Icon name="check" className="mt-0.5 size-5 shrink-0" />
        <p className="text-sm font-light text-copy">{t('mentorReview.empty')}</p>
      </Card>
    )
  }
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {queue.data.map((item: ReviewItem) => (
        <li key={item.id}>
          <Card className="flex h-full flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-night">{item.career.name ?? item.area}</h2>
              {item.minor && <Chip tone="gold">{t('mentorReview.minor')}</Chip>}
            </div>
            <p className="text-sm font-light text-copy">
              {t('mentorReview.from', { name: item.firstName, count: item.answered })}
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

function Review({ id, onBack }: { id: string; onBack: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const detail = useQuery({ queryKey: ['mentor', 'reviews', id], queryFn: () => getReview(id) })
  const [score, setScore] = useState<(typeof SCORES)[number] | null>(null)
  const [comment, setComment] = useState('')
  const [tried, setTried] = useState(false)
  const send = useMutation({
    mutationFn: () => sendReview(id, { score: Number(score), comment: comment.trim() }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['mentor', 'reviews'] })
      onBack()
    },
  })
  const taken = send.error instanceof ApiError && (send.error.status === 409 || send.error.status === 404)
  const valid = score !== null && comment.trim().length >= MIN_COMMENT

  if (detail.isPending) return null
  if (detail.data === null || detail.isError) {
    return (
      <div className="mt-6 space-y-4">
        <p className="text-sm font-normal text-coral">{t('mentorReview.gone')}</p>
        <Button variant="secondary" onClick={onBack}>
          {t('mentorReview.back')}
        </Button>
      </div>
    )
  }
  const interview = detail.data

  return (
    <div className="mt-6 space-y-4">
      <Panel id="review-who" icon="user" title={interview.career.name ?? interview.area}>
        <p className="text-sm font-light text-copy">
          {t('mentorReview.from', { name: interview.firstName, count: interview.answered })}
        </p>
        {interview.minor && (
          <p className="mt-2 text-sm font-light text-copy">{t('mentorReview.minorNote')}</p>
        )}
      </Panel>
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
      <Panel id="review-write" icon="check" title={t('mentorReview.writeTitle')}>
        <form
          noValidate
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            setTried(true)
            if (valid) send.mutate()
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
          {send.isError && (
            <p className="text-sm font-normal text-coral">
              {t(taken ? 'mentorReview.alreadyTaken' : 'mentorReview.sendFailed')}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={send.isPending}>
              {t(send.isPending ? 'mentorReview.sending' : 'mentorReview.send')}
            </Button>
            <Button type="button" variant="ghost" onClick={onBack} disabled={send.isPending}>
              {t('mentorReview.back')}
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  )
}
