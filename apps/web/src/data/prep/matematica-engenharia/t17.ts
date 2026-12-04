import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 17: what a function is. Theme from College Algebra 2e (CC BY 4.0), section 3.1; written from scratch.

export default topic({
  id: 't17',
  intro: [
    'Uma função é uma regra que, a cada elemento x de um conjunto de partida (o domínio), faz corresponder exatamente UM elemento, a imagem f(x). O conjunto das imagens chama-se contradomínio. A conta de luz em função dos kWh gastos, a distância em função do tempo: cada entrada dá uma só saída.',
    'f(x) = 2x + 3 diz o que fazer a cada x: multiplicar por 2 e somar 3. Calcular f(4) é trocar x por 4: f(4) = 2 × 4 + 3 = 11. Com números negativos, usa parênteses: f(−1) = 2 × (−1) + 3 = 1.',
    'Uma relação em que o mesmo x tem duas imagens diferentes não é função. Mas duas entradas com a mesma imagem é normal: em f(x) = x², f(2) = f(−2) = 4. Ao calcular f(x + 1), troca-se cada x por (x + 1), com os parênteses.',
  ],
  rule: 'Função: a cada x do domínio, exatamente uma imagem f(x) · calcular f(a) é trocar x por (a) · o mesmo x nunca tem duas imagens.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 3x − 1: f(2) = 5 e f(−2) = −7', note: 'Trocar x pelo número, com parênteses.' },
        { text: 'g(x) = x² − x: g(−3) = 9 + 3 = 12', note: '(−3)² = 9 e −(−3) = +3.' },
        { text: 'f(x) = 2x + 3 e f(x) = 13 ⇔ x = 5', note: 'Do resultado para o x: resolver a equação.' },
        { text: '{(1, 4), (2, 5), (1, 6)} não é função', note: 'O 1 tem duas imagens, 4 e 6.' },
        { text: 'f(x) = 2x + 3: f(x + 1) = 2x + 5, não 2x + 4', note: 'Erro comum: somar 1 ao fim.' },
      ],
    },
  ],
  points: [
    'Função: cada x tem exatamente uma imagem.',
    'Valores diferentes de x podem ter a mesma imagem.',
    'f(a): troca x por (a), com parênteses.',
    'Dado f(x) = k, encontra-se x resolvendo a equação.',
  ],
  quiz: [
    { prompt: 'Se f(x) = 2x + 3, quanto é f(4)?', options: ['9', '11', '14'], answer: 1 },
    {
      prompt: 'Numa função, a cada x do domínio corresponde…',
      options: ['exatamente uma imagem', 'pelo menos duas imagens', 'qualquer número de imagens'],
      answer: 0,
    },
    { prompt: 'Se f(x) = x², quanto é f(−3)?', options: ['−9', '6', '9'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, v] = [c.int(2, 9) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-6, 6)]
      return c.num(
        `Se f(x) = ${poly([a, b])}, quanto é f(${dec(v)})?`,
        a * v + b,
        `f(${dec(v)}) = ${dec(a)} × (${dec(v)})${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${dec(a * v + b)}.`,
      )
    },
    (c) => {
      const [b, k, v] = [c.int(-6, 6), c.int(-9, 9), c.int(-5, 5)]
      return c.num(
        `Se g(x) = ${poly([1, b, k])}, quanto é g(${dec(v)})?`,
        v * v + b * v + k,
        `g(${dec(v)}) = (${dec(v)})² ${b * v < 0 ? '−' : '+'} ${Math.abs(b * v)} ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(v * v + b * v + k)}.`,
      )
    },
    (c) => {
      const [a, b, x] = [c.int(2, 9), c.int(-9, 9), c.int(-6, 10)]
      return c.num(
        `Se f(x) = ${poly([a, b])}, para que valor de x se tem f(x) = ${dec(a * x + b)}?`,
        x,
        `${poly([a, b])} = ${dec(a * x + b)} ⇔ ${a}x = ${dec(a * x)} ⇔ x = ${dec(x)}.`,
      )
    },
    (c) => {
      const xs = [1, 2, 3, 4]
      const ys = xs.map(() => c.int(-5, 9))
      const repeat = c.int(0, 1) === 1
      const pairs = xs.map((x, at) => `(${x}, ${dec(ys[at] ?? 0)})`)
      if (repeat) pairs.push(`(${c.int(1, 4)}, ${dec(c.int(10, 15))})`)
      return c.ask(
        `A relação {${pairs.join(', ')}} é uma função?`,
        repeat ? 'Não' : 'Sim',
        [repeat ? 'Sim' : 'Não'],
        repeat
          ? 'Há um x com duas imagens diferentes: não é função.'
          : 'Cada x aparece uma só vez: é função (imagens repetidas não fazem mal).',
      )
    },
    (c) => {
      const [a, b, p, q] = [c.int(2, 6), c.int(-9, 9), c.int(-5, 5), c.int(-5, 5)]
      return c.num(
        `Se f(x) = ${poly([a, b])}, quanto é f(${dec(p)}) − f(${dec(q)})?`,
        a * (p - q),
        `f(${dec(p)}) = ${dec(a * p + b)} e f(${dec(q)}) = ${dec(a * q + b)}; a diferença é ${dec(a * (p - q))}.`,
      )
    },
    (c) => {
      const [a, b, v] = [c.int(1, 9), c.int(2, 5), c.int(-6, 6)]
      const value = v < 0 ? v + a : b * v
      return c.num(
        `f(x) = x + ${a} se x < 0, e f(x) = ${b}x se x ≥ 0. Quanto é f(${dec(v)})?`,
        value,
        v < 0
          ? `${dec(v)} < 0, por isso usa-se x + ${a}: ${dec(v)} + ${a} = ${dec(value)}.`
          : `${dec(v)} ≥ 0, por isso usa-se ${b}x: ${b} × ${dec(v)} = ${dec(value)}.`,
      )
    },
    (c) => {
      const [fixed, per, gb] = [500 * c.int(2, 8), 50 * c.int(2, 6), c.int(1, 30)]
      return c.num(
        `Um tarifário de dados custa c(g) = ${fixed} + ${per}g Kz, com g em GB. Quanto é c(${gb})?`,
        fixed + per * gb,
        `c(${gb}) = ${fixed} + ${per} × ${gb} = ${fixed + per * gb} Kz.`,
      )
    },
    (c) => {
      const [a, b, h] = [c.int(2, 7), c.int(-9, 9), c.int(1, 4)]
      return c.ask(
        `Se f(x) = ${poly([a, b])}, quanto é f(x + ${h})?`,
        poly([a, a * h + b]),
        [poly([a, b + h]), poly([a + h, b]), poly([a, a * b])],
        `Troca x por (x + ${h}): ${a}(x + ${h}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${poly([a, a * h + b])}.`,
      )
    },
    (c) => {
      const [a, v] = [c.int(1, 5), c.int(1, 6)]
      return c.ask(
        `Se f(x) = x² + ${a}, que outro valor de x tem a mesma imagem que x = ${v}?`,
        `x = ${dec(-v)}`,
        [`x = ${v + 1}`, `x = ${v * v}`, 'Nenhum'],
        `f(${v}) = f(${dec(-v)}) = ${v * v + a}, porque (${dec(-v)})² = ${v}².`,
      )
    },
  ],
})
