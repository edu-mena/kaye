import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '../components/icons'
import { stagger } from '../lib/ui'

type TileProps = {
  to: string
  icon: IconName
  title: string
  line?: string | undefined
  picture: ReactNode
  /** The whole width, on a dark card. */
  wide?: boolean
  /** Its place in the grid, for the entrance. */
  index: number
}

/** A picture to tap, with a name and a line: what Praticar and Explorar are made of. */
export function Tile({ to, icon, title, line, picture, wide = false, index }: TileProps) {
  return (
    <li className={`rise ${wide ? 'col-span-2' : ''}`} style={stagger(index)}>
      <article
        className={`relative flex h-full flex-col overflow-hidden rounded-card shadow-card active:shadow-lift ${
          wide ? 'bg-coal text-white' : 'bg-surface text-night'
        }`}
      >
        <div className={`overflow-hidden bg-ash-100 ${wide ? 'aspect-[2/1]' : 'aspect-[5/4]'}`}>
          {picture}
        </div>
        <div className={`relative flex-1 ${wide ? 'p-5 pt-8' : 'p-3 pt-7'}`}>
          <span
            className={`absolute -top-5 grid size-10 place-items-center rounded-2xl bg-night text-gold ring-4 ${
              wide ? 'left-5 ring-coal' : 'left-3 ring-surface'
            }`}
          >
            <Icon name={icon} className="size-5" />
          </span>
          <h2 className={`leading-snug font-extrabold ${wide ? 'text-2xl' : 'text-sm'}`}>
            <Link to={to} className="after:absolute after:inset-0 after:rounded-card">
              {title}
            </Link>
          </h2>
          {line && (
            <p className={`mt-1 text-xs font-light ${wide ? 'text-white/80' : 'text-muted'}`}>{line}</p>
          )}
        </div>
      </article>
    </li>
  )
}
