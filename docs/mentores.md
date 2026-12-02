# Mentores

Profissionais voluntários que aceitam conversar com jovens sobre a sua carreira. Por agora é tudo à mão (Fase 4 do [roadmap](roadmap.md) começada com 5 a 10 pessoas): a app mostra os mentores aprovados em `/mentores` e o pedido de conversa chega ao Kayé por WhatsApp ou email. O Kayé fala com o mentor, marca e acompanha. A app não guarda nada.

Enquanto a lista estiver vazia, `/mentores` diz "em breve", o menu não mostra o item e a página da carreira não mostra o link "Mentores desta carreira".

## Como funciona na app

- Cartões com nome, cargo, empresa (se autorizada), carreiras, uma bio curta, línguas e disponibilidade; filtro por área e por carreira.
- "Pedir conversa" abre um formulário curto (o que procuras, a carreira e a disponibilidade) que monta uma mensagem para o WhatsApp do Kayé (`VITE_KAYE_WHATSAPP`) ou um email (`VITE_KAYE_EMAIL`). Sem nenhuma das duas variáveis, o botão não aparece (ver [infraestrutura.md](infraestrutura.md)).
- O pedido vai sempre para o Kayé, nunca diretamente para o mentor: o contacto do mentor não aparece na app.
- **Menores (14–17):** só veem mentores com `availability: 'grupo'` e o pedido diz "sessão em grupo". Sem ano de nascimento, conta como menor.

## Regras para os mentores

1. **É grátis.** Nunca pedes dinheiro, presentes, favores, nem vendes cursos, serviços ou produtos nas conversas.
2. **O Kayé está sempre no meio.** As conversas são marcadas pelo Kayé, por videochamada num grupo do Kayé ou num sítio público. Não trocas contactos pessoais com quem tem menos de 18 anos.
3. **Menores só em grupo**, com pelo menos três participantes ou alguém do Kayé presente, e com os pais ou encarregados informados.
4. **Privacidade.** Não pedes fotografias, moradas, notas nem dados pessoais. Não publicas nada sobre quem falou contigo.
5. **Honestidade.** Falas da tua experiência; não prometes empregos, estágios nem vagas.
6. **Respeito.** Sem assédio, discriminação, conversa política ou religiosa.
7. Se alguma regra for quebrada, o mentor sai da lista no mesmo dia.

## Processo de aprovação

1. **Convite ou candidatura** por email ou WhatsApp ao Kayé.
2. **Verificação:** BI, cargo confirmado (LinkedIn, carta da empresa ou uma fonte pública), 18 anos ou mais, pelo menos 2 anos na profissão.
3. **Conversa de 20 minutos** com o Eduardo: as regras acima, porque quer ajudar, disponibilidade.
4. **Referência:** um contacto que confirme quem é (colega ou chefia).
5. **Consentimento assinado** (modelo abaixo).
6. **Entra na lista** (ver "Como acrescentar") e é revisto ao fim de 3 meses, com o que disseram os jovens.

Denúncias: pelo Suporte da app (`/suporte`), pelo WhatsApp ou email do Kayé. O mentor sai da lista enquanto se verifica; se se confirmar, sai de vez.

## Modelo de consentimento

> Eu, ______________________ (nome), portador(a) do BI n.º ______________, aceito ser mentor(a) voluntário(a) do Kayé e autorizo que a app mostre o meu nome, cargo, ______________ (empresa: sim / não), fotografia (sim / não), carreiras, línguas e esta bio:
> "______________________________________________".
>
> Declaro que tenho 18 anos ou mais, que li e aceito as regras para os mentores, e que não recebo nem peço dinheiro. Sei que com menores só faço sessões em grupo, marcadas pelo Kayé.
>
> Disponibilidade: só em grupo / individual ou em grupo.
>
> Posso sair a qualquer momento, por email ou WhatsApp para o Kayé; os meus dados saem da app em 7 dias.
>
> Assinatura: ______________________  Data: ___/___/______  Contacto: ______________

Guarda a folha digitalizada numa pasta privada, nunca no repositório.

## Como acrescentar

1. Se houver fotografia, quadrada, em WebP com até 40 KB: `apps/web/src/assets/mentors/<id>.webp`.
2. Acrescenta uma linha em `apps/web/src/data/demo/mentors.ts`:

```ts
{
  id: 'joao-engenheiro-civil',
  name: 'João Manuel',
  role: 'Engenheiro civil',
  company: 'Mota-Engil Angola', // só se autorizou
  careers: ['engenheiro-civil'], // slugs, como em /carreiras/<slug>
  bio: 'Trabalho em obra há 8 anos, entre Luanda e Benguela. Posso falar de estágios, do ISPTEC e da Ordem.',
  languages: ['pt', 'en'],
  photo: 'joao-engenheiro-civil.webp',
  consentAt: '2026-12-01',
  availability: 'grupo', // 'grupo' | 'individual'
},
```

