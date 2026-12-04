import { dec, frac, trig } from '../kit'
import { topic } from './topic'

// Topic 41: trigonometric ratios in a right triangle. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0),
// section 7.2; written from scratch.

/** Pythagorean triples: legs a, b and hypotenuse c. */
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
] as const

const two = (value: number) => Math.round(value * 100) / 100
const sine = (degrees: number) => Math.sin((degrees * Math.PI) / 180)

export default topic({
  id: 't41',
  intro: [
    'Num triângulo retângulo, cada ângulo agudo α tem três razões que só dependem do ângulo, não do tamanho do triângulo. O seno é cateto oposto a dividir pela hipotenusa; o cosseno, cateto adjacente sobre a hipotenusa; a tangente, cateto oposto sobre cateto adjacente.',
    'Uma forma de as decorar: SOH-CAH-TOA (Seno = Oposto/Hipotenusa, Cosseno = Adjacente/Hipotenusa, Tangente = Oposto/Adjacente). O "oposto" e o "adjacente" mudam conforme o ângulo de que se fala; a hipotenusa é sempre o lado maior, em frente ao ângulo reto.',
    'Com estas razões encontram-se lados e alturas que não se podem medir diretamente: a altura de um prédio pela sua sombra, o comprimento de uma rampa, a altura a que chega uma escada. Na calculadora, confirma que está em graus (DEG).',
  ],
  rule: 'sen α = oposto/hipotenusa · cos α = adjacente/hipotenusa · tg α = oposto/adjacente · a hipotenusa está em frente ao ângulo reto · calculadora em graus.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Catetos 3 e 4, hipotenusa 5: sen α = 3/5, cos α = 4/5, tg α = 3/4',
          note: 'α é o ângulo em frente ao 3.',
        },
        { text: 'Hipotenusa 10 e α = 30°: oposto = 10 × sen 30° = 5', note: 'Isolar o lado na razão.' },
        {
          text: 'Sombra de 12 m, sol a 40°: altura = 12 × tg 40° ≈ 10,07 m',
          note: 'Tangente: oposto sobre adjacente.',
        },
        {
          text: 'Escada de 6 m a 70° do chão: altura = 6 × sen 70° ≈ 5,64 m',
          note: 'A escada é a hipotenusa.',
        },
        { text: 'sen α = 4/5 para o ângulo em frente ao 3?', note: 'Erro comum: trocar oposto e adjacente.' },
      ],
    },
  ],
  points: [
    'SOH-CAH-TOA.',
    'Oposto e adjacente dependem do ângulo escolhido.',
    'A hipotenusa é o maior lado.',
    'Calculadora em graus.',
  ],
  quiz: [
    {
      prompt: 'O seno de um ângulo agudo é…',
      options: [
        'cateto oposto / hipotenusa',
        'cateto adjacente / hipotenusa',
        'cateto oposto / cateto adjacente',
      ],
      answer: 0,
    },
    {
      prompt: 'Num triângulo de lados 3, 4 e 5, qual é a tangente do ângulo em frente ao 3?',
      options: ['4/3', '3/4', '3/5'],
      answer: 1,
    },
    {
      prompt: 'Num triângulo de lados 6, 8 e 10, qual é o cosseno do ângulo em frente ao 6?',
      options: ['3/5', '4/3', '4/5'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `Um triângulo retângulo tem catetos ${a} e ${b} e hipotenusa ${h}. Qual é o seno do ângulo em frente ao ${a}?`,
        frac(a, h),
        [frac(b, h), frac(a, b), frac(h, a)],
        `Oposto sobre hipotenusa: ${a}/${h}.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `Um triângulo retângulo tem catetos ${a} e ${b} e hipotenusa ${h}. Qual é o cosseno do ângulo em frente ao ${a}?`,
        frac(b, h),
        [frac(a, h), frac(b, a), frac(h, b)],
        `O adjacente a esse ângulo é o ${b}: ${b}/${h}.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `Um triângulo retângulo tem catetos ${a} e ${b} e hipotenusa ${h}. Qual é a tangente do ângulo em frente ao ${b}?`,
        frac(b, a),
        [frac(a, b), frac(b, h), frac(a, h)],
        `Para esse ângulo, o oposto é ${b} e o adjacente é ${a}: ${b}/${a}.`,
      )
    },
    (c) => {
      const [[a, , h], k] = [c.pick(TRIPLES), c.int(2, 5)]
      return c.num(
        `A hipotenusa de um triângulo retângulo mede ${h * k} e sen α = ${a}/${h}. Quanto mede o cateto oposto a α?`,
        a * k,
        `oposto = hipotenusa × sen α = ${h * k} × ${a}/${h} = ${a * k}.`,
      )
    },
    (c) => {
      const [angle, hyp] = [c.int(15, 75), c.int(5, 50)]
      return c.num(
        `Num triângulo retângulo, a hipotenusa mede ${hyp} cm e um ângulo mede ${angle}°. Quanto mede o cateto oposto a esse ângulo? (2 casas decimais)`,
        two(hyp * sine(angle)),
        `${hyp} × sen ${angle}° ≈ ${dec(two(hyp * sine(angle)))} cm.`,
        0.011,
      )
    },
    (c) => {
      const [length, angle] = [c.int(3, 12), c.int(55, 80)]
      return c.num(
        `Uma escada de ${length} m está encostada a uma parede e faz ${angle}° com o chão. A que altura chega? (2 casas decimais)`,
        two(length * sine(angle)),
        `A escada é a hipotenusa: ${length} × sen ${angle}° ≈ ${dec(two(length * sine(angle)))} m.`,
        0.011,
      )
    },
    (c) => {
      const [angle, fn] = [c.pick([30, 45, 60] as const), c.pick(['sen', 'cos', 'tg'] as const)]
      return c.ask(
        `Um ângulo agudo α tem ${fn} α = ${trig(fn, angle)}. Quanto mede α?`,
        `${angle}°`,
        ['30°', '45°', '60°', '90°'].filter((option) => option !== `${angle}°`),
        `${fn} ${angle}° = ${trig(fn, angle)}.`,
      )
    },
    (c) => {
      const [shadow, angle] = [c.int(5, 40), c.int(20, 70)]
      const height = shadow * Math.tan((angle * Math.PI) / 180)
      return c.num(
        `Um prédio faz uma sombra de ${shadow} m quando o sol está a ${angle}° de altura. Qual é a altura do prédio? (2 casas decimais)`,
        two(height),
        `tg ${angle}° = altura / ${shadow}, logo altura = ${shadow} × tg ${angle}° ≈ ${dec(two(height))} m.`,
        0.011,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `Num triângulo retângulo, sen α = ${a}/${h}. Quanto é cos α?`,
        frac(b, h),
        [frac(a, h), frac(h - a, h), frac(a, b)],
        `O outro cateto: √(${h}² − ${a}²) = √${h * h - a * a} = ${b}; cos α = ${b}/${h}.`,
      )
    },
  ],
})
