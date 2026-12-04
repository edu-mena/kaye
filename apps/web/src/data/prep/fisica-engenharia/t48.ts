import { dec, thousands } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 48: propulsion: rockets and jets push their own exhaust. Theme from OpenStax College Physics 2e (CC BY 4.0),
// section 8.7; written from scratch.

const EXHAUST = [1000, 1500, 2000, 2500, 3000] as const

export default topic({
  id: 't48',
  intro: [
    'Um foguete anda para a frente porque atira massa, os gases, para trás: é a conservação da quantidade de movimento, sem precisar de ar onde se apoiar. Por isso funciona no vácuo do espaço.',
    'Se o motor expele uma massa Δm em cada intervalo Δt, com velocidade u em relação ao foguete, a força de propulsão (o empuxo) é F = (Δm / Δt) × u. No espaço, a aceleração é a = F / M; a subir na vertical junto à Terra, a = (F − M g) / M, e para descolar o empuxo tem de ser maior do que o peso.',
    'À medida que o combustível se gasta, M diminui e, com o mesmo empuxo, a aceleração aumenta. Mangueiras, polvos e aviões a jato usam a mesma ideia. Erro comum: achar que um foguete precisa de ar para "empurrar"; empurra os seus próprios gases.',
  ],
  rule: 'Empuxo: F = (Δm / Δt) × u · no espaço: a = F / M · a descolar: F > M g e a = (F − M g) / M · M diminui ⇒ a aumenta.',
  extra: [
    {
      type: 'diagram',
      caption: 'Um foguete empurra os gases para baixo e os gases empurram-no para cima',
      alt: 'Um foguete na vertical. Por baixo, a seta u dos gases expelidos aponta para baixo; ao lado, a seta F do empuxo sobre o foguete aponta para cima.',
      width: 240,
      height: 220,
      shapes: [
        {
          kind: 'path',
          points: [
            [100, 50],
            [120, 14],
            [140, 50],
          ],
          closed: true,
        },
        { kind: 'rect', at: [100, 50], size: [40, 100], filled: true },
        { kind: 'line', from: [120, 156], to: [120, 210], arrow: true, tone: 'alt' },
        { kind: 'text', at: [134, 196], text: 'u', anchor: 'start', tone: 'alt' },
        { kind: 'line', from: [170, 130], to: [170, 60], arrow: true, tone: 'accent' },
        { kind: 'text', at: [180, 90], text: 'F', anchor: 'start', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '20 kg de gases por segundo a 2000 m/s: F = 40 000 N', note: '(Δm/Δt) × u.' },
        {
          text: 'Foguete de 2000 kg na Terra: a = (40 000 − 20 000) ÷ 2000 = 10 m/s²',
          note: 'Desconta o peso.',
        },
        {
          text: 'Gasto o combustível, com 1000 kg: a = (40 000 − 10 000) ÷ 1000 = 30 m/s²',
          note: 'M menor.',
        },
        { text: 'No espaço, com 2000 kg: a = 40 000 ÷ 2000 = 20 m/s²', note: 'Sem peso a vencer.' },
        { text: 'Sem ar, não há onde empurrar?', note: 'Erro comum: empurra os seus gases.' },
      ],
    },
  ],
  points: ['Empuxo = (Δm/Δt) × u.', 'No espaço: a = F / M.', 'Descolar: F > M g.', 'M diminui, a aumenta.'],
  quiz: [
    {
      prompt: 'Um motor expele 10 kg de gases por segundo a 3000 m/s. Qual é o empuxo?',
      options: ['30 000 N', '300 N', '3010 N'],
      answer: 0,
    },
    {
      prompt: 'Um foguete funciona no vácuo porque…',
      options: ['o vácuo o puxa', 'empurra os próprios gases', 'lá a gravidade é nula'],
      answer: 1,
    },
    {
      prompt: 'Com o mesmo empuxo, à medida que gasta combustível, a aceleração de um foguete…',
      options: ['diminui', 'fica igual', 'aumenta'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [rate, u] = [c.int(5, 50), c.pick(EXHAUST)]
      return c.num(
        `Um motor de foguete expele ${rate} kg de gases por segundo a ${u} m/s. Qual é o empuxo? (N)`,
        rate * u,
        `F = (Δm/Δt) × u = ${rate} × ${u} = ${thousands(rate * u)} N.`,
      )
    },
    (c) => {
      const [force, mass] = [c.int(5, 60) * 1000, c.int(5, 40) * 100]
      const answer = tenth(force / mass)
      return c.num(
        `No espaço, longe de tudo, uma nave de ${thousands(mass)} kg liga um motor com ${thousands(force)} N de empuxo. Qual é a aceleração? (m/s², arredonda às décimas)`,
        answer,
        `a = F / M = ${thousands(force)} ÷ ${thousands(mass)} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [a, mass] = [c.int(1, 20), c.int(5, 40) * 100]
      const force = mass * (a + 10)
      return c.num(
        `Um foguete de ${thousands(mass)} kg, na vertical na plataforma, liga os motores com ${thousands(force)} N de empuxo. Com que aceleração sobe? (g = 10 m/s², m/s²)`,
        a,
        `a = (F − M g) / M = (${thousands(force)} − ${thousands(10 * mass)}) ÷ ${thousands(mass)} = ${a} m/s².`,
      )
    },
    (c) => {
      const [mass, lifts] = [c.int(5, 40) * 100, c.int(0, 1) === 1]
      const force = 10 * mass + (lifts ? 1 : -1) * c.int(1, 20) * 100
      return c.ask(
        `Um foguete de ${thousands(mass)} kg tem motores com ${thousands(force)} N de empuxo. Consegue descolar na vertical? (g = 10 m/s²)`,
        lifts ? 'sim, o empuxo é maior do que o peso' : 'não, o empuxo é menor do que o peso',
        [
          lifts ? 'não, o empuxo é menor do que o peso' : 'sim, o empuxo é maior do que o peso',
          'depende da velocidade dos gases',
        ],
        `Peso: ${thousands(mass)} × 10 = ${thousands(10 * mass)} N; empuxo ${thousands(force)} N.`,
      )
    },
    (c) => {
      const [mass, u] = [c.int(5, 40) * 100, c.pick(EXHAUST)]
      const rate = (10 * mass) / u
      return c.num(
        `Um foguete de ${thousands(mass)} kg quer ficar parado no ar, a pairar, com gases a ${u} m/s. Quantos kg de gases tem de expelir por segundo? (g = 10 m/s², kg/s)`,
        rate,
        `Empuxo = peso: (Δm/Δt) × ${u} = ${thousands(10 * mass)} ⇔ Δm/Δt = ${dec(rate)} kg/s.`,
        1e-9,
      )
    },
    (c) => {
      const [rate, u] = [c.int(5, 50), c.pick(EXHAUST)]
      return c.num(
        `Um motor expele ${rate} kg de gases por segundo e dá ${thousands(rate * u)} N de empuxo. A que velocidade saem os gases, em relação ao foguete? (m/s)`,
        u,
        `u = F ÷ (Δm/Δt) = ${thousands(rate * u)} ÷ ${rate} = ${u} m/s.`,
      )
    },
    (c) => {
      const [mass, burned, force] = [c.int(20, 40) * 100, c.int(5, 15) * 100, c.int(50, 90) * 1000]
      const left = mass - burned
      const answer = tenth((force - 10 * left) / left)
      return c.num(
        `Um foguete de ${thousands(mass)} kg sobe na vertical com ${thousands(force)} N de empuxo. Já gastou ${burned} kg de combustível. Qual é a aceleração agora? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `M = ${thousands(mass)} − ${burned} = ${thousands(left)} kg; a = (${thousands(force)} − ${thousands(10 * left)}) ÷ ${thousands(left)} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const where = c.pick(['no espaço, longe de tudo', 'na atmosfera, a descolar', 'perto da Lua, sem ar'])
      return c.ask(
        `O que empurra um foguete ${where}?`,
        'os gases que ele próprio expele, pela 3.ª lei de Newton',
        ['o ar que está atrás dele', 'a gravidade da Terra', 'o chão da plataforma'],
        'O foguete empurra os gases para trás e os gases empurram o foguete para a frente; não é preciso ar.',
      )
    },
    (c) => {
      const [force, mass, t] = [c.int(1, 20) * 1000, c.int(5, 40) * 100, c.int(2, 30)]
      const answer = tenth((force * t) / mass)
      return c.num(
        `No espaço, uma sonda de ${thousands(mass)} kg liga um motor de ${thousands(force)} N durante ${t} s. Quanto aumenta a sua velocidade? (despreza o combustível gasto, m/s, arredonda às décimas)`,
        answer,
        `Impulso F Δt = M Δv: Δv = ${thousands(force)} × ${t} ÷ ${thousands(mass)} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
  ],
})
