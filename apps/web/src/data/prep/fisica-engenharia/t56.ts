import { dec, thousands } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 56: satellites and orbits: orbital speed and period, Kepler's third law, geostationary orbits and
// weightlessness. Theme from OpenStax College Physics 2e (CC BY 4.0), section 6.6; written from scratch.

/** G times the mass of the Earth (m³/s²) and its radius (km), rounded. */
const GM = 3.99e14
const EARTH = 6370

const HEIGHTS = [400, 800, 2000, 20_200, 35_800] as const
const LOW = [400, 800, 2000] as const

const PLANETS = [
  { name: 'Marte', au: 1.52 },
  { name: 'Júpiter', au: 5.2 },
  { name: 'Saturno', au: 9.54 },
] as const

const SURFACES = [
  { name: 'da Terra', g: 10, radius: 6.4 },
  { name: 'da Lua', g: 1.6, radius: 1.74 },
  { name: 'de Marte', g: 3.7, radius: 3.39 },
] as const

const GEOSTATIONARY = [
  {
    prompt: 'O AngoSat-2 é um satélite geoestacionário. Quanto tempo leva a dar uma volta à Terra?',
    right: '24 horas, o mesmo que a Terra a rodar',
    wrong: ['cerca de 90 minutos', 'um mês', 'um ano'],
  },
  {
    prompt: 'Visto de Luanda, onde aparece no céu o AngoSat-2, um satélite geoestacionário, ao longo do dia?',
    right: 'sempre no mesmo sítio',
    wrong: ['nasce a leste e põe-se a oeste', 'passa por cima a cada 90 minutos', 'só aparece de noite'],
  },
  {
    prompt:
      'Porque é que as antenas parabólicas de televisão ficam fixas, apontadas a um satélite geoestacionário?',
    right: 'o satélite dá uma volta em 24 horas e acompanha a rotação da Terra',
    wrong: [
      'o satélite está parado no espaço',
      'o satélite está muito perto da Terra',
      'a antena roda sozinha',
    ],
  },
] as const

/** Orbital speed (km/s) at a height in km. */
const speed = (height: number) => Math.sqrt(GM / ((EARTH + height) * 1000)) / 1000

