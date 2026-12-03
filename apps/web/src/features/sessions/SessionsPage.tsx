import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { ACCOUNTS } from '../../data/account'
import { listMyRegistrations } from '../../data/mentor'
import { useCareers, useGroupSessions } from '../../data/queries'
import { useAccount } from '../../state/accountSync'
import { SessionCard } from './SessionCard'

/**
 * "Sessões em grupo" (/sessoes, ADR 0030): the sessions to come with the mentors, to sign up for, and the ones the
 * person signed up for, with the link of the call. Kayé is always in the middle: the call is the team's.
 */
export default function SessionsPage() {
  const { t } = useTranslation()
  const account = useAccount()
  const signedIn = ACCOUNTS && account.status === 'signedIn'
  const open = useGroupSessions()
  const mine = useQuery({ queryKey: ['my-sessions'], queryFn: listMyRegistrations, enabled: signedIn })
  const { data: careers = [] } = useCareers()
  const nameOf = (slug: string) => careers.find((career) => career.slug === slug)?.name ?? slug
  const signedUp = new Set((mine.data ?? []).map((session) => session.id))
  const upcoming = (open.data ?? []).filter((session) => !signedUp.has(session.id))

  return (
    <>
      <PageHeader title={t('sessions.title')} subtitle={t('sessions.subtitle')} />
      <Card tone="gray" className="flex items-start gap-3">
        <Icon name="shield" className="mt-0.5 size-5 shrink-0" />
        <p className="text-sm font-light text-copy">{t('sessions.rules')}</p>
      </Card>

      {signedIn && mine.data && mine.data.length > 0 && (
        <section aria-labelledby="my-sessions" className="mt-6">
          <h2 id="my-sessions" className="text-base font-semibold text-night">
            {t('sessions.mine')}
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {mine.data.map((session) => (
              <li key={session.id}>
                <SessionCard session={session} mine careerName={nameOf(session.career)} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="open-sessions" className="mt-6">
        <h2 id="open-sessions" className="text-base font-semibold text-night">
          {t('sessions.upcoming')}
        </h2>
        {open.isError && <p className="mt-3 text-sm font-normal text-coral">{t('sessions.loadFailed')}</p>}
        {open.data && upcoming.length === 0 && (
          <p className="mt-3 text-sm font-light text-muted">{t('sessions.none')}</p>
        )}
        {upcoming.length > 0 && (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {upcoming.map((session) => (
              <li key={session.id}>
                <SessionCard session={session} careerName={nameOf(session.career)} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
