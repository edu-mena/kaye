import type { DecreeCourse } from './courseDecrees'

// Teacher-training degrees for the technical médio schools created by decree (ADR 0011): Decreto Executivo
// n.º 55/24 creates eight at the ISCED de Luanda, taught with the Faculdade de Engenharia da UAN, from 2023/24. The
// decree publishes no plan of studies.

const DECREE_55_24 = {
  label: 'Decreto Executivo n.º 55/24, de 29 de Janeiro (lex.ao)',
  url: 'https://lex.ao/docs/ministerio-do-ensino-superior-ciencia-tecnologia-e-inovacao/2024/decreto-executivo-n-o-55-24-de-29-de-janeiro/',
}

const SPECIALITIES = [
  'Electromecânica e Manutenção',
  'Mecânica Frio e Climatização',
  'Máquinas e Motores',
  'Metalomecânica',
  'Electrónica e Automação',
  'Electrónica e Telecomunicações',
  'Construção Civil',
  'Electrotécnica e Energia',
]

export const TEACHING_COURSE_DECREES: DecreeCourse[] = SPECIALITIES.map((speciality) => ({
  institution: 'Instituto Superior de Ciências de Educação de Luanda',
  name: `Ensino de ${speciality}`,
  level: 'licenciatura',
  careers: ['professor-do-ensino-tecnico'],
  areas: ['ensino_secundario'],
  decree: DECREE_55_24,
}))
