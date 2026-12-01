import type { DecreeCourse } from './courseDecrees'

// Teacher-training degrees for the technical médio schools created by decree (ADR 0011). Decreto Executivo
// n.º 55/24 creates eight at the ISCED de Luanda, taught with the Faculdade de Engenharia da UAN, from 2023/24; only
// those users asked for are here. The decree publishes no plan of studies.

const DECREE_55_24 = {
  label: 'Decreto Executivo n.º 55/24, de 29 de Janeiro (lex.ao)',
  url: 'https://lex.ao/docs/ministerio-do-ensino-superior-ciencia-tecnologia-e-inovacao/2024/decreto-executivo-n-o-55-24-de-29-de-janeiro/',
}

export const TEACHING_COURSE_DECREES: DecreeCourse[] = [
  {
    institution: 'Instituto Superior de Ciências de Educação de Luanda',
    name: 'Ensino de Metalomecânica',
    level: 'licenciatura',
    careers: ['professor-do-ensino-tecnico'],
    areas: ['ensino_secundario'],
    decree: DECREE_55_24,
  },
]
