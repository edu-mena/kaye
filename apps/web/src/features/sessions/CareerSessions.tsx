import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { ButtonLink } from '../../components/ui/Button'
import { useGroupSessions } from '../../data/queries'
import { SessionCard } from './SessionCard'

/** On the career page: the group sessions to come with its mentors (ADR 0030). Nothing when there is none. */
export function CareerSessions({ careerSlug }: { careerSlug: string }) {
  const { t } = useTranslation()
  const { data: sessions = [] } = useGroupSessions(careerSlug)
  if (sessions.length === 0) return null

  return (
    <section aria-labelledby="career-sessions" className="mt-6">
      <h3 id="career-sessions" className="flex items-center gap-2 text-base font-semibold text-night">
        <Icon name="calendar" className="size-5" />
        {t('sessions.title')}
      </h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {sessions.slice(0, 2).map((session) => (
          <li key={session.id}>
            <SessionCard session={session} />
          </li>
        ))}
      </ul>
      <ButtonLink to="/sessoes" variant="secondary" size="sm" className="mt-3">
        {t('sessions.seeAll')}
      </ButtonLink>
    </section>
  )
}
