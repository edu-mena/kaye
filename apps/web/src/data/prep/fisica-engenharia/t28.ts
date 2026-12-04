import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 28: Newton's third law (action and reaction). Theme from OpenStax College Physics 2e (CC BY 4.0), section
// 4.5; written from scratch.

const PAIRS = [
  { action: 'o pé de quem anda empurra o chão para trás', reaction: 'o chão empurra o pé para a frente' },
  { action: 'um foguete empurra os gases para baixo', reaction: 'os gases empurram o foguete para cima' },
  { action: 'a Terra puxa a Lua', reaction: 'a Lua puxa a Terra' },
  { action: 'o remo empurra a água para trás', reaction: 'a água empurra o remo para a frente' },
] as const

export default topic({
  id: 't28',
  intro: [
    'A 3.ª lei de Newton, ação e reação: quando um corpo A exerce uma força sobre um corpo B, B exerce sobre A uma força com o mesmo módulo, a mesma direção e sentido oposto. As forças aparecem sempre aos pares, ao mesmo tempo.',
    'As duas forças do par atuam em corpos diferentes, por isso nunca se anulam uma à outra. O pé empurra o chão para trás e o chão empurra o pé para a frente; o foguete empurra os gases para baixo e os gases empurram o foguete para cima; a Terra puxa uma maçã e a maçã puxa a Terra com a mesma força.',
    'Forças iguais não querem dizer efeitos iguais: a = F/m, e o corpo com menos massa acelera mais. Num choque entre um camião e uma mota, as forças têm o mesmo módulo; é a mota que sofre a maior aceleração. Erro comum: tomar o peso e a reação normal de um livro na mesa como par ação-reação; atuam os dois no livro. O par do peso é a força com que o livro puxa a Terra.',
  ],
  rule: 'F_AB = −F_BA · o mesmo módulo e direção, sentidos opostos · atuam em corpos diferentes e não se anulam · a mesma força dá a = F/m diferentes.',
  extra: [
    {
      type: 'diagram',
      caption: 'Dois patinadores a empurrar-se',
      alt: 'Dois patinadores, A e B, encostados pelas mãos. A força de A sobre B aponta para a direita, em B; a força de B sobre A aponta para a esquerda, em A. As duas setas têm o mesmo comprimento.',
      width: 260,
      height: 140,
      shapes: [
        { kind: 'line', from: [10, 110], to: [250, 110], tone: 'faint' },
        { kind: 'rect', at: [86, 50], size: [40, 60], filled: true },
        { kind: 'text', at: [106, 84], text: 'A' },
        { kind: 'rect', at: [134, 50], size: [40, 60], filled: true, tone: 'alt' },
        { kind: 'text', at: [154, 84], text: 'B', tone: 'alt' },
        { kind: 'line', from: [86, 36], to: [26, 36], arrow: true, tone: 'accent' },
        { kind: 'text', at: [56, 24], text: 'F de B em A', tone: 'accent' },
        { kind: 'line', from: [174, 36], to: [234, 36], arrow: true, tone: 'accent' },
        { kind: 'text', at: [204, 24], text: 'F de A em B', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A (50 kg) empurra B (100 kg) com 200 N: B empurra A com 200 N', note: 'O mesmo módulo.' },
        { text: 'a_A = 200 ÷ 50 = 4 m/s² e a_B = 200 ÷ 100 = 2 m/s²', note: 'Massas diferentes.' },
        { text: 'Um nadador empurra a parede para trás e a parede empurra-o para a frente', note: 'O par.' },
        { text: 'A Terra puxa uma maçã com 2 N; a maçã puxa a Terra com 2 N', note: 'Também é um par.' },
        {
          text: 'O peso e a normal de um livro são ação e reação?',
          note: 'Erro comum: atuam no mesmo corpo.',
        },
      ],
    },
  ],
  points: [
    'Aos pares, ao mesmo tempo.',
    'O mesmo módulo, sentidos opostos.',
    'Corpos diferentes: não se anulam.',
    'A mesma força, a = F/m diferentes.',
  ],
  quiz: [
    {
      prompt: 'Um martelo bate num prego com 500 N. Com que força o prego atua no martelo?',
      options: ['500 N', '0 N', 'menos de 500 N'],
      answer: 0,
    },
    {
      prompt: 'Um camião choca com uma mota. Qual sofre a força maior?',
      options: ['o camião', 'as forças têm o mesmo módulo', 'a mota'],
      answer: 1,
    },
    {
      prompt: 'O par ação-reação do peso de um livro é…',
      options: ['a reação normal da mesa', 'o atrito', 'a força com que o livro puxa a Terra'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const force = c.int(5, 90) * 10
      return c.num(
        `Um pugilista bate num saco de treino com ${force} N. Com que força o saco atua no punho? (N)`,
        force,
        `Pela 3.ª lei, o mesmo módulo e sentido oposto: ${force} N.`,
      )
    },
    (c) => {
      const [mA, a, mB] = [c.int(30, 60), c.int(1, 5), c.int(40, 90)]
      const force = mA * a
      const answer = tenth(force / mB)
      return c.num(
        `Dois patinadores parados empurram-se: A tem ${mA} kg e sai com aceleração de ${a} m/s²; B tem ${mB} kg. Qual é a aceleração de B? (m/s², arredonda às décimas)`,
        answer,
        `A força em A é ${mA} × ${a} = ${force} N; B recebe os mesmos ${force} N: a = ${force} ÷ ${mB} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [m, k] = [c.int(30, 60), c.int(2, 5)]
      return c.num(
        `Um homem de ${m * k} kg e uma criança de ${m} kg, em patins, empurram-se. Quantas vezes é a aceleração da criança maior do que a do homem?`,
        k,
        `Forças iguais: a = F/m, logo a razão é ${m * k} ÷ ${m} = ${k}.`,
      )
    },
    (c) => {
      const pick = c.pick(PAIRS)
      return c.ask(
        `Se ${pick.action}, qual é a reação?`,
        pick.reaction,
        PAIRS.map((other) => other.reaction),
        `A reação tem o mesmo módulo e sentido oposto, e atua no outro corpo: ${pick.reaction}.`,
      )
    },
    (c) => {
      const [car, truck] = [c.int(8, 15) * 100, c.int(5, 20) * 1000]
      return c.ask(
        `Um carro de ${car} kg choca de frente com um camião de ${truck} kg. Como são as forças que um faz no outro?`,
        'iguais em módulo',
        ['maior a do camião', 'maior a do carro', 'depende da velocidade de cada um'],
        'Pela 3.ª lei, as forças do par têm sempre o mesmo módulo; o carro, com menos massa, é que acelera mais.',
      )
    },
    (c) => {
      const [cannon, a] = [c.pick([500, 1000, 2000] as const), c.int(1, 20)]
      return c.num(
        `Durante o disparo, a pólvora empurra a bala com ${cannon * a} N. O canhão tem ${cannon} kg. Qual é a aceleração do canhão nesse tempo? (m/s²)`,
        a,
        `O canhão recebe a reação, ${cannon * a} N para trás: a = ${cannon * a} ÷ ${cannon} = ${a} m/s².`,
      )
    },
    (c) => {
      const example = c.pick(['o pé e o chão', 'o foguete e os gases', 'a Terra e a Lua'])
      return c.ask(
        `As forças de ação e reação entre ${example} têm o mesmo módulo e sentidos opostos. Porque não se anulam?`,
        'atuam em corpos diferentes',
        ['não têm exatamente o mesmo módulo', 'não atuam ao mesmo tempo', 'têm o mesmo sentido'],
        'Só se somam forças que atuam no mesmo corpo; as do par atuam cada uma no seu corpo.',
      )
    },
    (c) => {
      const m = c.int(30, 100)
      return c.num(
        `Uma pessoa de ${m} kg está parada em cima de uma balança. Com que força empurra a balança? (g = 10 N/kg, N)`,
        10 * m,
        `A balança empurra-a para cima com ${10 * m} N (equilibra o peso); pela 3.ª lei, ela empurra a balança com ${10 * m} N.`,
      )
    },
    (c) => {
      const [person, a, k] = [c.int(40, 80), c.int(2, 6), c.pick([2, 4, 5] as const)]
      return c.num(
        `Uma pessoa de ${person} kg salta de um barco de ${person * k} kg, parado, com aceleração de ${a} m/s². Qual é a aceleração do barco nesse empurrão? (m/s²)`,
        a / k,
        `F = ${person} × ${a} = ${person * a} N, também no barco: a = ${person * a} ÷ ${person * k} = ${dec(a / k)} m/s².`,
        1e-9,
      )
    },
  ],
})
