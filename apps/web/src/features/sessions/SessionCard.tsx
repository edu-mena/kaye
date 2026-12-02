import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { SignInButton } from '../../components/SignInButton'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import { ACCOUNTS } from '../../data/account'
import { signOut, signUp, type GroupSessionItem, type MySessionItem } from '../../data/mentor'
import { ApiError } from '../../lib/api'
import { useAccount } from '../../state/accountSync'
import { sessionTime } from './sessionTime'

type SessionCardProps = {
  session: GroupSessionItem | MySessionItem
  /** The person is signed up: the card offers to leave and, while it is on, the link of the call. */
  mine?: boolean
  careerName?: string
}

const isMine = (session: GroupSessionItem | MySessionItem): session is MySessionItem =>
  'meetingUrl' in session

/**
 * One group session (ADR 0030): what, with whom, when (Luanda's time) and the places left, with the button to sign
 * up or out. Signing up needs an account; a minor needs the guardian informed, as the server says.
 */
export function SessionCard({ session, mine = false, careerName }: SessionCardProps) {
  const { t, i18n } = useTranslation()
  const account = useAccount()
  const queryClient = useQueryClient()
  const change = useMutation({
    mutationFn: () => (mine ? signOut(session.id) : signUp(session.id)),
    onSuccess: () =>
      queryClient.invalidateQueries({
        predicate: (query) => ['group-sessions', 'my-sessions'].includes(String(query.queryKey[0])),
      }),
  })
  const status = change.error instanceof ApiError ? change.error.status : 0
  const cancelled = isMine(session) && session.status === 'cancelled'

  return (
    <Card as="article" className="flex h-full flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-night">{session.title}</h3>
        {cancelled ? (
          <Chip tone="coral">{t('sessions.cancelled')}</Chip>
        ) : (
          !mine && <Chip>{t('sessions.placesLeft', { count: session.placesLeft })}</Chip>
        )}
      </div>
      <p className="text-sm font-normal text-night">
        <Icon name="calendar" className="mr-1 inline size-4" />
        {sessionTime(session.startsAt, i18n.language)} · {t('sessions.minutes', { count: session.minutes })}
      </p>
      <p className="text-sm font-light text-copy">
        {[session.mentor.name, session.mentor.role, careerName].filter(Boolean).join(' · ')}
      </p>
      <p className="text-sm leading-relaxed font-light whitespace-pre-wrap text-copy">
        {session.description}
      </p>
      {isMine(session) && session.meetingUrl && (
        <a
          href={session.meetingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-sm font-semibold text-blue underline underline-offset-2"
        >
          <Icon name="arrowRight" className="size-4" />
          {t('sessions.join')}
        </a>
      )}
      {change.isError && (
        <p className="text-sm font-normal text-coral">
          {t(
            status === 409
              ? 'sessions.full'
              : status === 403
                ? 'sessions.notAllowed'
                : status === 404
                  ? 'sessions.closed'
                  : 'sessions.failed',
          )}
        </p>
      )}
      <div className="mt-auto pt-1">
        {cancelled ? null : !ACCOUNTS || account.status !== 'signedIn' ? (
          ACCOUNTS && <SignInButton next="/sessoes">{t('sessions.signInToJoin')}</SignInButton>
        ) : mine ? (
          <Button size="sm" variant="ghost" disabled={change.isPending} onClick={() => change.mutate()}>
            {t('sessions.leave')}
          </Button>
        ) : (
          <Button
            size="sm"
            disabled={change.isPending || session.placesLeft === 0}
            onClick={() => change.mutate()}
          >
            {t('sessions.join_up')}
          </Button>
        )}
      </div>
    </Card>
  )
}
