import { dec, type MathCtx } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 32: systems of bodies: blocks tied or pushed together, a block pulled by a hanging one, Atwood's machine.
// Theme from OpenStax College Physics 2e (CC BY 4.0), sections 4.6 and 4.7; written from scratch.

/** Two different masses, the first one heavier: m₁ > m₂. */
const twoMasses = (c: MathCtx) => {
  const light = c.int(1, 9)
  return [light + c.int(1, 6), light] as const
}

export default topic({
  id: 't32',
  intro: [
    'Dois ou mais corpos ligados por fios que não esticam, ou encostados, movem-se com a mesma aceleração. Para a achar, olha-se para o sistema todo: a = (forças externas a favor − forças contra) ÷ (soma das massas). As forças entre os corpos, como a tensão do fio, aparecem aos pares e anulam-se no sistema.',
    'Para achar a tensão ou a força de contacto, isola-se um dos corpos e aplica-se F = m a só a ele. Dois blocos m₁ e m₂ numa mesa sem atrito, puxados com F pela frente: a = F / (m₁ + m₂), e o fio puxa o de trás com T = m_trás × a.',
    'Bloco m₁ numa mesa sem atrito, puxado por m₂ pendurado de uma roldana: a = m₂ g / (m₁ + m₂). Máquina de Atwood, dois corpos pendurados dos lados de uma roldana: o mais pesado desce com a = (m₁ − m₂) g / (m₁ + m₂). Erro comum: achar que a tensão é igual ao peso do corpo pendurado; se ele desce a acelerar, a tensão é menor.',
  ],
  rule: 'A mesma a para todos · sistema: a = F_externas / Σm · isolar um corpo: T = m a (o que ele recebe) · mesa + pendurado: a = m₂ g / (m₁ + m₂) · Atwood: a = (m₁ − m₂) g / (m₁ + m₂) · T < peso de quem desce.',
  extra: [
    {
      type: 'diagram',
      caption: 'Um bloco numa mesa puxado por outro pendurado',
      alt: 'Um bloco m1 numa mesa, ligado por um fio horizontal a uma roldana na ponta da mesa; do outro lado, o fio desce até um bloco m2 pendurado. A tensão T puxa m1 para a direita e m2 para cima; o peso P2 puxa m2 para baixo.',
      width: 260,
      height: 220,
      shapes: [
        { kind: 'line', from: [10, 90], to: [190, 90], tone: 'faint' },
        { kind: 'line', from: [190, 90], to: [190, 210], tone: 'faint' },
        { kind: 'rect', at: [50, 60], size: [50, 30], filled: true },
        { kind: 'text', at: [75, 79], text: 'm₁' },
        { kind: 'circle', at: [200, 80], r: 10 },
        { kind: 'line', from: [100, 72], to: [200, 70] },
        { kind: 'line', from: [210, 80], to: [210, 140] },
        { kind: 'rect', at: [195, 140], size: [30, 30], filled: true, tone: 'alt' },
        { kind: 'text', at: [210, 159], text: 'm₂', tone: 'alt' },
        { kind: 'line', from: [104, 50], to: [144, 50], arrow: true, tone: 'accent' },
        { kind: 'text', at: [124, 40], text: 'T', tone: 'accent' },
        { kind: 'line', from: [236, 140], to: [236, 110], arrow: true, tone: 'accent' },
        { kind: 'text', at: [248, 122], text: 'T', tone: 'accent' },
        { kind: 'line', from: [210, 170], to: [210, 210], arrow: true, tone: 'ink' },
        { kind: 'text', at: [228, 200], text: 'P₂' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm₁ = 3 kg e m₂ = 2 kg na mesa, puxados com 20 N: a = 20 ÷ 5 = 4 m/s²', note: 'F / Σm.' },
        { text: 'O fio puxa o bloco de trás, 3 kg, com T = 3 × 4 = 12 N', note: 'Isolar um corpo.' },
        { text: 'Mesa com 3 kg, pendurado 2 kg: a = 20 ÷ 5 = 4 m/s² e T = 12 N', note: 'Menor do que 20 N.' },
        { text: 'Atwood com 3 kg e 2 kg: a = 10 × 1 ÷ 5 = 2 m/s²', note: '(m₁ − m₂) g / Σm.' },
        { text: 'T igual ao peso do pendurado?', note: 'Erro comum: se acelera para baixo, T < m₂ g.' },
      ],
    },
  ],
  points: [
    'A mesma a para todos.',
    'a = F_externas / Σm.',
    'Isolar para achar T.',
    'T < peso de quem desce.',
  ],
  quiz: [
    {
      prompt:
        'Dois blocos de 2 kg e 3 kg, encostados, são empurrados com 10 N, sem atrito. Qual é a aceleração?',
      options: ['2 m/s²', '5 m/s²', '3,3 m/s²'],
      answer: 0,
    },
    {
      prompt: 'Numa máquina de Atwood com 4 kg e 1 kg, qual é a aceleração? (g = 10 m/s²)',
      options: ['10 m/s²', '6 m/s²', '8 m/s²'],
      answer: 1,
    },
    {
      prompt: 'Num corpo pendurado que desce a acelerar, a tensão do fio é…',
      options: ['igual ao peso', 'maior do que o peso', 'menor do que o peso'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m1, m2, a] = [c.int(1, 10), c.int(1, 10), c.int(1, 6)]
      return c.num(
        `Dois blocos de ${m1} kg e ${m2} kg, ligados por um fio, são puxados numa mesa sem atrito com ${a * (m1 + m2)} N. Qual é a aceleração? (m/s²)`,
        a,
        `Sistema: a = ${a * (m1 + m2)} ÷ (${m1} + ${m2}) = ${a} m/s².`,
      )
    },
    (c) => {
      const [back, front, a] = [c.int(1, 10), c.int(1, 10), c.int(1, 6)]
      return c.num(
        `Numa mesa sem atrito, um bloco de ${front} kg é puxado com ${a * (back + front)} N e arrasta, por um fio, outro de ${back} kg que vai atrás. Qual é a tensão do fio? (N)`,
        back * a,
        `a = ${a * (back + front)} ÷ ${back + front} = ${a} m/s²; o fio é a única força no de trás: T = ${back} × ${a} = ${back * a} N.`,
      )
    },
    (c) => {
      const [pushed, other, a] = [c.int(1, 10), c.int(1, 10), c.int(1, 6)]
      return c.num(
        `Dois caixotes encostados, de ${pushed} kg e ${other} kg, são empurrados com ${a * (pushed + other)} N, aplicados no de ${pushed} kg, sem atrito. Com que força o primeiro empurra o segundo? (N)`,
        other * a,
        `a = ${a} m/s²; o segundo só recebe a força de contacto: F = ${other} × ${a} = ${other * a} N.`,
      )
    },
    (c) => {
      const [m1, m2] = twoMasses(c)
      const answer = tenth((10 * (m1 - m2)) / (m1 + m2))
      return c.num(
        `Numa máquina de Atwood penduram-se ${m1} kg de um lado e ${m2} kg do outro. Qual é a aceleração? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `a = (${m1} − ${m2}) × 10 ÷ (${m1} + ${m2}) = ${10 * (m1 - m2)} ÷ ${m1 + m2} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2] = twoMasses(c)
      const answer = tenth((20 * m1 * m2) / (m1 + m2))
      return c.num(
        `Numa máquina de Atwood com ${m1} kg e ${m2} kg, qual é a tensão do fio? (g = 10 m/s², N, arredonda às décimas)`,
        answer,
        `a = 10 × ${m1 - m2} ÷ ${m1 + m2}; no leve, T = ${m2} × (10 + a) = 2 × ${m1} × ${m2} × 10 ÷ ${m1 + m2} ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [table, hanging] = [c.int(1, 10), c.int(1, 10)]
      const answer = tenth((10 * hanging) / (table + hanging))
      return c.num(
        `Um bloco de ${table} kg numa mesa sem atrito está ligado, por um fio e uma roldana, a outro de ${hanging} kg pendurado. Qual é a aceleração? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `Só o peso do pendurado puxa o sistema: a = ${10 * hanging} ÷ (${table} + ${hanging}) ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [table, hanging] = [c.int(1, 10), c.int(1, 10)]
      const answer = tenth((10 * table * hanging) / (table + hanging))
      return c.num(
        `Um bloco de ${table} kg numa mesa sem atrito é puxado por outro de ${hanging} kg pendurado de uma roldana. Qual é a tensão do fio? (g = 10 m/s², N, arredonda às décimas)`,
        answer,
        `a = ${10 * hanging} ÷ ${table + hanging}; o fio é a única força horizontal no bloco da mesa: T = ${table} × a ≈ ${dec(answer)} N (menos do que ${10 * hanging} N).`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2] = twoMasses(c)
      return c.ask(
        `Numa máquina de Atwood com ${m1} kg e ${m2} kg, a tensão do fio, comparada com o peso do corpo de ${m1} kg (que desce), é…`,
        'menor',
        ['igual', 'maior'],
        `O corpo de ${m1} kg desce a acelerar: a resultante nele aponta para baixo, logo T < ${10 * m1} N.`,
      )
    },
    (c) => {
      const [m1, m2, a, mu] = [c.int(1, 10), c.int(1, 10), c.int(1, 4), c.pick([0.1, 0.2] as const)]
      const total = m1 + m2
      const force = total * (a + 10 * mu)
      return c.num(
        `Dois blocos ligados, de ${m1} kg e ${m2} kg, são puxados na horizontal com ${dec(force)} N, num chão com μ_c = ${dec(mu)} para os dois. Qual é a aceleração? (g = 10 m/s², m/s²)`,
        a,
        `Atrito total: ${dec(mu)} × ${total * 10} = ${dec(mu * total * 10)} N; a = (${dec(force)} − ${dec(mu * total * 10)}) ÷ ${total} = ${a} m/s².`,
        1e-9,
      )
    },
  ],
})
