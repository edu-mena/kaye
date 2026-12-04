import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 43: conservation of linear momentum: recoil and explosions. Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 8.3; written from scratch.

const GUNS = [2, 3, 4, 5] as const
const BULLETS = [5, 10, 20] as const
const MUZZLES = [200, 300, 400, 500] as const

const SYSTEMS = [
  { text: 'dois patinadores que se empurram numa pista de gelo lisa', kept: true },
  { text: 'dois carrinhos que chocam numa calha horizontal sem atrito', kept: true },
  { text: 'uma granada que explode no ar, logo antes e logo depois da explosão', kept: true },
  { text: 'uma bola em queda livre (o sistema é só a bola)', kept: false },
  { text: 'um carro a travar (o sistema é só o carro)', kept: false },
] as const

export default topic({
  id: 't43',
  intro: [
    'Num sistema isolado (sem forças externas, ou com forças externas que se anulam, como o peso e a normal numa superfície horizontal), a quantidade de movimento total conserva-se: p_antes = p_depois. As forças internas aparecem aos pares (3.ª lei) e só trocam quantidade de movimento entre os corpos.',
    'Recuos e explosões: se o sistema estava parado, a quantidade de movimento total é 0 antes e depois. Uma espingarda de massa M que dispara uma bala de massa m a v recua com V = m v / M, para trás; um patinador que atira uma bola para a frente anda para trás.',
    'Para usar: escolhe-se um sentido positivo, escreve-se m₁v₁ + m₂v₂ antes = depois, com sinais, e resolve-se. Erro comum: esquecer o sinal; no recuo, as duas quantidades de movimento têm o mesmo módulo e sentidos opostos, e a soma é zero.',
  ],
  rule: 'Sistema isolado: p_antes = p_depois · m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ (com sinais) · a partir do repouso: m₁v₁′ = −m₂v₂′ · recuo: V = m v / M, para trás.',
  extra: [
    {
      type: 'diagram',
      caption: 'O recuo de uma espingarda',
      alt: 'Uma espingarda, à esquerda, e a bala que acabou de sair, à direita. A bala tem uma seta comprida para a direita, v; a espingarda tem uma seta curta para a esquerda, V. As quantidades de movimento têm o mesmo módulo.',
      width: 260,
      height: 120,
      shapes: [
        { kind: 'rect', at: [40, 56], size: [110, 14], filled: true },
        { kind: 'rect', at: [30, 56], size: [30, 30], filled: true },
        { kind: 'circle', at: [190, 63], r: 5, filled: true, tone: 'alt' },
        { kind: 'line', from: [200, 63], to: [250, 63], arrow: true, tone: 'alt' },
        { kind: 'text', at: [226, 50], text: 'v', tone: 'alt' },
        { kind: 'line', from: [40, 104], to: [18, 104], arrow: true, tone: 'accent' },
        { kind: 'text', at: [46, 108], text: 'V', anchor: 'start', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Espingarda de 4 kg, bala de 0,01 kg a 400 m/s: V = 4 ÷ 4 = 1 m/s, para trás',
          note: 'm v = M V.',
        },
        { text: 'Patinador de 60 kg atira uma bola de 3 kg a 10 m/s: recua a 0,5 m/s', note: '30 ÷ 60.' },
        {
          text: 'Barco de 100 kg parado; uma pessoa de 50 kg salta a 2 m/s: o barco vai a 1 m/s',
          note: 'Para o outro lado.',
        },
        {
          text: 'Um corpo parado parte-se em 2 pedaços iguais: velocidades iguais e opostas',
          note: 'p total = 0.',
        },
        { text: 'No recuo, p total = 2 m v?', note: 'Erro comum: com sinal, a soma é 0.' },
      ],
    },
  ],
  points: [
    'Isolado: p conserva-se.',
    'Forças internas não contam.',
    'Do repouso: p total = 0.',
    'Recuo: V = m v / M.',
  ],
  quiz: [
    {
      prompt: 'Num sistema isolado, a quantidade de movimento total…',
      options: ['conserva-se', 'aumenta sempre', 'diminui com as forças internas'],
      answer: 0,
    },
    {
      prompt: 'Uma espingarda parada dispara uma bala para a frente. A espingarda…',
      options: ['fica parada', 'recua', 'anda para a frente'],
      answer: 1,
    },
    {
      prompt: 'Um corpo parado explode em dois pedaços. A quantidade de movimento total depois é…',
      options: ['a soma dos módulos', 'o dobro da de um pedaço', 'nula'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [gun, grams, v] = [c.pick(GUNS), c.pick(BULLETS), c.pick(MUZZLES)]
      const recoil = ((grams / 1000) * v) / gun
      return c.num(
        `Uma espingarda de ${gun} kg dispara uma bala de ${grams} g a ${v} m/s. Com que velocidade recua? (m/s, em módulo)`,
        recoil,
        `0 = ${dec(grams / 1000)} × ${v} − ${gun} V ⇔ V = ${dec((grams * v) / 1000)} ÷ ${gun} = ${dec(recoil)} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [skater, ball, v] = [c.int(40, 80), c.pick([1, 2, 3, 4, 5] as const), c.int(5, 20)]
      const recoil = (ball * v) / skater
      const answer = Math.round(recoil * 100) / 100
      return c.num(
        `Um patinador de ${skater} kg, parado no gelo, atira uma bola de ${ball} kg para a frente a ${v} m/s. Com que velocidade anda para trás? (m/s, arredonda às centésimas)`,
        answer,
        `${skater} V = ${ball} × ${v} ⇔ V = ${ball * v} ÷ ${skater} ≈ ${dec(answer)} m/s.`,
        0.0051,
      )
    },
    (c) => {
      const [person, k, v] = [c.int(40, 80), c.pick([2, 4, 5] as const), c.int(1, 5)]
      return c.num(
        `Uma pessoa de ${person} kg salta de um barco parado de ${person * k} kg, para a margem, a ${v} m/s. Com que velocidade se afasta o barco? (m/s)`,
        v / k,
        `${person} × ${v} = ${person * k} V ⇔ V = ${dec(v / k)} m/s, para o lado oposto.`,
        1e-9,
      )
    },
    (c) => {
      const [m1, m2, v2] = [c.int(1, 10), c.int(1, 10), c.int(2, 20)]
      const v1 = (m2 * v2) / m1
      return c.num(
        `Um objeto parado parte-se em dois pedaços, de ${m1} kg e ${m2} kg. O de ${m2} kg sai a ${v2} m/s. Com que velocidade sai o outro? (m/s, em módulo)`,
        v1,
        `0 = ${m2} × ${v2} − ${m1} v ⇔ v = ${m2 * v2} ÷ ${m1} = ${dec(v1)} m/s, no sentido oposto.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(SYSTEMS)
      return c.ask(
        `Para ${pick.text}, a quantidade de movimento total do sistema…`,
        pick.kept ? 'conserva-se' : 'não se conserva',
        [pick.kept ? 'não se conserva' : 'conserva-se', 'só se conserva se a energia se conservar'],
        pick.kept
          ? 'As forças entre os corpos são internas; as externas anulam-se ou são desprezáveis no instante: p conserva-se.'
          : 'Há uma força externa resultante (o peso, o atrito do chão): p muda.',
      )
    },
    (c) => {
      const [mass, part, v, u] = [c.int(10, 40), c.int(1, 5), c.int(1, 6), c.int(2, 10)]
      const answer = tenth((mass * v + part * u) / (mass - part))
      return c.num(
        `Um carrinho de ${mass} kg (com a carga) anda a ${v} m/s. Atira para trás um saco de ${part} kg, que fica a ${u} m/s para trás em relação ao chão. Com que velocidade fica o carrinho? (m/s, arredonda às décimas)`,
        answer,
        `${mass} × ${v} = ${part} × (−${u}) + ${mass - part} V ⇔ V = (${mass * v} + ${part * u}) ÷ ${mass - part} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const what = c.pick([
        'uma espingarda que dispara',
        'uma mangueira de incêndio a lançar água',
        'um balão que se esvazia',
      ])
      return c.ask(
        `Em ${what}, para onde vai o recuo, em relação ao que é lançado?`,
        'no sentido oposto',
        ['no mesmo sentido', 'na perpendicular', 'não há recuo'],
        'p total conserva-se: o que é lançado leva p num sentido, o resto ganha p igual no sentido oposto.',
      )
    },
    (c) => {
      const [m, v] = [c.int(2, 20), c.int(2, 30)]
      return c.num(
        `Uma granada de ${m} kg vai a ${v} m/s quando explode em vários pedaços. Qual é a quantidade de movimento total dos pedaços logo depois? (kg·m/s)`,
        m * v,
        `As forças da explosão são internas: p depois = p antes = ${m} × ${v} = ${m * v} kg·m/s.`,
      )
    },
    (c) => {
      const [gun, grams, recoil] = [c.pick(GUNS), c.pick(BULLETS), c.pick([0.5, 1, 1.5, 2] as const)]
      const v = (gun * recoil * 1000) / grams
      return c.num(
        `Uma espingarda de ${gun} kg recua a ${dec(recoil)} m/s quando dispara uma bala de ${grams} g. A que velocidade sai a bala? (m/s)`,
        v,
        `${dec(grams / 1000)} v = ${gun} × ${dec(recoil)} ⇔ v = ${dec(gun * recoil)} ÷ ${dec(grams / 1000)} = ${dec(v)} m/s.`,
        1e-9,
      )
    },
  ],
})
