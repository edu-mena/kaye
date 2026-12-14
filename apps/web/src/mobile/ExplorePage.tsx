import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import coursesLarge from '../assets/heroes/cursos-1600.webp'
import coursesThumb from '../assets/heroes/cursos-400.webp'
import coursesSmall from '../assets/heroes/cursos-800.webp'
import companiesLarge from '../assets/heroes/empresas-1024.webp'
import companiesThumb from '../assets/heroes/empresas-400.webp'
import companiesSmall from '../assets/heroes/empresas-800.webp'
import careersLarge from '../assets/careers/arquitecto-1600.webp'
import careersThumb from '../assets/careers/arquitecto-400.webp'
import careersSmall from '../assets/careers/arquitecto-800.webp'
import academiesLarge from '../assets/careers/docente-do-ensino-superior-1600.webp'
import academiesThumb from '../assets/careers/docente-do-ensino-superior-400.webp'
import academiesSmall from '../assets/careers/docente-do-ensino-superior-800.webp'
import { HeroField } from '../components/ListHero'
import { PhotoImg } from '../components/PhotoImg'
import { PageHeader } from '../components/ui/PageHeader'
import { LinkRows } from './LinkRows'
import type { Tab } from './tabs'
import { Tile } from './Tile'

// The catalogue, as pictures (credits of the career photos in data/demo/images.ts). The rest goes in lines.
const TILES = {
  '/carreiras': {
    line: 'careers',
    wide: true,
    photo: { thumb: careersThumb, small: careersSmall, large: careersLarge },
  },
  '/cursos': {
    line: 'courses',
    wide: false,
    photo: { thumb: coursesThumb, small: coursesSmall, large: coursesLarge },
  },
  '/academias': {
    line: 'academies',
    wide: false,
    photo: { thumb: academiesThumb, small: academiesSmall, large: academiesLarge },
  },
  '/empresas': {
    line: 'companies',
    wide: true,
    photo: { thumb: companiesThumb, small: companiesSmall, large: companiesLarge },
  },
} as const

const LINES = {
  '/mercado': 'market',
  '/oportunidades': 'opportunities',
  '/novidades': 'news',
  '/areas': 'areas',
  '/sem-universidade': 'noDegree',
  '/mentores': 'mentors',
} as const

const isTile = (path: string): path is keyof typeof TILES => path in TILES

/** Explorar: the search on top, the catalogue as pictures and what is happening as lines. */
export function ExplorePage({ tab }: { tab: Tab }) {
  const { t } = useTranslation()
  const title = t(`nav.${tab.label}`)
  const [search, ...links] = tab.links
  const tiles = links.filter((link) => isTile(link.to))
  const rows = links
    .filter((link) => !isTile(link.to))
    .map((link) =>
      Object.assign({}, link, {
        title: t(`nav.${link.key}`),
        line: t(`app.explore.${LINES[link.to as keyof typeof LINES]}`),
      }),
    )

  return (
    <>
      <PageHeader compact title={title} />
      <div className="mx-auto max-w-xl space-y-4">
        {search && (
          <Link to={search.to} className="block rise">
            <HeroField icon={search.icon}>
              <span className="flex min-h-14 items-center rounded-full border border-line bg-surface pr-4 pl-14 text-sm font-light text-muted shadow-card">
                {t('app.explore.search')}
              </span>
            </HeroField>
          </Link>
        )}
        <ul aria-label={title} className="grid grid-cols-2 gap-3">
          {tiles.map((link, index) => {
            const tile = TILES[link.to as keyof typeof TILES]
            return (
              <Tile
                key={link.to}
                to={link.to}
                icon={link.icon}
                title={t(`nav.${link.key}`)}
                line={t(`app.explore.${tile.line}`)}
                picture={<PhotoImg photo={tile.photo} sizes="50vw" className="size-full object-cover" />}
                wide={tile.wide}
                index={index}
              />
            )
          })}
        </ul>
        <LinkRows label={t('app.explore.more')} rows={rows} index={tiles.length} />
      </div>
    </>
  )
}
