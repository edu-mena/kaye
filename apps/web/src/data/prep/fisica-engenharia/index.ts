import type { UnitContent } from '../../kursos/types'
import type { Subject } from '../types'
import { MODULES } from './modules'

// Física para Engenharia, the second subject of the Engenharia track (ADR 0033). The lessons have SVG diagrams.

export const PHYSICS_ENGINEERING: Subject = {
  id: 'fisica-engenharia',
  track: 'engenharia',
  title: 'Física para Engenharia',
  summary:
    'A Física do exame de acesso a Engenharia, das unidades à eletricidade, com diagramas e um tópico de cada vez.',
  icon: 'target',
  modules: MODULES,
  files: import.meta.glob<{ default: UnitContent }>('./t[0-9][0-9].ts'),
  credits: [
    {
      title: 'College Physics 2e',
      author: 'OpenStax (Urone e Hinrichs)',
      license: 'CC BY 4.0',
      url: 'https://openstax.org/details/books/college-physics-2e',
      use: 'Ordem dos temas de Física; explicações, diagramas e exercícios escritos de raiz.',
    },
  ],
}
