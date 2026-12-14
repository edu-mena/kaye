# App Android: os prompts, por ordem

A regra está no [ADR 0036](decisoes/0036-app-android-so-de-consumo.md). Um prompt por conversa: `/clear`, colar o bloco, e só passar ao seguinte com o PR anterior em `main`.

## Para gastar poucos tokens

- Uma conversa por prompt, sem subagentes.
- O prompt já diz onde está o que interessa: ler só isso, e procurar em vez de ler ficheiros inteiros.
- A CI espera-se com um único comando em segundo plano; dos registos, só as linhas do erro.

## Estado (14/12/2026)

- Feito: a definição (PR 161) e o **passo 1** (PR 162, em produção). `lib/platform.ts` (`isNativeApp`), `state/access.ts`, `usePlus` em `lib/plan.ts`, `components/Unavailable.tsx`, `GET /api/v1/access`, testes em `features/plus/app.test.tsx`.
- A app ainda usa dados de demonstração e não tem login.

## Só o Eduardo

1. Conta de programador da Google Play. Uma conta pessoal nova exige [12 pessoas durante 14 dias em teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465); a de organização pede número D-U-N-S e, por confirmar, dispensa o teste.
2. Confirmar o identificador `ao.kaye.app`: depois de publicado, não muda.
3. Juntar 12 pessoas com Android.

## Coisas que já custaram tempo

- O `knip` reprova um `export` que ninguém usa.
- Uma expressão que procura "pagar" apanha "apagar": usar `\bpag`.
- O Container pode falhar no OWASP ZAP ("Failed to access summary file") e o deploy no SSH da Hostinger ("Connection timed out"): voltar a correr o passo antes de investigar.
- Sem `node_modules`: `npm ci` na raiz **e** em `apps/web`.

## Prompt A · Correção dos Kursos

```text
Ramo fix/kursos-limite. Em apps/api/app/Http/Controllers/Api/KursoAccountController.php o limite de um
tópico por dia recusa (409) mesmo com PLUS_CHARGING desligado. Só deve limitar quando o Kayé está a
cobrar, como em PrepAccountController. Testes: cobrança desligada e ligada. Vê se o exame (403) e o
certificado têm o mesmo desencontro e pergunta-me antes de os mudar. PR, CI verde, e pergunta-me antes
do merge.
```

## Prompt 2 · Esqueleto da app

```text
Passo 2 de docs/prompts-app-android.md (ADR 0036). Ramo feat/app-shell.
Cria apps/web/src/mobile/ com rotas e layout próprios, separadores Hoje · Praticar · Explorar · Eu.
App.tsx escolhe-as quando import.meta.env.MODE === 'native'; o site fica igual.
Reutiliza os ecrãs de features/ (vê app/router.tsx, app/Layout.tsx, components/navItems.ts).
Ficam fora da app: landing (sem perfil abre em Hoje), instituicao, mentor/revisoes, c/:slug, familia, plus.
Cada separador começa como uma lista simples do que contém; o desenho fino é nos passos 4 e 5.
Inclui o botão "voltar" do Android (@capacitor/app) e áreas seguras. Textos em pt, en e fr.
Testes: os quatro separadores, a abertura sem perfil e, com conta grátis e cobrança ligada, nada de preço,
"Plus" ou link para /plus. PR, CI verde, pergunta-me antes do merge.
```

## Prompt 3 · Entrar e dados reais

```text
Passo 3 de docs/prompts-app-android.md. Ramo feat/app-login. Lê docs/decisoes/0003 primeiro.
Login nativo do Google na app: envia o ID token para POST /api/v1/auth/google (já existe, devolve
token e expiresAt) e guarda o token no armazenamento seguro. lib/api.ts manda Bearer na app e mantém
cookie+CSRF no site; EXPORT_URL e data/account.ts signInUrl só servem no site. state/accountSync.ts
tem beginSignIn, connect e signOut. No build nativo: VITE_DATA_SOURCE=api e VITE_API_URL. O CORS já
permite https://localhost. Sair e apagar a conta têm de funcionar na app.
Diz-me o que tenho de configurar no Google Cloud (SHA-1) sem me pedires segredos.
Testes incluem token expirado e sem rede. É um controlo de segurança: desliga-o uma vez e confirma na CI.
PR, CI verde, pergunta-me antes do merge.
```

## Prompt 4 · Hoje e Praticar

```text
Passo 4 de docs/prompts-app-android.md. Ramo feat/app-today. Usa o skill designer e docs/design.md.
Hoje: continuar o Kurso, desafio do dia, sequência, prazos próximos. Praticar: Kursos, Preparação,
testes, treino, exames de acesso, entrevistas, simulações. Exercícios e leitura em ecrã inteiro,
botões ao alcance do polegar. Só mexe em apps/web/src/mobile/ e em peças partilhadas quando for preciso.
Acesso: usar usePlus e Unavailable, nunca decidir no ecrã. Testes e PR; pergunta-me antes do merge.
```

## Prompt 5 · Explorar e Eu

```text
Passo 5 de docs/prompts-app-android.md. Ramo feat/app-explore. Usa o skill designer e docs/design.md.
Explorar: pesquisa no topo, carreiras, cursos, institutos, empresas, mercado, oportunidades, novidades;
listas em cartões e filtros numa folha que sobe de baixo. Eu: plano, CV, prazos, ranking, definições,
suporte e "A minha conta" (nome do plano e data só para quem tem Plus, sem preço nem renovar).
Testes e PR; pergunta-me antes do merge.
```

## Prompt 6 · O telemóvel

```text
Passo 6 de docs/prompts-app-android.md. Ramo feat/app-native-files.
lib/saveFile.ts e lib/shareFile.ts usam o download do browser, que não funciona na app: usar os plugins
Filesystem e Share do Capacitor (PDF do CV, certificado, figurinha, exportar dados). Links externos,
mailto e WhatsApp abrem fora da app, e nenhum leva a uma página com preço. Sem rede, o já visto abre.
Testes e PR; pergunta-me antes do merge.
```

## Prompt 7 · Compilar na CI

```text
Passo 7 de docs/prompts-app-android.md. Ramo ci/android.
Workflow do GitHub Actions que faz npm run build:native e gera APK de teste em cada PR que mexa na app,
e AAB assinado a pedido. A chave de assinatura fica nos segredos do GitHub: diz-me os comandos para a
criar e guardar, sem a veres. Atualiza docs/infraestrutura.md. PR; pergunta-me antes do merge.
```

## Prompt 8 · Loja

```text
Passo 8 de docs/prompts-app-android.md. Ramo docs/play-store.
Escreve a ficha (pt, en, fr), as respostas ao formulário de segurança dos dados a partir de
docs/seguranca.md e docs/legal.md, a classificação de idades e a página pública para pedir a eliminação
da conta. A ficha não fala de preço nem de pagamento. Lista os passos na Play Console para mim.
PR; pergunta-me antes do merge.
```

## Depois da primeira versão

- Notificações push (FCM).
- Links do site a abrir na app.
