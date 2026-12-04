import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 19: the linear function f(x) = mx + b. Theme from College Algebra 2e (CC BY 4.0), section 4.1; written from
// scratch.

const KINDS = ['Crescente', 'Decrescente', 'Constante'] as const

export default topic({
  id: 't19',
  intro: [
    'A função afim é f(x) = mx + b, e o gráfico é uma reta. O m é o declive: diz quanto sobe (ou desce) o y por cada unidade que o x anda. O b é a ordenada na origem: o valor de f(0), onde a reta corta o eixo dos y.',
    'Se m > 0, a função é crescente; se m < 0, é decrescente; se m = 0, é constante (reta horizontal). O zero é o x em que f(x) = 0, onde a reta corta o eixo dos x: resolve-se mx + b = 0, o que dá x = −b/m.',
    'É o modelo de tudo o que varia a um ritmo constante: uma corrida de táxi (bandeirada + preço por km), um tanque que esvazia a tantos litros por minuto. Duas retas com o mesmo declive são paralelas; se tiverem declives diferentes, cruzam-se num ponto, que se encontra igualando as duas expressões.',
  ],
  rule: 'f(x) = mx + b · m: declive (m > 0 cresce, m < 0 decresce, m = 0 constante) · b = f(0) · zero: x = −b/m · paralelas: o mesmo m.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 3x − 6: declive 3, ordenada na origem −6', note: 'Lê-se diretamente da expressão.' },
        { text: 'Zero de f(x) = 3x − 6: 3x = 6, x = 2', note: 'A reta corta o eixo dos x em (2, 0).' },
        {
          text: 'Declive −2 e passa em (1, 5): 5 = −2 + b, b = 7, f(x) = −2x + 7',
          note: 'Substituir o ponto para achar b.',
        },
        {
          text: '2x + 1 = −x + 7 ⇔ x = 2: as retas cruzam-se em (2, 5)',
          note: 'Interseção: igualar as expressões.',
        },
        {
          text: 'f(x) = 5 − 2x: o declive é −2, não 5',
          note: 'Erro comum: tomar o primeiro número pelo declive.',
        },
      ],
    },
  ],
  points: [
    'm é o coeficiente do x; b é o termo sem x.',
    'm > 0 cresce, m < 0 decresce, m = 0 é constante.',
    'O zero resolve mx + b = 0.',
    'Retas paralelas têm o mesmo declive.',
  ],
  quiz: [
    { prompt: 'Qual é o declive de y = 3x − 2?', options: ['−2', '3', '3/2'], answer: 1 },
    { prompt: 'A função y = −2x + 5 é…', options: ['decrescente', 'crescente', 'constante'], answer: 0 },
    { prompt: 'Qual é o zero de y = 2x − 6?', options: ['−3', '6', '3'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [m, b] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9) || 2]
      const reversed = c.int(0, 1) === 1
      const shown = reversed
        ? `${dec(b)} ${m < 0 ? '−' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x`
        : poly([m, b])
      return c.num(`Qual é o declive de f(x) = ${shown}?`, m, `O declive é o coeficiente do x: ${dec(m)}.`)
    },
    (c) => {
      const [m, b] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-12, 12)]
      return c.num(
        `Em que valor de y a reta f(x) = ${poly([m, b])} corta o eixo dos y?`,
        b,
        `No eixo dos y, x = 0: f(0) = ${dec(b)}.`,
      )
    },
    (c) => {
      const [m, z] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-8, 8)]
      return c.num(
        `Qual é o zero de f(x) = ${poly([m, -m * z])}?`,
        z,
        `${poly([m, -m * z])} = 0 ⇔ ${dec(m)}x = ${dec(m * z)} ⇔ x = ${dec(z)}.`,
      )
    },
    (c) => {
      const kind = c.int(0, 2)
      const m = kind === 0 ? c.int(1, 7) : kind === 1 ? -c.int(1, 7) : 0
      const b = c.int(-9, 9) || 3
      const answer = KINDS[kind] ?? KINDS[0]
      return c.ask(
        `A função f(x) = ${poly([m, b])} é…`,
        answer,
        KINDS.filter((name) => name !== answer),
        m === 0
          ? 'Não tem x: o valor é sempre o mesmo.'
          : `O declive é ${dec(m)}, ${m > 0 ? 'positivo' : 'negativo'}.`,
      )
    },
    (c) => {
      const [m, p, q] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-5, 5) || 2, c.int(-9, 9)]
      return c.ask(
        `Qual é a reta de declive ${dec(m)} que passa em (${dec(p)}, ${dec(q)})?`,
        `y = ${poly([m, q - m * p])}`,
        [`y = ${poly([m, q + m * p])}`, `y = ${poly([m, q])}`, `y = ${poly([-m, q - m * p])}`],
        `${dec(q)} = ${dec(m)} × (${dec(p)}) + b, logo b = ${dec(q - m * p)}.`,
      )
    },
    (c) => {
      const [rate, minutes] = [c.int(2, 15), c.int(5, 60)]
      return c.num(
        `Um tanque tem ${rate * minutes} L e perde ${rate} L por minuto: V(t) = ${rate * minutes} − ${rate}t. Ao fim de quantos minutos fica vazio?`,
        minutes,
        `O zero: ${rate * minutes} − ${rate}t = 0 ⇔ t = ${minutes}.`,
      )
    },
    (c) => {
      const [m, b, other] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-9, 9)]
      return c.ask(
        `Qual destas retas é paralela a y = ${poly([m, b])}?`,
        `y = ${poly([m, other === b ? b + 1 : other])}`,
        [`y = ${poly([-m, b])}`, `y = ${poly([m + 1, b])}`, `y = ${poly([b || 1, m])}`],
        `Paralelas têm o mesmo declive, ${dec(m)}.`,
      )
    },
    (c) => {
      const [x, m1, b1] = [c.int(-5, 6), c.int(1, 5), c.int(-9, 9)]
      const m2 = -c.int(1, 5)
      const b2 = m1 * x + b1 - m2 * x
      return c.num(
        `Em que valor de x se cruzam y = ${poly([m1, b1])} e y = ${poly([m2, b2])}?`,
        x,
        `${poly([m1, b1])} = ${poly([m2, b2])} ⇔ ${m1 - m2}x = ${dec(b2 - b1)} ⇔ x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [m, b, p] = [c.int(1, 8) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-4, 4)]
      const q = p + c.int(1, 5)
      return c.num(
        `Uma função afim tem f(${dec(p)}) = ${dec(m * p + b)} e f(${dec(q)}) = ${dec(m * q + b)}. Qual é o declive?`,
        m,
        `m = (${dec(m * q + b)} − (${dec(m * p + b)})) / (${dec(q)} − (${dec(p)})) = ${dec(m * (q - p))}/${q - p} = ${dec(m)}.`,
      )
    },
  ],
})