3. Publica (deploy). O item "Mentores" aparece no menu e o link aparece nas páginas das carreiras dele.

## O que vem a seguir (ADR 0030)

Hoje o mentor só tem cartão e recebe pedidos pelo Kayé. O [ADR 0030](decisoes/0030-mentores-contribuem.md) decide que passa a contribuir dentro da app, sempre **grátis e sem preços**: conta com papel `mentor`; revisão de entrevistas e de CVs (sem ver contactos); simulações e publicações propostas por ele e aprovadas pelo Kayé; sessões em grupo. Quem quiser vender algo faz anúncio com ligação externa, marcado e fora das recomendações. Os Kursos continuam do Kayé. **Feito:** a conta do mentor (passo 2): a equipa liga, no painel, a conta de um adulto a um mentor publicado, e `GET /me/mentor` devolve o perfil. **Feito também (passo 3, entrevistas):** a fila de revisão, o envio da revisão e a leitura pela pessoa, na API e na app. O mentor vê o botão "As minhas revisões" em `/mentores` e entra em `/mentor/revisoes` (fila, respostas, nota de 1 a 5 e comentário). A pessoa vê no histórico de `/entrevistas` "Em análise" ou "Revista · 4/5", e abre a revisão com o nome e a função do mentor; a app guarda para isso o `id` que o servidor devolveu ao enviar (as entradas antigas não têm). **Feito também (passo 3, CVs):** a revisão de CVs, na API e na app. No editor do CV, "Pedir revisão a um mentor": a pessoa escolhe a profissão, aceita, e (menor) confirma o encarregado; a app tira o contacto, as ligações e o apelido **antes** de enviar, e o servidor volta a tirá-los. Dois pedidos por dia. A revisão aparece por baixo, com o `id` que a app guardou. O mentor tem o separador "CVs" em `/mentor/revisoes`. **Denúncia:** na revisão aberta (histórico de `/entrevistas` e debaixo do CV), "Denunciar esta revisão" pede a razão e, se a pessoa quiser, umas palavras; a revisão fica escondida até a equipa a ler. **Moderação:** o filtro automático recusa contactos, ligações, telefones e palavrões no comentário; as revisões de trabalhos de menores ficam retidas até a equipa as aprovar, e a equipa pode tirar qualquer revisão (o trabalho volta à fila). **Publicações:** o mentor envia textos curtos por carreira (`POST /me/mentor/posts`); um editor lê-os em Moderação → "Publicações de mentores" e publica, recusa ou retira, com uma nota que o mentor lê; a app lê-os em `GET /mentor-posts`. Na app, o mentor escreve-os no separador "Publicações" de `/mentor/revisoes` (e vê o estado e a nota), e a página de cada carreira mostra até 4 em "Dos mentores", com o nome e a função de quem escreveu (o site de demonstração não tem nenhuma). **Sessões em grupo:** o mentor propõe uma (`POST /me/mentor/sessions`: carreira, título, descrição, data e hora de 3 a 90 dias à frente, 30 a 120 minutos, 3 a 30 pessoas); um editor marca-a em Carreiras → "Sessões em grupo" colando a ligação de uma chamada que o Kayé cria, ou recusa, ou cancela, sempre com nota. As pessoas com conta inscrevem-se até às vagas (os menores só com o encarregado informado) e só elas veem a ligação. Na app, o mentor propõe-a no separador "Sessões" de `/mentor/revisoes` (dia e hora na hora de Angola) e vê quantos se inscreveram; as pessoas veem as sessões em `/sessoes` e na página da carreira, inscrevem-se ou saem, e em "As minhas sessões" está a ligação da chamada. **Lembretes:** um email e uma notificação na véspera e outro nas duas horas antes, a quem se inscreveu e tem o consentimento de avisos de serviço; e um aviso quando a equipa cancela. Nenhum aviso leva a ligação: fica na app. **Anúncios ("Formações e ofertas"):** instituições (com contas ligadas pela equipa no painel, na página da instituição) e mentores anunciam uma oferta com ligação para o site deles (`POST /me/institution/ads`, `/me/mentor/ads`): título, texto, ligação `https`, data de fim até 90 dias e, se quiserem, uma carreira. Um editor lê e publica, recusa ou retira em Moderação → "Anúncios". A app lê-os em `GET /ads`, sempre marcados como anúncio e fora das recomendações; os menores (e quem não tem ano de nascimento) só veem os das instituições. Na app: o separador "Formações e ofertas" em `/oportunidades` (só na versão com servidor), até 2 na página da carreira, a área `/instituicao` para as contas de instituição e o separador "Anúncios" do mentor; as ligações levam `rel="sponsored"`. **Por construir:** as simulações, as publicações e as sessões.

