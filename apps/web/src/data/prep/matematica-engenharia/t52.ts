import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 52: solids, volume and surface area. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 9.6; written from
// scratch.

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't52',
  intro: [
    'O volume de um prisma ou de um cilindro é a área da base vezes a altura: caixa a × b × c, cubo a³, cilindro πr²h. Uma pirâmide ou um cone com a mesma base e altura tem um terço desse volume: cone πr²h/3. A esfera tem volume 4/3 × πr³.',
    'A área da superfície é o que se gasta de material a forrar o sólido: cubo 6a², caixa 2(ab + ac + bc), cilindro 2πr² (as tampas) + 2πrh (a parte lateral), esfera 4πr².',
    'As unidades contam muito na Engenharia: 1 m³ = 1000 L e 1 dm³ = 1 L. Ao ampliar um sólido com razão k, a área multiplica por k² e o volume por k³: um depósito com o dobro das medidas leva oito vezes mais água.',
  ],
  rule: 'Prisma e cilindro: área da base × altura · pirâmide e cone: um terço · esfera: 4/3 πr³, área 4πr² · cilindro: área 2πr² + 2πrh · 1 m³ = 1000 L.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Caixa 2 × 3 × 4 m: volume 24 m³ = 24 000 L', note: '1 m³ = 1000 L.' },
        { text: 'Cilindro r = 1 m, h = 2 m: πr²h = 2π ≈ 6,28 m³', note: 'Base vezes altura.' },
        { text: 'Cone com a mesma base e altura: 2π/3 ≈ 2,09 m³', note: 'Um terço do cilindro.' },
        { text: 'Esfera r = 3: volume 36π ≈ 113,10', note: '4/3 × π × 27.' },
        { text: 'Volume do cubo de aresta 3 = 9?', note: 'Erro comum: é 3³ = 27; 9 é a área de uma face.' },
      ],
    },
  ],
  points: [
    'Prisma e cilindro: base × altura.',
    'Pirâmide e cone: um terço.',
    'Esfera: 4/3 πr³ e 4πr².',
    '1 m³ = 1000 L; volumes × k³ ao ampliar.',
  ],
  quiz: [
    { prompt: 'Qual é o volume de um cubo de aresta 3?', options: ['27', '9', '18'], answer: 0 },
    { prompt: 'Quantos litros tem 1 m³?', options: ['100', '1000', '10'], answer: 1 },
    {
      prompt: 'Um cone e um cilindro têm a mesma base e altura. O volume do cone é…',
      options: ['igual', 'metade', 'um terço'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, area] = [c.int(2, 15), c.int(0, 1) === 1]
      return c.num(
        `Um cubo tem ${a} cm de aresta. Qual é ${area ? 'a área total' : 'o volume'}?`,
        area ? 6 * a * a : a ** 3,
        area ? `6 faces de ${a * a} cm²: ${6 * a * a} cm².` : `${a}³ = ${a ** 3} cm³.`,
      )
    },
    (c) => {
      const [a, b, h] = [c.int(2, 12), c.int(2, 12), c.int(2, 12)]
      return c.num(
        `Qual é o volume de uma caixa de ${a} × ${b} × ${h} cm?`,
        a * b * h,
        `${a} × ${b} × ${h} = ${a * b * h} cm³.`,
      )
    },
    (c) => {
      const [r, h] = [c.int(1, 10), c.int(1, 20)]
      return c.num(
        `Um depósito cilíndrico tem raio ${r} m e altura ${h} m. Qual é o volume? (2 casas decimais)`,
        two(Math.PI * r * r * h),
        `π × ${r * r} × ${h} = ${r * r * h}π ≈ ${dec(two(Math.PI * r * r * h))} m³.`,
        0.011,
      )
    },
    (c) => {
      const [r, h] = [c.int(1, 10), c.int(1, 20)]
      return c.num(
        `Um cone tem raio ${r} cm e altura ${h} cm. Qual é o volume? (2 casas decimais)`,
        two((Math.PI * r * r * h) / 3),
        `π × ${r * r} × ${h} / 3 ≈ ${dec(two((Math.PI * r * r * h) / 3))} cm³.`,
        0.011,
      )
    },
    (c) => {
      const r = c.int(1, 12)
      return c.num(
        `Qual é o volume de uma esfera de raio ${r} cm? (2 casas decimais)`,
        two((4 / 3) * Math.PI * r ** 3),
        `4/3 × π × ${r ** 3} ≈ ${dec(two((4 / 3) * Math.PI * r ** 3))} cm³.`,
        0.011,
      )
    },
    (c) => {
      const r = c.int(1, 12)
      return c.num(
        `Qual é a área da superfície de uma esfera de raio ${r} m? (2 casas decimais)`,
        two(4 * Math.PI * r * r),
        `4π × ${r * r} ≈ ${dec(two(4 * Math.PI * r * r))} m².`,
        0.011,
      )
    },
    (c) => {
      const [a, b, h] = [c.int(1, 6), c.int(1, 6), c.int(1, 4)]
      return c.num(
        `Um tanque de água mede ${a} × ${b} × ${h} m. Quantos litros leva?`,
        a * b * h * 1000,
        `${a * b * h} m³ × 1000 = ${thousands(a * b * h * 1000)} L.`,
      )
    },
    (c) => {
      const [r, h] = [c.int(1, 10), c.int(1, 20)]
      return c.num(
        `Quanta chapa é precisa para a parte lateral de um tubo cilíndrico de raio ${r} cm e altura ${h} cm? (2 casas decimais)`,
        two(2 * Math.PI * r * h),
        `2π × ${r} × ${h} = ${2 * r * h}π ≈ ${dec(two(2 * Math.PI * r * h))} cm².`,
        0.011,
      )
    },
    (c) => {
      const [volume, k] = [c.int(2, 50), c.int(2, 4)]
      return c.num(
        `Um depósito leva ${volume} m³. Outro com todas as medidas ${k} vezes maiores leva quanto?`,
        volume * k ** 3,
        `O volume multiplica por ${k}³ = ${k ** 3}: ${volume * k ** 3} m³.`,
      )
    },
  ],
})
