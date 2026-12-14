import { Link } from 'react-router'
import { Icon } from '../components/icons'
import { stagger } from '../lib/ui'
import type { TabLink } from './tabs'

/** Screens as the lines of one card: the name and what is there. */
export function LinkRows({
  label,
  rows,
  index,
}: {
  label: string
  rows: (TabLink & { title: string; line?: string })[]
  index: number
}) {
  return (
    <ul
      aria-label={label}
      className="rise divide-y divide-line overflow-hidden rounded-card bg-surface shadow-card"
      style={stagger(index)}
    >
      {rows.map((row) => (
        <li key={row.to}>
          <Link to={row.to} className="flex min-h-16 items-center gap-3 px-4 py-3 active:bg-ash-100">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-night text-gold">
              <Icon name={row.icon} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-normal text-night">{row.title}</span>
              {row.line && <span className="block text-xs font-light text-muted">{row.line}</span>}
            </span>
            <Icon name="arrowRight" className="size-4 shrink-0 text-muted" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
