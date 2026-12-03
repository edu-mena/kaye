import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { ApiError } from '../../lib/api'

type WorkFormFooterProps = {
  /** The rules of this kind of work, already in the person's language. */
  rules: string
  /** The answer of the server when sending failed. */
  error: Error | null
  /** The message for 409, when three already wait (each kind says it in its own words). */
  tooMany: string
  /** The message for 422 (the filter refused the text); the mentors' by default. */
  refused?: string
  pending: boolean
  onCancel: () => void
}

/**
 * The end of every form a mentor or an institution sends to the team (ADR 0030): the rules, why the server said no
 * (the filter, three waiting, or the network), and the buttons to send and to cancel.
 */
export function WorkFormFooter({ rules, error, tooMany, refused, pending, onCancel }: WorkFormFooterProps) {
  const { t } = useTranslation()
  const status = error instanceof ApiError ? error.status : 0
  const message = !error
    ? null
    : status === 422
      ? (refused ?? t('mentorSim.refused'))
      : status === 409
        ? tooMany
        : t('mentorSim.sendFailed')

  return (
    <>
      <p className="text-xs font-light text-muted">{rules}</p>
      {message && <p className="text-sm font-normal text-coral">{message}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {t(pending ? 'mentorSim.sending' : 'mentorSim.send')}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel} disabled={pending}>
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </>
  )
}
