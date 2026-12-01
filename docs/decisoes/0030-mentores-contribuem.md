# 0030. Os mentores contribuem dentro do Kayé: grátis, sem preços, com anúncios só por link externo

1 de dezembro de 2026 · Estado: Aceite

## Contexto

- Hoje os mentores só têm um cartão em `/mentores` e recebem pedidos por WhatsApp ou email, tudo à mão pelo Kayé ([mentores.md](../mentores.md)). Não têm conta, não veem pedidos e não fazem nada dentro da app.
- A revisão das entrevistas ([base-de-dados.md](../base-de-dados.md), tabela `interviews`) é feita pela equipa Kayé, e cada uma é lida por uma pessoa: não escala. O CV não se envia a ninguém. As simulações de trabalho são 13 exemplos escritos pelo Kayé, à espera de profissionais.
- O roadmap (Fase 4) previa mentores com "preço livre" e "taxa para aparecer". O Eduardo decidiu (1/12/2026) que não: o Kayé dá fundamentos e orientação, não é uma plataforma de cursos nem de pagamentos, e os menores (14–17) usam a app.
- Vão entrar centros de formação, institutos médios e universidades; precisam de um sítio para divulgar as suas ofertas sem entrarem nas recomendações.

## Decisão

**1. A mentoria dentro do Kayé é sempre grátis.** Não há preços, pagamentos, taxas nem "mentor premium" na app. A regra 1 dos mentores mantém-se. Quem quiser vender um serviço fá-lo fora, sob a regra 4 abaixo. Fica revogada a parte da Fase 4 do roadmap que previa preço livre e taxa para aparecer. Rever só depois de haver tração e equipa para disputas e reembolsos, e com um novo ADR.

**2. O mentor passa a ter conta e um papel `mentor`** (permissões do [ADR 0026](0026-papeis-2fa-copias-e-saude.md)), criado só pelo Kayé depois do processo de aprovação de [mentores.md](../mentores.md). Entra com Google, como todos, e tem 2FA no painel se tiver acesso a dados pessoais.

**3. O que o mentor pode fazer, por esta ordem de construção:**

| # | O quê | Regras |
|---|---|---|
| 1 | Rever **entrevistas** e **CVs** enviados | Fila filtrada pelas carreiras dele; comentário e nota que o jovem vê; ele nunca vê contacto, só primeiro nome e carreira; menores só com o encarregado informado; fica na auditoria |
| 2 | Escrever **simulações de trabalho** | O Kayé aprova antes de publicar; sai a marca "Exemplo"; o mentor aparece como autor (Agente Kayé, com o consentimento que já existe) |
| 3 | **Publicações** curtas por carreira | Moderadas antes de saírem; sem contactos nem venda; sem ligações externas |
| 4 | Responder a pedidos e dar **sessões em grupo**, com agenda simples | Menores só em grupo, com ≥ 3 participantes ou alguém do Kayé |

**4. Anúncios de terceiros, só com ligação para fora.** Mentores individuais, centros de formação, institutos médios e universidades podem divulgar uma oferta (curso, formação, candidaturas) com **ligação externa**. Regras:

- Fica numa área própria ("Formações e ofertas"), marcada **"Anúncio"**, e **nunca** entra nas recomendações, no teste, no plano nem na pesquisa de cursos. Nada pago influencia recomendações (CLAUDE.md).
- O Kayé verifica a entidade e aprova cada anúncio. Sem preço mostrado pela app além do que o anunciante escreve no seu próprio site.
- **Menores:** só veem anúncios de instituições verificadas, nunca de mentores individuais.
- Instituições nunca recebem dados individuais; o Kayé não conta cliques por pessoa.
- Cobrar para aparecer fica fora desta decisão: se um dia for, o preço é igual para todos, não muda a ordem e leva um ADR próprio.

**5. Os Kursos continuam do Kayé.** Os mentores não publicam Kursos: mudaria o produto e o controlo de qualidade ([ADR 0016](0016-kursos-livro-tecnico.md)). Podem sugerir um tema; o Kayé decide.

## Consequências

- Papel `mentor` e permissões novas (`reviews.write`, `simulations.propose`, `posts.propose`); CVs passam a poder ser enviados para revisão (hoje não são), com consentimento e retenção como nas entrevistas (12 meses).
- `docs/mentores.md`, `docs/seguranca.md`, `docs/base-de-dados.md`, os Termos e a política de privacidade mudam com cada passo; `DocumentationTest` cobre tabelas e ADRs.
- A revisão por mentores não é garantida nem prometida a tempo; o texto da app diz "pode demorar" e o Kayé continua a poder rever.
- Fase 4 do roadmap reescrita; a Fase 3 (Plus) não muda. Revisão por mentores não é uma funcionalidade paga.
- O risco principal é de segurança com menores; cada passo leva testes de falha (mentor sem a carreira, mentor a pedir contacto, menor sem encarregado) e o controlo desligado uma vez para confirmar que o teste falha.

## Plano

1. Este ADR e a atualização de `mentores.md` e do roadmap (esta mudança).
2. Papel `mentor`, convite e aprovação no painel.
3. Fila e ecrã de revisão de entrevistas; depois envio e revisão de CV.
4. Simulações propostas por mentores, com aprovação.
5. Publicações dos mentores.
6. Papel "instituição" e área "Formações e ofertas", junto com a entrada dos centros e universidades.
7. Sessões em grupo com agenda.