## Agentes Kayé

Os agentes são técnicos de recursos humanos e profissionais aprovados pelo Kayé que escrevem as simulações de trabalho. Seguem o mesmo processo de aprovação dos mentores (verificação, conversa, referência e consentimento) e só aparece o que cada um autoriza.

- **Tipo `Agent`** (`data/types.ts`): nome, função, área (uma das 13 do Mercado), `verifiedBy` (quem no Kayé verificou), `verifiedAt` (a data), empresa e fotografia (só com autorização) e `consentAt`.
- **Página do agente** (`/agentes/:id`): mostra só esses dados, quem o verificou e as simulações que escreveu. Sem dados pessoais além do que o agente autoriza.
- **Sem agentes reais ainda:** `data/demo/agents.ts` está vazio e a autoria de cada simulação mostra "Equipa Kayé".
- **Como acrescentar um agente:** uma linha em `apps/web/src/data/demo/agents.ts` (foto em `assets/mentors/`, como os mentores), com `consentAt` e `verifiedAt` preenchidos. Para lhe atribuir uma simulação: pôr o `agentId` e tirar a marca `example` dessa simulação, depois de ele a rever.

## Simulações de trabalho

Um dia típico de uma profissão para viver antes de a escolher. São conteúdo dos agentes Kayé; enquanto não há agentes, o Kayé escreve uma por área, marcada **"Exemplo, à espera de revisão por um profissional"**, e os agentes substituem-nas.

- **Formato:** 5 a 8 momentos (chegada, tarefas, um problema, uma decisão, colegas, fim do dia); em cada decisão, 2 a 4 opções, cada uma com o que aconteceria e porquê, como na vida real (não há "certo" e "errado" a vermelho). No fim: o que a profissão pede, "Gostei / Não gostei" e o passo seguinte (curso, academia, estágio). O que a pessoa escolhe em cada decisão nunca é guardado; só o "gostei".
- **As 13 simulações** (uma por área, na carreira com mais procura da área; nas áreas sem nenhuma carreira de procura alta, a de procura mais alta): Saúde (enfermeiro), Negócios (contabilista), Tecnologia (técnico de suporte), Direito (jurista), Agricultura e ambiente (técnico de ambiente), Estado (técnico de contratação pública), Ciências (assistente social), Engenharia (engenheiro civil), Hotelaria (chefe de cozinha), Logística (técnico de logística), Educação (formador profissional), Comunicação (gestor de redes sociais) e Petróleo e minas (engenheiro de minas). Escritas com o realismo de Angola: horários, deslocações, ferramentas e hierarquia.
- **Línguas:** só em português. O campo `languages` diz em que línguas o texto existe; em en e fr a app mostra o português com o aviso "tradução a caminho" até a tradução (prompt 8 do backend) preencher as outras línguas.
- **Onde aparecem:** na página da carreira ("Vive um dia como…"), no resultado do teste (por carreira recomendada), em Testes e na lista `/simulacoes`, filtrada pelo perfil de interesse.
- **"Gostei" alimenta o perfil de interesse:** a área da carreira passa a contar como as das carreiras guardadas (`domain/interests.ts`). "Não gostei" só fica registado. Fica no aparelho (`UserData.simulations`).
- **Comentários:** cada simulação aceita comentários com conta (`subject_type = simulation`): filtro automático, 3 denúncias escondem, o autor apaga o seu, só o primeiro nome nos menores. Só existem no build com contas; o site de demonstração não os mostra.
- **Como acrescentar ou mudar uma:** em `apps/web/src/data/demo/simulations/`; depois `npm run export:data` em `apps/web`.
- **Propostas dos mentores** ([ADR 0030](decisoes/0030-mentores-contribuem.md)): um mentor propõe um dia de trabalho para uma das suas carreiras (`POST /me/mentor/simulations`), no formato acima, só em português. Passa pelo mesmo filtro das revisões e cada mentor tem no máximo 3 à espera. No painel, em Carreiras → "Propostas de simulações", um editor lê e **aceita** (cria a simulação em rascunho, sem a marca "Exemplo", com o mentor como agente; o agente é criado em rascunho a partir do que o mentor autorizou, ou reaproveitado) ou **recusa** com uma nota que o mentor lê. Um revisor publica a simulação e o agente. Na app, o mentor escreve-a no separador "Simulações" de `/mentor/revisoes` (momentos e opções a acrescentar e tirar, dentro dos limites; a app diz o que falta antes de enviar; o rascunho fica guardado neste aparelho a cada alteração, volta ao reabrir com "Começar de novo" à mão, e apaga-se quando a proposta é enviada) e vê ali o estado de cada proposta e a nota da equipa.
