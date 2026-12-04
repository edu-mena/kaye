import type { Course } from '../../data/kursos/types'

/** The free sources of a course or a subject (ADR 0016): title, author, licence and what was taken from each. */
export function Credits({
  credits,
  title,
  body,
}: {
  credits: Course['credits']
  title: string
  body: string
}) {
  return (
    <section aria-labelledby="creditos">
      <h2 id="creditos" className="mb-2 text-lg font-semibold text-night">
        {title}
      </h2>
      <p className="mb-3 text-sm text-muted">{body}</p>
      <ul className="space-y-2">
        {credits.map((credit) => (
          <li key={credit.title} className="rounded-2xl bg-ash-100 px-4 py-3 text-sm">
            <a
              href={credit.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-night underline"
            >
              {credit.title}
            </a>
            <span className="text-muted">
              {' '}
              · {credit.author} · {credit.license}
            </span>
            <p className="text-ink">{credit.use}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
