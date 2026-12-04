import type { PrepModule } from '../types'

// The modules of Matemática para Engenharia, in order (ADR 0033; the list is in docs/prompts-ranking-e-preparacao.md).
// Each module gets its topics when it is written, one module per prompt; topic ids run through the subject.

export const MODULES: PrepModule[] = [
  {
    id: 'm01',
    title: 'Números e cálculo',
    topics: [
      { id: 't01', title: 'A ordem das operações', summary: 'Parênteses, potências, × e ÷, + e −.' },
      { id: 't02', title: 'Frações', summary: 'Simplificar, somar, multiplicar e dividir.' },
      { id: 't03', title: 'Potências', summary: 'As regras dos expoentes, com expoente zero e negativo.' },
      { id: 't04', title: 'Raízes e radicais', summary: 'Simplificar radicais e racionalizar.' },
      { id: 't05', title: 'Percentagens', summary: 'Aumentos, descontos e variação percentual.' },
      { id: 't06', title: 'Proporções e regra de três', summary: 'Direta e inversamente proporcionais.' },
      { id: 't07', title: 'Notação científica', summary: 'Números muito grandes e muito pequenos.' },
      {
        id: 't08',
        title: 'Valor absoluto e intervalos',
        summary: 'A distância a zero e os conjuntos na reta.',
      },
    ],
    diagnostic: [
      { prompt: 'Quanto é 2 + 3 × 4²?', options: ['80', '50', '196'], answer: 1 },
      {
        prompt: 'Um preço de 5 000 Kz sobe 20%. Quanto passa a custar?',
        options: ['5 020 Kz', '7 000 Kz', '6 000 Kz'],
        answer: 2,
      },
    ],
  },
  {
    id: 'm02',
    title: 'Expressões, equações e inequações',
    topics: [
      {
        id: 't09',
        title: 'Expressões algébricas',
        summary: 'Termos semelhantes, distributiva e valor numérico.',
      },
      {
        id: 't10',
        title: 'Produtos notáveis',
        summary: 'O quadrado da soma, o da diferença e a diferença de quadrados.',
      },
      {
        id: 't11',
        title: 'Fatorização',
        summary: 'Fator comum, diferença de quadrados e trinómio quadrado perfeito.',
      },
      {
        id: 't12',
        title: 'Equações do 1.º grau',
        summary: 'Resolver, verificar e pôr um problema em equação.',
      },
      { id: 't13', title: 'Equações com denominadores', summary: 'Tirar os denominadores com o m.m.c.' },
      { id: 't14', title: 'Sistemas de duas equações', summary: 'Substituição, adição e classificação.' },
      {
        id: 't15',
        title: 'Inequações do 1.º grau',
        summary: 'O sentido troca ao multiplicar por um negativo.',
      },
      {
        id: 't16',
        title: 'Fórmulas: isolar uma variável',
        summary: 'As fórmulas da Física e da Engenharia, resolvidas em ordem a outra letra.',
      },
    ],
    diagnostic: [
      { prompt: 'Resolve 3x − 7 = 2x + 5.', options: ['x = 12', 'x = −2', 'x = 2'], answer: 0 },
      { prompt: 'Quanto é (x − 3)²?', options: ['x² − 9', 'x² − 6x + 9', 'x² + 9'], answer: 1 },
    ],
  },
  {
    id: 'm03',
    title: 'Funções',
    topics: [
      { id: 't17', title: 'O que é uma função', summary: 'Domínio, imagem e o valor de f(x).' },
      { id: 't18', title: 'Domínio de uma função', summary: 'Onde a função existe: denominadores e raízes.' },
      { id: 't19', title: 'Função afim', summary: 'Declive, ordenada na origem e zero.' },
      {
        id: 't20',
        title: 'A reta por dois pontos',
        summary: 'Declive, equação da reta, paralelas e perpendiculares.',
      },
      { id: 't21', title: 'Transformações de gráficos', summary: 'Deslocar, refletir e esticar um gráfico.' },
      { id: 't22', title: 'Composição de funções', summary: 'f(g(x)): uma função dentro de outra.' },
      { id: 't23', title: 'Função inversa', summary: 'Desfazer o que a função faz.' },
      {
        id: 't24',
        title: 'Zeros, sinal e monotonia',
        summary: 'Onde a função se anula, é positiva e cresce.',
      },
    ],
    diagnostic: [
      { prompt: 'Se f(x) = 3x − 2, quanto é f(4)?', options: ['10', '14', '12'], answer: 0 },
      { prompt: 'Qual é o domínio de f(x) = √(x − 1)?', options: [']1, +∞[', '[1, +∞[', 'ℝ'], answer: 1 },
    ],
  },
  {
    id: 'm04',
    title: 'Funções quadráticas e polinomiais',
    topics: [
      { id: 't25', title: 'A parábola', summary: 'Concavidade, vértice e eixo de simetria.' },
      { id: 't26', title: 'Equações do 2.º grau', summary: 'A fórmula resolvente e os casos incompletos.' },
      { id: 't27', title: 'O discriminante', summary: 'Quantas soluções tem a equação, sem a resolver.' },
      { id: 't28', title: 'Soma, produto e fatorização', summary: 'As raízes escondidas nos coeficientes.' },
      { id: 't29', title: 'Inequações do 2.º grau', summary: 'O sinal da parábola entre e fora das raízes.' },
      { id: 't30', title: 'Máximos e mínimos', summary: 'O vértice nos problemas de otimização.' },
      {
        id: 't31',
        title: 'Operações com polinómios',
        summary: 'Somar, multiplicar e dividir pela regra de Ruffini.',
      },
      {
        id: 't32',
        title: 'Teorema do resto e raízes',
        summary: 'p(a) é o resto; se for zero, x − a é fator.',
      },
    ],
    diagnostic: [
      {
        prompt: 'Quais são as soluções de x² − 5x + 6 = 0?',
        options: ['x = 2 ou x = 3', 'x = −2 ou x = −3', 'x = 1 ou x = 6'],
        answer: 0,
      },
      {
        prompt: 'Qual é o vértice de y = (x − 1)² + 4?',
        options: ['(−1, 4)', '(1, 4)', '(4, 1)'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm05',
    title: 'Exponenciais e logaritmos',
    topics: [
      { id: 't33', title: 'A função exponencial', summary: 'Crescimento, decrescimento e assíntota.' },
      { id: 't34', title: 'Equações exponenciais', summary: 'Escrever os dois membros na mesma base.' },
      { id: 't35', title: 'Crescimento e decaimento', summary: 'Juros compostos, populações e meia-vida.' },
      { id: 't36', title: 'Logaritmos', summary: 'O expoente que falta: logₐ b = c ⇔ aᶜ = b.' },
      {
        id: 't37',
        title: 'Propriedades dos logaritmos',
        summary: 'Produto, quociente, potência e mudança de base.',
      },
      { id: 't38', title: 'Equações logarítmicas', summary: 'Resolver e confirmar o domínio.' },
      { id: 't39', title: 'A função logarítmica', summary: 'Domínio, assíntota e a inversa da exponencial.' },
      { id: 't40', title: 'Logaritmos aplicados', summary: 'pH, decibéis, sismos e tempo de duplicação.' },
    ],
    diagnostic: [
      { prompt: 'Quanto é log₂ 32?', options: ['5', '16', '6'], answer: 0 },
      { prompt: 'Resolve 3ˣ = 81.', options: ['x = 3', 'x = 4', 'x = 27'], answer: 1 },
    ],
  },
  {
    id: 'm06',
    title: 'Trigonometria',
    topics: [
      { id: 't41', title: 'O triângulo retângulo', summary: 'Seno, cosseno e tangente de um ângulo agudo.' },
      { id: 't42', title: 'Ângulos notáveis', summary: 'Os valores exatos de 30°, 45° e 60°.' },
      { id: 't43', title: 'Radianos', summary: 'Converter ângulos, comprimento de arco e setor.' },
      {
        id: 't44',
        title: 'O círculo trigonométrico',
        summary: 'Seno e cosseno de qualquer ângulo, sinais e reduções.',
      },
      {
        id: 't45',
        title: 'Identidades fundamentais',
        summary: 'sen² x + cos² x = 1 e tg x = sen x / cos x.',
      },
      { id: 't46', title: 'Equações trigonométricas', summary: 'Todas as soluções num intervalo.' },
      { id: 't47', title: 'Lei dos senos e dos cossenos', summary: 'Resolver qualquer triângulo.' },
      { id: 't48', title: 'Funções trigonométricas', summary: 'Amplitude, período e contradomínio.' },
    ],
    diagnostic: [
      { prompt: 'Quanto é sen 30°?', options: ['1/2', '√3/2', '1'], answer: 0 },
      { prompt: 'Quantos radianos tem 180°?', options: ['2π', 'π', 'π/2'], answer: 1 },
    ],
  },
  {
    id: 'm07',
    title: 'Geometria plana e analítica',
    topics: [
      {
        id: 't49',
        title: 'Ângulos e polígonos',
        summary: 'Somas de ângulos, paralelas e polígonos regulares.',
      },
      { id: 't50', title: 'Pitágoras e semelhança', summary: 'Lados que faltam e figuras à escala.' },
      { id: 't51', title: 'Áreas e perímetros', summary: 'Polígonos, círculos e figuras compostas.' },
      { id: 't52', title: 'Sólidos', summary: 'Volumes e áreas de prismas, cilindros, cones e esferas.' },
      { id: 't53', title: 'Distância e ponto médio', summary: 'Geometria com coordenadas.' },
      { id: 't54', title: 'A circunferência', summary: 'Centro, raio e equação.' },
      { id: 't55', title: 'Retas no plano', summary: 'Posição relativa, interseção e distância.' },
      { id: 't56', title: 'Transformações no plano', summary: 'Translações, reflexões e rotações.' },
    ],
    diagnostic: [
      { prompt: 'Qual é a distância entre (0, 0) e (6, 8)?', options: ['10', '14', '100'], answer: 0 },
      { prompt: 'Qual é o raio de (x − 1)² + (y + 2)² = 16?', options: ['16', '4', '8'], answer: 1 },
    ],
  },
  {
    id: 'm08',
    title: 'Sucessões e progressões',
    topics: [
      { id: 't57', title: 'Sucessões', summary: 'Termo geral, recorrência e monotonia.' },
      { id: 't58', title: 'Progressões aritméticas', summary: 'Somar sempre a mesma razão.' },
      { id: 't59', title: 'Soma de uma PA', summary: 'O primeiro mais o último, vezes n, a dividir por 2.' },
      { id: 't60', title: 'Progressões geométricas', summary: 'Multiplicar sempre pela mesma razão.' },
      { id: 't61', title: 'Soma de uma PG', summary: 'Somas que crescem em percentagem.' },
      { id: 't62', title: 'Séries geométricas', summary: 'Somas infinitas, dízimas e ressaltos.' },
      { id: 't63', title: 'Juros e crescimento', summary: 'Juro simples, composto e desvalorização.' },
      { id: 't64', title: 'O símbolo Σ', summary: 'Escrever e calcular somas longas.' },
    ],
    diagnostic: [
      {
        prompt: 'Numa progressão aritmética com u₁ = 3 e razão 4, quanto é u₅?',
        options: ['19', '23', '15'],
        answer: 0,
      },
      { prompt: 'Quanto é 1 + 2 + 4 + … + 64?', options: ['128', '127', '64'], answer: 1 },
    ],
  },
  {
    id: 'm09',
    title: 'Limites e continuidade',
    topics: [
      { id: 't65', title: 'A noção de limite', summary: 'Para onde vai f(x) e limites laterais.' },
      { id: 't66', title: 'Regras dos limites', summary: 'Somas, produtos, quocientes e substituição.' },
      { id: 't67', title: 'Indeterminações 0/0', summary: 'Fatorizar, simplificar e usar o conjugado.' },
      { id: 't68', title: 'Limites no infinito', summary: 'Graus, assíntotas horizontais e o número e.' },
      { id: 't69', title: 'Limites infinitos', summary: 'Sinais e assíntotas verticais.' },
      { id: 't70', title: 'Limites notáveis', summary: 'sen x / x, exponenciais e logaritmos.' },
      { id: 't71', title: 'Continuidade', summary: 'Tipos de descontinuidade e funções por ramos.' },
      { id: 't72', title: 'Teorema de Bolzano', summary: 'Zeros garantidos e o método da bisseção.' },
    ],
    diagnostic: [
      { prompt: 'Quanto é lim (x → 2) (x² − 4)/(x − 2)?', options: ['4', '0', 'Não existe'], answer: 0 },
      { prompt: 'Quanto é lim (x → +∞) (3x + 1)/(x − 2)?', options: ['+∞', '3', '0'], answer: 1 },
    ],
  },
  {
    id: 'm10',
    title: 'Derivadas',
    topics: [
      { id: 't73', title: 'Taxa de variação', summary: 'Média, instantânea e o declive da tangente.' },
      {
        id: 't74',
        title: 'A derivada pela definição',
        summary: 'O limite que define f′ e quando não existe.',
      },
      { id: 't75', title: 'Regras de derivação', summary: 'Potências, somas e as derivadas a saber de cor.' },
      { id: 't76', title: 'Produto e quociente', summary: 'Derivar um fator de cada vez.' },
      { id: 't77', title: 'Regra da cadeia', summary: 'Funções compostas: de fora vezes de dentro.' },
      { id: 't78', title: 'Reta tangente', summary: 'Equação da tangente e aproximação linear.' },
      { id: 't79', title: 'Monotonia e extremos', summary: 'Crescimento, máximos, mínimos e inflexão.' },
      { id: 't80', title: 'Aplicações das derivadas', summary: 'Velocidade, aceleração e otimização.' },
    ],
    diagnostic: [
      { prompt: 'Qual é a derivada de x³?', options: ['3x²', 'x²', '3x³'], answer: 0 },
      { prompt: 'Se f(x) = x², quanto é f′(3)?', options: ['9', '6', '3'], answer: 1 },
    ],
  },
  {
    id: 'm11',
    title: 'Combinatória e probabilidades',
    topics: [
      { id: 't81', title: 'Princípio da contagem', summary: '«E» multiplica, «ou» soma.' },
      { id: 't82', title: 'Fatorial e permutações', summary: 'Ordenar todos, com e sem repetições.' },
      { id: 't83', title: 'Arranjos', summary: 'Escolhas em que a ordem importa.' },
      { id: 't84', title: 'Combinações', summary: 'Grupos e comissões: a ordem não importa.' },
      { id: 't85', title: 'Binómio de Newton', summary: 'Triângulo de Pascal e termo geral.' },
      { id: 't86', title: 'Probabilidade', summary: 'Regra de Laplace e acontecimento contrário.' },
      { id: 't87', title: 'Reunião e extrações', summary: 'P(A ou B) e probabilidades com combinações.' },
      { id: 't88', title: 'Probabilidade condicionada', summary: 'P(A | B), árvores e independência.' },
    ],
    diagnostic: [
      {
        prompt: 'De quantas maneiras se podem ordenar 3 livros numa prateleira?',
        options: ['6', '3', '9'],
        answer: 0,
      },
      {
        prompt: 'Lança-se um dado. Qual é a probabilidade de sair um número par?',
        options: ['1/3', '1/2', '1/6'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm12',
    title: 'Vetores e matrizes',
    topics: [
      { id: 't89', title: 'Vetores no plano', summary: 'Componentes, soma, norma e colinearidade.' },
      { id: 't90', title: 'Produto escalar', summary: 'Ângulos, perpendicularidade e trabalho.' },
      { id: 't91', title: 'Vetores no espaço', summary: 'Três componentes e o produto vetorial.' },
      { id: 't92', title: 'Sistemas de equações', summary: 'Substituição, eliminação e classificação.' },
      { id: 't93', title: 'Matrizes', summary: 'Dimensão, soma, escalar e transposta.' },
      { id: 't94', title: 'Produto de matrizes', summary: 'Linha vezes coluna.' },
      { id: 't95', title: 'Determinantes', summary: '2 × 2, 3 × 3 e propriedades.' },
      { id: 't96', title: 'Inversa e regra de Cramer', summary: 'Resolver sistemas com matrizes.' },
    ],
    diagnostic: [
      { prompt: 'Qual é a norma do vetor (3, 4)?', options: ['5', '7', '25'], answer: 0 },
      { prompt: 'Qual é o determinante de [2 1; 3 4]?', options: ['11', '5', '8'], answer: 1 },
    ],
  },
]

export const TOPICS = MODULES.flatMap((module) => module.topics)
