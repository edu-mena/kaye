import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 23: inverse functions. Theme from College Algebra 2e (CC BY 4.0), section 3.7; written from scratch.

const ONE_TO_ONE = ['2x + 1', 'x³', '−x + 4', '5x', 'x³ + 2'] as const
const NOT_ONE_TO_ONE = ['x²', '|x|', 'x² + 1', '(x − 1)²', '|x| − 3'] as const

export default topic({
  id: 't23',
  intro: [
    'A função inversa, f⁻¹, desfaz o que f faz: se f leva 3 a 7, f⁻¹ leva 7 a 3. Só tem inversa uma função em que cada imagem vem de um único x (diz-se injetiva). f(x) = x² não tem, em ℝ: o 4 vem do 2 e do −2, e a inversa não saberia qual escolher.',
    'Para encontrar a expressão: escreve y = f(x), resolve em ordem a x e, no fim, troca os nomes das letras. Em f(x) = 2x + 3: y = 2x + 3 ⇔ x = (y − 3)/2, logo f⁻¹(x) = (x − 3)/2. As operações desfazem-se pela ordem contrária: f multiplica por 2 e soma 3; f⁻¹ tira 3 e divide por 2.',
    'Confirma sempre: f(f⁻¹(x)) = x e f⁻¹(f(x)) = x. No gráfico, o de f⁻¹ é o de f refletido na reta y = x: o ponto (a, b) passa a (b, a). Atenção: f⁻¹(x) não é 1/f(x).',
  ],
  rule: 'f(a) = b ⇔ f⁻¹(b) = a · y = f(x), resolver em ordem a x e trocar as letras · f(f⁻¹(x)) = x · gráfico simétrico em relação a y = x · f⁻¹ ≠ 1/f.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 2x + 3 ⇔ f⁻¹(x) = (x − 3)/2', note: 'Tirar 3, depois dividir por 2.' },
        { text: 'f(x) = x³ − 1: f⁻¹(26) = 3, porque f(3) = 26', note: 'Basta resolver f(x) = 26.' },
        { text: 'Confirmar: f(f⁻¹(x)) = 2 × (x − 3)/2 + 3 = x', note: 'A composição tem de dar x.' },
        { text: '(2, 7) no gráfico de f → (7, 2) no de f⁻¹', note: 'Trocar as coordenadas.' },
        { text: 'f⁻¹(x) = 1/(2x + 3)?', note: 'Erro comum: confundir inversa com o inverso do número.' },
      ],
    },
  ],
  points: [
    'f⁻¹ desfaz f: f(a) = b ⇔ f⁻¹(b) = a.',
    'Só as funções injetivas têm inversa.',
    'Resolve y = f(x) em ordem a x e troca as letras.',
    'Gráfico: simétrico em relação a y = x.',
  ],
  quiz: [
    { prompt: 'Se f(x) = 2x, quanto é f⁻¹(x)?', options: ['x/2', '2x', 'x − 2'], answer: 0 },
    { prompt: 'Se f(3) = 7, quanto é f⁻¹(7)?', options: ['7', '3', '1/7'], answer: 1 },
    {
      prompt: 'O gráfico de f⁻¹ é o de f refletido…',
      options: ['no eixo dos x', 'no eixo dos y', 'na reta y = x'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, x] = [c.int(2, 9), c.int(-9, 9), c.int(-6, 9)]
      return c.num(
        `f(x) = ${poly([a, b])}. Quanto é f⁻¹(${dec(a * x + b)})?`,
        x,
        `f⁻¹(${dec(a * x + b)}) é o x com f(x) = ${dec(a * x + b)}: ${a}x = ${dec(a * x)}, x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 9), c.int(-9, 9) || 4]
      return c.ask(
        `Qual é a inversa de f(x) = ${poly([a, b])}?`,
        `f⁻¹(x) = (${poly([1, -b])})/${a}`,
        [`f⁻¹(x) = (${poly([1, b])})/${a}`, `f⁻¹(x) = ${poly([a, -b])}`, `f⁻¹(x) = 1/(${poly([a, b])})`],
        `y = ${poly([a, b])} ⇔ x = (${poly([1, -b], 'y')})/${a}; trocando as letras, (${poly([1, -b])})/${a}.`,
      )
    },
    (c) => {
      const [t, k] = [c.int(-3, 4), c.int(-9, 9)]
      return c.num(
        `f(x) = ${poly([1, 0, 0, k])}. Quanto é f⁻¹(${dec(t ** 3 + k)})?`,
        t,
        `Resolve ${poly([1, 0, 0, k])} = ${dec(t ** 3 + k)}: x³ = ${dec(t ** 3)}, logo x = ∛(${dec(t ** 3)}) = ${dec(t)}.`,
      )
    },
    (c) => {
      const right = c.pick(ONE_TO_ONE)
      const wrong = NOT_ONE_TO_ONE.filter(() => c.int(0, 1) === 1).slice(0, 3)
      return c.ask(
        'Qual destas funções, definidas em ℝ, tem inversa?',
        `f(x) = ${right}`,
        (wrong.length > 0 ? wrong : NOT_ONE_TO_ONE.slice(0, 2)).map((expression) => `f(x) = ${expression}`),
        `f(x) = ${right} nunca dá a mesma imagem a dois x diferentes. As outras dão (por exemplo, x e −x).`,
      )
    },
    (c) => {
      const [a, b, v] = [c.int(2, 7), c.int(-9, 9), c.int(-20, 20)]
      return c.num(
        `f(x) = ${poly([a, b])}. Quanto é f(f⁻¹(${dec(v)}))?`,
        v,
        `f e f⁻¹ desfazem-se uma à outra: f(f⁻¹(${dec(v)})) = ${dec(v)}.`,
      )
    },
    (c) => {
      const [p, q] = [c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `Uma função f tem f(${dec(p)}) = ${dec(q)} e tem inversa. Quanto é f⁻¹(${dec(q)})?`,
        p,
        `f(${dec(p)}) = ${dec(q)} ⇔ f⁻¹(${dec(q)}) = ${dec(p)}.`,
      )
    },
    (c) => {
      const [rate, usd] = [50 * c.int(16, 22), c.int(1, 40)]
      return c.num(
        `k(x) = ${rate}x converte dólares em Kz. Usando a inversa, quantos dólares são ${rate * usd} Kz?`,
        usd,
        `k⁻¹(x) = x/${rate}, e ${rate * usd}/${rate} = ${usd} dólares.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-6, 6), c.int(-6, 6)]
      const second = b === a ? a + 2 : b
      return c.ask(
        `O ponto (${dec(a)}, ${dec(second)}) está no gráfico de f. Que ponto está no gráfico de f⁻¹?`,
        `(${dec(second)}, ${dec(a)})`,
        [`(${dec(-a)}, ${dec(-second)})`, `(${dec(a)}, ${dec(-second)})`, `(${dec(-second)}, ${dec(a)})`],
        'A inversa troca as coordenadas: reflexão na reta y = x.',
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 9), c.int(-9, 9) || 2]
      return c.ask(
        `A inversa de g(x) = (${poly([1, -b])})/${a} é…`,
        poly([a, b]),
        [poly([a, -b]), `(${poly([1, b])})/${a}`, poly([1, a * b])],
        `g tira ${dec(b)} e divide por ${a}; a inversa multiplica por ${a} e soma ${dec(b)}: ${poly([a, b])}.`,
      )
    },
  ],
})
