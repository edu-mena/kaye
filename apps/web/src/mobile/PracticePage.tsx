import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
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
import type { Tab } from './tabs'
import { Tile } from './Tile'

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
          return (
            <Tile
              key={link.to}
              to={link.to}
              icon={link.icon}
              title={t(`nav.${link.key}`)}
              line={tile && t(`app.practice.${tile.line}`)}
              picture={tile?.picture()}
              wide={index === 0}
              index={index}
            />
          )
        })}
      </ul>
    </>
  )
}
