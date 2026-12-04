import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 30: maxima and minima of a quadratic. Theme from College Algebra 2e (CC BY 4.0), section 5.1; written from
// scratch.

export default topic({
  id: 't30',
  intro: [
    'Uma função quadrática atinge o valor máximo ou mínimo no vértice: mínimo se a > 0, máximo se a < 0. O x onde isso acontece é h = −b/(2a), e o valor é f(h). É a ferramenta para os problemas de otimização: a maior área, o maior lucro, a altura máxima.',
    'O método: (1) dá nome à variável; (2) escreve a grandeza a otimizar como função dessa variável, usando a condição do problema para tirar a outra; (3) encontra o vértice; (4) responde ao que foi perguntado (o x, ou o valor máximo), com unidades.',
    'Exemplo: com 40 m de rede, um retângulo de lados x e 20 − x tem área A(x) = x(20 − x) = −x² + 20x. O vértice está em x = 10: o quadrado de 10 m de lado, com 100 m², é a maior área possível.',
  ],
  rule: 'a > 0: mínimo no vértice · a < 0: máximo · h = −b/(2a), valor ótimo f(h) · otimização: escreve a grandeza como função de uma só variável.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x² − 4x + 1: mínimo f(2) = −3', note: 'h = 4/2 = 2.' },
        { text: 'g(x) = −x² + 6x: máximo g(3) = 9', note: 'a < 0: o vértice é o ponto mais alto.' },
        { text: 'Perímetro 40 m: A(x) = x(20 − x), máximo em x = 10, A = 100 m²', note: 'O quadrado.' },
        { text: 'h(t) = −5t² + 20t: altura máxima em t = 2 s, h = 20 m', note: 'Lançamento vertical.' },
        { text: 'Responder "x = 10" quando se pergunta a área', note: 'Erro comum: dar o h em vez de f(h).' },
      ],
    },
  ],
  points: [
    'O ótimo está no vértice.',
    'a > 0: mínimo. a < 0: máximo.',
    'Escreve a grandeza com uma só variável.',
    'Responde ao que foi pedido: o x ou o valor.',
  ],
  quiz: [
    { prompt: 'Em que x é mínima f(x) = x² − 4x + 1?', options: ['2', '−2', '4'], answer: 0 },
    { prompt: 'A função f(x) = −x² + 9 tem…', options: ['mínimo 9', 'máximo 9', 'máximo 0'], answer: 1 },
    {
      prompt: 'Dois números somam 10. Qual é o maior produto possível?',
      options: ['10', '24', '25'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [h, k] = [c.int(-6, 6), c.int(-9, 9)]
      return c.num(
        `Qual é o valor mínimo de f(x) = ${poly([1, -2 * h, h * h + k])}?`,
        k,
        `h = ${dec(h)} e f(${dec(h)}) = ${dec(k)}.`,
      )
    },
    (c) => {
      const [h, k] = [c.int(-6, 6), c.int(-9, 12)]
      return c.num(
        `Qual é o valor máximo de f(x) = ${poly([-1, 2 * h, -h * h + k])}?`,
        k,
        `a < 0: máximo no vértice. h = ${dec(h)} e f(${dec(h)}) = ${dec(k)}.`,
      )
    },
    (c) => {
      const [a, h, k] = [-c.int(1, 4), c.int(-5, 8), c.int(-9, 9)]
      return c.num(
        `Para que valor de x é máxima f(x) = ${poly([a, -2 * a * h, a * h * h + k])}?`,
        h,
        `h = −b/(2a) = ${dec(2 * a * h)}/(${dec(2 * a)}) = ${dec(h)}.`,
      )
    },
    (c) => {
      const p = 4 * c.int(5, 50)
      return c.num(
        `Com ${p} m de vedação, qual é a maior área (em m²) de um terreno retangular?`,
        (p / 4) ** 2,
        `Lados x e ${p / 2} − x: A(x) = x(${p / 2} − x), máximo em x = ${p / 4}, A = ${(p / 4) ** 2} m².`,
      )
    },
    (c) => {
      const k = c.int(1, 6)
      const v = 10 * k
      return c.num(
        `Uma bola é lançada para cima: h(t) = −5t² + ${v}t (metros, segundos). Qual é a altura máxima?`,
        5 * k * k,
        `t = ${v}/10 = ${k} s e h(${k}) = −5 × ${k * k} + ${v} × ${k} = ${5 * k * k} m.`,
      )
    },
    (c) => {
      const [b, m] = [c.int(1, 5), c.int(5, 40)]
      const a = 2 * b * m
      return c.num(
        `Uma loja vende x camisolas por dia e a receita é R(x) = x(${a} − ${b === 1 ? '' : b}x) milhares de Kz. Qual é a receita máxima?`,
        b * m * m,
        `R(x) = ${poly([-b, a, 0])}, máximo em x = ${a}/${2 * b} = ${m}, R(${m}) = ${b * m * m}.`,
      )
    },
    (c) => {
      const s = 2 * c.int(3, 40)
      return c.num(
        `Dois números somam ${s}. Qual é o maior produto possível?`,
        (s / 2) ** 2,
        `P(x) = x(${s} − x), máximo em x = ${s / 2}: ${s / 2} × ${s / 2} = ${(s / 2) ** 2}.`,
      )
    },
    (c) => {
      const l = 4 * c.int(5, 40)
      return c.num(
        `Queres vedar um terreno retangular junto a um rio (o lado do rio não leva vedação) com ${l} m de rede. Qual é a maior área, em m²?`,
        (l * l) / 8,
        `Lados x, x e ${l} − 2x: A(x) = x(${l} − 2x), máximo em x = ${l / 4}, A = ${l / 4} × ${l / 2} = ${(l * l) / 8} m².`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-9, 9)]
      const kind = a > 0 ? 'Mínimo' : 'Máximo'
      const other = a > 0 ? 'Máximo' : 'Mínimo'
      return c.ask(
        `f(x) = ${poly([a, -2 * a * h, a * h * h + k])} tem…`,
        `${kind} ${dec(k)}`,
        [`${other} ${dec(k)}`, `${kind} ${dec(h)}`, `${other} ${dec(h)}`],
        `a = ${dec(a)}: ${kind.toLowerCase()} no vértice (${dec(h)}, ${dec(k)}); o valor é ${dec(k)}.`,
      )
    },
  ],
})
