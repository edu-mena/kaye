import type { PrepModule } from '../types'

// The modules of Matemática para Engenharia, in order (ADR 0033; the list is in docs/prompts-ranking-e-preparacao.md).
// Each module gets its topics when it is written, one module per prompt; topic ids run through the subject.

export const MODULES: PrepModule[] = [
  {
    id: 'm01',
    title: 'Números e cálculo',
    topics: [
      { id: 't01', title: 'A ordem das operações', summary: 'Parênteses, potências, × e ÷, + e −.' },
      { id: 't02', title: 'Frações', summary: 'Simplificar, somar, multiplicar e dividir.' },
      { id: 't03', title: 'Potências', summary: 'As regras dos expoentes, com expoente zero e negativo.' },
      { id: 't04', title: 'Raízes e radicais', summary: 'Simplificar radicais e racionalizar.' },
      { id: 't05', title: 'Percentagens', summary: 'Aumentos, descontos e variação percentual.' },
      { id: 't06', title: 'Proporções e regra de três', summary: 'Direta e inversamente proporcionais.' },
      { id: 't07', title: 'Notação científica', summary: 'Números muito grandes e muito pequenos.' },
      {
        id: 't08',
        title: 'Valor absoluto e intervalos',
        summary: 'A distância a zero e os conjuntos na reta.',
      },
    ],
    diagnostic: [
      { prompt: 'Quanto é 2 + 3 × 4²?', options: ['80', '50', '196'], answer: 1 },
      {
        prompt: 'Um preço de 5 000 Kz sobe 20%. Quanto passa a custar?',
        options: ['5 020 Kz', '7 000 Kz', '6 000 Kz'],
        answer: 2,
      },
    ],
  },
  { id: 'm02', title: 'Expressões, equações e inequações', topics: [] },
  { id: 'm03', title: 'Funções', topics: [] },
  { id: 'm04', title: 'Funções quadráticas e polinomiais', topics: [] },
  { id: 'm05', title: 'Exponenciais e logaritmos', topics: [] },
  { id: 'm06', title: 'Trigonometria', topics: [] },
  { id: 'm07', title: 'Geometria plana e analítica', topics: [] },
  { id: 'm08', title: 'Sucessões e progressões', topics: [] },
  { id: 'm09', title: 'Limites e continuidade', topics: [] },
  { id: 'm10', title: 'Derivadas', topics: [] },
  { id: 'm11', title: 'Combinatória e probabilidades', topics: [] },
  { id: 'm12', title: 'Vetores e matrizes', topics: [] },
]

export const TOPICS = MODULES.flatMap((module) => module.topics)