export default topic({
  id: 't56',
  intro: [
    'Um satélite em órbita circular está sempre a cair para a Terra, mas anda tão depressa que a superfície se curva por baixo dele: a gravidade é a força centrípeta. De G M m / r² = m v² / r sai v = √(G M / r), com r = R + h a distância ao centro. Para a Terra, G M ≈ 3,99 × 10¹⁴ m³/s².',
    'O período é T = 2π r / v; juntando, T² = (4π² / (G M)) r³: é a 3.ª lei de Kepler, T² / r³ igual para tudo o que orbita o mesmo astro. Uma órbita baixa (a Estação Espacial, a 400 km) dá uma volta em cerca de 90 minutos; a cerca de 35 800 km de altura, T = 24 h e o satélite acompanha a rotação da Terra: é a órbita geoestacionária do AngoSat-2.',
    'Na Estação Espacial g ainda vale cerca de 8,7 m/s². Os astronautas flutuam porque eles e a estação caem juntos, em queda livre: é a imponderabilidade. Erro comum: dizer que lá em cima não há gravidade; sem ela, não haveria órbita.',
  ],
  rule: 'Gravidade = força centrípeta · v = √(G M / r), r = R + h · T = 2π r / v · Kepler: T² / r³ constante (r × k ⇒ T × k√k) · geoestacionário: T = 24 h, h ≈ 35 800 km · imponderabilidade = queda livre.',
  extra: [
    {
      type: 'diagram',
      caption: 'Um satélite em órbita: a gravidade aponta para o centro e a velocidade é tangente',
      alt: 'A Terra ao centro e, à volta, a órbita circular de um satélite, de raio r. No satélite, à direita, a força gravítica F aponta para o centro da Terra e a velocidade v aponta para cima, tangente à órbita.',
      width: 260,
      height: 220,
      shapes: [
        { kind: 'circle', at: [110, 110], r: 90, tone: 'faint' },
        { kind: 'circle', at: [110, 110], r: 40, filled: true, tone: 'alt' },
        { kind: 'text', at: [110, 168], text: 'Terra' },
        { kind: 'line', from: [110, 110], to: [46, 46], dashed: true, tone: 'faint' },
        { kind: 'text', at: [70, 64], text: 'r', tone: 'faint' },
        { kind: 'circle', at: [200, 110], r: 6, filled: true },
        { kind: 'line', from: [200, 110], to: [200, 40], arrow: true, tone: 'accent' },
        { kind: 'text', at: [212, 56], text: 'v', anchor: 'start', tone: 'accent' },
        { kind: 'line', from: [194, 110], to: [156, 110], arrow: true, tone: 'ink' },
        { kind: 'text', at: [174, 100], text: 'F' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Estação Espacial, h = 400 km: r = 6 770 000 m, v = √(3,99 × 10¹⁴ ÷ 6,77 × 10⁶) ≈ 7,7 km/s',
          note: 'Cerca de 27 700 km/h.',
        },
        { text: 'T = 2π × 6770 ÷ 7,7 ≈ 5500 s ≈ 92 min', note: '2π r / v.' },
        { text: 'Com r 4 vezes maior: T × 4√4 = T × 8', note: 'Kepler.' },
        { text: 'Júpiter a 5,2 UA do Sol: T = 5,2 × √5,2 ≈ 11,9 anos', note: 'T² = a³ em anos e UA.' },
        {
          text: 'Os astronautas flutuam porque não há gravidade?',
          note: 'Erro comum: estão em queda livre.',
        },
      ],
    },
  ],
  points: ['v = √(G M / r).', 'T = 2π r / v.', 'T² / r³ constante.', 'Flutuar = queda livre.'],
  quiz: [
    {
      prompt: 'Num satélite em órbita circular, a força centrípeta é…',
      options: ['a força gravítica', 'a força do motor', 'a resistência do ar'],
      answer: 0,
    },
    {
      prompt: 'Quanto mais alta a órbita, a velocidade do satélite é…',
      options: ['maior', 'menor', 'a mesma'],
      answer: 1,
    },
    {
      prompt: 'Os astronautas flutuam na Estação Espacial porque…',
      options: ['lá não há gravidade', 'estão longe do Sol', 'eles e a estação estão em queda livre'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const h = c.pick(HEIGHTS)
      const v = tenth(speed(h))
      return c.num(
        `Um satélite está numa órbita circular a ${thousands(h)} km de altura. Qual é a sua velocidade? (G M = 3,99 × 10¹⁴ m³/s², raio da Terra ${thousands(EARTH)} km, km/s, arredonda às décimas)`,
        v,
        `r = ${thousands(EARTH)} + ${thousands(h)} = ${thousands(EARTH + h)} km; v = √(3,99 × 10¹⁴ ÷ ${thousands((EARTH + h) * 1000)}) ≈ ${dec(v)} km/s.`,
        0.051,
      )
    },
    (c) => {
      const [k, t] = [c.pick([4, 9] as const), c.int(1, 10)]
      const factor = k * Math.sqrt(k)
      return c.num(
        `Um satélite tem um período de ${t} h. Outro orbita o mesmo planeta com um raio de órbita ${k} vezes maior. Qual é o período do segundo? (h)`,
        t * factor,
        `T² / r³ constante: T × ${k}√${k} = T × ${factor} = ${t * factor} h.`,
      )
    },
    (c) => {
      const planet = c.pick(PLANETS)
      const years = tenth(planet.au * Math.sqrt(planet.au))
      return c.num(
        `${planet.name} orbita o Sol a ${dec(planet.au)} UA (a Terra está a 1 UA e leva 1 ano). Quantos anos leva a dar uma volta ao Sol? (arredonda às décimas)`,
        years,
        `Kepler, em anos e UA: T² = a³ ⇔ T = ${dec(planet.au)} × √${dec(planet.au)} ≈ ${dec(years)} anos.`,
        0.051,
      )
    },
    (c) => {
      const h = c.pick(LOW)
      const v = Math.round(speed(h) * 100) / 100
      const minutes = tenth((2 * Math.PI * (EARTH + h)) / v / 60)
      return c.num(
        `Um satélite está numa órbita circular a ${thousands(h)} km de altura, a ${dec(v)} km/s. Quanto tempo leva a dar uma volta? (raio da Terra ${thousands(EARTH)} km, minutos, arredonda às décimas)`,
        minutes,
        `T = 2π r / v = 2π × ${thousands(EARTH + h)} ÷ ${dec(v)} s ≈ ${dec(minutes)} min.`,
        0.051,
      )
    },
    (c) => {
      const what = c.pick(['uma caneta largada', 'uma gota de água', 'um astronauta sem cinto'])
      return c.ask(
        `Na Estação Espacial, a 400 km de altura, ${what} fica a flutuar. Porquê?`,
        'cai, tal como a estação, e não se afasta dela',
        ['lá não há gravidade', 'o ar da estação segura-a', 'a Lua puxa-a com a mesma força que a Terra'],
        'A 400 km, g ≈ 8,7 m/s². Tudo na estação cai com a mesma aceleração, à volta da Terra: é a imponderabilidade.',
      )
    },
    (c) => {
      const pick = c.pick(GEOSTATIONARY)
      return c.ask(
        pick.prompt,
        pick.right,
        [...pick.wrong],
        'Na órbita geoestacionária, a cerca de 35 800 km de altura por cima do equador, o satélite leva 24 horas a dar uma volta, tal como a Terra a rodar sobre si.',
      )
    },
    (c) => {
      const [v, k] = [c.int(3, 8), c.pick([2, 3, 4] as const)]
      const answer = tenth(v / k)
      return c.num(
        `Um satélite orbita a ${v} km/s. Outro, à volta do mesmo planeta, tem um raio de órbita ${k * k} vezes maior. A que velocidade orbita? (km/s, arredonda às décimas)`,
        answer,
        `v = √(G M / r): r × ${k * k} ⇒ v ÷ √${k * k} = v ÷ ${k}: ${v} ÷ ${k} ≈ ${dec(answer)} km/s.`,
        0.051,
      )
    },
    (c) => {
      const h = c.pick(HEIGHTS)
      const r = (EARTH + h) * 1000
      const g = tenth(GM / (r * r))
      return c.num(
        `Qual é o valor de g a ${thousands(h)} km de altura, onde orbitam alguns satélites? (G M = 3,99 × 10¹⁴ m³/s², raio da Terra ${thousands(EARTH)} km, m/s², arredonda às décimas)`,
        g,
        `g = G M / r² = 3,99 × 10¹⁴ ÷ (${thousands(r)})² ≈ ${dec(g)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const place = c.pick(SURFACES)
      const v = tenth(Math.sqrt(place.g * place.radius * 1e6) / 1000)
      return c.num(
        `Que velocidade teria de ter um satélite numa órbita rasante à superfície ${place.name}, onde g = ${dec(place.g)} m/s² e R = ${dec(place.radius)} × 10⁶ m? (ignora o ar e os montes, km/s, arredonda às décimas)`,
        v,
        `Rasante: m g = m v² / R ⇔ v = √(g R) = √(${dec(place.g)} × ${dec(place.radius)} × 10⁶) ≈ ${dec(v)} km/s.`,
        0.051,
      )
    },
  ],
})
