import type { Photo } from '../../data/types'

// How the Kursos page (/kursos) arranges the courses: by area, each with a picture that says what it is at a glance.
// The photos are career photos (data/demo/images.ts), from Wikimedia Commons under free licences; only the ones used
// here are loaded, not the whole catalogue. Inglês A1 shows a drawn conversation instead (components/StudyScenes.tsx):
// no photo says "English" on its own.
const FILES = import.meta.glob<string>(
  [
    '../../assets/careers/coordenador-de-projectos-*.webp',
    '../../assets/careers/analista-de-ciberseguranca-*.webp',
    '../../assets/careers/gestor-de-marketing-digital-*.webp',
    '../../assets/careers/desenvolvedor-frontend-*.webp',
    '../../assets/careers/contabilista-*.webp',
    '../../assets/careers/tecnico-de-contabilidade-*.webp',
    '../../assets/careers/analista-de-dados-*.webp',
  ],
  { eager: true, import: 'default' },
)

function photo(slug: string, alt: string, credit: Photo['credit']): Photo {
  const thumb = FILES[`../../assets/careers/${slug}-400.webp`]
  const small = FILES[`../../assets/careers/${slug}-800.webp`]
  const large = FILES[`../../assets/careers/${slug}-1600.webp`]
  if (!thumb || !small || !large) throw new Error(`Missing photo: careers/${slug}`)
  return { thumb, small, large, alt, credit }
}

/** The areas of the page, in order. */
export const KURSO_GROUPS = ['languages', 'technology', 'business'] as const
export type KursoGroup = (typeof KURSO_GROUPS)[number]

type Shelf = { group: KursoGroup; photo?: Photo }

/**
 * Each written course's area and photo (none: the drawn picture), in the order the page shows them inside an area:
 * the first of an area gets the big card. A course missing here goes last in "business".
 */
export const KURSO_SHELF: Record<string, Shelf> = {
  'ingles-a1': { group: 'languages' },
  programacao: {
    group: 'technology',
    photo: photo(
      'desenvolvedor-frontend',
      'Programador a sorrir, ao portátil, num escritório de tecnologia',
      {
        author: 'Daudi Mukiibi',
        license: 'CC BY-SA 4.0',
        url: 'https://commons.wikimedia.org/wiki/File:Software_Developer_at_work_03.jpg',
      },
    ),
  },
  'analise-dados': {
    group: 'technology',
    photo: photo('analista-de-dados', 'Analista com auscultadores a trabalhar no portátil', {
      author: 'Daudi Mukiibi',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Software_developer_at_work_02.jpg',
    }),
  },
  ciberseguranca: {
    group: 'technology',
    photo: photo('analista-de-ciberseguranca', 'Mãos a escrever no portátil, num ambiente escuro', {
      author: 'Rasheedhrasheed',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Work_hard_anywhere.jpg',
    }),
  },
  'gestao-projetos': {
    group: 'business',
    photo: photo('coordenador-de-projectos', 'Engenheira a trabalhar ao portátil', {
      author: 'ADAMBITA',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Une_femme_ing%C3%A9nieur.jpg',
    }),
  },
  'marketing-digital': {
    group: 'business',
    photo: photo('gestor-de-marketing-digital', 'Profissional ao portátil, numa secretária com revistas', {
      author: 'Aristidek5maya',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Assistante_de_direction.jpg',
    }),
  },
  contabilidade: {
    group: 'business',
    photo: photo('contabilista', 'Jovem contabilista a trabalhar', {
      author: 'Mweufika',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Young_%26_Dedicated_Accountant_at_Work.jpg',
    }),
  },
  'contabilidade-pgc': {
    group: 'business',
    photo: photo('tecnico-de-contabilidade', 'Jovens contabilistas a trabalhar', {
      author: 'Chimeremnma',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Young_accountants.jpg',
    }),
  },
}

export const shelfOf = (id: string): Shelf => KURSO_SHELF[id] ?? { group: 'business' }

/**
 * The bento of an area by how many courses it has, so the grid has no holes (6 columns on a computer, 2 on a tablet):
 * one fills the row; two share it; three are a big card with two beside it; four are wide, small, small, wide.
 * More than four fall back to small cards.
 */
export type Tile = 'full' | 'half' | 'big' | 'wide' | 'small'
export function tilesFor(count: number): Tile[] {
  if (count === 1) return ['full']
  if (count === 2) return ['half', 'half']
  if (count === 3) return ['big', 'small', 'small']
  if (count === 4) return ['wide', 'small', 'small', 'wide']
  return Array.from({ length: count }, () => 'small' as const)
}
