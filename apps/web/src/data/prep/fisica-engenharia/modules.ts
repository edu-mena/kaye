import type { PrepModule } from '../types'

// The modules of Física para Engenharia, in order (ADR 0033; the list is in docs/prompts-ranking-e-preparacao.md).
// Each module gets its topics when it is written, one module per prompt; topic ids run through the subject.

export const MODULES: PrepModule[] = [
  {
    id: 'm01',
    title: 'Grandezas, unidades e vetores',
    topics: [
      {
        id: 't01',
        title: 'Grandezas e unidades do SI',
        summary: 'As unidades de base, as derivadas e os prefixos.',
      },
      { id: 't02', title: 'Conversão de unidades', summary: 'km/h e m/s, áreas, volumes e litros.' },
      {
        id: 't03',
        title: 'Algarismos significativos',
        summary: 'Quantos contam, arredondar e a ordem de grandeza.',
      },
      { id: 't04', title: 'Análise dimensional', summary: 'M, L e T: verificar fórmulas e achar expoentes.' },
      {
        id: 't05',
        title: 'Escalares e vetores',
        summary: 'Somar vetores na mesma direção e perpendiculares.',
      },
      { id: 't06', title: 'Componentes de um vetor', summary: 'F cos θ, F sen θ e o plano inclinado.' },
      { id: 't07', title: 'A resultante de várias forças', summary: 'Somar componente a componente.' },
      { id: 't08', title: 'Equilíbrio de um ponto', summary: 'Resultante nula, a equilibrante e a tensão.' },
    ],
    diagnostic: [
      { prompt: 'Quanto é 72 km/h em m/s?', options: ['20 m/s', '72 m/s', '7,2 m/s'], answer: 0 },
      {
        prompt:
          'Duas forças perpendiculares de 3 N e 4 N atuam num ponto. Qual é a intensidade da resultante?',
        options: ['7 N', '5 N', '1 N'],
        answer: 1,
      },
    ],
  },
  { id: 'm02', title: 'Movimento retilíneo', topics: [] },
  { id: 'm03', title: 'Movimento no plano', topics: [] },
  { id: 'm04', title: 'Leis de Newton', topics: [] },
  { id: 'm05', title: 'Trabalho, energia e potência', topics: [] },
  { id: 'm06', title: 'Quantidade de movimento e colisões', topics: [] },
  { id: 'm07', title: 'Rotação, gravitação e equilíbrio', topics: [] },
  { id: 'm08', title: 'Fluidos', topics: [] },
  { id: 'm09', title: 'Calor e termodinâmica', topics: [] },
  { id: 'm10', title: 'Oscilações, ondas e ótica', topics: [] },
  { id: 'm11', title: 'Eletrostática', topics: [] },
  { id: 'm12', title: 'Corrente elétrica e magnetismo', topics: [] },
]

export const TOPICS = MODULES.flatMap((module) => module.topics)
