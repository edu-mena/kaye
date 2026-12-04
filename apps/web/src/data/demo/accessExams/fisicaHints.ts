import type { ExamHints } from './types'

// Física: a clue and the method for each question, by id (ADR 0033). The explanation is the solution, so
// neither gives the final answer.

export const FISICA_HINTS: ExamHints = {
  // ---------- Cinemática ----------
  'fis-cinematica-1': [
    'A velocidade média é distância a dividir por tempo.',
    'Divide os quilómetros pelas horas.',
  ],
  'fis-cinematica-2': [
    'Uma hora tem 3600 s e um quilómetro tem 1000 m.',
    'Para passar de km/h a m/s divide-se por 3,6.',
  ],
  'fis-cinematica-3': ['A velocidade é constante.', 'Usa d = v × t.'],
  'fis-cinematica-4': ['Parte do repouso: v₀ = 0.', 'Usa v = v₀ + a·t.'],
  'fis-cinematica-5': ['Parte do repouso: v₀ = 0.', 'Usa d = ½·a·t² e não te esqueças do quadrado do tempo.'],
  'fis-cinematica-6': ['A velocidade final é 0.', 'a = (v final − v inicial) ÷ t; vê o sinal.'],
  'fis-cinematica-7': [
    'Com aceleração constante, a velocidade média é a média das velocidades inicial e final.',
    'Calcula essa média e multiplica pelo tempo.',
  ],
  'fis-cinematica-8': ['Pensa no que quer dizer «uniforme».', 'O que fica igual ao longo do tempo?'],
  'fis-cinematica-9': [
    'A inclinação do gráfico posição-tempo é a velocidade.',
    'Uma reta tem inclinação constante: o que diz isso da velocidade?',
  ],
  'fis-cinematica-10': ['Vê as unidades: (m/s) × s.', 'Velocidade vezes tempo dá que grandeza?'],
  'fis-cinematica-11': ['Na queda livre, a aceleração é g.', 'Usa v = g·t.'],
  'fis-cinematica-12': ['Parte do repouso com aceleração g.', 'Usa h = ½·g·t².'],
  'fis-cinematica-13': ['No ponto mais alto, a velocidade é zero.', 'Usa v² = v₀² − 2·g·h e resolve para h.'],
  'fis-cinematica-14': [
    'A velocidade diminui 10 m/s em cada segundo.',
    'Quanto tempo até a velocidade chegar a zero? Pede-se só a subida.',
  ],
  'fis-cinematica-15': ['No vácuo não há resistência do ar.', 'A aceleração da queda depende da massa?'],
  'fis-cinematica-16': [
    'Pede-se a distância percorrida, não o deslocamento.',
    'Soma o comprimento de todos os troços.',
  ],
  'fis-cinematica-17': [
    'O deslocamento liga a partida à chegada em linha reta.',
    'Os troços são perpendiculares: usa o teorema de Pitágoras.',
  ],
  'fis-cinematica-18': ['O período é o tempo de uma volta.', 'T = 1 ÷ f.'],
  'fis-cinematica-19': [
    'O módulo da velocidade não muda, mas a direção sim.',
    'Para onde tem de apontar a aceleração para curvar a trajetória?',
  ],
  'fis-cinematica-20': [
    'Os carros vêm um contra o outro.',
    'Soma as velocidades para saber quanto diminui a distância por hora.',
  ],
  // ---------- Dinâmica ----------
  'fis-dinamica-1': [
    'Inércia é a tendência para não mudar.',
    'Sem força resultante, a velocidade muda ou fica igual?',
  ],
  'fis-dinamica-2': ['Usa a 2.ª lei de Newton.', 'a = F ÷ m.'],
  'fis-dinamica-3': ['O peso é uma força.', 'P = m·g, em newtons.'],
  'fis-dinamica-4': [
    'A massa é a quantidade de matéria; o peso depende da gravidade.',
    'Qual das duas muda quando g muda?',
  ],
  'fis-dinamica-5': ['Pensa na 3.ª lei de Newton.', 'Ação e reação: como são as duas forças?'],
  'fis-dinamica-6': ['As forças fazem um ângulo reto.', 'Usa o teorema de Pitágoras.'],
  'fis-dinamica-7': ['As forças puxam em sentidos opostos.', 'Subtrai a menor à maior.'],
  'fis-dinamica-8': [
    'O atrito opõe-se à força que puxa.',
    'Calcula a força resultante e depois divide pela massa.',
  ],
  'fis-dinamica-9': ['O atrito trava o deslizamento.', 'Para onde tem de apontar uma força que trava?'],
  'fis-dinamica-10': [
    'Numa superfície horizontal, a reação normal é igual ao peso.',
    'Calcula o peso e multiplica pelo coeficiente de atrito.',
  ],
  'fis-dinamica-11': [
    'O elevador acelera para cima: a resultante aponta para cima.',
    'Escreve N − P = m·a e resolve para N.',
  ],
  'fis-dinamica-12': [
    'Velocidade constante quer dizer aceleração zero.',
    'Pela 2.ª lei, quanto vale então a resultante?',
  ],
  'fis-dinamica-13': ['Usa a lei de Hooke.', 'F = k·x.'],
  'fis-dinamica-14': [
    'A força gravitacional depende do quadrado da distância.',
    'Se d duplica, por quanto se divide a força?',
  ],
  'fis-dinamica-15': ['Usa a fórmula da força centrípeta.', 'F = m·v² ÷ r.'],
  'fis-dinamica-16': ['Tem o nome de um físico inglês.', 'É a unidade de F = m·a.'],
  'fis-dinamica-17': [
    'O autocarro para, mas os passageiros não estão presos a ele.',
    'Que lei diz que um corpo tende a manter a sua velocidade?',
  ],
  'fis-dinamica-18': [
    'Só uma parte do peso puxa o bloco ao longo do plano.',
    'Essa componente é g·sen θ, sem atrito.',
  ],
  'fis-dinamica-19': ['Primeiro calcula a aceleração.', 'a = Δv ÷ t; depois F = m·a.'],
  'fis-dinamica-20': ['Os blocos andam juntos.', 'Divide a força pela massa total.'],
  // ---------- Trabalho e energia ----------
  'fis-energia-1': ['Ec = ½·m·v².', 'Eleva a velocidade ao quadrado antes de multiplicar.'],
  'fis-energia-2': ['Ep = m·g·h.', 'Multiplica a massa, g e a altura.'],
  'fis-energia-3': ['Tem o nome de um físico inglês.', 'É a mesma unidade do trabalho: N × m.'],
  'fis-energia-4': ['A força tem a direção do deslocamento.', 'W = F·d.'],
  'fis-energia-5': ['W = F·d·cos θ.', 'Quanto vale o cosseno de 90°?'],
  'fis-energia-6': ['A energia cinética depende de v².', 'Se v passa a 2v, quanto vale (2v)²?'],
  'fis-energia-7': [
    'A energia potencial transforma-se em cinética.',
    'Iguala m·g·h a ½·m·v² e resolve para v.',
  ],
  'fis-energia-8': [
    'No ponto mais alto, a energia é toda potencial.',
    'No mais baixo é toda cinética: v = √(2·g·h).',
  ],
  'fis-energia-9': ['Potência é trabalho por unidade de tempo.', 'Divide o trabalho pelo tempo.'],
  'fis-energia-10': ['Tem o nome do inventor escocês da máquina a vapor.', '1 J por segundo.'],
  'fis-energia-11': ['Energia = potência × tempo.', 'Calcula em Wh e passa a kWh.'],
  'fis-energia-12': [
    'O trabalho útil é a energia potencial que a água ganha.',
    'Calcula m·g·h e divide pelo tempo.',
  ],
  'fis-energia-13': [
    'A água está no alto e desce.',
    'Que energia tem a água em altura, e em que se transforma no fim?',
  ],
  'fis-energia-14': ['Rendimento = útil ÷ recebida.', 'Divide e passa a percentagem.'],
  'fis-energia-15': ['A quantidade de movimento é p = m·v.', 'Multiplica a massa pela velocidade.'],
  'fis-energia-16': [
    'Num choque, a quantidade de movimento conserva-se.',
    'Iguala o p antes ao p depois, com a massa dos dois juntos.',
  ],
  'fis-energia-17': [
    'Calcula a energia cinética antes e depois.',
    'Antes: ½·2·3². Depois: ½·3·v², com a velocidade do choque anterior.',
  ],
  'fis-energia-18': [
    'Pensa no que acontece à energia de um sistema isolado.',
    'Pode desaparecer ou só mudar de forma?',
  ],
  'fis-energia-19': [
    'O peso aponta para baixo e o corpo desce.',
    'Força e deslocamento no mesmo sentido: W = m·g·h, com sinal…',
  ],
  'fis-energia-20': ['Só conta a componente da força ao longo do deslocamento.', 'W = F·d·cos 60°.'],
  // ---------- Calor e termodinâmica ----------
  'fis-termodinamica-1': ['A escala kelvin começa no zero absoluto.', 'Soma 273 aos graus Celsius.'],
  'fis-termodinamica-2': [
    'A escala Celsius foi construída com a água.',
    'Que valores marcam o gelo e a ebulição?',
  ],
  'fis-termodinamica-3': [
    'Calor e temperatura não são a mesma coisa.',
    'O calor é algo que passa de um corpo para outro: porquê?',
  ],
  'fis-termodinamica-4': ['Pensa num café quente que arrefece na mesa.', 'Para onde vai a energia?'],
  'fis-termodinamica-5': ['Usa Q = m·c·ΔT.', 'ΔT é a diferença de temperaturas.'],
  'fis-termodinamica-6': [
    'No espaço não há ar nem matéria.',
    'Que forma de transmissão de calor não precisa de matéria?',
  ],
  'fis-termodinamica-7': [
    'O líquido desloca-se.',
    'Quando o fluido quente sobe e o frio desce, que nome tem?',
  ],
  'fis-termodinamica-8': [
    'O metal não se mexe; o calor anda por ele.',
    'Passa de partícula em partícula: que nome tem?',
  ],
  'fis-termodinamica-9': ['Pensa no gelo a derreter.', 'Que nome tem passar de sólido a líquido?'],
  'fis-termodinamica-10': [
    'Durante uma mudança de estado, a energia tem outro destino.',
    'Se a energia serve para mudar de estado, sobra para aquecer?',
  ],
  'fis-termodinamica-11': ['Na mudança de estado, Q = m·L.', 'Multiplica a massa pelo calor latente.'],
  'fis-termodinamica-12': [
    'O ferro muda com o calor do sol.',
    'O que acontece ao comprimento de um metal aquecido?',
  ],
  'fis-termodinamica-13': ['A temperatura é constante.', 'Lei de Boyle-Mariotte: p·V é constante.'],
  'fis-termodinamica-14': ['O volume é constante.', 'A pressão é proporcional à temperatura em kelvin.'],
  'fis-termodinamica-15': ['É o zero da escala kelvin.', 'Converte 0 K para graus Celsius.'],
  'fis-termodinamica-16': ['1.ª lei da termodinâmica: ΔU = Q − W.', 'O calor entra e o trabalho sai.'],
  'fis-termodinamica-17': [
    'Pensa na 2.ª lei da termodinâmica.',
    'Uma máquina térmica funciona entre uma fonte quente e uma fria: o que tem de ceder à fria?',
  ],
  'fis-termodinamica-18': ['O nome vem de «termo», calor.', 'Os outros medem pressão, corrente e força.'],
  'fis-termodinamica-19': [
    'Pensa no que a superfície faz à luz do sol.',
    'As cores claras absorvem ou refletem mais?',
  ],
  'fis-termodinamica-20': [
    'O calor que uma perde é o que a outra ganha.',
    'Massas iguais da mesma substância: a temperatura final é a média.',
  ],
  // ---------- Eletricidade e magnetismo ----------
  'fis-eletricidade-1': ['Usa a lei de Ohm.', 'U = R·I.'],
  'fis-eletricidade-2': ['Tem o nome de um físico alemão.', 'O símbolo é a letra grega ómega.'],
  'fis-eletricidade-3': ['Usa a lei de Ohm.', 'I = U ÷ R.'],
  'fis-eletricidade-4': [
    'Em série, a corrente passa por uma e depois pela outra.',
    'As resistências em série somam-se.',
  ],
  'fis-eletricidade-5': ['Em paralelo somam-se os inversos.', '1/R = 1/6 + 1/3; depois inverte.'],
  'fis-eletricidade-6': ['A potência elétrica depende da tensão e da corrente.', 'P = U·I.'],
  'fis-eletricidade-7': ['O nome vem da unidade que mede.', 'Ampere é a unidade de quê?'],
  'fis-eletricidade-8': [
    'O voltímetro compara dois pontos.',
    'Para medir a tensão entre dois pontos, liga-se a cada um deles: série ou paralelo?',
  ],
  'fis-eletricidade-9': ['Pensa nos sinais + e +.', 'Iguais atraem-se ou repelem-se?'],
  'fis-eletricidade-10': [
    'Na lei de Coulomb, a força depende do quadrado da distância.',
    'Se d triplica, por quanto se divide a força?',
  ],
  'fis-eletricidade-11': ['Pensa nos fios elétricos de casa.', 'De que metal é feito o interior dos fios?'],
  'fis-eletricidade-12': [
    'Energia = potência × tempo.',
    'Usa kW e horas: 30 min = 0,5 h, e depois os 30 dias.',
  ],
  'fis-eletricidade-13': [
    'Em paralelo, cada lâmpada tem o seu caminho.',
    'Se um caminho se corta, a tensão na outra muda?',
  ],
  'fis-eletricidade-14': ['Em série só há um caminho.', 'Se o caminho se corta num ponto, a corrente passa?'],
  'fis-eletricidade-15': ['A corrente é carga por segundo.', 'Q = I·t.'],
  'fis-eletricidade-16': ['É como nas cargas elétricas.', 'Norte com norte, norte com sul: o que acontece?'],
  'fis-eletricidade-17': [
    'O campo magnético na bobina está sempre a mudar.',
    'Que fenómeno cria corrente a partir de um campo magnético que varia?',
  ],
  'fis-eletricidade-18': ['A tensão é proporcional ao número de espiras.', 'U₂ ÷ U₁ = N₂ ÷ N₁.'],
  'fis-eletricidade-19': [
    'O fusível tem um fio fino que derrete.',
    'Quando é que esse fio derrete, e para que serve isso?',
  ],
  'fis-eletricidade-20': ['R = ρ·L ÷ A.', 'Só muda o comprimento L.'],
  // ---------- Ondas e ótica ----------
  'fis-ondas-1': ['O som é uma vibração.', 'No vácuo há alguma coisa para vibrar?'],
  'fis-ondas-2': ['Velocidade de uma onda = comprimento de onda × frequência.', 'v = λ·f.'],
  'fis-ondas-3': ['O período é o inverso da frequência.', 'T = 1 ÷ f.'],
  'fis-ondas-4': ['Tem o nome de um físico alemão.', 'Mede oscilações por segundo.'],
  'fis-ondas-5': ['A luz chega quase logo; o som demora.', 'd = velocidade do som × tempo.'],
  'fis-ondas-6': ['O som vai até à parede e volta.', 'Calcula a distância total e divide por dois.'],
  'fis-ondas-7': ['Pensa num apito e num tambor grande.', 'O que muda entre um som agudo e um grave?'],
  'fis-ondas-8': ['Pensa em aumentar o volume do rádio.', 'O que muda na onda quando o som fica mais forte?'],
  'fis-ondas-9': [
    'O som precisa de um meio para se propagar.',
    'No ar, as partículas vibram na direção em que a onda avança ou perpendicularmente?',
  ],
  'fis-ondas-10': [
    'A luz do Sol atravessa o espaço vazio.',
    'Que tipo de onda não precisa de meio material?',
  ],
  'fis-ondas-11': ['Lei da reflexão.', 'Como se comparam o ângulo de incidência e o de reflexão?'],
  'fis-ondas-12': ['A luz passa da água para o ar.', 'Que fenómeno acontece quando a luz muda de meio?'],
  'fis-ondas-13': ['n = c ÷ v.', 'Divide a velocidade no vácuo pela velocidade no vidro.'],
  'fis-ondas-14': ['A lupa aumenta a imagem e concentra a luz do sol.', 'Junta ou afasta os raios de luz?'],
  'fis-ondas-15': [
    'No olho míope, a imagem forma-se antes da retina.',
    'É preciso juntar ou afastar os raios para a imagem chegar à retina?',
  ],
  'fis-ondas-16': ['Pensa no arco-íris.', 'Cada cor desvia-se de forma diferente: que nome tem isso?'],
  'fis-ondas-17': ['Pensa em olhar-te ao espelho.', 'A imagem é do teu tamanho? Está de pernas para o ar?'],
  'fis-ondas-18': [
    'A imagem fica tão atrás do espelho como tu estás à frente.',
    'Soma a tua distância ao espelho com a da imagem.',
  ],
  'fis-ondas-19': [
    'Pensa no espetro eletromagnético por ordem de frequência.',
    'Qual destas é usada nos hospitais para ver os ossos?',
  ],
  'fis-ondas-20': ['A vergência é o inverso da distância focal.', 'V = 1 ÷ f, com f em metros.'],
}
