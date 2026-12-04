import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 25: forces, the resultant and Newton's first law (inertia). Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 4.1 to 4.2; written from scratch.

const SITUATIONS = [
  { text: 'um livro parado em cima de uma mesa', zero: true },
  { text: 'um carro a 60 km/h constantes numa estrada reta', zero: true },
  { text: 'um paraquedista a descer com velocidade constante', zero: true },
  { text: 'um carro a arrancar num semáforo', zero: false },
  { text: 'uma pedra em queda livre', zero: false },
  { text: 'um carro a fazer uma curva com rapidez constante', zero: false },
] as const

const JOLTS = [
  { event: 'trava de repente', way: 'para a frente' },
  { event: 'arranca de repente', way: 'para trás' },
  { event: 'faz uma curva apertada para a esquerda', way: 'para a direita' },
  { event: 'faz uma curva apertada para a direita', way: 'para a esquerda' },
] as const

export default topic({
  id: 't25',
  intro: [
    'Uma força é uma interação entre dois corpos: um empurrão, um puxão, a atração da Terra. É um vetor, medido em newtons (N); 1 N é a força que dá a 1 kg uma aceleração de 1 m/s². Para ver o que acontece a um corpo, desenham-se todas as forças que atuam nele (o diagrama de corpo livre) e somam-se: a resultante.',
    '1.ª lei de Newton, a lei da inércia: se a resultante das forças for nula, o corpo mantém a velocidade; fica parado se estava parado, segue em linha reta com rapidez constante se estava a andar. Não é preciso força para manter o movimento; é preciso força para o mudar.',
    'A inércia é a resistência a mudar de velocidade, e mede-se pela massa. É por isso que um passageiro é atirado para a frente quando o autocarro trava: o corpo continua a andar. Erro comum: achar que um carro a velocidade constante tem uma resultante para a frente; o motor só equilibra o atrito e o ar, a resultante é zero.',
  ],
  rule: 'Força: vetor, em newtons (N) · resultante = soma de todas as forças · 1.ª lei: resultante nula ⇔ velocidade constante (parado incluído) · a massa mede a inércia.',
  extra: [
    vectorDiagram(
      'As forças num carro a velocidade constante',
      'Um carro, desenhado como um bloco, com quatro forças: a do motor, Fm, para a frente; o atrito e o ar, Fa, para trás, do mesmo tamanho; a reação normal N para cima e o peso P para baixo, também iguais. A resultante é zero.',
      [
        { x: 4, y: 0, label: 'Fm' },
        { x: -4, y: 0, label: 'Fa', tone: 'alt' },
        { x: 0, y: 3, label: 'N', tone: 'ink' },
        { x: 0, y: -3, label: 'P', tone: 'ink' },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Forças de 30 N e 20 N no mesmo sentido: resultante de 50 N', note: 'Somam-se.' },
        { text: 'Em sentidos opostos: 30 − 20 = 10 N, para o lado da maior', note: 'Subtraem-se.' },
        {
          text: 'Carro a 90 km/h constantes: motor 600 N, atrito e ar 600 N',
          note: 'Resultante nula: a 1.ª lei.',
        },
        {
          text: 'O autocarro trava e o passageiro vai para a frente',
          note: 'Inércia: o corpo continua a andar.',
        },
        {
          text: 'Se anda, há uma resultante para a frente?',
          note: 'Erro comum: a velocidade constante, é zero.',
        },
      ],
    },
  ],
  points: [
    'Força: vetor, em N.',
    'A resultante é a soma.',
    'Resultante nula: v constante.',
    'A massa mede a inércia.',
  ],
  quiz: [
    {
      prompt: 'Um corpo em que a resultante das forças é nula…',
      options: ['mantém a velocidade', 'para sempre', 'acelera devagar'],
      answer: 0,
    },
    {
      prompt: 'Duas forças de 8 N e 5 N, em sentidos opostos, dão uma resultante de…',
      options: ['13 N', '3 N', '5 N'],
      answer: 1,
    },
    {
      prompt: 'Quando um autocarro trava de repente, os passageiros vão para a frente por causa…',
      options: ['da gravidade', 'do atrito', 'da inércia'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b] = [c.int(5, 80), c.int(5, 80)]
      return c.num(
        `Duas pessoas empurram um carro avariado no mesmo sentido, com ${a} N e ${b} N. Qual é a resultante destas duas forças? (N)`,
        a + b,
        `No mesmo sentido somam-se: ${a} + ${b} = ${a + b} N.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(20, 90), c.int(20, 90)]
      return c.num(
        `Num jogo de puxar a corda, uma equipa puxa com ${a * 10} N para um lado e a outra com ${b * 10} N para o outro. Qual é o módulo da resultante? (N)`,
        Math.abs(a - b) * 10,
        `Em sentidos opostos subtraem-se: |${a * 10} − ${b * 10}| = ${Math.abs(a - b) * 10} N.`,
      )
    },
    (c) => {
      const pick = c.pick(SITUATIONS)
      return c.ask(
        `Para ${pick.text}, a resultante das forças…`,
        pick.zero ? 'é nula' : 'não é nula',
        [pick.zero ? 'não é nula' : 'é nula', 'depende da massa'],
        pick.zero
          ? 'A velocidade não muda (nem em módulo nem em direção): pela 1.ª lei, a resultante é nula.'
          : 'A velocidade muda (em módulo ou em direção): há uma resultante.',
      )
    },
    (c) => {
      const [force, speed] = [c.int(3, 15) * 100, c.int(4, 12) * 10]
      return c.num(
        `Um carro segue a ${speed} km/h constantes numa estrada reta, com o motor a empurrá-lo com ${force} N. Quanto valem, juntos, o atrito e a resistência do ar? (N)`,
        force,
        `Velocidade constante: resultante nula, logo o atrito e o ar equilibram o motor: ${force} N.`,
      )
    },
    (c) => {
      const [a, b, back] = [c.int(5, 40), c.int(5, 40), c.int(5, 60)]
      const total = a + b - back
      return c.num(
        `Num caixote atuam três forças na mesma linha: ${a} N e ${b} N para a direita e ${back} N para a esquerda. Qual é a resultante? (N, positiva para a direita)`,
        total,
        `${a} + ${b} − ${back} = ${dec(total)} N.`,
      )
    },
    (c) => {
      const [car, truck] = [c.int(8, 15) * 100, c.int(5, 20) * 1000]
      return c.ask(
        `Qual tem mais inércia: um carro de ${car} kg ou um camião de ${truck} kg?`,
        'o camião',
        ['o carro', 'têm a mesma'],
        `A inércia mede-se pela massa: ${truck} kg > ${car} kg, é mais difícil mudar a velocidade do camião.`,
      )
    },
    (c) => {
      const pick = c.pick(JOLTS)
      return c.ask(
        `Um autocarro ${pick.event}. Para onde parecem ser atirados os passageiros, em relação ao autocarro?`,
        pick.way,
        JOLTS.map((other) => other.way),
        'Por inércia, o corpo tenta manter a velocidade que tinha, enquanto o autocarro muda a sua.',
      )
    },
    (c) => {
      const tenths = c.int(5, 95)
      return c.num(
        `Um guindaste faz uma força de ${dec(tenths / 10)} kN. Quantos newtons são?`,
        tenths * 100,
        `1 kN = 1000 N: ${dec(tenths / 10)} × 1000 = ${tenths * 100} N.`,
      )
    },
    (c) => {
      const thing = c.pick([
        'um avião a voar em linha reta a 800 km/h constantes',
        'uma gota de chuva a cair à velocidade constante',
        'um comboio a 120 km/h constantes numa linha reta',
      ])
      return c.ask(
        `Para ${thing}, a resultante das forças é…`,
        'nula',
        ['para a frente (ou para baixo), no sentido do movimento', 'igual ao peso', 'para trás'],
        'Velocidade constante em linha reta: pela 1.ª lei, a resultante é nula; as forças equilibram-se.',
      )
    },
  ],
})
