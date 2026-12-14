import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../components/icons'
import { PhotoImg } from '../components/PhotoImg'
import {
  EnglishScene,
  FormulaScene,
  InterviewScene,
  PuzzleScene,
  VocationalScene,
} from '../components/StudyScenes'
import { PageHeader } from '../components/ui/PageHeader'
import { TEST_PHOTOS } from '../features/tests/testPhotos'
import { stagger } from '../lib/ui'
import type { Tab } from './tabs'

/** The drawn pictures are made for a wider card: drawn larger and shrunk to fit a tile. */
function Scaled({ children }: { children: ReactNode }) {
  return <div className="h-[160%] w-[160%] origin-top-left scale-[0.625]">{children}</div>
}

const photo = (name: keyof typeof TEST_PHOTOS) => (
  <PhotoImg photo={{ ...TEST_PHOTOS[name], alt: '' }} sizes="50vw" className="size-full object-cover" />
)

/** The picture and the one line of each thing to practise, by its address (tabs.ts). */
const TILES: Record<
  string,
  {
    line: 'kursos' | 'preparacao' | 'testes' | 'treino' | 'exames' | 'entrevistas' | 'simulacoes'
    picture: () => ReactNode
  }
> = {
  '/kursos': { line: 'kursos', picture: () => <EnglishScene /> },
  '/preparacao': {
    line: 'preparacao',
    picture: () => (
      <Scaled>
        <FormulaScene />
      </Scaled>
    ),
  },
  '/testes': {
    line: 'testes',
    picture: () => (
      <Scaled>
        <VocationalScene />
      </Scaled>
    ),
  },
  '/treino': {
    line: 'treino',
    picture: () => (
      <Scaled>
        <PuzzleScene />
      </Scaled>
    ),
  },
  '/exames-de-acesso': { line: 'exames', picture: () => photo('accessExams') },
  '/entrevistas': {
    line: 'entrevistas',
    picture: () => (
      <Scaled>
        <InterviewScene />
      </Scaled>
    ),
  },
  '/simulacoes': { line: 'simulacoes', picture: () => photo('simulations') },
}

/** Praticar: everything to practise with, as pictures to tap. The first one takes the width, the rest go in pairs. */
export function PracticePage({ tab }: { tab: Tab }) {
  const { t } = useTranslation()
  const title = t(`nav.${tab.label}`)

  return (
    <>
      <PageHeader compact title={title} />
      <ul aria-label={title} className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        {tab.links.map((link, index) => {
          const tile = TILES[link.to]
          const wide = index === 0
          return (
            <li key={link.to} className={`rise ${wide ? 'col-span-2' : ''}`} style={stagger(index)}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-card shadow-card active:shadow-lift ${
                  wide ? 'bg-coal text-white' : 'bg-surface text-night'
                }`}
              >
                <div className={`overflow-hidden bg-ash-100 ${wide ? 'aspect-[2/1]' : 'aspect-[5/4]'}`}>
                  {tile?.picture()}
                </div>
                <div className={`relative flex-1 ${wide ? 'p-5 pt-8' : 'p-3 pt-7'}`}>
                  <span
                    className={`absolute -top-5 grid size-10 place-items-center rounded-2xl bg-night text-gold ring-4 ${
                      wide ? 'left-5 ring-coal' : 'left-3 ring-surface'
                    }`}
                  >
                    <Icon name={link.icon} className="size-5" />
                  </span>
                  <h2 className={`leading-snug font-extrabold ${wide ? 'text-2xl' : 'text-sm'}`}>
                    <Link to={link.to} className="after:absolute after:inset-0 after:rounded-card">
                      {t(`nav.${link.key}`)}
                    </Link>
                  </h2>
                  {tile && (
                    <p className={`mt-1 text-xs font-light ${wide ? 'text-white/80' : 'text-muted'}`}>
                      {t(`app.practice.${tile.line}`)}
                    </p>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </>
  )
}
