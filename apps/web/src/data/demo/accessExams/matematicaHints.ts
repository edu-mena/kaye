import type { ExamHints } from './types'

// Matemática: a clue and the method for each question, by id (ADR 0033). The explanation is the solution, so
// neither gives the final answer.

export const MATEMATICA_HINTS: ExamHints = {
  // ---------- Álgebra ----------
  'mat-algebra-1': [
    'Os três termos têm a mesma parte literal, x.',
    'Soma e subtrai só os coeficientes e mantém o x.',
  ],
  'mat-algebra-2': [
    'Substitui as letras pelos números, com o sinal de b entre parênteses.',
    'Calcula 2 × 3 e depois subtrai (−4): menos um negativo passa a mais.',
  ],
  'mat-algebra-3': [
    'É o quadrado de uma soma: não basta elevar cada termo ao quadrado.',
    'Usa (a + b)² = a² + 2ab + b², com a = x e b = 3.',
  ],
  'mat-algebra-4': [
    'Os dois parênteses só diferem no sinal do meio.',
    'É um caso notável: (a − b)(a + b) = a² − b².',
  ],
  'mat-algebra-5': [
    'As duas potências têm a mesma base, 2.',
    'No produto, mantém-se a base e somam-se os expoentes.',
  ],
  'mat-algebra-6': [
    'Procura dois números que multiplicados deem 6 e somados deem 5.',
    'Se esses números forem p e q, x² − 5x + 6 = (x − p)(x − q).',
  ],
  'mat-algebra-7': [
    'Procura dentro de 50 um quadrado perfeito.',
    'Escreve 50 = 25 × 2 e tira a raiz de 25 para fora.',
  ],
  'mat-algebra-8': [
    'Eleva ao quadrado cada fator dentro dos parênteses.',
    'Na potência de uma potência, multiplicam-se os expoentes.',
  ],
  'mat-algebra-9': [
    'As frações têm denominadores diferentes: x e 2x.',
    'Usa o denominador comum 2x: a primeira fração passa a 2/(2x).',
  ],
  'mat-algebra-10': [
    'Para tirar a raiz de baixo, multiplica-se a fração por uma forma do 1.',
    'Multiplica em cima e em baixo por √3 e simplifica: √3 × √3 = 3.',
  ],
  'mat-algebra-11': [
    'O numerador é uma diferença de quadrados.',
    'Fatoriza x² − 4 = (x − 2)(x + 2) e corta o fator (x − 2).',
  ],
  'mat-algebra-12': ['Um expoente negativo não dá um número negativo.', '10⁻³ = 1/10³: divide 1 por mil.'],
  'mat-algebra-13': [
    'Não precisas de descobrir x.',
    'Eleva x + 1/x ao quadrado: o termo do meio, 2 · x · 1/x, vale 2.',
  ],
  'mat-algebra-14': [
    'Tem a forma (a + b)(a − b).',
    'Usa a² − b², com a = √3 e b = √2; uma raiz ao quadrado é o número de dentro.',
  ],
  'mat-algebra-15': [
    'log₂ 32 pergunta por um expoente.',
    'Procura n tal que 2ⁿ = 32: vai multiplicando 2 por 2.',
  ],
  'mat-algebra-16': ['log 10ⁿ = n na base 10.', 'Escreve 100 = 10² e 10 = 10¹ e soma os expoentes.'],
  'mat-algebra-17': [
    '15% é 15 em cada 100.',
    'Multiplica 2000 por 0,15 (ou divide por 100 e multiplica por 15).',
  ],
  'mat-algebra-18': [
    'O novo preço é o antigo mais o aumento.',
    'Calcula 25% de 8000 e soma a 8000; ou multiplica 8000 por 1,25.',
  ],
  'mat-algebra-19': [
    'Não se somam numeradores e denominadores diretamente.',
    'Passa as duas frações a denominador 12 e soma os numeradores.',
  ],
  'mat-algebra-20': [
    'São dois quadrados de binómios, um com menos e outro com mais.',
    'Desenvolve cada um com os casos notáveis e subtrai termo a termo: x² e 1 cancelam-se.',
  ],
  'mat-algebra-21': [
    'Um expoente fracionário é uma raiz: o denominador diz qual.',
    '8^(2/3) = (∛8)²: primeiro a raiz cúbica, depois o quadrado.',
  ],

  // ---------- Funções ----------
  'mat-funcoes-1': ['f(4) é o valor da função quando x = 4.', 'Substitui x por 4 em 2x + 3 e calcula.'],
  'mat-funcoes-2': [
    'Na forma y = mx + b, cada letra tem um papel.',
    'O declive é o número que multiplica o x.',
  ],
  'mat-funcoes-3': ['Um zero é onde f(x) = 0.', 'Resolve a equação 2x − 8 = 0.'],
  'mat-funcoes-4': ['No eixo dos y, o x vale sempre o mesmo.', 'Faz x = 0 na expressão e calcula y.'],
  'mat-funcoes-5': [
    'O vértice fica no eixo de simetria da parábola.',
    'A abcissa é −b/(2a); a ordenada é f nesse ponto.',
  ],
  'mat-funcoes-6': [
    'Os zeros são as soluções de x² − x − 6 = 0.',
    'Procura dois números com produto −6 e soma −1, ou usa a fórmula resolvente.',
  ],
  'mat-funcoes-7': ['A concavidade depende só de um coeficiente.', 'Olha para o sinal do coeficiente de x².'],
  'mat-funcoes-8': [
    'Nos números reais, há números que não têm raiz quadrada.',
    'O que está dentro da raiz tem de ser maior ou igual a zero: resolve x − 3 ≥ 0.',
  ],
  'mat-funcoes-9': [
    'Numa fração, há um valor proibido em baixo.',
    'O denominador não pode ser zero: resolve x + 2 = 0 e tira esse valor.',
  ],
  'mat-funcoes-10': [
    '(f ∘ g)(2) quer dizer f(g(2)).',
    'Calcula primeiro g(2) e usa o resultado como entrada de f.',
  ],
  'mat-funcoes-11': [
    'A inversa desfaz o que f faz.',
    'Escreve y = 2x + 6, resolve em ordem a x e troca as letras.',
  ],
  'mat-funcoes-12': ['Calcula cada valor da função à parte.', 'f(3) = 2³ e f(1) = 2¹; depois subtrai.'],
  'mat-funcoes-13': [
    'Uma função par dá o mesmo valor em x e em −x.',
    'Troca x por −x em cada opção e vê qual fica igual.',
  ],
  'mat-funcoes-14': [
    'Uma função afim tem a forma y = mx + b.',
    'O ponto (0, 1) dá b; o declive é a variação de y a dividir pela variação de x.',
  ],
  'mat-funcoes-15': [
    'O coeficiente de x² é negativo: a parábola tem um ponto mais alto.',
    'O máximo está no vértice: x = −b/(2a); depois calcula f nesse x.',
  ],
  'mat-funcoes-16': [
    'Substitui x por −3, com parênteses.',
    '(−3)² = (−3) × (−3): menos vezes menos dá mais.',
  ],
  'mat-funcoes-17': [
    'Primeiro a conta dentro do módulo, depois o módulo.',
    'Calcula −1 − 2; o módulo tira o sinal negativo.',
  ],
  'mat-funcoes-18': [
    'Uma função afim desce quando o declive é negativo.',
    'O declive aqui é k − 1: resolve k − 1 < 0.',
  ],
  'mat-funcoes-19': ['log₃ 81 pergunta por um expoente.', 'Procura n tal que 3ⁿ = 81: 3, 9, 27, 81…'],
  'mat-funcoes-20': [
    'O contradomínio são os valores que f(x) pode tomar.',
    'x² nunca é negativo: qual é o menor valor de x² + 2, e é atingido?',
  ],
  'mat-funcoes-21': ['f(0) é o valor quando x = 0.', 'Substitui x por 0 em 4 − x.'],

  // ---------- Equações ----------
  'mat-equacoes-1': ['Isola o termo com x.', 'Passa o −7 para o outro lado (fica +7) e divide por 3.'],
  'mat-equacoes-2': [
    'x está a ser dividido por 4.',
    'Faz a operação contrária: multiplica os dois lados por 4.',
  ],
  'mat-equacoes-3': [
    'Começa pelos parênteses.',
    'Aplica a distributiva (2x + 6) ou divide primeiro os dois lados por 2.',
  ],
  'mat-equacoes-4': ['Há x dos dois lados.', 'Junta os termos com x num só lado: 5x − 3x = 8.'],
  'mat-equacoes-5': [
    'Um número ao quadrado igual a 16: há mais do que um.',
    'Passa para x² = 16 e lembra-te do positivo e do negativo.',
  ],
  'mat-equacoes-6': [
    'É uma equação do 2.º grau: pode fatorizar-se.',
    'Procura dois números com soma 7 e produto 10, ou usa a fórmula resolvente.',
  ],
  'mat-equacoes-7': [
    'Não precisas de resolver: basta saber quantas soluções há.',
    'Calcula o discriminante Δ = b² − 4ac e vê o sinal.',
  ],
  'mat-equacoes-8': [
    'Nas duas equações, o y aparece com sinais contrários.',
    'Soma as duas equações: o y desaparece e fica só x.',
  ],
  'mat-equacoes-9': [
    'Há +y numa equação e −y na outra.',
    'Soma as equações para eliminar y; depois substitui x numa delas.',
  ],
  'mat-equacoes-10': [
    'Resolve como uma equação.',
    'Soma 4 aos dois lados e divide por 2; dividir por um positivo não muda o sinal.',
  ],
  'mat-equacoes-11': [
    'Vais dividir por um número negativo.',
    'Divide por −3 e troca o sentido da desigualdade.',
  ],
  'mat-equacoes-12': [
    'Começa pelos zeros de x² − 5x + 6.',
    'Com a concavidade para cima, a parábola é negativa entre os zeros.',
  ],
  'mat-equacoes-13': [
    'Os números negativos também têm quadrados grandes.',
    'Os zeros de x² − 9 são −3 e 3; a parábola é positiva fora deles.',
  ],
  'mat-equacoes-14': [
    'Escreve 16 como potência de 2.',
    'Com a mesma base dos dois lados, os expoentes são iguais.',
  ],
  'mat-equacoes-15': ['Escreve 27 como potência de 3.', 'Iguala os expoentes: x + 1 = 3.'],
  'mat-equacoes-16': ['Dois números têm módulo 4.', 'Resolve x − 1 = 4 e x − 1 = −4.'],
  'mat-equacoes-17': ['Há frações dos dois lados.', 'Multiplica em cruz: 3(x + 1) = 2(x − 1), e resolve.'],
  'mat-equacoes-18': [
    'Para tirar a raiz, eleva os dois lados ao quadrado.',
    'Resolve a equação do 2.º grau que aparece e verifica cada solução na equação inicial.',
  ],
  'mat-equacoes-19': ['Chama x ao número: o dobro é 2x.', 'Escreve x + 2x = 45 e resolve.'],
  'mat-equacoes-20': ['Podes resolver, mas há um atalho.', 'Em x² + bx + c = 0, a soma das soluções é −b.'],
  'mat-equacoes-21': [
    'Chama l à largura: o comprimento é l + 3.',
    'Perímetro: 2(l + l + 3) = 30. Descobre l, depois o comprimento, e multiplica.',
  ],

  // ---------- Geometria ----------
  'mat-geometria-1': ['A área é o que o quadrado cobre, não a volta.', 'Área do quadrado = lado × lado.'],
  'mat-geometria-2': [
    'É uma regra que vale para qualquer triângulo.',
    'Pensa num triângulo como meia volta: 360° ÷ 2.',
  ],
  'mat-geometria-3': ['Pede-se o perímetro (a volta), não a área.', 'Perímetro = 2 × π × raio.'],
  'mat-geometria-4': ['Pede-se a área, não o perímetro.', 'Área do círculo = π × raio².'],
  'mat-geometria-5': ['Ângulos suplementares somam um ângulo raso.', 'Subtrai 65° de 180°.'],
  'mat-geometria-6': ['Ângulos complementares somam um ângulo reto.', 'Subtrai 38° de 90°.'],
  'mat-geometria-7': ['Os ângulos de um triângulo somam sempre o mesmo.', 'Subtrai 50° e 70° de 180°.'],
  'mat-geometria-8': [
    'Triângulo retângulo com os dois catetos: teorema de Pitágoras.',
    'h² = 6² + 8²; no fim tira a raiz quadrada.',
  ],
  'mat-geometria-9': [
    'Teorema de Pitágoras, mas falta um cateto.',
    'c² = hipotenusa² − cateto²: 13² − 5², e tira a raiz.',
  ],
  'mat-geometria-10': ['Um hexágono tem 6 lados.', 'Soma dos ângulos internos = (n − 2) × 180°.'],
  'mat-geometria-11': [
    'Volume, não área: a medida está em cm³.',
    'Volume do cubo = aresta × aresta × aresta.',
  ],
  'mat-geometria-12': [
    'O volume de um cilindro é a área da base vezes a altura.',
    'Base: π × r²; multiplica por h = 5.',
  ],
  'mat-geometria-13': [
    'A distância entre dois pontos vem do teorema de Pitágoras.',
    'd = √((x₂ − x₁)² + (y₂ − y₁)²).',
  ],
  'mat-geometria-14': ['O ponto médio fica a meio caminho.', 'Faz a média dos x e a média dos y.'],
  'mat-geometria-15': [
    'Um trapézio tem duas bases diferentes.',
    'Área = (base maior + base menor) ÷ 2 × altura.',
  ],
  'mat-geometria-16': [
    'A área do losango usa as diagonais.',
    'Área = (diagonal maior × diagonal menor) ÷ 2.',
  ],
  'mat-geometria-17': [
    'Numa ampliação, a área não cresce na mesma razão que os lados.',
    'Calcula a área inicial (3 × 4 ÷ 2) e multiplica pelo quadrado da razão.',
  ],
  'mat-geometria-18': ['A altura do triângulo equilátero tem uma raiz de 3.', 'Área = (√3/4) × lado².'],
  'mat-geometria-19': [
    'A diagonal espacial atravessa o cubo de um canto ao canto oposto.',
    'd² = a² + a² + a² (Pitágoras duas vezes); depois tira a raiz.',
  ],
  'mat-geometria-20': [
    'A equação da circunferência usa o centro e o raio.',
    '(x − a)² + (y − b)² = r²: cuidado com o sinal do −1.',
  ],
  'mat-geometria-21': ['Fórmula do volume da esfera.', 'Volume = (4/3) × π × r³, com r³ = 27.'],

  // ---------- Trigonometria ----------
  'mat-trigonometria-1': [
    'É um dos ângulos notáveis: 30°, 45°, 60°.',
    'Pensa num triângulo equilátero cortado ao meio: o lado oposto a 30° é metade da hipotenusa.',
  ],
  'mat-trigonometria-2': ['60° e 30° são complementares.', 'cos 60° = sen 30°.'],
  'mat-trigonometria-3': ['tg = sen ÷ cos.', 'Em 45°, o seno e o cosseno são iguais.'],
  'mat-trigonometria-4': [
    'Usa o círculo trigonométrico de raio 1.',
    'O cosseno é a coordenada x do ponto; o ângulo 0° está em (1, 0).',
  ],
  'mat-trigonometria-5': [
    'O seno é uma coordenada no círculo de raio 1.',
    'Um ponto desse círculo nunca passa de 1 de altura.',
  ],
  'mat-trigonometria-6': [
    'É a fórmula fundamental da trigonometria.',
    'Vem do teorema de Pitágoras no círculo de raio 1: x² + y² = 1.',
  ],
  'mat-trigonometria-7': [
    'Tens a hipotenusa e queres o cateto oposto ao ângulo.',
    'Cateto oposto = hipotenusa × sen 30°.',
  ],
  'mat-trigonometria-8': ['Uma volta inteira tem 2π radianos.', '180° é meia volta.'],
  'mat-trigonometria-9': ['π rad = 180°.', 'Divide 180° por 3.'],
  'mat-trigonometria-10': [
    '120° está no 2.º quadrante, onde o seno é positivo.',
    'sen 120° = sen(180° − 120°) = sen 60°.',
  ],
  'mat-trigonometria-11': [
    'Usa o círculo trigonométrico.',
    '180° é meia volta: o ponto fica em (−1, 0); o cosseno é a coordenada x.',
  ],
  'mat-trigonometria-12': [
    'Usa a fórmula fundamental: sen² + cos² = 1.',
    'cos²α = 1 − (3/5)²; com α agudo, o cosseno é positivo.',
  ],
  'mat-trigonometria-13': [
    'O ângulo −x é o simétrico de x em relação ao eixo dos x.',
    'No círculo, x e −x têm a mesma coordenada x (o cosseno).',
  ],
  'mat-trigonometria-14': [
    'A escada é a hipotenusa; a altura é o cateto oposto ao ângulo de 60°.',
    'Altura = 5 × sen 60°.',
  ],
  'mat-trigonometria-15': [
    'tg α = sen α ÷ cos α: falta o cosseno.',
    'Calcula cos α com sen² + cos² = 1 e divide.',
  ],
  'mat-trigonometria-16': [
    'O período é quando os valores começam a repetir-se.',
    'O seno repete-se ao fim de uma volta completa.',
  ],
  'mat-trigonometria-17': [
    'Multiplicar x por 2 faz a função andar duas vezes mais depressa.',
    'O período de sen(kx) é 2π/k.',
  ],
  'mat-trigonometria-18': [
    'O seno é zero onde o ponto do círculo está no eixo dos x.',
    'Conta os ângulos de 0 a 2π, incluindo os extremos do intervalo fechado.',
  ],
  'mat-trigonometria-19': [
    '90° − α é o complementar de α.',
    'O seno de um ângulo é o cosseno do complementar.',
  ],
  'mat-trigonometria-20': [
    'Tens um lado e o ângulo oposto, e o ângulo oposto ao outro lado.',
    'Lei dos senos: a/sen A = b/sen B, com sen 30° = 1/2 e sen 90° = 1.',
  ],
  'mat-trigonometria-21': ['É uma fórmula do ângulo duplo.', 'Lembra-te de cos(a + b) com a = b = x.'],

  // ---------- Estatística ----------
  'mat-estatistica-1': ['Média: soma tudo e reparte.', 'Soma os 5 valores e divide por 5.'],
  'mat-estatistica-2': ['A moda é o valor mais frequente.', 'Conta quantas vezes aparece cada número.'],
  'mat-estatistica-3': [
    'A mediana é o valor do meio, não a média.',
    'Ordena os valores e escolhe o do centro.',
  ],
  'mat-estatistica-4': [
    'Com um número par de dados não há um só valor no meio.',
    'Ordena e faz a média dos dois valores centrais.',
  ],
  'mat-estatistica-5': [
    'Probabilidade = casos favoráveis ÷ casos possíveis.',
    'Quantas faces tem o dado, e quantas mostram 4?',
  ],
  'mat-estatistica-6': [
    'Uma moeda tem dois lados igualmente prováveis.',
    'Um caso favorável em dois possíveis.',
  ],
  'mat-estatistica-7': [
    'Conta os números pares de 1 a 6.',
    'Divide os pares pelo total de faces e simplifica.',
  ],
  'mat-estatistica-8': [
    'Escreve todos os resultados possíveis das duas moedas.',
    'CC, CE, EC, EE: quantos são duas caras?',
  ],
  'mat-estatistica-9': ['Pergunta-se pelas azuis.', 'Azuis ÷ total de bolas (3 + 5).'],
  'mat-estatistica-10': ['A amplitude mede o espaço entre os extremos.', 'Maior valor menos menor valor.'],
  'mat-estatistica-11': [
    'Frequência relativa é a parte do total.',
    'Divide 14 por 40 e passa a percentagem.',
  ],
  'mat-estatistica-12': ['Média: soma e divide pelo número de notas.', 'Soma as 5 notas e divide por 5.'],
  'mat-estatistica-13': [
    'Um acontecimento impossível nunca acontece.',
    'A probabilidade vai de 0 (nunca) a 1 (sempre).',
  ],
  'mat-estatistica-14': [
    'Percentagem é a parte sobre o total, vezes 100.',
    'Divide 60 por 200 e multiplica por 100.',
  ],
  'mat-estatistica-15': [
    'Com dois dados há 6 × 6 pares possíveis.',
    'Conta os pares que somam 7, (1, 6), (2, 5)…, e divide por 36.',
  ],
  'mat-estatistica-16': [
    'A ordem conta: cada pessoa num lugar diferente é outra maneira.',
    'Para a 1.ª cadeira há 4 hipóteses, para a 2.ª 3, e assim por diante: multiplica.',
  ],
  'mat-estatistica-17': [
    'Numa comissão a ordem não conta: Ana e Rui é o mesmo que Rui e Ana.',
    'Conta os pares ordenados (5 × 4) e divide por 2.',
  ],
  'mat-estatistica-18': [
    'Os dois lançamentos são independentes.',
    'Probabilidade de não sair 6 num lançamento é 5/6; multiplica para os dois.',
  ],
  'mat-estatistica-19': [
    'Trabalha com as somas, não com as médias.',
    'Soma dos 4 = 4 × 10; soma dos 5 = 5 × 11; o quinto é a diferença.',
  ],
  'mat-estatistica-20': ['A probabilidade de A e a do contrário somam 1.', 'P(contrário) = 1 − P(A).'],
  'mat-estatistica-21': [
    'Conta os múltiplos de 3 entre 1 e 20.',
    '3, 6, 9…: quantos são? Divide por 20 e simplifica.',
  ],
  // ---------- Banco maior (04/12/2026) ----------

  // ---------- Álgebra ----------
  'mat-algebra-22': [
    'Lembra-te do que dá qualquer número elevado a 0.',
    'Calcula cada potência à parte e soma.',
  ],
  'mat-algebra-23': [
    'Começa por tirar os parênteses.',
    'Multiplica o 4 pelos dois termos e depois junta os termos em x.',
  ],
  'mat-algebra-24': [
    'O sinal conta: a base é negativa.',
    'Multiplica (−2) por si próprio três vezes, com cuidado aos sinais.',
  ],
  'mat-algebra-25': [
    'Em notação científica, o número antes de × 10 fica entre 1 e 10.',
    'Conta quantas casas a vírgula anda até ficar 4,5; para a direita, o expoente é negativo.',
  ],
  'mat-algebra-26': [
    'Na multiplicação de frações não é preciso denominador comum.',
    'Multiplica em cima com em cima, em baixo com em baixo, e simplifica.',
  ],
  'mat-algebra-27': [
    'Os dois termos são quadrados perfeitos e estão a subtrair.',
    'Escreve-os como (2x)² e 3² e usa a² − b² = (a − b)(a + b).',
  ],
  'mat-algebra-28': [
    'Procura o que os dois termos têm em comum: um número e uma letra.',
    'Encontra o maior divisor comum de 6 e 9, junta o x e divide cada termo por ele.',
  ],
  'mat-algebra-29': [
    'Um expoente fracionário é uma raiz.',
    'O expoente 1/3 é a raiz cúbica e 1/2 a raiz quadrada; calcula cada uma e soma.',
  ],
  'mat-algebra-30': [
    'log₃ 9 pergunta: a que expoente se eleva 3 para dar 9?',
    'Escreve 9 e 8 como potências de 3 e de 2 e soma os expoentes.',
  ],
  'mat-algebra-31': [
    'O numerador tem um fator em comum com o denominador.',
    'Põe x em evidência em cima e corta com o x de baixo.',
  ],
  'mat-algebra-32': ['Descer 10% e subir 10% não se anulam.', 'Multiplica por 0,9 e o resultado por 1,1.'],
  'mat-algebra-33': [
    'Só se somam raízes com o mesmo radicando.',
    'Escreve 12 e 27 como um quadrado perfeito vezes 3 e tira esse quadrado da raiz.',
  ],
  'mat-algebra-34': [
    'x³ − 8 é uma diferença de cubos, porque 8 = 2³.',
    'Usa a³ − b³ = (a − b)(a² + ab + b²) e corta o fator (x − 2).',
  ],
  'mat-algebra-35': ['Não precisas de descobrir a e b.', 'Desenvolve (a + b)² e isola a² + b².'],
  'mat-algebra-36': [
    'Para tirar a raiz do denominador usa o conjugado.',
    'Multiplica em cima e em baixo por √5 + 1; em baixo aparece uma diferença de quadrados.',
  ],
  'mat-algebra-37': [
    'Transforma o logaritmo do quociente numa soma e diferença.',
    'Usa log(x/y) = log x − log y e log(a²) = 2 log a.',
  ],
  'mat-algebra-38': [
    'Nos juros compostos, o juro do 1.º ano também rende no 2.º.',
    'Multiplica o capital por 1,1 uma vez por cada ano.',
  ],

  // ---------- Funções ----------
  'mat-funcoes-22': ['Substitui x por 3.', 'Calcula primeiro o quadrado e depois subtrai 1.'],
  'mat-funcoes-23': [
    'Um ponto pertence ao gráfico se as coordenadas satisfazem a equação.',
    'Põe x = 2 em cada função e vê qual dá 7.',
  ],
  'mat-funcoes-24': [
    'Numa função afim, olha para o número que multiplica x.',
    'Crescente quer dizer declive positivo; procura o único que é positivo.',
  ],
  'mat-funcoes-25': ['Na expressão não aparece x.', 'Uma função constante dá sempre o mesmo valor.'],
  'mat-funcoes-26': [
    'Há uma parte que se paga sempre e outra que depende dos quilómetros.',
    'Escreve preço por quilómetro × d mais o valor fixo.',
  ],
  'mat-funcoes-27': ['O eixo de simetria passa pelo vértice.', 'Usa x = −b/(2a) com a = 2 e b = −8.'],
  'mat-funcoes-28': [
    'Começa pelos zeros da função.',
    'Encontra os zeros e vê onde a parábola (concavidade para cima) fica abaixo do eixo dos x.',
  ],
  'mat-funcoes-29': [
    'Na composição, a função da direita aplica-se primeiro.',
    'Calcula f(3) e aplica g ao resultado.',
  ],
  'mat-funcoes-30': [
    'Não há logaritmo de zero nem de números negativos.',
    'Exige que o argumento x − 1 seja maior do que zero.',
  ],
  'mat-funcoes-31': [
    'A inversa desfaz o que a função faz.',
    'Escreve y = (x − 1)/3, resolve em ordem a x e troca as letras.',
  ],
  'mat-funcoes-32': [
    'O declive mede quanto y sobe por cada unidade de x.',
    'Divide a diferença dos y pela diferença dos x.',
  ],
  'mat-funcoes-33': [
    'Pensa nos valores que 3ˣ pode dar: pode ser zero ou negativo?',
    'Vê o que acontece a 3ˣ quando x é muito negativo e quando é muito grande.',
  ],
  'mat-funcoes-34': [
    'Tocar o eixo dos x num só ponto quer dizer uma só solução.',
    'Iguala o discriminante a zero e resolve em ordem a m.',
  ],
  'mat-funcoes-35': [
    'Calcula primeiro a expressão de f(f(x)).',
    'Substitui x por 2x − 3 em f, simplifica e iguala a 5.',
  ],
  'mat-funcoes-36': [
    'A parábola tem a concavidade para cima: o mínimo está no vértice.',
    'Completa o quadrado, (x + 1)² + …, ou calcula f no x do vértice.',
  ],
  'mat-funcoes-37': [
    'Duplicar todas as horas é multiplicar por 2 todas as horas.',
    'Multiplica 500 por 2 elevado ao número de horas.',
  ],
  'mat-funcoes-38': [
    'Dentro da raiz quadrada não pode haver negativos.',
    'Resolve 4 − x² ≥ 0; os extremos contam se a raiz der 0.',
  ],

  // ---------- Equações e inequações ----------
  'mat-equacoes-22': [
    'Isola o termo com x.',
    'Passa o 7 para o outro lado e depois troca o sinal dos dois membros.',
  ],
  'mat-equacoes-23': [
    'Junta os x de um lado e os números do outro.',
    'Ao mudar de membro, um termo troca de sinal; no fim divide pelo coeficiente de x.',
  ],
  'mat-equacoes-24': [
    'Começa por isolar x².',
    'Divide por 3 e lembra-te de que um quadrado tem duas raízes, uma positiva e uma negativa.',
  ],
  'mat-equacoes-25': [
    'Resolve como uma equação.',
    'Passa o 5 para o outro lado; somar ou subtrair não troca o sinal da desigualdade.',
  ],
  'mat-equacoes-26': ['Traduz a frase para uma equação.', 'Escreve 3x − 4 = 20 e resolve.'],
  'mat-equacoes-27': [
    'Não há termo independente: x aparece nos dois termos.',
    'Põe x em evidência e usa a lei do anulamento do produto.',
  ],
  'mat-equacoes-28': [
    'É uma equação do 2.º grau completa.',
    'Calcula o discriminante e aplica a fórmula resolvente com a = 2, b = −3 e c = −2.',
  ],
  'mat-equacoes-29': [
    'Isola uma das letras numa das equações.',
    'Tira y da segunda equação e substitui na primeira.',
  ],
  'mat-equacoes-30': [
    'Escreve 125 como potência de 5.',
    'Com a mesma base dos dois lados, iguala os expoentes.',
  ],
  'mat-equacoes-31': ['Usa a definição de logaritmo.', 'log₂ x = 5 é o mesmo que x = 2 elevado a 5.'],
  'mat-equacoes-32': [
    'Começa por tirar os parênteses.',
    'Junta os x de um lado e os números do outro; divides por um positivo, o sinal mantém-se.',
  ],
  'mat-equacoes-33': [
    'Usa uma só incógnita: o preço da criança.',
    'Se a criança paga c, o adulto paga 2c; escreve a equação do total e resolve.',
  ],
  'mat-equacoes-34': [
    '|a| < 5 quer dizer que a está entre −5 e 5.',
    'Escreve −5 < 2x − 3 < 5 e resolve as duas desigualdades ao mesmo tempo.',
  ],
  'mat-equacoes-35': [
    'Só aparecem x⁴ e x²: é uma equação biquadrada.',
    'Substitui y = x², resolve em y e volta a x tirando as raízes.',
  ],
  'mat-equacoes-36': [
    '4ˣ é o quadrado de 2ˣ.',
    'Faz y = 2ˣ, resolve a equação do 2.º grau e rejeita o y impossível.',
  ],
  'mat-equacoes-37': [
    'O número de soluções depende do discriminante.',
    'Exige Δ > 0 e resolve em ordem a k.',
  ],
  'mat-equacoes-38': [
    'Junta os dois logaritmos num só.',
    'Usa log a + log b = log(ab), passa a 10¹ e no fim confirma que os argumentos ficam positivos.',
  ],

  // ---------- Geometria ----------
  'mat-geometria-22': [
    'O perímetro é a volta toda à figura.',
    'Soma os quatro lados: dois comprimentos e duas larguras.',
  ],
  'mat-geometria-23': [
    'Um triângulo é metade de um retângulo com a mesma base e altura.',
    'Multiplica a base pela altura e divide por 2.',
  ],
  'mat-geometria-24': [
    'Num triângulo equilátero os três ângulos são iguais.',
    'Divide a soma dos ângulos de um triângulo por 3.',
  ],
  'mat-geometria-25': [
    'Os ângulos verticalmente opostos ficam frente a frente no cruzamento.',
    'Ângulos verticalmente opostos são iguais.',
  ],
  'mat-geometria-26': ['O volume mede o espaço dentro da caixa.', 'Multiplica as três arestas.'],
  'mat-geometria-27': [
    'Começa pela soma dos ângulos internos.',
    'Usa (n − 2) × 180° com n = 5 e divide pelo número de ângulos.',
  ],
  'mat-geometria-28': [
    'Retas perpendiculares têm declives ligados por uma regra.',
    'O produto dos dois declives é −1.',
  ],
  'mat-geometria-29': [
    'Conheces um ponto e o declive.',
    'Usa y − y₀ = m(x − x₀) com (1, 3) e m = 2 e simplifica.',
  ],
  'mat-geometria-30': [
    'O cone tem um terço do volume do cilindro com a mesma base e altura.',
    'Calcula π r² × h e divide por 3.',
  ],
  'mat-geometria-31': [
    'A área total é a soma das áreas de todas as faces.',
    'Calcula a área de uma face e multiplica pelo número de faces do cubo.',
  ],
  'mat-geometria-32': [
    'A vara e a árvore, com as sombras, formam triângulos semelhantes.',
    'Escreve a proporção altura / sombra igual para os dois e resolve.',
  ],
  'mat-geometria-33': [
    'Compara com a equação (x − a)² + (y − b)² = r².',
    'O centro é (a, b); o número do lado direito é o raio ao quadrado.',
  ],
  'mat-geometria-34': [
    'A diagonal divide o quadrado em dois triângulos retângulos.',
    'Pelo teorema de Pitágoras, d² = 2l²; a área é l².',
  ],
  'mat-geometria-35': [
    'Um setor é uma fatia do círculo.',
    'Calcula a área do círculo e multiplica pela fração 60/360.',
  ],
  'mat-geometria-36': ['O volume da esfera depende do raio ao cubo.', 'Compara r³ das duas esferas.'],
  'mat-geometria-37': [
    'Um arco é uma parte do perímetro da circunferência.',
    'Calcula 2πr e multiplica pela fração 90/360.',
  ],
  'mat-geometria-38': [
    'Retas perpendiculares: o produto dos declives é −1.',
    'Escreve 3 × k = −1 e resolve.',
  ],

  // ---------- Trigonometria ----------
  'mat-trigonometria-22': [
    'Pensa no círculo trigonométrico: onde fica o ângulo de 90°?',
    'O seno é a ordenada (o y) desse ponto.',
  ],
  'mat-trigonometria-23': [
    '180° correspondem a π radianos.',
    'Faz a regra de três: multiplica 45 por π e divide por 180.',
  ],
  'mat-trigonometria-24': [
    'O seno compara o cateto oposto com a hipotenusa.',
    'Divide o cateto oposto pela hipotenusa e simplifica.',
  ],
  'mat-trigonometria-25': [
    'Pensa no círculo trigonométrico: onde fica o ângulo de 90°?',
    'O cosseno é a abcissa (o x) desse ponto.',
  ],
  'mat-trigonometria-26': [
    'Usa os valores dos ângulos notáveis.',
    'Escreve cos 30° e tg 60° com raízes e multiplica.',
  ],
  'mat-trigonometria-27': [
    'Vê em que quadrante fica 210° e qual é o sinal do seno aí.',
    'Escreve 210° = 180° + 30° e usa o seno de 30°, com o sinal do 3.º quadrante.',
  ],
  'mat-trigonometria-28': [
    '135° fica no 2.º quadrante.',
    'Escreve 135° = 180° − 45°; no 2.º quadrante a tangente é negativa.',
  ],
  'mat-trigonometria-29': [
    'O número que multiplica x muda o período.',
    'O período de cos(kx) é 2π/k; aqui k = 1/2.',
  ],
  'mat-trigonometria-30': [
    'Começa pelos valores que sen x pode tomar.',
    'Multiplica por 3 o mínimo e o máximo de sen x.',
  ],
  'mat-trigonometria-31': [
    'Desenha o triângulo: o caminho do avião é a hipotenusa.',
    'A altura é o cateto oposto ao ângulo: hipotenusa × sen 30°.',
  ],
  'mat-trigonometria-32': [
    'Usa a fórmula fundamental da trigonometria.',
    'sen²α = 1 − cos²α; como α é agudo, o seno é positivo.',
  ],
  'mat-trigonometria-33': [
    'O seno é positivo em dois quadrantes.',
    'Encontra o ângulo agudo com seno 1/2 e o seu simétrico no 2.º quadrante, 180° − α.',
  ],
  'mat-trigonometria-34': [
    'É uma das fórmulas do ângulo duplo.',
    'Desenvolve sen(x + x) com a fórmula do seno da soma.',
  ],
  'mat-trigonometria-35': [
    'Conheces dois lados e o ângulo entre eles.',
    'Usa a lei dos cossenos: c² = a² + b² − 2ab cos C.',
  ],
  'mat-trigonometria-36': [
    'Escreve 75° como soma de dois ângulos notáveis.',
    '75° = 45° + 30°; usa sen(a + b) = sen a cos b + cos a sen b.',
  ],
  'mat-trigonometria-37': [
    'Não tens a altura, mas tens dois lados e o ângulo entre eles.',
    'Área = (1/2) × a × b × sen do ângulo entre eles.',
  ],

  // ---------- Estatística e probabilidades ----------
  'mat-estatistica-22': [
    'A média é a soma a dividir pelo número de dados.',
    'Soma as cinco idades e divide por 5.',
  ],
  'mat-estatistica-23': [
    'Probabilidade = casos favoráveis / casos possíveis.',
    'Divide o número de ases pelo número de cartas e simplifica.',
  ],
  'mat-estatistica-24': [
    'Os setores são iguais, por isso são igualmente prováveis.',
    'Divide os setores verdes pelo total de setores.',
  ],
  'mat-estatistica-25': ['O fatorial multiplica todos os inteiros até 1.', 'Calcula 5 × 4 × 3 × 2 × 1.'],
  'mat-estatistica-26': [
    'Começa por ordenar os dados.',
    'Com um número par de dados, a mediana é a média dos dois do meio.',
  ],
  'mat-estatistica-27': [
    'Aqui a ordem conta: ser presidente é diferente de ser secretário.',
    'Multiplica as hipóteses para o primeiro cargo pelas que sobram para o segundo.',
  ],
  'mat-estatistica-28': [
    'Os algarismos não se podem repetir.',
    'Conta as hipóteses para cada posição, uma a menos de cada vez, e multiplica.',
  ],
  'mat-estatistica-29': [
    'As três moedas são independentes.',
    'Multiplica a probabilidade de cara em cada moeda.',
  ],
  'mat-estatistica-30': [
    'Primeiro descobre quantos rapazes há.',
    'Divide o número de rapazes pelo total de alunos e simplifica.',
  ],
  'mat-estatistica-31': [
    'Cada nota pesa conforme o número de alunos que a teve.',
    'Multiplica cada nota pelo número de alunos, soma e divide pelo total de alunos.',
  ],
  'mat-estatistica-32': ['Conta as faces maiores do que 4.', 'Divide esse número por 6 e simplifica.'],
  'mat-estatistica-33': [
    'Há uma letra repetida em LUANDA.',
    'Calcula 6! e divide pelo fatorial do número de vezes que a letra se repete.',
  ],
  'mat-estatistica-34': [
    'Sem reposição, a segunda tiragem tem menos bolas.',
    'Multiplica a probabilidade da 1.ª vermelha pela da 2.ª, com uma bola a menos.',
  ],
  'mat-estatistica-35': [
    'Um aperto de mão junta duas pessoas e a ordem não conta.',
    'Calcula combinações de 8 dois a dois: 8 × 7 / 2.',
  ],
  'mat-estatistica-36': [
    'Quem gosta dos dois foi contado duas vezes.',
    'Soma as duas percentagens, tira a dos dois e subtrai o resultado de 100%.',
  ],
  'mat-estatistica-37': [
    'Independentes quer dizer que um não muda a probabilidade do outro.',
    'Para independentes, P(A e B) = P(A) × P(B).',
  ],
}
