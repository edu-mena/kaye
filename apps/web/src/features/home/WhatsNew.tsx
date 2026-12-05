import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../../components/icons'
import { useWhatsNewItems, WHATS_NEW_DATE } from './whatsNewItems'

/**
 * "Novo no Kayé": what came out on the last release day (whatsNewItems.tsx), each with its picture and a link to try
 * it. On the home of who has a profile and on the landing page; it goes away on its own after WHATS_NEW_UNTIL.
 */
export function WhatsNew({ className = '' }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const items = useWhatsNewItems()
  if (items.length === 0) return null

  const date = new Intl.DateTimeFormat(i18n.language, { day: 'numeric', month: 'long' }).format(
    new Date(`${WHATS_NEW_DATE}T12:00:00`),
  )

  return (
    <section aria-labelledby="whats-new" className={`min-w-0 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2
          id="whats-new"
          className="flex items-center gap-2 text-lg font-extrabold whitespace-nowrap text-night"
        >
          <span className="grid size-8 place-items-center rounded-full bg-gold text-night">
            <Icon name="star" className="size-4" />
          </span>
          {t('whatsNew.title')}
        </h2>
        <p className="text-sm font-light text-muted">{t('whatsNew.date', { date })}</p>
      </div>
      <ul className="flex snap-x snap-mandatory [scrollbar-width:thin] gap-3 overflow-x-auto pb-2">
        {items.map((item) => (
          <li key={item.id} data-news={item.id} className="w-64 shrink-0 snap-start sm:w-72">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
              <div className="aspect-[16/10] shrink-0 overflow-hidden bg-ash-100">{item.picture}</div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-semibold text-night">
                  <Link to={item.to} className="after:absolute after:inset-0">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-light text-copy">{item.body}</p>
                <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold text-blue">
                  {t('whatsNew.try')}
                  <Icon
                    name="arrowRight"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
