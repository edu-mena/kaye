import { dec, thousands } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 44: perfectly inelastic collisions (the bodies stick together) and the kinetic energy lost. Theme from
// OpenStax College Physics 2e (CC BY 4.0), sections 8.3 and 8.5; written from scratch.

/** Block masses that, with a 10 g bullet, make a whole total. */
const BLOCKS = [0.99, 1.99, 2.99, 4.99] as const

export default topic({
  id: 't44',
  intro: [
    'Numa colisão, a quantidade de movimento do sistema conserva-se: as forças do choque são internas e, durante o curto choque, muito maiores do que as externas. A energia cinética, essa, pode perder-se em deformação, calor e som.',
    'Na colisão perfeitamente inelástica os corpos ficam juntos e seguem com a mesma velocidade: m₁v₁ + m₂v₂ = (m₁ + m₂) V, ou seja, V = (m₁v₁ + m₂v₂) / (m₁ + m₂). É a colisão que perde mais energia cinética.',
    'A energia perdida é E_c antes − E_c depois. Um carro de 1000 kg a 20 m/s que bate num igual parado: seguem juntos a 10 m/s e perde-se metade da energia cinética. Erro comum: conservar a energia cinética em vez da quantidade de movimento; em todas as colisões, o que se conserva é p.',
  ],
  rule: 'Colisões: p conserva-se sempre · ficam juntos: V = (m₁v₁ + m₂v₂) / (m₁ + m₂), velocidades com sinal · E_c perdida = E_c antes − E_c depois.',
  extra: [
    {
      type: 'diagram',
      caption: 'Antes e depois de uma colisão em que os carrinhos ficam juntos',
      alt: 'Em cima, antes: o carrinho A anda para a direita com velocidade v e o carrinho B está parado. Em baixo, depois: A e B, encaixados, andam juntos para a direita com velocidade V, menor do que v.',
      width: 260,
      height: 170,
      shapes: [
        { kind: 'text', at: [10, 20], text: 'antes', anchor: 'start', tone: 'faint' },
        { kind: 'rect', at: [30, 40], size: [44, 26], filled: true },
        { kind: 'text', at: [52, 58], text: 'A' },
        { kind: 'line', from: [78, 53], to: [128, 53], arrow: true, tone: 'accent' },
        { kind: 'text', at: [104, 42], text: 'v', tone: 'accent' },
        { kind: 'rect', at: [170, 40], size: [44, 26], filled: true, tone: 'alt' },
        { kind: 'text', at: [192, 58], text: 'B', tone: 'alt' },
        { kind: 'line', from: [10, 84], to: [250, 84], tone: 'faint', dashed: true },
        { kind: 'text', at: [10, 104], text: 'depois', anchor: 'start', tone: 'faint' },
        { kind: 'rect', at: [100, 120], size: [44, 26], filled: true },
        { kind: 'rect', at: [144, 120], size: [44, 26], filled: true, tone: 'alt' },
        { kind: 'line', from: [192, 133], to: [222, 133], arrow: true, tone: 'accent' },
        { kind: 'text', at: [207, 122], text: 'V', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '1000 kg a 20 m/s bate num igual parado: V = 20 000 ÷ 2000 = 10 m/s', note: 'Ficam juntos.' },
        { text: 'E_c: 200 kJ antes, 100 kJ depois; perdem-se 100 kJ', note: 'Em deformação e calor.' },
        {
          text: 'Bala de 0,01 kg a 300 m/s fica num bloco de 2,99 kg: V = 3 ÷ 3 = 1 m/s',
          note: 'Total 3 kg.',
        },
        { text: 'Frente a frente, 2 kg a 3 m/s e 1 kg a −6 m/s: V = 0', note: 'p total = 0.' },
        { text: 'A energia cinética conserva-se?', note: 'Erro comum: aqui perde-se; conserva-se p.' },
      ],
    },
  ],
  points: [
    'p conserva-se sempre.',
    'Juntos: V = p total / Σm.',
    'Velocidades com sinal.',
    'A E_c perde-se em parte.',
  ],
  quiz: [
    {
      prompt: 'Numa colisão, o que se conserva sempre?',
      options: ['a quantidade de movimento total', 'a energia cinética total', 'a velocidade de cada corpo'],
      answer: 0,
    },
    {
      prompt:
        'Um carrinho de 2 kg a 6 m/s choca com outro de 1 kg parado e ficam juntos. A que velocidade seguem?',
      options: ['6 m/s', '4 m/s', '3 m/s'],
      answer: 1,
    },
    {
      prompt: 'Numa colisão em que os corpos ficam juntos, a energia cinética total…',
      options: ['aumenta', 'conserva-se', 'diminui'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m1, m2, v] = [c.int(1, 10), c.int(1, 10), c.int(1, 8)]
      const v1 = (v * (m1 + m2)) / m1
      return c.num(
        `Um carrinho de ${m1} kg a ${dec(v1)} m/s choca com outro de ${m2} kg, parado, e ficam engatados. A que velocidade seguem? (m/s)`,
        v,
        `${m1} × ${dec(v1)} = (${m1} + ${m2}) V ⇔ V = ${dec(m1 * v1)} ÷ ${m1 + m2} = ${v} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 10), c.int(1, 10), c.int(1, 10), c.int(1, 10)]
      const answer = tenth((m1 * v1 - m2 * v2) / (m1 + m2))
      return c.num(
        `Dois carrinhos chocam de frente e ficam juntos: um de ${m1} kg a ${v1} m/s para a direita e outro de ${m2} kg a ${v2} m/s para a esquerda. Com que velocidade seguem? (m/s, positiva para a direita, arredonda às décimas)`,
        answer,
        `V = (${m1} × ${v1} + ${m2} × (−${v2})) ÷ (${m1} + ${m2}) = ${dec(m1 * v1 - m2 * v2)} ÷ ${m1 + m2} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 10), c.int(5, 15), c.int(1, 10), c.int(1, 4)]
      const answer = tenth((m1 * v1 + m2 * v2) / (m1 + m2))
      return c.num(
        `Um carrinho de ${m1} kg a ${v1} m/s apanha outro de ${m2} kg que vai a ${v2} m/s no mesmo sentido, e ficam juntos. A que velocidade seguem? (m/s, arredonda às décimas)`,
        answer,
        `V = (${m1 * v1} + ${m2 * v2}) ÷ ${m1 + m2} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2, v] = [c.int(1, 10), c.int(1, 10), c.int(1, 8)]
      const v1 = (v * (m1 + m2)) / m1
      const lost = (m1 * v1 * v1) / 2 - ((m1 + m2) * v * v) / 2
      return c.num(
        `Um carrinho de ${m1} kg a ${dec(v1)} m/s choca com outro de ${m2} kg, parado, e seguem juntos a ${v} m/s. Quanta energia cinética se perdeu? (J)`,
        lost,
        `Antes: ½ × ${m1} × ${dec(v1)}² = ${dec((m1 * v1 * v1) / 2)} J; depois: ½ × ${m1 + m2} × ${v * v} = ${dec(((m1 + m2) * v * v) / 2)} J; perdeu-se ${dec(lost)} J.`,
        1e-6,
      )
    },
    (c) => {
      const [block, v] = [c.pick(BLOCKS), c.pick([200, 300, 400, 500, 600] as const)]
      const total = block + 0.01
      return c.num(
        `Uma bala de 10 g a ${v} m/s fica cravada num bloco de ${dec(block)} kg, parado numa mesa sem atrito. A que velocidade segue o bloco? (m/s)`,
        (0.01 * v) / total,
        `0,01 × ${v} = (0,01 + ${dec(block)}) V ⇔ V = ${dec(0.01 * v)} ÷ ${dec(total)} = ${dec((0.01 * v) / total)} m/s.`,
        1e-6,
      )
    },
    (c) => {
      const [total, v] = [c.pick([1, 2] as const), c.int(1, 4)]
      const speed = (v * total) / 0.01
      return c.num(
        `Pêndulo balístico: uma bala de 10 g a ${speed} m/s fica cravada num bloco pendurado; juntos têm ${total} kg. Até que altura sobe o bloco? (g = 10 m/s², m)`,
        (v * v) / 20,
        `Choque: V = 0,01 × ${speed} ÷ ${total} = ${v} m/s; depois a energia conserva-se: h = ${v * v} ÷ 20 = ${dec((v * v) / 20)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [m1, m2] = [c.int(1, 10), c.int(1, 10)]
      const kept = tenth((100 * m1) / (m1 + m2))
      return c.num(
        `Um corpo de ${m1} kg choca com outro de ${m2} kg parado, e ficam juntos. Que percentagem da energia cinética inicial sobra? (%, arredonda às décimas)`,
        kept,
        `V = m₁v / (m₁ + m₂); E_c depois ÷ E_c antes = m₁ / (m₁ + m₂) = ${m1} ÷ ${m1 + m2} ≈ ${dec(kept)}%.`,
        0.051,
      )
    },
    (c) => {
      const [car, parked, v] = [c.int(8, 15) * 100, c.int(8, 15) * 100, c.int(3, 12)]
      const answer = tenth(((car + parked) * v) / car)
      return c.num(
        `Um carro de ${car} kg bate num carro parado de ${parked} kg e os dois seguem presos a ${v} m/s logo depois do choque. A que velocidade ia o primeiro? (m/s, arredonda às décimas)`,
        answer,
        `${car} v = ${thousands(car + parked)} × ${v} ⇔ v = ${thousands((car + parked) * v)} ÷ ${car} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, v1] = [c.int(1, 10), c.int(2, 10)]
      return c.ask(
        `Um carrinho de ${m1} kg a ${v1} m/s choca com outro igual, parado, e ficam engatados. O que acontece à energia cinética total (${dec((m1 * v1 * v1) / 2)} J antes)?`,
        'diminui para metade; o resto passa a calor, deformação e som',
        ['conserva-se', 'duplica', 'passa toda a energia potencial'],
        `V = ${dec(v1 / 2)} m/s; E_c depois = ½ × ${2 * m1} × ${dec(v1 / 2)}² = ${dec((m1 * v1 * v1) / 4)} J, metade.`,
      )
    },
  ],
})
