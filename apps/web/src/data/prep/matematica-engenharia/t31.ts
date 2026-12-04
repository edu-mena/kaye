import { dec, evaluate, minusX, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 31: operations with polynomials and Ruffini's rule. Theme from College Algebra 2e (CC BY 4.0), sections 1.4
// and 5.4; written from scratch.

/** Product of two polynomials given by their coefficients, highest power first. */
function times(p: number[], q: number[]): number[] {
  const out = Array<number>(p.length + q.length - 1).fill(0)
  p.forEach((a, i) => q.forEach((b, j) => (out[i + j] = (out[i + j] ?? 0) + a * b)))
  return out
}

const plus = (p: number[], q: number[]) => p.map((a, at) => a + (q[at] ?? 0))

export default topic({
  id: 't31',
  intro: [
    'Um polinómio é uma soma de termos do tipo axⁿ, com n inteiro não negativo. O grau é o maior expoente com coeficiente diferente de zero. Somar e subtrair é juntar os termos semelhantes (o mesmo grau); ao subtrair, o menos troca o sinal de todos os termos do segundo polinómio.',
    'Multiplicar é usar a distributiva: cada termo do primeiro multiplica cada termo do segundo, e no fim juntam-se os semelhantes. O grau do produto é a soma dos graus.',
    'Para dividir por (x − a) usa-se a regra de Ruffini: escrevem-se os coeficientes (com 0 nos graus que faltam), baixa-se o primeiro, e repete-se "multiplica por a e soma ao seguinte". Os números obtidos são os coeficientes do quociente (um grau abaixo) e o último é o resto.',
  ],
  rule: 'Grau do produto = soma dos graus · subtrair: trocar todos os sinais do segundo · Ruffini por (x − a): baixa, multiplica por a, soma; o último número é o resto · coeficiente 0 nos graus que faltam.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(3x² + 2x − 1) − (x² − 4x + 5) = 2x² + 6x − 6', note: 'O menos troca os três sinais.' },
        { text: '(x + 2)(x² − 3x + 1) = x³ − x² − 5x + 2', note: 'Cada termo por cada termo.' },
        {
          text: '(x³ − 7x + 6) ÷ (x − 2): 1 | 2 | −3 | 0',
          note: 'Ruffini com 1, 0, −7, 6 e a = 2: quociente x² + 2x − 3, resto 0.',
        },
        { text: 'Grau de (x² + 1)(x³ − x) = 2 + 3 = 5', note: 'Os graus somam-se.' },
        { text: 'Ruffini com 1, −7, 6 para x³ − 7x + 6', note: 'Erro comum: esquecer o 0 do x² que falta.' },
      ],
    },
  ],
  points: [
    'Somar: termos semelhantes. Subtrair: trocar os sinais do segundo.',
    'Multiplicar: cada termo por cada termo; os graus somam-se.',
    'Ruffini por (x − a): baixa, × a, soma.',
    'Põe 0 nos graus que faltam.',
  ],
  quiz: [
    { prompt: 'Qual é o grau de (x² + 1)(x³ − x)?', options: ['5', '6', '3'], answer: 0 },
    { prompt: 'Quanto é (x² + 3x) − (x² − x)?', options: ['6x', '4x', '2x² + 4x'], answer: 1 },
    { prompt: 'Qual é o resto da divisão de x² + 1 por x − 1?', options: ['0', '1', '2'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const p = [c.int(1, 5), c.int(-6, 6), c.int(-9, 9)]
      const q = [c.int(-4, 4) || 1, c.int(-6, 6), c.int(-9, 9)]
      return c.ask(
        `Quanto é (${poly(p)}) + (${poly(q)})?`,
        poly(plus(p, q)),
        [
          poly(
            plus(
              p,
              q.map((a) => -a),
            ),
          ),
          poly(plus(p, [q[0] ?? 0, -(q[1] ?? 0), q[2] ?? 0])),
          poly(plus(p, [q[0] ?? 0, q[1] ?? 0, -(q[2] ?? 0)])),
        ],
        'Juntam-se os termos do mesmo grau, somando os coeficientes.',
      )
    },
    (c) => {
      const p = [c.int(1, 5), c.int(-6, 6), c.int(-9, 9)]
      const q = [c.int(1, 4), c.int(-6, 6) || 2, c.int(-9, 9) || 3]
      return c.ask(
        `Quanto é (${poly(p)}) − (${poly(q)})?`,
        poly(
          plus(
            p,
            q.map((a) => -a),
          ),
        ),
        [
          poly(plus(p, q)),
          poly(plus(p, [-(q[0] ?? 0), q[1] ?? 0, q[2] ?? 0])),
          poly(plus(p, [-(q[0] ?? 0), -(q[1] ?? 0), q[2] ?? 0])),
        ],
        'O menos troca o sinal de todos os termos do segundo polinómio.',
      )
    },
    (c) => {
      const [a, p] = [c.int(-5, 5) || 1, [1, c.int(-5, 5), c.int(-6, 6)]]
      return c.ask(
        `Desenvolve (${minusX(-a)})(${poly(p)}).`,
        poly(times([1, a], p)),
        [
          poly(times([1, -a], p)),
          poly(plus([0, ...p], [1, a, 0, 0])),
          poly(times([1, a], [1, p[1] ?? 0, -(p[2] ?? 0)])),
        ],
        'Cada termo do primeiro multiplica cada termo do segundo; depois junta os semelhantes.',
      )
    },
    (c) => {
      const [m, n] = [c.int(1, 5), c.int(1, 5)]
      return c.num(
        `Qual é o grau de (x${m > 1 ? sup(m) : ''} + 1)(x${n > 1 ? sup(n) : ''} − 2)?`,
        m + n,
        `O grau do produto é a soma dos graus: ${m} + ${n} = ${m + n}.`,
      )
    },
    (c) => {
      const [b, k, a] = [c.int(-6, 6), c.int(-9, 9), c.int(-4, 4) || 2]
      return c.num(
        `Qual é o resto da divisão de ${poly([1, b, k])} por ${minusX(a)}?`,
        evaluate([1, b, k], a),
        `Ruffini com a = ${dec(a)}: 1 | ${dec(b + a)} | ${dec(evaluate([1, b, k], a))}. O último número é o resto.`,
      )
    },
    (c) => {
      const [a, p, q] = [c.int(-4, 4) || 1, c.int(-5, 5), c.int(-6, 6)]
      const cubic = times([1, -a], [1, p, q])
      return c.ask(
        `Qual é o quociente da divisão de ${poly(cubic)} por ${minusX(a)}?`,
        poly([1, p, q]),
        [poly([1, -p, q]), poly([1, p + a, q]), poly([1, p, -q])],
        `Ruffini com a = ${dec(a)}: os coeficientes ficam 1, ${dec(p)}, ${dec(q)} e o resto é 0.`,
      )
    },
    (c) => {
      const p = [c.int(1, 3), c.int(-4, 4), c.int(-5, 5), c.int(-9, 9)]
      const v = c.int(-3, 3)
      return c.num(
        `Se p(x) = ${poly(p)}, quanto é p(${dec(v)})?`,
        evaluate(p, v),
        `Substitui x por (${dec(v)}) em cada termo e soma: ${dec(evaluate(p, v))}.`,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(-5, 5), c.int(-5, 5), c.int(-5, 5)]
      return c.num(
        `Qual é o coeficiente de x em (${minusX(-a)})(${minusX(-b)})(${minusX(-d)})?`,
        a * b + b * d + a * d,
        `O termo em x junta os produtos de dois números: ${dec(a * b)} + ${dec(b * d)} + ${dec(a * d)} = ${dec(a * b + b * d + a * d)}.`,
      )
    },
    (c) => {
      const [k, a, b] = [c.int(2, 5), c.int(1, 9), c.int(1, 9) * c.pick([1, -1] as const)]
      return c.num(
        `Qual é o termo independente de (${minusX(a)})(${poly([k, b])})?`,
        -a * b,
        `O termo independente é o produto dos termos independentes: (${dec(-a)}) × (${dec(b)}) = ${dec(-a * b)}.`,
      )
    },
  ],
})
