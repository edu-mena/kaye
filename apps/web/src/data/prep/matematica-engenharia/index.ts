import type { UnitContent } from '../../kursos/types'
import type { Subject } from '../types'
import { MODULES } from './modules'

// Matemática para Engenharia, the first subject of the Preparação (ADR 0033).

export const MATH_ENGINEERING: Subject = {
  id: 'matematica-engenharia',
  track: 'engenharia',
  title: 'Matemática para Engenharia',
  summary:
    'O que o exame de acesso a Engenharia pede, do cálculo às derivadas, por ordem e um tópico de cada vez.',
  icon: 'chart',
  modules: MODULES,
  files: import.meta.glob<{ default: UnitContent }>('./t[0-9][0-9].ts'),
  credits: [
    {
      title: 'Prealgebra 2e',
      author: 'OpenStax (Marecek, Anthony-Smith e Honeycutt Mathis)',
      license: 'CC BY 4.0',
      url: 'https://openstax.org/details/books/prealgebra-2e',
      use: 'Ordem dos temas de números e cálculo; explicações e exercícios escritos de raiz.',
    },
    {
      title: 'College Algebra 2e',
      author: 'OpenStax (Abramson)',
      license: 'CC BY 4.0',
      url: 'https://openstax.org/details/books/college-algebra-2e',
      use: 'Ordem dos temas de álgebra e funções; explicações e exercícios escritos de raiz.',
    },
    {
      title: 'Algebra and Trigonometry 2e',
      author: 'OpenStax (Abramson)',
      license: 'CC BY 4.0',
      url: 'https://openstax.org/details/books/algebra-and-trigonometry-2e',
      use: 'Ordem dos temas de trigonometria e vetores; explicações e exercícios escritos de raiz.',
    },
    {
      title: 'Precalculus 2e',
      author: 'OpenStax (Abramson)',
      license: 'CC BY 4.0',
      url: 'https://openstax.org/details/books/precalculus-2e',
      use: 'Ordem dos temas de limites e continuidade; explicações e exercícios escritos de raiz.',
    },
  ],
}
