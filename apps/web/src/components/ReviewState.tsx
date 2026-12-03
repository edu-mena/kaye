import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { getCvReview, getInterviewReview } from '../data/mentor'
import { ReportReview } from './ReportReview'
import { Chip } from './ui/Chip'

type ReviewStateProps = {
  /** What was sent: an interview practice or a CV. */
  kind: 'interview' | 'cv'
  /** The id the server gave when it was sent. */
  id: string
}

/** Waiting for a mentor, or the mentor's score and words (ADR 0030). A failed read counts as waiting. */
export function ReviewState({ kind, id }: ReviewStateProps) {
  const { t } = useTranslation()
  const result = useQuery({
    queryKey: [`${kind}-review`, id],
    queryFn: () => (kind === 'cv' ? getCvReview(id) : getInterviewReview(id)),
  })
  const review = result.data?.review
  if (!review) return <Chip>{t('interviews.pending')}</Chip>
  return (
    <details className="max-w-full text-right">
      <summary className="cursor-pointer list-none">
        <Chip tone="gold">{t('interviews.reviewed', { score: review.score })}</Chip>
      </summary>
      <div className="mt-2 rounded-2xl bg-ash-100 p-3 text-left text-sm font-light text-copy">
        <p className="font-normal text-night">
          {t('interviews.reviewBy', { name: review.mentor.name, role: review.mentor.role })}
        </p>
        <p className="mt-1 whitespace-pre-wrap">{review.comment}</p>
        <p className="mt-2 text-xs text-muted">{t('interviews.reviewNote')}</p>
        <ReportReview kind={kind} id={id} />
      </div>
    </details>
  )
}
