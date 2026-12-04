import { dec, frac, poly } from '../kit'
import { topic } from './topic'

// Topic 20: the line through two points. Theme from College Algebra 2e (CC BY 4.0), section 4.1; written from scratch.

export default topic({
  id: 't20',
  intro: [
    'Dois pontos chegam para definir uma reta. O declive entre (x₁, y₁) e (x₂, y₂) é m = (y₂ − y₁)/(x₂ − x₁): quanto varia o y a dividir por quanto varia o x. A ordem dos pontos não interessa, desde que seja a mesma em cima e em baixo.',
    'Com o declive, falta o b: substitui-se um dos pontos em y = mx + b e resolve-se. Também se pode usar a forma y − y₁ = m(x − x₁), que já tem o ponto lá dentro.',
    'Duas retas são paralelas quando têm o mesmo declive e perpendiculares quando o produto dos declives é −1 (m₂ = −1/m₁). Casos especiais: uma reta horizontal é y = k (declive 0) e uma vertical é x = k (não tem declive nem é função).',
  ],
  rule: 'm = (y₂ − y₁)/(x₂ − x₁) · y − y₁ = m(x − x₁) · paralelas: m₁ = m₂ · perpendiculares: m₁ × m₂ = −1 · horizontal: y = k · vertical: x = k.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(1, 2) e (4, 11): m = (11 − 2)/(4 − 1) = 3', note: 'Variação do y sobre variação do x.' },
        { text: 'm = 3 e (1, 2): 2 = 3 + b, b = −1, y = 3x − 1', note: 'Substituir um ponto para achar b.' },
        {
          text: '(2, 5) e (6, 3): m = (3 − 5)/(6 − 2) = −1/2',
          note: 'Um declive pode ser uma fração negativa.',
        },
        { text: 'Perpendicular a y = 2x + 1: declive −1/2', note: 'Inverter e trocar o sinal.' },
        { text: 'm = (11 − 2)/(1 − 4)?', note: 'Erro comum: trocar a ordem só em baixo; dá o sinal errado.' },
      ],
    },
  ],
  points: [
    'm = Δy/Δx, com a mesma ordem em cima e em baixo.',
    'Para achar b, substitui um ponto em y = mx + b.',
    'Perpendicular: declive −1/m.',
    'y = k é horizontal; x = k é vertical.',
  ],
  quiz: [
    { prompt: 'Qual é o declive da reta por (0, 0) e (2, 6)?', options: ['3', '1/3', '6'], answer: 0 },
    {
      prompt: 'Uma reta perpendicular a outra de declive 2 tem declive…',
      options: ['2', '−1/2', '1/2'],
      answer: 1,
    },
    {
      prompt: 'Qual é a reta que passa em (0, 1) com declive 2?',
      options: ['y = x + 2', 'y = 2x', 'y = 2x + 1'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, x1, y1] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-9, 9)]
      const x2 = x1 + c.int(1, 5)
      const y2 = y1 + m * (x2 - x1)
      return c.num(
        `Qual é o declive da reta que passa em (${dec(x1)}, ${dec(y1)}) e (${dec(x2)}, ${dec(y2)})?`,
        m,
        `m = (${dec(y2)} − (${dec(y1)})) / (${dec(x2)} − (${dec(x1)})) = ${dec(y2 - y1)}/${x2 - x1} = ${dec(m)}.`,
      )
    },
    (c) => {
      const [dy, dx, x1, y1] = [
        c.int(1, 7) * c.pick([1, -1] as const),
        c.int(2, 7),
        c.int(-4, 4),
        c.int(-6, 6),
      ]
      return c.ask(
        `Qual é o declive da reta por (${dec(x1)}, ${dec(y1)}) e (${dec(x1 + dx)}, ${dec(y1 + dy)})?`,
        frac(dy, dx),
        [frac(dx, dy), frac(-dy, dx), frac(dy + dx, dx)],
        `m = ${dec(dy)}/${dx}, simplificado: ${frac(dy, dx)}.`,
      )
    },
    (c) => {
      const [m, b, x1] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-8, 8), c.int(-4, 3)]
      const x2 = x1 + c.int(1, 4)
      return c.ask(
        `Qual é a equação da reta que passa em (${dec(x1)}, ${dec(m * x1 + b)}) e (${dec(x2)}, ${dec(m * x2 + b)})?`,
        `y = ${poly([m, b])}`,
        [`y = ${poly([m, m * x1 + b + 1])}`, `y = ${poly([-m, b])}`, `y = ${poly([m, b + m])}`],
        `m = ${dec(m * (x2 - x1))}/${x2 - x1} = ${dec(m)}; com o primeiro ponto, b = ${dec(m * x1 + b)} − (${dec(m)}) × (${dec(x1)}) = ${dec(b)}.`,
      )
    },
    (c) => {
      const [m, p, b] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-9, 9)]
      return c.num(
        `Uma reta de declive ${dec(m)} passa em (${dec(p)}, ${dec(m * p + b)}). Qual é a ordenada na origem b?`,
        b,
        `${dec(m * p + b)} = ${dec(m)} × (${dec(p)}) + b ⇔ b = ${dec(b)}.`,
      )
    },
    (c) => {
      const [m, b, p] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-4, 4)]
      const holds = c.int(0, 1) === 1
      const q = m * p + b + (holds ? 0 : c.int(1, 3))
      return c.ask(
        `O ponto (${dec(p)}, ${dec(q)}) pertence à reta y = ${poly([m, b])}?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `Para x = ${dec(p)}, y = ${dec(m * p + b)}${holds ? '' : `, não ${dec(q)}`}.`,
      )
    },
    (c) => {
      const m = c.int(2, 6) * c.pick([1, -1] as const)
      return c.ask(
        `Uma reta tem declive ${dec(m)}. Qual é o declive de uma perpendicular?`,
        frac(-1, m),
        [frac(1, m), dec(-m), dec(m)],
        `m₂ = −1/m₁ = −1/(${dec(m)}) = ${frac(-1, m)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-9, 9), c.int(-9, 9)]
      const second = b === a ? a + 1 : b
      return c.ask(
        `Qual é a equação da reta horizontal que passa em (${dec(a)}, ${dec(second)})?`,
        `y = ${dec(second)}`,
        [`x = ${dec(a)}`, `y = ${dec(a)}`, `x = ${dec(second)}`],
        `Numa reta horizontal o y não muda: y = ${dec(second)}.`,
      )
    },
    (c) => {
      const [m, x1, y1, p] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-3, 3), c.int(-6, 6), c.int(4, 8)]
      const x2 = x1 + 1
      return c.num(
        `Uma reta passa em (${dec(x1)}, ${dec(y1)}) e (${dec(x2)}, ${dec(y1 + m)}). Qual é o y do ponto da reta com x = ${p}?`,
        y1 + m * (p - x1),
        `m = ${dec(m)}; y = ${dec(y1)} + ${dec(m)} × (${p} − (${dec(x1)})) = ${dec(y1 + m * (p - x1))}.`,
      )
    },
    (c) => {
      const [rate, start, h1] = [c.int(2, 9), c.int(40, 60), c.int(7, 10)]
      const h2 = h1 + c.int(2, 4)
      return c.num(
        `Um gerador tinha ${start} L de gasóleo às ${h1}h e ${start - rate * (h2 - h1)} L às ${h2}h. Quantos litros gasta por hora?`,
        rate,
        `O declive é (${start - rate * (h2 - h1)} − ${start})/(${h2} − ${h1}) = ${dec(-rate)} L/h: gasta ${rate} L por hora.`,
      )
    },
  ],
})
