import { topic } from './topic'

// Topic 49: angles and polygons. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 9.3; written from scratch.

/** Regular polygons with whole-degree interior angles: sides and name. */
const REGULAR = [
  [3, 'triângulo equilátero'],
  [4, 'quadrado'],
  [5, 'pentágono regular'],
  [6, 'hexágono regular'],
  [8, 'octógono regular'],
  [9, 'eneágono regular'],
  [10, 'decágono regular'],
  [12, 'dodecágono regular'],
] as const

export default topic({
  id: 't49',
  intro: [
    'Os ângulos de um triângulo somam sempre 180°. Daqui sai tudo o resto: um ângulo externo de um triângulo é igual à soma dos dois internos que não lhe são adjacentes, e num polígono de n lados os ângulos internos somam (n − 2) × 180°, porque se divide em n − 2 triângulos.',
    'Num polígono regular, todos os ângulos são iguais: cada ângulo interno mede (n − 2) × 180°/n e cada externo 360°/n (os externos de qualquer polígono convexo somam 360°). Num triângulo isósceles, os ângulos da base são iguais.',
    'Duas retas paralelas cortadas por uma secante formam ângulos alternos internos iguais, correspondentes iguais e colaterais internos suplementares (somam 180°). Complementares somam 90°; suplementares, 180°.',
  ],
  rule: 'Triângulo: 180° · polígono de n lados: (n − 2) × 180° · regular: interno (n − 2) × 180°/n, externo 360°/n · externo do triângulo = soma dos dois internos não adjacentes · paralelas: alternos iguais, colaterais somam 180°.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Triângulo com 50° e 65°: o terceiro mede 65°', note: '180 − 50 − 65.' },
        { text: 'Hexágono: (6 − 2) × 180° = 720°; regular: 120° cada', note: 'Soma e ângulo de um regular.' },
        {
          text: 'Externo de 110° num triângulo com um interno de 40°: o outro mede 70°',
          note: '110 = 40 + 70.',
        },
        { text: 'Paralelas: colateral interno de 65° → o outro mede 115°', note: 'Somam 180°.' },
        { text: 'Pentágono: 5 × 180° = 900°?', note: 'Erro comum: é (5 − 2) × 180° = 540°.' },
      ],
    },
  ],
  points: [
    'Triângulo: 180°. Polígono: (n − 2) × 180°.',
    'Regular: interno (n − 2) × 180°/n; externo 360°/n.',
    'Isósceles: ângulos da base iguais.',
    'Paralelas: alternos iguais; colaterais somam 180°.',
  ],
  quiz: [
    { prompt: 'Quanto somam os ângulos de um triângulo?', options: ['180°', '360°', '90°'], answer: 0 },
    {
      prompt: 'Quanto mede cada ângulo interno de um hexágono regular?',
      options: ['108°', '120°', '135°'],
      answer: 1,
    },
    { prompt: 'Qual é o complementar de 30°?', options: ['150°', '70°', '60°'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b] = [c.int(20, 100), c.int(20, 59)]
      return c.num(
        `Um triângulo tem ângulos de ${a}° e ${b}°. Quanto mede o terceiro?`,
        180 - a - b,
        `180° − ${a}° − ${b}° = ${180 - a - b}°.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(20, 80), c.int(20, 80)]
      return c.num(
        `Num triângulo, dois ângulos internos medem ${a}° e ${b}°. Quanto mede o ângulo externo junto ao terceiro vértice?`,
        a + b,
        `O externo é a soma dos dois internos não adjacentes: ${a}° + ${b}° = ${a + b}°.`,
      )
    },
    (c) => {
      const n = c.int(4, 20)
      return c.num(
        `Quanto somam os ângulos internos de um polígono de ${n} lados?`,
        (n - 2) * 180,
        `(${n} − 2) × 180° = ${(n - 2) * 180}°.`,
      )
    },
    (c) => {
      const [n, name] = c.pick(REGULAR)
      return c.num(
        `Quanto mede cada ângulo interno de um ${name}?`,
        ((n - 2) * 180) / n,
        `(${n} − 2) × 180° / ${n} = ${((n - 2) * 180) / n}°.`,
      )
    },
    (c) => {
      const [n, name] = c.pick(REGULAR)
      return c.num(`Quanto mede cada ângulo externo de um ${name}?`, 360 / n, `360° / ${n} = ${360 / n}°.`)
    },
    (c) => {
      const [n] = c.pick(REGULAR)
      return c.num(
        `Um polígono regular tem ângulos internos de ${((n - 2) * 180) / n}°. Quantos lados tem?`,
        n,
        `O externo mede 180° − ${((n - 2) * 180) / n}° = ${360 / n}°, e 360° / ${360 / n}° = ${n} lados.`,
      )
    },
    (c) => {
      const vertex = 2 * c.int(10, 80)
      return c.num(
        `Num triângulo isósceles, o ângulo entre os dois lados iguais mede ${vertex}°. Quanto mede cada ângulo da base?`,
        (180 - vertex) / 2,
        `(180° − ${vertex}°) / 2 = ${(180 - vertex) / 2}°.`,
      )
    },
    (c) => {
      const [a, supplementary] = [c.int(5, 85), c.int(0, 1) === 1]
      return c.num(
        `Quanto mede o ${supplementary ? 'suplementar' : 'complementar'} de ${a}°?`,
        (supplementary ? 180 : 90) - a,
        `${supplementary ? 180 : 90}° − ${a}° = ${(supplementary ? 180 : 90) - a}°.`,
      )
    },
    (c) => {
      const [a, alternate] = [c.int(30, 150), c.int(0, 1) === 1]
      return c.num(
        `Duas retas paralelas são cortadas por uma secante. Um ângulo mede ${a}°. Quanto mede o seu ${alternate ? 'alterno interno' : 'colateral interno'}?`,
        alternate ? a : 180 - a,
        alternate ? `Alternos internos são iguais: ${a}°.` : `Colaterais internos somam 180°: ${180 - a}°.`,
      )
    },
  ],
})
