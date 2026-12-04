import hardwareLarge from '../../assets/careers/tecnico-de-hardware-1600.webp'
import hardwareThumb from '../../assets/careers/tecnico-de-hardware-400.webp'
import hardwareSmall from '../../assets/careers/tecnico-de-hardware-800.webp'
import type { Photo } from '../../data/types'

// One photo per card of the Testes page (/testes), so each card says what it is at a glance.
// From Wikimedia Commons under free licences, like the career photos (data/demo/images.ts): cropped to 16:10 and
// saved at 400, 800 and 1600 px as assets/tests/<slug>-<width>.webp. Kept apart from images.ts so this page does
// not load the whole catalogue of photos. Simulações reuses a career photo: it is a day in a profession.
const FILES = import.meta.glob<string>('../../assets/tests/*.webp', { eager: true, import: 'default' })

function photo(slug: string, alt: string, credit: Photo['credit']): Photo {
  const thumb = FILES[`../../assets/tests/${slug}-400.webp`]
  const small = FILES[`../../assets/tests/${slug}-800.webp`]
  const large = FILES[`../../assets/tests/${slug}-1600.webp`]
  if (!thumb || !small || !large) throw new Error(`Missing photo: tests/${slug}`)
  return { thumb, small, large, alt, credit }
}

export const TEST_PHOTOS = {
  vocational: photo('vocational', 'Estudantes a pensar, sentados à mesa da escola', {
    author: 'Helen Amirian',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:KTTC_Students.jpg',
  }),
  psychotech: photo('psychotech', 'Estudantes da Universidade do Gana a trabalhar ao portátil', {
    author: 'Zapsmedia25',
    license: 'CC BY 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Wikiforhumanrights_Workshop_for_Students_at_the_Centre_for_Climate_Change_and_Sustainability_Studies_Department_university_of_Ghana_14.jpg',
  }),
  accessExams: photo('access-exams', 'Estudantes a fazer um exame numa universidade de Lagos', {
    author: 'Addjimedu',
    license: 'CC0',
    url: 'https://commons.wikimedia.org/wiki/File:SIDE_VIEW_OF_STUDENTS_WRITING_EXAMINATION_IN_AUGUSTINE_UNIVERSITY,_ILARA_EPE,_EPE,_LAGOS_STATE.jpg',
  }),
  prep: photo('prep', 'Estudante a resolver exercícios no caderno', {
    author: 'Dcyclone',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Student_on_her_classwork.jpg',
  }),
  ranking: photo('ranking', 'Vencedora de um concurso escolar no Gana a erguer a taça', {
    author: 'U.S. Embassy Ghana',
    license: 'Domínio público',
    url: 'https://commons.wikimedia.org/wiki/File:2020_Ghana_Spelling_Bee_Grand_Finale_1.jpg',
  }),
  interviews: photo('interviews', 'Jovem numa entrevista de emprego', {
    author: 'Amtec Photos',
    license: 'CC BY-SA 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Young_Man_on_a_Job_Interview_(26931177139).jpg',
  }),
  simulations: {
    thumb: hardwareThumb,
    small: hardwareSmall,
    large: hardwareLarge,
    alt: 'Jovens a reparar um computador portátil aberto',
    credit: {
      author: 'Kristungati',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Computer_Repairing_Lilongwe_Malawi.jpg',
    },
  },
  kursosExams: photo('kursos-exams', 'Finalistas de beca a festejar a formatura', {
    author: 'Thepresido',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:AUN_Students_in_Graduation_Gowns.jpg',
  }),
} satisfies Record<string, Photo>
