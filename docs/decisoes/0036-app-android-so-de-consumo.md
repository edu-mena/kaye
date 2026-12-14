# 0036. App Android: só consumo, sem paywall, com fluxo próprio de telemóvel

14 de dezembro de 2026 · Estado: Aceite

## Contexto

- O Kayé vai para a Google Play. O Eduardo decidiu (14/12/2026) que o que é pago se paga **no site**, que a app só **usa** o que já foi pago, sem nenhum paywall, e que a app é pensada para o telemóvel, diferente do site.
- A Google Play [permite apps só de consumo](https://support.google.com/googleplay/android-developer/answer/10281818): a pessoa entra na conta e usa o que pagou noutro sítio, desde que não se compre nada dentro da app. Uma app não pode [levar a pessoa a outro meio de pagamento](https://support.google.com/googleplay/android-developer/answer/9858738) com botões, links ou apelos. A regra deste ADR é mais apertada do que a da Google, e por isso não depende das mudanças regionais que a Google tem em curso.
- O [ADR 0024](0024-plano-kaye-plus.md) e o [ADR 0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md) definem o Kayé Plus no site, com cadeados, cartão, página `/plus` e lista de espera. Nada disso serve a app.
- Ainda não há meio de pagamento: `PLUS_CHARGING` está desligado e tudo está aberto a toda a gente.

## Decisão

### O que a app nunca tem

- Preços, botões ou links para pagar, e texto a dizer onde ou como se paga.
- A página `/plus`, o cartão do Plus, os distintivos "Plus", a lista de espera do Plus e a secção "Grátis vs Plus".
- O nome "Kayé Plus" à frente de quem não é Plus.
- Páginas do site abertas a partir da app que levem a um pagamento. Os Termos e a Política de privacidade vão dentro da app, completos (um contrato não se corta), sem link para pagar.

Isto vale também para textos que venham do servidor para dentro da app (avisos, novidades, mensagens de erro). Fora da app (site, email, redes) o Kayé continua a poder falar do Plus.

### O que a conta grátis vê

| Situação | Na app |
|---|---|
| Funcionalidade só do Plus (certificado, exame final, banco completo) | Visível, esbatida: "Não está disponível na tua conta." Sem botão nem link |
| Limite diário dos Kursos e da Preparação atingido | "Amanhã abre o próximo." |
| Experiência grátis ("experimenta 1 vez") já gasta | "Não está disponível na tua conta." |

As regras de acesso são as do site. Com o Plus cobrado (`PLUS_CHARGING`), os menores mantêm abertas as funcionalidades do [ADR 0024](0024-plano-kaye-plus.md) e têm o limite diário e não recebem certificado ([ADR 0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md)). O que lhes aparece fechado usa os mesmos textos neutros. A app não diz porquê.

### Quem é Plus vê

Tudo aberto, e em **Eu → A minha conta** o nome do plano e a data até quando vale. Sem preço e sem botão de renovar.

### Quem decide é o servidor

- `GET /me` passa a dizer se a conta é Plus e até quando, e se o Kayé já está a cobrar (`PLUS_CHARGING`); quem não tem conta pergunta só isto a `GET /access`. A app não usa `VITE_PLUS_ENABLED`: ligar a cobrança não pode exigir uma versão nova na loja.
- Com `PLUS_CHARGING` desligado, a app não mostra nada como indisponível.
- Sem rede, vale a última resposta guardada; um Plus expirado deixa de o ser na data que já vinha nela.

### A app tem o seu próprio fluxo

- O mesmo repositório e o mesmo `apps/web`. O domínio, os dados, as traduções e as peças são partilhados; o **esqueleto** (rotas, barras, ecrãs de entrada) é próprio, em `apps/web/src/mobile/`, e é o que o build `--mode native` usa. Os ecrãs de venda do site não entram na app.
- Quatro separadores: **Hoje** (continuar o Kurso, desafio do dia, sequência, prazos próximos), **Praticar** (Kursos, Preparação, testes, treino, exames de acesso, entrevistas, simulações), **Explorar** (pesquisa, carreiras, cursos, institutos, empresas, mercado, oportunidades, novidades) e **Eu** (plano, CV, prazos, ranking, definições, suporte, a minha conta).
- A app abre em **Hoje**. Não há página de apresentação: quem não tem conta começa a explorar, como manda o [ADR 0021](0021-explorar-sem-conta.md).

### Primeira versão

Entra o essencial: os quatro separadores acima. Ficam de fora, e só no site: a página de apresentação, a lista de espera, as páginas de instituição e de mentor, o cartão público e o link da família (abrem no browser de quem os recebe).

## Consequências

- Há dois esqueletos para manter. Um ecrã novo tem de dizer em que separador da app entra, ou que é só do site.
- O `usePlus` passa a distinguir a app do site num só sítio; nenhum ecrã decide sozinho o que mostrar.
- Os testes da regra correm na CI: cada ecrã da app, em modo nativo, com conta grátis e cobrança ligada, não pode mostrar preço, "Plus" nem link para pagar.
- Enquanto o site não tiver pagamento, ninguém passa a Plus, e a cobrança não se liga.
- Muda o [ADR 0024](0024-plano-kaye-plus.md) só para a app: o site fica como está.
