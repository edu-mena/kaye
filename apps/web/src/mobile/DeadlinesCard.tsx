import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Card } from '../components/ui/Card'
import { daysUntil } from '../domain/deadlines'
import { CARD_LINK, CardHeading } from '../features/home/CardHeading'
import { useDeadlines } from '../state/useDeadlines'

const SHOWN = 3

/** The deadlines coming up: the person's own when there are any, otherwise all of them. */
export function DeadlinesCard() {
  const { t, i18n } = useTranslation()
  const { all, mine, today, loading } = useDeadlines()
  if (loading) return null
  const items = (mine.length > 0 ? mine : all).slice(0, SHOWN)
  const month = new Intl.DateTimeFormat(i18n.language, { month: 'short' })

  return (
    <Card as="section" aria-labelledby="today-deadlines" className="p-5">
      <CardHeading
        id="today-deadlines"
        icon="clock"
        action={
          <Link to="/prazos" className={`${CARD_LINK} flex min-h-11 items-center`}>
            {t('app.today.allDeadlines')}
          </Link>
        }
      >
        {t('deadlines.homeTitle')}
      </CardHeading>
      {items.length === 0 ? (
        <p className="mt-3 text-sm font-light text-copy">{t('app.today.noDeadlines')}</p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {items.map((item) => {
            const date = new Date(`${item.date}T12:00:00`)
            return (
              <li key={item.id}>
                <Link to={item.to} className="flex min-h-16 items-center gap-3 py-3">
                  <span className="grid size-12 shrink-0 place-items-center content-center rounded-2xl bg-ash-100 leading-none">
                    <span className="text-lg font-extrabold text-night tabular-nums">{date.getDate()}</span>
                    <span className="mt-0.5 text-[11px] text-muted">{month.format(date)}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-normal text-night">{item.title}</span>
                    <span className="block text-xs font-light text-muted">
                      {t(`deadlines.kind_${item.kind}`)} ·{' '}
                      {t('deadlines.daysLeft', { count: daysUntil(today, item.date) })}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
