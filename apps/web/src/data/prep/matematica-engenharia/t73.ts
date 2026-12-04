import { dec, evaluate, factor, frac, poly } from '../kit'
import { topic } from './topic'

// Topic 73: average and instantaneous rate of change. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.4;
// written from scratch.

export default topic({
  id: 't73',
  intro: [
    'A taxa de variação média de f no intervalo [a, b] é TVM = (f(b) − f(a)) / (b − a): quanto f muda, em média, por cada unidade de x. No gráfico, é o declive da reta secante que une (a, f(a)) a (b, f(b)). Se f é a posição de um carro, a TVM é a velocidade média.',
    'Encolhendo o intervalo, [a, a + h] com h → 0, a TVM aproxima-se da taxa de variação instantânea: f′(a) = lim (h → 0) (f(a + h) − f(a)) / h. É a derivada de f em a, o declive da reta tangente ao gráfico nesse ponto e, no exemplo do carro, a velocidade que o velocímetro marca.',
    'Para f(x) = x², por exemplo, (f(a + h) − f(a))/h = (2ah + h²)/h = 2a + h → 2a. Com valores pequenos de h (0,1; 0,01) a TVM já dá uma boa aproximação de f′(a).',
  ],
  rule: 'TVM em [a, b] = (f(b) − f(a)) / (b − a) (declive da secante) · f′(a) = lim (h → 0) (f(a + h) − f(a)) / h (declive da tangente).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x² em [1, 3]: (9 − 1)/2 = 4', note: 'Declive da secante.' },
        {
          text: 's(t) = 5t² metros: velocidade média entre 1 e 3 s = (45 − 5)/2 = 20 m/s',
          note: 'TVM da posição.',
        },
        { text: 'f(x) = x²: f′(3) = lim (6h + h²)/h = 6', note: 'Pela definição.' },
        { text: 'f(x) = x² em [3; 3,1]: TVM = 6,1', note: 'Perto de f′(3) = 6.' },
        {
          text: 'TVM de x² em [1, 3] = (3² − 1²)/3 = 8/3?',
          note: 'Erro comum: divide-se por b − a = 2, não por b.',
        },
      ],
    },
  ],
  points: [
    'TVM = Δf / Δx: declive da secante.',
    'f′(a): limite da TVM quando h → 0.',
    'f′(a) é o declive da tangente.',
    'Posição → velocidade.',
  ],
  quiz: [
    { prompt: 'Qual é a TVM de f(x) = x² em [0, 2]?', options: ['2', '4', '1'], answer: 0 },
    {
      prompt: 'A derivada f′(a) é o declive da reta…',
      options: ['secante', 'tangente em a', 'horizontal'],
      answer: 1,
    },
    {
      prompt: 'Um carro anda 150 km em 2 horas. A velocidade média é…',
      options: ['300 km/h', '150 km/h', '75 km/h'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [coefs, p, gap] = [
        [c.int(1, 4) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9)],
        c.int(-4, 3),
        c.int(1, 4),
      ]
      const q = p + gap
      const [fp, fq] = [evaluate(coefs, p), evaluate(coefs, q)]
      return c.num(
        `Qual é a taxa de variação média de f(x) = ${poly(coefs)} no intervalo [${dec(p)}, ${dec(q)}]?`,
        (fq - fp) / gap,
        `(f(${dec(q)}) − f(${dec(p)})) / (${dec(q)} − ${factor(p)}) = (${dec(fq)} − ${factor(fp)}) / ${gap} = ${dec((fq - fp) / gap)}.`,
      )
    },
    (c) => {
      const [m, b, p, q] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-5, 0), c.int(1, 6)]
      return c.num(
        `Qual é a taxa de variação média de f(x) = ${poly([m, b])} em [${dec(p)}, ${dec(q)}]?`,
        m,
        `Numa função afim a TVM é sempre o declive: ${dec(m)}.`,
      )
    },
    (c) => {
      const [k, t1, gap] = [c.pick([2, 3, 4, 5] as const), c.int(0, 4), c.int(1, 4)]
      const t2 = t1 + gap
      return c.num(
        `Um objeto percorre s(t) = ${k}t² metros em t segundos. Qual é a velocidade média entre t = ${t1} e t = ${t2}? (m/s)`,
        k * (t1 + t2),
        `(${k * t2 * t2} − ${k * t1 * t1}) / ${gap} = ${k * (t1 + t2)} m/s.`,
      )
    },
    (c) => {
      const a = c.int(1, 9) * c.pick([1, -1] as const)
      return c.num(
        `Para f(x) = x², calcula f′(${dec(a)}) = lim (h → 0) (f(${dec(a)} + h) − f(${dec(a)})) / h.`,
        2 * a,
        `(${factor(a)} + h)² − ${a * a} = ${dec(2 * a)}h + h²; a dividir por h dá ${dec(2 * a)} + h → ${dec(2 * a)}.`,
      )
    },
    (c) => {
      const [p, gap, fp, m] = [
        c.int(0, 5),
        c.int(2, 5),
        c.int(10, 60),
        c.int(1, 9) * c.pick([1, -1] as const),
      ]
      const q = p + gap
      return c.num(
        `A temperatura de uma peça era ${fp} °C às ${p} h e ${fp + m * gap} °C às ${q} h. Qual foi a taxa de variação média, em °C por hora?`,
        m,
        `(${fp + m * gap} − ${fp}) / (${q} − ${p}) = ${dec(m * gap)} / ${gap} = ${dec(m)} °C/h.`,
      )
    },
    (c) => {
      const [p, gap] = [c.int(1, 6), c.int(1, 5)]
      const q = p + gap
      return c.ask(
        `Qual é a taxa de variação média de f(x) = 1/x em [${p}, ${q}]?`,
        frac(-1, p * q),
        [frac(1, p * q), frac(-1, q - p), frac(1, p)],
        `(1/${q} − 1/${p}) / ${gap} = (${frac(p - q, p * q)}) / ${gap} = ${frac(-1, p * q)}.`,
      )
    },
    (c) => {
      const [p, gap] = [c.int(1, 6), c.int(1, 5)]
      const q = p + gap
      return c.ask(
        `Qual é a taxa de variação média de f(x) = √x em [${p * p}, ${q * q}]?`,
        frac(1, p + q),
        [frac(1, q - p), frac(gap, q * q), frac(1, 2 * p)],
        `(${q} − ${p}) / (${q * q} − ${p * p}) = ${gap} / ${q * q - p * p} = ${frac(1, p + q)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 5) * c.pick([1, -1] as const)
      return c.num(
        `Para f(x) = x³, calcula f′(${dec(a)}) pela definição.`,
        3 * a * a,
        `(${factor(a)} + h)³ − ${dec(a ** 3)} = ${3 * a * a}h + ${dec(3 * a)}h² + h³; a dividir por h e com h → 0 fica ${3 * a * a}.`,
      )
    },
    (c) => {
      const [a, b, x0, h] = [c.int(1, 5), c.int(-6, 6), c.int(-3, 3), c.pick([0.1, 0.01] as const)]
      const tvm = 2 * a * x0 + b + a * h
      return c.num(
        `Para f(x) = ${poly([a, b, 0])}, calcula a TVM em [${dec(x0)}; ${dec(x0 + h)}] (o valor aproxima f′(${dec(x0)})). (decimal)`,
        tvm,
        `A TVM em [x₀, x₀ + h] é ${2 * a}x₀ ${b < 0 ? '−' : '+'} ${Math.abs(b)} + ${a}h = ${dec(tvm)}, perto de f′(${dec(x0)}) = ${dec(2 * a * x0 + b)}.`,
        0.0001,
      )
    },
  ],
})
