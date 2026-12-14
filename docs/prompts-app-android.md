# App Android: os passos, por ordem

A regra está no [ADR 0036](decisoes/0036-app-android-so-de-consumo.md): só consumo, sem paywall, com fluxo próprio. Cada passo é um ramo e um PR, com testes, e só se passa ao seguinte com a CI verde.

## Onde estamos (14/12/2026)

- Há o projeto Capacitor em `apps/web/android` (`ao.kaye.app`), nunca compilado no Android Studio.
- O build `--mode native` usa os dados de demonstração, não a API.
- O login do site é um redirecionamento que não serve numa app. O servidor já aceita o token do Google (`POST /api/v1/auth/google`), e o CORS já permite `https://localhost`.
- `GET /me` não diz se a conta é Plus, e no frontend `isPlus` é sempre falso.
- Guardar e partilhar ficheiros (PDF do CV, certificado, figurinha) usa o download do browser, que não funciona dentro da app.

## O que só o Eduardo pode fazer

Começar já, porque tem tempos de espera:

1. Criar a conta de programador da Google Play. Uma conta **pessoal** nova exige um [teste fechado com 12 pessoas durante 14 dias seguidos](https://support.google.com/googleplay/android-developer/answer/14151465) antes de publicar. A conta de **organização** pede número D-U-N-S e, segundo guias de terceiros (por confirmar na Play Console), dispensa esse teste.
2. Confirmar o identificador `ao.kaye.app`: depois de publicado, não muda.
3. Juntar 12 pessoas com Android para o teste fechado.

## Os passos

### 1. Acesso decidido pelo servidor

- `GET /me` devolve o estado do Plus (ativo, até quando) e se o Kayé está a cobrar.
- Um só sítio no frontend decide o que está aberto, indisponível ou fechado até amanhã; `usePlus` usa-o.
- Na app: sem promoção, sem preço, textos neutros em pt, en e fr.
- Testes: grátis, Plus, Plus expirado, menor, cobrança desligada, sem rede. Desligar a regra uma vez e ver a CI falhar.

### 2. Esqueleto da app

- `apps/web/src/mobile/` com rotas próprias e os separadores **Hoje · Praticar · Explorar · Eu**; o build nativo usa estas, o do site as de hoje.
- Botão "voltar" do Android, áreas seguras, barra de estado, ecrã de arranque.
- Sem página de apresentação, sem menu lateral.
- Teste: nenhum ecrã da app mostra preço, "Plus" nem link para `/plus`, com conta grátis e cobrança ligada.

### 3. Entrar e dados reais

- Login nativo do Google, troca do ID token por token do Kayé, guardado no armazenamento seguro ([ADR 0003](decisoes/0003-sessao-web-em-cookie.md)).
- O cliente da API usa o token na app e a cookie no site. `VITE_API_URL` e `VITE_DATA_SOURCE=api` no build nativo.
- Sair e apagar a conta a partir da app (a Google Play exige).

### 4. Hoje e Praticar

- Hoje: continuar o Kurso, desafio do dia, sequência, prazos próximos.
- Praticar: Kursos, Preparação, testes, treino, exames de acesso, entrevistas, simulações, com ecrãs de leitura e de exercício em ecrã inteiro.

### 5. Explorar e Eu

- Explorar: pesquisa no topo, listas em cartões, filtros numa folha que sobe de baixo.
- Eu: plano, CV, prazos, ranking, definições, suporte e a minha conta.

### 6. O que o telemóvel faz de outra maneira

- Guardar e partilhar PDF e imagens pelos plugins do Capacitor.
- Partilhar páginas, abrir `mailto`, WhatsApp e links externos fora da app.
- Sem rede: o que já foi visto continua a abrir.

### 7. Compilar na CI

- GitHub Actions gera o APK de teste e o AAB assinado. A chave de assinatura fica nos segredos do GitHub e numa cópia guardada pelo Eduardo.

### 8. Loja

- Ficha (textos, ícone, capturas), formulário de segurança dos dados, classificação de idades, página para pedir a eliminação da conta.
- A ficha da loja também não fala de preço nem de pagamento.
- Teste interno, teste fechado, produção.

## Depois da primeira versão

- Notificações push (FCM).
- Links do site a abrir na app.
