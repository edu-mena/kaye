import { dec } from '../kit'
import { topic } from './topic'

// Topic 50: Pythagoras and similar figures. Theme from OpenStax Prealgebra 2e (CC BY 4.0), sections 9.4 and 9.5;
// written from scratch.

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const

/** Boxes with a whole space diagonal: a, b, c and √(a² + b² + c²). */
const BOXES = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [2, 6, 9, 11],
  [4, 4, 7, 9],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
] as const

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't50',
  intro: [
    'Num triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos: c² = a² + b² (teorema de Pitágoras). Com dois lados encontra-se o terceiro; e o recíproco também vale: se a² + b² = c², o triângulo é retângulo.',
    'Duas figuras são semelhantes quando uma é uma ampliação ou redução da outra: os ângulos são iguais e os lados proporcionais, todos multiplicados pela mesma razão k. As áreas ficam multiplicadas por k² e os volumes por k³.',
    'É o teorema de Tales na prática: um poste e uma árvore ao sol fazem triângulos semelhantes com as sombras, e a razão altura/sombra é a mesma. Em três dimensões, a diagonal de uma caixa a × b × c mede √(a² + b² + c²).',
  ],
  rule: 'c² = a² + b² (c é a hipotenusa) · a² + b² = c² ⇒ triângulo retângulo · semelhança de razão k: lados × k, áreas × k², volumes × k³ · diagonal de uma caixa: √(a² + b² + c²).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Catetos 9 e 12: c = √(81 + 144) = √225 = 15', note: 'Pitágoras.' },
        {
          text: 'Hipotenusa 13 e cateto 5: o outro é √(169 − 25) = 12',
          note: 'Subtrair para achar um cateto.',
        },
        { text: 'Poste de 2 m com sombra de 3 m; sombra da árvore 12 m: altura 8 m', note: '2/3 = h/12.' },
        { text: 'Razão 3: um terreno de 50 m² passa a 450 m²', note: 'A área multiplica por 3² = 9.' },
        { text: 'Catetos 3 e 4: hipotenusa 7?', note: 'Erro comum: somar os lados em vez dos quadrados.' },
      ],
    },
  ],
  points: [
    'c² = a² + b², com c em frente ao ângulo reto.',
    'Para um cateto: subtrai os quadrados.',
    'Semelhança k: lados × k, áreas × k², volumes × k³.',
    'Diagonal de uma caixa: √(a² + b² + c²).',
  ],
  quiz: [
    { prompt: 'Os catetos medem 6 e 8. Quanto mede a hipotenusa?', options: ['10', '14', '12'], answer: 0 },
    {
      prompt: 'Duas figuras são semelhantes com razão 2. A razão das áreas é…',
      options: ['2', '4', '8'],
      answer: 1,
    },
    {
      prompt: 'Um triângulo de lados 5, 12 e 13 é…',
      options: ['acutângulo', 'obtusângulo', 'retângulo'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[a, b, h], k] = [c.pick(TRIPLES), c.int(1, 4)]
      return c.num(
        `Os catetos de um triângulo retângulo medem ${a * k} e ${b * k}. Quanto mede a hipotenusa?`,
        h * k,
        `√(${(a * k) ** 2} + ${(b * k) ** 2}) = √${(h * k) ** 2} = ${h * k}.`,
      )
    },
    (c) => {
      const [[a, b, h], k] = [c.pick(TRIPLES), c.int(1, 3)]
      return c.num(
        `A hipotenusa de um triângulo retângulo mede ${h * k} e um cateto ${a * k}. Quanto mede o outro cateto?`,
        b * k,
        `√(${(h * k) ** 2} − ${(a * k) ** 2}) = √${(b * k) ** 2} = ${b * k}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 15), c.int(2, 15)]
      const h = Math.sqrt(a * a + b * b)
      return c.num(
        `Os catetos medem ${a} cm e ${b} cm. Quanto mede a hipotenusa? (2 casas decimais)`,
        two(h),
        `√(${a * a} + ${b * b}) = √${a * a + b * b} ≈ ${dec(two(h))} cm.`,
        0.011,
      )
    },
    (c) => {
      const [[a, b, h], k, right] = [c.pick(TRIPLES), c.int(1, 3), c.int(0, 1) === 1]
      const last = right ? h * k : h * k + 1
      return c.ask(
        `Um triângulo tem lados ${a * k}, ${b * k} e ${last}. É retângulo?`,
        right ? 'Sim' : 'Não',
        [right ? 'Não' : 'Sim'],
        `${(a * k) ** 2} + ${(b * k) ** 2} = ${(h * k) ** 2}, e ${last}² = ${last * last}: ${right ? 'iguais' : 'diferentes'}.`,
      )
    },
    (c) => {
      const [side, k] = [c.int(2, 12), c.pick([1.5, 2, 2.5, 3, 4] as const)]
      return c.num(
        `Dois triângulos são semelhantes com razão ${dec(k)}. Um lado do menor mede ${side} cm. Quanto mede o lado correspondente do maior?`,
        side * k,
        `${side} × ${dec(k)} = ${dec(side * k)} cm.`,
        0.001,
      )
    },
    (c) => {
      const [pole, shadow, m] = [c.int(1, 3), c.int(2, 5), c.int(2, 8)]
      return c.num(
        `Um poste de ${pole} m faz uma sombra de ${shadow} m. À mesma hora, um prédio faz uma sombra de ${shadow * m} m. Qual é a altura do prédio?`,
        pole * m,
        `Triângulos semelhantes: ${pole}/${shadow} = h/${shadow * m}, logo h = ${pole * m} m.`,
      )
    },
    (c) => {
      const [area, k] = [c.int(2, 50), c.int(2, 5)]
      return c.num(
        `Uma planta tem uma divisão de ${area} m². Numa ampliação de razão ${k}, que área tem?`,
        area * k * k,
        `A área multiplica por ${k}² = ${k * k}: ${area * k * k} m².`,
      )
    },
    (c) => {
      const [[a, b, h], k] = [c.pick(TRIPLES), c.int(1, 5)]
      return c.num(
        `Um ecrã retangular mede ${a * k} × ${b * k} cm. Quanto mede a diagonal?`,
        h * k,
        `√(${(a * k) ** 2} + ${(b * k) ** 2}) = ${h * k} cm.`,
      )
    },
    (c) => {
      const [a, b, d, diagonal] = c.pick(BOXES)
      return c.num(
        `Uma caixa mede ${a} × ${b} × ${d} m. Quanto mede a diagonal espacial?`,
        diagonal,
        `√(${a * a} + ${b * b} + ${d * d}) = √${diagonal * diagonal} = ${diagonal} m.`,
      )
    },
  ],
})
