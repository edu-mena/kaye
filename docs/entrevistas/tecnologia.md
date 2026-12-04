# Entrevistas: Tecnologia

Grupos TEC-01 a TEC-16. Regras e formato em [README.md](README.md). Em cada grupo: perguntas comuns aos três níveis (C) + perguntas só do nível; cada nível soma pelo menos 15.

As perguntas técnicas aceitam respostas com as ferramentas que a pessoa usou: o recrutador quer o raciocínio, não uma marca. Em Angola é normal o candidato júnior vir de projectos do curso, de freelance ou de cursos online; as boas respostas júnior apoiam-se nisso.

---

## TEC-01 Frontend e Mobile

**Carreiras:** desenvolvedor-frontend, desenvolvedor-mobile. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre JavaScript, como o ecrã reage aos dados, desempenho em telemóveis modestos e redes lentas, e como trabalhas com design e backend."

### Comuns (C)

1. **Como fazes para que um ecrã funcione bem num telemóvel barato com rede 3G instável?**
   *Avalia:* consciência da realidade dos utilizadores angolanos e de desempenho.
   *Boa resposta:* Júnior: imagens comprimidas, carregar menos coisas, mostrar estado de "a carregar" e erro. Pleno: dividir o código, cache, pedidos com nova tentativa, medir com Lighthouse ou o profiler. Sénior: orçamento de desempenho, funcionar sem rede (offline-first), métricas de utilizadores reais, decisões de arquitectura que reduzem o peso.
2. **Explica a diferença entre estado local e estado global. Quando usas cada um?**
   *Avalia:* organização do código e do fluxo de dados.
   *Boa resposta:* Estado local para o que só um componente usa (um campo de formulário); global para o que vários ecrãs partilham (utilizador autenticado, carrinho). Dados do servidor ficam numa cache própria (React Query, SWR). Sénior fala do custo de pôr tudo em global e de como escolheu na equipa.
3. **Um utilizador diz que o botão "Pagar" às vezes não faz nada. Como investigas?**
   *Avalia:* método de depuração.
   *Boa resposta:* Reproduzir (que aparelho, que navegador, que rede), ver a consola e os pedidos de rede, verificar duplo clique e erros silenciosos, olhar para os logs ou o Sentry. Corrigir, escrever um teste que apanha o caso e confirmar com o utilizador.
4. **O que é acessibilidade e o que fazes na prática para a garantir?**
   *Avalia:* cuidado com todos os utilizadores.
   *Boa resposta:* HTML semântico, etiquetas nos campos, contraste, navegar só com teclado, textos alternativos nas imagens, tamanho mínimo de toque no telemóvel. Pleno/Sénior: testar com leitor de ecrã, pôr verificações automáticas no CI.
5. **Como recebes um design no Figma e o transformas em ecrã? O que fazes quando o design não cobre um caso?**
   *Avalia:* trabalho com design e autonomia.
   *Boa resposta:* Ver os componentes que já existem, perguntar pelos estados que faltam (vazio, erro, a carregar, textos longos), propor uma solução e confirmar com o designer em vez de inventar em silêncio.

### Júnior

6. **Qual é a diferença entre `let`, `const` e `var`?**
   *Avalia:* bases de JavaScript.
   *Boa resposta:* `const` não se pode reatribuir, `let` pode, ambos vivem só no bloco; `var` vive na função inteira e é sujeito a hoisting, por isso evita-se.
7. **O que é o DOM?**
   *Avalia:* como o navegador funciona.
   *Boa resposta:* A árvore de objectos que representa a página; o JavaScript lê e altera essa árvore; frameworks como React evitam mexer nela directamente e actualizam só o que mudou.
8. **Explica `Promise` e `async/await` com um exemplo de pedido à API.**
   *Avalia:* código assíncrono.
   *Boa resposta:* Um pedido demora; a Promise representa o resultado futuro; `await` espera sem bloquear a página; usar `try/catch` para o erro e mostrar algo ao utilizador.
9. **Como fazes um layout que se adapta ao telemóvel e ao computador?**
   *Avalia:* CSS responsivo.
   *Boa resposta:* Mobile-first, Flexbox e Grid, media queries, unidades relativas, testar no aparelho real e nas ferramentas do navegador.
10. **O que são props e estado num componente (React, Vue ou Flutter)?**
    *Avalia:* modelo de componentes.
    *Boa resposta:* Props vêm de fora e não se alteram dentro; o estado é do componente e, quando muda, o ecrã volta a desenhar-se.
11. **Para que serve o Git? Que comandos usas todos os dias?**
    *Avalia:* hábitos de trabalho em equipa.
    *Boa resposta:* Guardar histórico e trabalhar em paralelo; `status`, `add`, `commit`, `pull`, `push`, ramos e pull requests; mensagens de commit claras.
12. **Mostra-nos um projecto teu. Qual foi a parte mais difícil?**
    *Avalia:* experiência real e honestidade.
    *Boa resposta:* Um projecto concreto (GitHub ou link), o problema difícil explicado em linguagem simples, o que aprendeu e o que faria diferente.
13. **Como guardas um token de sessão no navegador ou no telemóvel? Há riscos?**
    *Avalia:* noções de segurança.
    *Boa resposta:* No navegador, de preferência cookie HttpOnly gerido pelo servidor (o JavaScript não o lê); no telemóvel, armazenamento seguro do sistema (Keychain, Keystore). `localStorage` é exposto a scripts maliciosos.
14. **Como verificas que o teu código funciona antes de o entregar?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Testar os casos normais e os de erro, ver em vários tamanhos de ecrã, escrever pelo menos testes simples, pedir revisão.
15. **(Mobile) Qual é a diferença entre uma app nativa, uma híbrida (Flutter, React Native) e uma PWA?**
    *Avalia:* panorama das tecnologias mobile.
    *Boa resposta:* Nativa: Kotlin/Swift, máximo acesso e desempenho; híbrida: um código para as duas plataformas; PWA: site que se instala, sem loja, com limites (notificações no iPhone, acesso ao hardware).
16. **Como pedes ajuda quando estás bloqueado numa tarefa?**
    *Avalia:* autonomia e colaboração.
    *Boa resposta:* Tentar primeiro com tempo limitado, preparar o que já tentou e o erro, perguntar a pessoa certa, aprender com a resposta.

### Pleno

6. **Como estruturas uma app frontend de tamanho médio (pastas, componentes, dados)?**
   *Avalia:* arquitectura.
   *Boa resposta:* Por funcionalidades e não por tipo de ficheiro, componentes de interface partilhados, camada de acesso à API, tipos, regras de negócio fora dos componentes.
7. **Que tipos de testes escreves no frontend e onde está o equilíbrio?**
   *Avalia:* estratégia de testes.
   *Boa resposta:* Unitários para lógica, testes de componente com Testing Library (testar o que o utilizador vê), poucos E2E para os fluxos críticos (login, pagamento); evitar testar detalhes de implementação.
8. **Uma lista com 5000 itens está lenta. O que fazes?**
   *Avalia:* optimização concreta.
   *Boa resposta:* Medir primeiro, paginar ou virtualizar a lista, memorizar cálculos caros, evitar novos desenhos desnecessários, chaves estáveis.
9. **Como lidas com formulários grandes com validação?**
   *Avalia:* experiência real.
   *Boa resposta:* Uma biblioteca (React Hook Form, Formik) com um esquema (Zod, Yup), validar no cliente para ajudar e no servidor para garantir, mensagens claras perto do campo, não perder o que a pessoa escreveu.
10. **Como evitas XSS no frontend?**
    *Avalia:* segurança.
    *Boa resposta:* Não injectar HTML vindo do utilizador (`innerHTML`, `dangerouslySetInnerHTML`), sanitizar quando é inevitável, Content Security Policy, dependências actualizadas.
11. **Explica como funciona o ciclo de renderização no framework que usas e um bug que isso te causou.**
    *Avalia:* domínio da ferramenta.
    *Boa resposta:* Ex.: em React, mudança de estado ou props → novo desenho → comparação; bugs típicos: efeito em ciclo infinito, dependências em falta no `useEffect`, estado desactualizado em closures.
12. **Como fazes uma app funcionar sem rede e sincronizar depois?**
    *Avalia:* experiência com realidade local.
    *Boa resposta:* Guardar localmente (IndexedDB, SQLite), fila de alterações, sincronizar ao voltar a rede, resolver conflitos com uma regra clara, mostrar ao utilizador o que ainda não foi enviado.
13. **(Mobile) Como publicas uma versão na Play Store e o que fazes se sair com um erro grave?**
    *Avalia:* ciclo de vida de uma app.
    *Boa resposta:* Assinatura, versão, testes internos, lançamento faseado (percentagem), monitorizar falhas (Crashlytics, Sentry), parar o lançamento e publicar correcção; feature flags para desligar sem nova versão.
14. **Como revês o código de um colega?**
    *Avalia:* trabalho em equipa.
    *Boa resposta:* Perceber o objectivo, correr se preciso, comentar sobre comportamento, legibilidade e riscos, distinguir o obrigatório do gosto pessoal, tom respeitoso.
15. **Como escolhes uma biblioteca nova para o projecto?**
    *Avalia:* juízo técnico.
    *Boa resposta:* Manutenção activa, tamanho, licença, segurança, se resolve mesmo o problema, custo de a tirar depois; às vezes escrever 30 linhas é melhor.
16. **Como medes o desempenho de uma app em produção?**
    *Avalia:* métricas.
    *Boa resposta:* Core Web Vitals ou métricas de arranque, erros, tempo de resposta da API, dados de utilizadores reais.

### Sénior

6. **Como definirias a arquitectura frontend de um produto que vai ter web e Android com equipas diferentes?**
   *Avalia:* visão de sistema.
   *Boa resposta:* Contrato de API comum e tipado, design system partilhado, decidir o que se partilha (lógica, tipos) e o que não, considerar PWA ou código partilhado conforme a equipa e o orçamento; justificar com custo e risco.
7. **Herdaste uma base de código antiga sem testes. Como a melhoras sem parar o produto?**
   *Avalia:* gestão de dívida técnica.
   *Boa resposta:* Testes à volta do que funciona antes de mexer, refactor incremental, substituir por partes (strangler), métricas do progresso, negociar tempo com o produto.
8. **Como garantes desempenho ao longo do tempo, não só uma vez?**
   *Avalia:* processos de qualidade.
   *Boa resposta:* Orçamento de desempenho no CI (tamanho do bundle, Lighthouse), métricas reais (Core Web Vitals), alertas, revisão das dependências.
9. **Como montas ou evoluis um design system?**
   *Avalia:* escala e colaboração com design.
   *Boa resposta:* Tokens (cores, espaços), componentes acessíveis e documentados (Storybook), versões, governança com designers, adopção gradual.
10. **Que estratégia de renderização escolhes (SPA, SSR, estático) e porquê?**
    *Avalia:* trade-offs.
    *Boa resposta:* Depende de SEO, de dados dinâmicos, da infraestrutura (alojamento partilhado sem Node limita SSR) e do custo; dar um exemplo real de decisão.
11. **Um júnior da tua equipa entrega sempre atrasado e com erros. Como agis?**
    *Avalia:* liderança.
    *Boa resposta:* Conversa privada para perceber a causa, tarefas mais pequenas, pares de programação, revisões construtivas, expectativas claras e acompanhamento.
12. **Como decides entre reescrever e refazer aos poucos?**
    *Avalia:* juízo de negócio.
    *Boa resposta:* Reescrever raramente compensa; só quando a base impede o negócio e há forma de migrar por partes; risco, prazo e valor para o utilizador.
13. **Como montas a observabilidade do frontend?**
    *Avalia:* operação.
    *Boa resposta:* Captura de erros com contexto (sem dados pessoais), source maps, métricas de desempenho, painéis e alertas, ligação entre versão publicada e erros.
14. **Como lidas com segurança e privacidade numa app usada por menores?**
    *Avalia:* responsabilidade e lei.
    *Boa resposta:* Recolher o mínimo, nada de dados pessoais em logs e ferramentas externas, consentimento, cookies seguros, revisão de dependências, cumprir a lei de protecção de dados.
15. **Conta uma decisão técnica tua que correu mal. O que aprendeste?**
    *Avalia:* maturidade.
    *Boa resposta:* Caso concreto, o impacto real, como corrigiu, o que mudou no processo (ADR, teste, revisão) para não repetir.

---

## TEC-02 Backend e Full-stack

**Carreiras:** desenvolvedor-backend, desenvolvedor-full-stack. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre APIs, bases de dados, segurança, desempenho e o que fazes quando algo falha em produção."

### Comuns (C)

1. **Desenha uma API para inscrições num curso: que endpoints, que dados e que erros?**
   *Avalia:* desenho de APIs REST.
   *Boa resposta:* Recursos e verbos (`POST /courses/{id}/enrollments`), códigos HTTP certos (201, 400, 401, 404, 409), validação, paginação nas listas. Pleno/Sénior: idempotência, versionamento, limites de pedidos, autorização por recurso.
2. **Uma página da API demora 8 segundos. Como encontras a causa?**
   *Avalia:* diagnóstico de desempenho.
   *Boa resposta:* Medir (logs, profiler, Telescope/APM), ver consultas lentas e N+1, `EXPLAIN`, índices, cache, filas para trabalho pesado. Sénior: corrigir a causa e pôr alertas para não voltar.
3. **Como guardas palavras-passe e dados sensíveis?**
   *Avalia:* segurança básica.
   *Boa resposta:* Palavras-passe com hash lento (bcrypt, argon2), nunca encriptação reversível; segredos fora do código (variáveis de ambiente); dados sensíveis encriptados; mínimo de dados recolhidos.
4. **O que é uma transacção na base de dados e quando a usas?**
   *Avalia:* consistência de dados.
   *Boa resposta:* Várias operações que ou acontecem todas ou nenhuma (ex.: debitar e creditar); usar quando há passos dependentes. Pleno/Sénior: níveis de isolamento, bloqueios, deadlocks.
5. **Como testas o código do backend?**
   *Avalia:* qualidade.
   *Boa resposta:* Testes unitários para regras, testes de funcionalidade para endpoints com base de dados de teste, casos de erro e de permissão, CI a correr tudo. Sénior: o que vale a pena testar e cobertura com sentido.

### Júnior

6. **Qual é a diferença entre GET, POST, PUT, PATCH e DELETE?**
   *Avalia:* fundamentos HTTP.
   *Boa resposta:* Ler, criar, substituir, alterar parte, apagar; GET não altera dados; PUT e DELETE são idempotentes.
7. **O que é SQL injection e como se evita?**
   *Avalia:* segurança essencial.
   *Boa resposta:* Texto do utilizador posto directamente na consulta altera a consulta; evitar com consultas parametrizadas ou o ORM.
8. **Escreve uma consulta SQL que dá os 5 cursos com mais inscritos.**
   *Avalia:* SQL prático.
   *Boa resposta:* `JOIN`, `GROUP BY`, `COUNT`, `ORDER BY ... DESC LIMIT 5`, saber explicar cada parte.
9. **O que é uma chave estrangeira e para que serve um índice?**
   *Avalia:* modelação.
   *Boa resposta:* Chave estrangeira liga tabelas e garante que a referência existe; índice acelera procuras em troca de espaço e escritas mais lentas.
10. **Qual é a diferença entre autenticação e autorização?**
    *Avalia:* conceitos de acesso.
    *Boa resposta:* Autenticação: quem és; autorização: o que podes fazer. Exemplo com login e papéis (admin, utilizador).
11. **O que é o padrão MVC no framework que usaste (Laravel, Django, Express, Spring)?**
    *Avalia:* experiência com framework.
    *Boa resposta:* Modelo (dados), Vista (resposta), Controlador (recebe o pedido e coordena); onde põe a validação e as regras.
12. **O que é uma migração de base de dados?**
    *Avalia:* trabalho em equipa com dados.
    *Boa resposta:* Ficheiro versionado que altera o esquema; todos aplicam as mesmas mudanças pela mesma ordem; não se edita uma migração já aplicada em produção.
13. **O que fazes quando o teu código dá erro e não percebes porquê?**
    *Avalia:* autonomia.
    *Boa resposta:* Ler a mensagem e o stack trace, isolar, logs, depurador, procurar na documentação, e só depois pedir ajuda com o que já tentou.
14. **O que é JSON e como validas os dados que chegam numa API?**
    *Avalia:* cuidado com entradas.
    *Boa resposta:* Formato de troca de dados; validar tipos, obrigatórios e limites no servidor, nunca confiar no cliente, devolver 422 com mensagens claras.
15. **Fala de um projecto backend teu: que base de dados usaste e porquê?**
    *Avalia:* experiência real.
    *Boa resposta:* Projecto concreto, escolha justificada (relacional para dados estruturados), um problema que resolveu.

### Pleno

6. **O que é o problema N+1 e como o resolves?**
   *Avalia:* ORM eficiente.
   *Boa resposta:* Uma consulta para a lista e uma por item; resolver com eager loading (`with`), detectar com ferramentas ou testes que contam consultas.
7. **Quando usas filas (queues) e trabalhos em segundo plano?**
   *Avalia:* arquitectura assíncrona.
   *Boa resposta:* Email, PDFs, chamadas a serviços externos, tudo o que é lento ou pode falhar; tentativas, falhas guardadas, idempotência. Em alojamento partilhado, fila em base de dados corrida por cron.
8. **Como fazes cache e como sabes quando a invalidar?**
   *Avalia:* desempenho com consistência.
   *Boa resposta:* Cache do que se lê muito e muda pouco, chave clara, tempo de vida, apagar ao alterar; cuidado com dados por utilizador.
9. **Como desenhas a autenticação de uma API usada por web e por Android?**
   *Avalia:* segurança aplicada.
   *Boa resposta:* Web: sessão em cookie HttpOnly com CSRF; Android: token guardado em armazenamento seguro; expiração, revogação, login social (OAuth) se aplicável.
10. **Como tratas um pagamento que chega duas vezes do serviço de pagamentos (webhook)?**
    *Avalia:* idempotência.
    *Boa resposta:* Verificar a assinatura, guardar o ID do evento, ignorar repetidos, processar numa transacção, responder rápido e trabalhar em fila.
11. **Como fazes uma alteração ao esquema de uma tabela grande sem parar o serviço?**
    *Avalia:* operações em produção.
    *Boa resposta:* Migração em passos (adicionar coluna, escrever nas duas, migrar dados aos poucos, trocar a leitura, remover a antiga), testar em staging, plano de volta atrás.
12. **Como organizas a lógica de negócio para não ficar tudo nos controladores?**
    *Avalia:* desenho de código.
    *Boa resposta:* Acções ou serviços, objectos de validação (Form Requests), políticas de autorização, eventos; controladores finos.
13. **Que logs escreves e o que nunca deve ir para os logs?**
    *Avalia:* observabilidade e privacidade.
    *Boa resposta:* Erros com contexto, IDs de pedido, eventos importantes; nunca palavras-passe, tokens, dados pessoais ou de saúde.
14. **Como proteges a API contra abuso?**
    *Avalia:* segurança operacional.
    *Boa resposta:* Limite de pedidos por IP e utilizador, validação, autenticação, paginação com máximo, CAPTCHA em formulários públicos, monitorização.
15. **(Full-stack) Onde pões uma regra que o frontend e o backend precisam?**
    *Avalia:* visão ponta a ponta.
    *Boa resposta:* O servidor é a fonte da verdade e valida sempre; o frontend repete só para ajudar o utilizador; tipos ou esquemas partilhados para não divergir.
16. **Como documentas uma API para outros programadores?**
    *Avalia:* documentação.
    *Boa resposta:* OpenAPI com exemplos, erros possíveis, autenticação, versões, mantida junto ao código.

### Sénior

6. **Monólito ou microsserviços para um produto novo de uma equipa de 4 pessoas?**
   *Avalia:* juízo de arquitectura.
   *Boa resposta:* Monólito bem modularizado; microsserviços trazem custo de operação que uma equipa pequena não paga; separar só quando há razão (escala, equipa, domínio).
7. **Desenha um sistema que envia lembretes a 100 000 utilizadores num alojamento sem processos permanentes.**
   *Avalia:* desenho com restrições reais.
   *Boa resposta:* Cron que agenda lotes, fila em base de dados, envio em pedaços com limites do fornecedor, registo do que foi enviado para não repetir, preferências e opt-out.
8. **Como desenhas o plano de cópias de segurança e de recuperação?**
   *Avalia:* responsabilidade pelos dados.
   *Boa resposta:* Cópias automáticas fora do servidor, encriptadas, retenção definida, testes de restauro regulares, RPO e RTO acordados.
9. **Como conduzes um incidente em produção?**
   *Avalia:* liderança sob pressão.
   *Boa resposta:* Estabilizar primeiro (reverter, desligar a funcionalidade), comunicar, investigar a causa, post-mortem sem culpados, acções com dono e prazo.
10. **Como garantes a qualidade numa equipa: o que é obrigatório antes de juntar código?**
    *Avalia:* processos.
    *Boa resposta:* CI com testes, análise estática, formatação, revisão de código, ramos curtos, Definição de Pronto escrita.
11. **Como escolhes entre SQL e NoSQL para um novo domínio?**
    *Avalia:* trade-offs.
    *Boa resposta:* Relações e transacções → relacional; documentos sem esquema fixo, escala horizontal, eventos → NoSQL; na dúvida, relacional com colunas JSON.
12. **Como planeias a evolução de uma API usada por apps antigas que ninguém actualiza?**
    *Avalia:* compatibilidade.
    *Boa resposta:* Versionamento, só mudanças aditivas, avisos de descontinuação, medir quem ainda usa, forçar actualização em último caso.
13. **Como avalias o custo de infraestrutura de uma solução?**
    *Avalia:* visão de negócio.
    *Boa resposta:* Estimar pedidos, armazenamento, tráfego, serviços externos; comparar opções; o mais simples que aguenta a carga prevista com margem.
14. **Como acompanhas o crescimento técnico dos teus colegas?**
    *Avalia:* mentoria.
    *Boa resposta:* Revisões que ensinam, pares, delegar tarefas com dificuldade crescente, documentação, conversas regulares.
15. **Como explicas uma decisão técnica a um gestor sem formação técnica?**
    *Avalia:* comunicação.
    *Boa resposta:* Falar de risco, custo, prazo e impacto no utilizador, com uma analogia; deixar a decisão escrita (ADR).

---

## TEC-03 QA e Testes

**Carreiras:** engenheiro-de-qa. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre como desenhas casos de teste, relatas defeitos, automatizas testes e defendes a qualidade junto da equipa."

### Comuns (C)

1. **Como testarias o formulário de inscrição de uma app?**
   *Avalia:* desenho de casos de teste.
   *Boa resposta:* Casos válidos, campos vazios, limites (idade 13, 14, 30, 31), formatos errados, caracteres especiais, duplicados, rede lenta, acessibilidade, segurança (injecção). Sénior: prioriza pelo risco.
2. **O que deve ter um bom relatório de defeito?**
   *Avalia:* comunicação com os programadores.
   *Boa resposta:* Título claro, passos para reproduzir, resultado esperado e obtido, ambiente e versão, evidência (captura, vídeo, log), gravidade e prioridade.
3. **Qual é a diferença entre gravidade e prioridade?**
   *Avalia:* conceitos base.
   *Boa resposta:* Gravidade é o impacto técnico; prioridade é a urgência para o negócio. Ex.: erro ortográfico no logótipo = baixa gravidade, alta prioridade.
4. **O que testas manualmente e o que automatizas?**
   *Avalia:* estratégia.
   *Boa resposta:* Automatizar o repetitivo e crítico (regressão, login, pagamentos); manual para exploração, usabilidade e coisas que mudam muito.
5. **O programador diz "na minha máquina funciona". O que fazes?**
   *Avalia:* relação com a equipa.
   *Boa resposta:* Mostrar a evidência, comparar ambientes e dados, reproduzir juntos, sem tom de acusação; o objectivo é o produto.

### Júnior

6. **Quais são os níveis de teste (unitário, integração, sistema, aceitação)?**
   *Avalia:* fundamentos.
   *Boa resposta:* Explicar cada um com exemplo e quem costuma fazê-lo.
7. **O que é teste de regressão?**
   *Avalia:* fundamentos.
   *Boa resposta:* Verificar que o que já funcionava continua a funcionar depois de uma mudança.
8. **Explica partição de equivalência e análise de valores limite.**
   *Avalia:* técnicas de desenho.
   *Boa resposta:* Agrupar entradas que se comportam igual e testar um de cada grupo; testar nos limites e logo ao lado.
9. **O que é o ciclo de vida de um defeito?**
   *Avalia:* processo.
   *Boa resposta:* Novo, atribuído, em correcção, corrigido, verificado, fechado (ou reaberto); ferramentas como Jira.
10. **Como testas uma API sem interface?**
    *Avalia:* ferramentas.
    *Boa resposta:* Postman ou Insomnia, verificar código HTTP, corpo, cabeçalhos, erros e permissões.
11. **Que SQL usas para confirmar um teste?**
    *Avalia:* verificar dados.
    *Boa resposta:* `SELECT` com `WHERE` para confirmar que o registo foi criado ou alterado como esperado.
12. **O que é teste exploratório?**
    *Avalia:* pensamento crítico.
    *Boa resposta:* Explorar o sistema com um objectivo e tempo definidos, aprendendo e desenhando testes ao mesmo tempo, anotando o que encontra.
13. **Em que aparelhos e navegadores testarias uma app para jovens em Angola?**
    *Avalia:* conhecimento do utilizador.
    *Boa resposta:* Android de gama baixa e média, Chrome, ecrãs pequenos, rede 3G lenta, pouca memória; dados de uso para decidir.
14. **Escreveste algum teste automático? Mostra como.**
    *Avalia:* início em automação.
    *Boa resposta:* Exemplo simples (Selenium, Cypress, Playwright): abrir, preencher, clicar, verificar resultado.
15. **Encontraste um defeito grave no dia do lançamento. O que fazes?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Reportar de imediato com evidência ao responsável, explicar o impacto; a decisão de lançar é da equipa, mas com informação clara.

### Pleno

6. **Como estruturas uma suite de testes E2E que não seja frágil?**
   *Avalia:* automação sustentável.
   *Boa resposta:* Seletores por papel e texto ou `data-testid`, Page Objects, dados de teste controlados, esperas pelo estado e não por tempo fixo, testes independentes.
7. **Como lidas com testes intermitentes (flaky)?**
   *Avalia:* experiência real.
   *Boa resposta:* Isolar, ver a causa (tempo, dados partilhados, ordem), corrigir ou pôr em quarentena com dono; nunca ignorar.
8. **Como pões os testes a correr no CI?**
   *Avalia:* integração contínua.
   *Boa resposta:* Correr em cada pull request, rápidos primeiro, E2E em paralelo, relatórios e capturas nas falhas, bloquear o merge se falharem.
9. **O que é a pirâmide de testes?**
   *Avalia:* estratégia.
   *Boa resposta:* Muitos unitários, alguns de integração, poucos E2E; porque os de cima são lentos e caros de manter.
10. **Como testas desempenho e carga?**
    *Avalia:* testes não funcionais.
    *Boa resposta:* Definir o objectivo (utilizadores, tempo de resposta), ferramentas (k6, JMeter), ambiente parecido com produção, analisar gargalos.
11. **Como testas acessibilidade?**
    *Avalia:* qualidade inclusiva.
    *Boa resposta:* axe ou Lighthouse automáticos, navegar só com teclado, leitor de ecrã, contraste.
12. **Que testes de segurança básicos fazes?**
    *Avalia:* consciência de segurança.
    *Boa resposta:* Acesso a dados de outro utilizador (mudar o ID no URL), injecção, XSS, sessão após logout, OWASP Top 10 como guia.
13. **Como participas no refinamento das histórias antes do desenvolvimento?**
    *Avalia:* qualidade desde cedo.
    *Boa resposta:* Fazer perguntas sobre casos limite, escrever critérios de aceitação testáveis (Dado/Quando/Então).
14. **Como medes a qualidade de um produto?**
    *Avalia:* métricas.
    *Boa resposta:* Defeitos que escapam para produção, tempo de correcção, estabilidade dos testes, cobertura dos fluxos críticos, satisfação do utilizador.
15. **Como preparas dados de teste sem usar dados reais de pessoas?**
    *Avalia:* privacidade.
    *Boa resposta:* Fábricas e seeds, dados fictícios, anonimizar quando inevitável, nunca copiar produção sem tratamento.

### Sénior

6. **Como desenhas a estratégia de qualidade de um produto do zero?**
   *Avalia:* visão.
   *Boa resposta:* Riscos do negócio, níveis de teste e quem faz o quê, automação, ambientes, critérios de lançamento, métricas.
7. **Como convences uma equipa a dar tempo aos testes?**
   *Avalia:* influência.
   *Boa resposta:* Mostrar custo dos defeitos em produção com dados, começar pequeno onde dói mais, tornar os testes parte da Definição de Pronto.
8. **Que ferramentas de automação escolherias hoje e porquê?**
   *Avalia:* juízo técnico.
   *Boa resposta:* Depende da stack e da equipa; Playwright pela estabilidade e vários navegadores, testes ao nível da API quando possível; custo de manutenção.
9. **Como organizas o teste de uma app que tem web, Android e API?**
   *Avalia:* coordenação.
   *Boa resposta:* Contratos da API testados, testes por plataforma só para o específico, matriz de aparelhos, ambientes partilhados.
10. **Como fazes "shift-left" e "shift-right" na qualidade?**
    *Avalia:* práticas modernas.
    *Boa resposta:* Antes: revisão de requisitos, testes pelo programador; depois: monitorização, feature flags, lançamento faseado.
11. **Como lideras e fazes crescer testadores júnior?**
    *Avalia:* liderança.
    *Boa resposta:* Plano de aprendizagem, pares, revisão dos casos de teste, dar autonomia aos poucos.
12. **Um lançamento importante tem defeitos médios conhecidos. Lanças?**
    *Avalia:* gestão de risco.
    *Boa resposta:* Avaliar impacto e contorno, informar quem decide, plano de correcção, comunicar ao suporte; a qualidade não é sempre zero defeitos.
13. **Como controlas o custo de manutenção dos testes automáticos?**
    *Avalia:* sustentabilidade.
    *Boa resposta:* Apagar testes que não acrescentam, padrões comuns, revisões, medir o tempo da suite.
14. **Como lidas com auditorias ou normas (ex.: banca) na qualidade?**
    *Avalia:* contexto regulado.
    *Boa resposta:* Rastreabilidade requisito → teste → resultado, evidências guardadas, processos documentados.
15. **Conta um defeito que escapou para produção sob a tua responsabilidade.**
    *Avalia:* maturidade.
    *Boa resposta:* Caso concreto, impacto, análise da causa e o que mudou no processo.

---

## TEC-04 Análise de Dados e BI

**Carreiras:** analista-de-dados, analista-de-bi. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas de Excel, SQL e Power BI, para um caso prático com números e para explicar resultados a quem não é técnico."

### Comuns (C)

1. **Recebes uma folha de vendas com dados sujos. Por onde começas?**
   *Avalia:* limpeza de dados.
   *Boa resposta:* Perceber as colunas, procurar duplicados, vazios, formatos de data e números inconsistentes (vírgula/ponto, Kz), documentar o que corrigiu. Pleno/Sénior: automatizar (Power Query, Python) e corrigir na origem.
2. **As vendas caíram 20% este mês. Como investigas?**
   *Avalia:* raciocínio analítico.
   *Boa resposta:* Confirmar se os dados estão certos, partir por produto, loja, região e canal, comparar com o mesmo mês do ano anterior (sazonalidade), procurar eventos (falta de stock, preço, câmbio), formular hipóteses e testá-las.
3. **Como escolhes o gráfico certo?**
   *Avalia:* visualização.
   *Boa resposta:* Linha para tempo, barras para comparar categorias, evitar pizza com muitas fatias e 3D, título que diz a conclusão.
4. **Como explicas um resultado a um director que não gosta de números?**
   *Avalia:* comunicação.
   *Boa resposta:* Começar pela conclusão e pela acção recomendada, um gráfico simples, números arredondados, detalhe só se pedirem.
5. **Como garantes que os teus números estão certos?**
   *Avalia:* rigor.
   *Boa resposta:* Cruzar com outra fonte (contabilidade), totais de controlo, rever os filtros, pedir a outra pessoa para verificar.

### Júnior

6. **Explica PROCV (VLOOKUP) e porque às vezes dá #N/D.**
   *Avalia:* Excel.
   *Boa resposta:* Procura um valor na primeira coluna e devolve outra; #N/D quando não encontra (espaços, tipos diferentes); PROCX ou ÍNDICE+CORRESP como alternativas.
7. **Para que serve uma tabela dinâmica?**
   *Avalia:* Excel.
   *Boa resposta:* Resumir muitos dados por categorias (somas, contagens, médias) sem fórmulas.
8. **Escreve SQL: total de vendas por província em 2025, só províncias acima de 10 milhões de Kz.**
   *Avalia:* SQL.
   *Boa resposta:* `WHERE` para o ano, `GROUP BY` província, `SUM`, `HAVING SUM(...) > 10000000`.
9. **Qual é a diferença entre INNER JOIN e LEFT JOIN?**
   *Avalia:* SQL.
   *Boa resposta:* INNER fica só com o que existe nas duas tabelas; LEFT fica com tudo da esquerda e vazio quando não há correspondência.
10. **Qual é a diferença entre média e mediana? Qual usas para salários?**
    *Avalia:* estatística básica.
    *Boa resposta:* A média é puxada por valores extremos; para salários, a mediana representa melhor a pessoa típica.
11. **O que é um KPI? Dá exemplos para uma loja.**
    *Avalia:* visão de negócio.
    *Boa resposta:* Indicador ligado a um objectivo: vendas por dia, ticket médio, margem, rotação de stock, clientes que voltam.
12. **Já usaste Power BI ou outra ferramenta de painéis? O que fizeste?**
    *Avalia:* experiência.
    *Boa resposta:* Projecto concreto: fonte, limpeza, medidas, painel, quem usou.
13. **O que é correlação e porque não é causalidade?**
    *Avalia:* pensamento crítico.
    *Boa resposta:* Duas coisas mexem juntas; pode haver uma terceira causa ou coincidência; exemplo simples.
14. **Como organizas um ficheiro Excel para outra pessoa usar?**
    *Avalia:* boas práticas.
    *Boa resposta:* Dados em formato de tabela, uma folha de dados e outra de resumo, nomes claros, sem células fundidas nos dados, notas sobre a origem.
15. **Que dados pessoais deves proteger numa análise?**
    *Avalia:* privacidade.
    *Boa resposta:* Nomes, BI, contactos, salários, saúde; anonimizar, partilhar só agregados, acesso restrito.

### Pleno

6. **Explica a diferença entre uma coluna calculada e uma medida no Power BI (DAX).**
   *Avalia:* domínio de BI.
   *Boa resposta:* Coluna calcula linha a linha e guarda; medida calcula no contexto do filtro, na hora; preferir medidas para agregações.
7. **O que é um modelo em estrela?**
   *Avalia:* modelação analítica.
   *Boa resposta:* Tabela de factos (vendas) ligada a dimensões (data, produto, loja); simplifica e acelera os relatórios.
8. **Explica funções de janela em SQL com um exemplo.**
   *Avalia:* SQL avançado.
   *Boa resposta:* `ROW_NUMBER`, `SUM() OVER (PARTITION BY ... ORDER BY ...)`; ex.: acumulado mensal por loja ou top 3 por categoria.
9. **Como automatizas um relatório que hoje se faz à mão todas as semanas?**
   *Avalia:* eficiência.
   *Boa resposta:* Ligar à fonte, Power Query ou script, actualização agendada, validações, documentação.
10. **Como desenhas um painel para a direcção?**
    *Avalia:* desenho de painéis.
    *Boa resposta:* Perguntar que decisões tomam, poucos indicadores no topo, tendência e comparação com meta, filtros simples, testar com quem usa.
11. **Como medes o efeito de uma campanha de marketing?**
    *Avalia:* análise causal simples.
    *Boa resposta:* Comparar com um grupo sem campanha ou com o período anterior, controlar sazonalidade, testes A/B quando possível.
12. **O que fazes quando dois departamentos têm números diferentes para "vendas"?**
    *Avalia:* governança de dados.
    *Boa resposta:* Perceber as definições (com ou sem IVA, devoluções, data de factura ou de pagamento), acordar uma definição e documentá-la.
13. **Como tratas valores em falta e valores atípicos?**
    *Avalia:* rigor estatístico.
    *Boa resposta:* Perceber porque faltam, decidir entre excluir, imputar ou marcar; verificar se o atípico é erro ou caso real.
14. **Python ou Excel: quando escolhes cada um?**
    *Avalia:* ferramentas.
    *Boa resposta:* Excel para análises rápidas e partilha; Python (pandas) para volumes grandes, repetição e reprodutibilidade.
15. **Como garantes que o painel está actualizado e fiável?**
    *Avalia:* operação de BI.
    *Boa resposta:* Data da última actualização visível, alertas de falha, testes de totais, dono do relatório.

### Sénior

6. **Como montas a área de BI numa empresa que só tem Excel?**
   *Avalia:* visão.
   *Boa resposta:* Começar pelas decisões mais importantes, fontes e definições, um armazém simples, painéis piloto, formação, crescer aos poucos.
7. **Como defines e governas os indicadores da empresa?**
   *Avalia:* governança.
   *Boa resposta:* Dicionário de indicadores, dono de cada um, uma fonte da verdade, controlo de versões e acessos.
8. **Como decides quem vê o quê nos relatórios?**
   *Avalia:* segurança dos dados.
   *Boa resposta:* Segurança por linha (cada gestor vê a sua região), perfis, dados sensíveis agregados, auditoria de acessos.
9. **Como priorizas pedidos de relatórios de várias direcções?**
   *Avalia:* gestão.
   *Boa resposta:* Valor para o negócio, esforço, urgência real; transparência com uma lista de pedidos; recusar com alternativa.
10. **Como ajudas a direcção a tomar uma decisão com dados incompletos?**
    *Avalia:* juízo.
    *Boa resposta:* Dizer o que se sabe, o grau de certeza, cenários, e o que mudaria a decisão.
11. **Como fazes crescer analistas júnior?**
    *Avalia:* liderança.
    *Boa resposta:* Revisão de análises, padrões, projectos com dificuldade crescente, apresentar o trabalho deles.
12. **Como garantes qualidade de dados na origem?**
    *Avalia:* visão de sistema.
    *Boa resposta:* Validações nos sistemas que recolhem, responsáveis pela qualidade, métricas de qualidade, corrigir processos e não só os relatórios.
13. **Como escolhes uma ferramenta de BI para a empresa?**
    *Avalia:* decisão técnica e de custo.
    *Boa resposta:* Custo de licenças, competências da equipa, integração com as fontes, segurança, suporte local.
14. **Uma análise tua mostra um problema que a direcção não quer ouvir. Como agis?**
    *Avalia:* ética e coragem.
    *Boa resposta:* Confirmar os dados, apresentar com factos e respeito, propor caminhos; não esconder nem alterar resultados.
15. **Conta uma análise tua que mudou uma decisão.**
    *Avalia:* impacto.
    *Boa resposta:* Caso concreto: pergunta, método, resultado, decisão tomada e efeito medido.

---

## TEC-05 Ciência de Dados

**Carreiras:** cientista-de-dados. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas de estatística, machine learning, avaliação de modelos e para explicar como um modelo ajuda o negócio."

### Comuns (C)

1. **Como abordas um problema de previsão do início ao fim?**
   *Avalia:* método.
   *Boa resposta:* Perceber o objectivo de negócio, dados disponíveis, limpeza e exploração, linha de base simples, modelos, avaliação, colocar em uso e monitorizar.
2. **O que é overfitting e como o evitas?**
   *Avalia:* fundamentos de ML.
   *Boa resposta:* O modelo decora o treino e falha em dados novos; separar treino/validação/teste, validação cruzada, regularização, modelos mais simples, mais dados.
3. **Que métrica usas para detectar fraude, onde só 1% dos casos é fraude?**
   *Avalia:* avaliação de modelos.
   *Boa resposta:* Acerto (accuracy) engana; precisão, recall, F1, curva precision-recall; escolher o limiar pelo custo de cada erro.
4. **Como explicas um modelo a quem vai usá-lo?**
   *Avalia:* comunicação e confiança.
   *Boa resposta:* O que prevê, quão bem, quando falha, que variáveis pesam (importância, SHAP), em linguagem simples.
5. **Que riscos éticos tem um modelo que decide crédito ou acesso a bolsas?**
   *Avalia:* ética.
   *Boa resposta:* Enviesamento contra grupos (província, género), dados históricos injustos, falta de explicação; medir equidade, revisão humana, não usar variáveis sensíveis.

### Júnior

6. **Qual é a diferença entre aprendizagem supervisionada e não supervisionada?**
   *Avalia:* conceitos.
   *Boa resposta:* Com rótulos (prever preço, classificar) e sem rótulos (agrupar clientes); exemplos.
7. **Explica regressão linear e regressão logística.**
   *Avalia:* modelos base.
   *Boa resposta:* Linear prevê um número; logística prevê a probabilidade de uma classe.
8. **O que é o valor-p?**
   *Avalia:* estatística.
   *Boa resposta:* A probabilidade de ver um resultado tão extremo se não houvesse efeito; não é a probabilidade de a hipótese ser verdadeira.
9. **Com pandas, como encontras e tratas valores em falta?**
   *Avalia:* Python prático.
   *Boa resposta:* `isna().sum()`, `dropna`, `fillna`, decidir com base no motivo da falta.
10. **O que é uma matriz de confusão?**
    *Avalia:* avaliação.
    *Boa resposta:* Tabela de verdadeiros/falsos positivos e negativos; daí vêm precisão e recall.
11. **Porque separas dados de treino e de teste?**
    *Avalia:* fundamentos.
    *Boa resposta:* Para medir o desempenho em dados que o modelo nunca viu.
12. **O que é normalizar variáveis e quando é preciso?**
    *Avalia:* pré-processamento.
    *Boa resposta:* Pôr na mesma escala; necessário em modelos sensíveis à distância (k-NN, regressão regularizada, redes), não em árvores.
13. **Como transformas uma variável de texto como "província" para o modelo?**
    *Avalia:* engenharia de variáveis.
    *Boa resposta:* One-hot encoding; cuidado com muitas categorias.
14. **Fala de um projecto teu de ciência de dados.**
    *Avalia:* experiência.
    *Boa resposta:* Problema, dados, método, resultado com métrica, o que aprendeu.
15. **O que é fuga de dados (data leakage)?**
    *Avalia:* rigor.
    *Boa resposta:* Informação do futuro ou do alvo entra no treino e o modelo parece óptimo mas falha; ex.: normalizar antes de dividir.

### Pleno

6. **Random Forest ou Gradient Boosting: diferenças e quando usar?**
   *Avalia:* modelos de árvore.
   *Boa resposta:* RF: árvores em paralelo, robusto; boosting: árvores em sequência que corrigem erros, normalmente mais preciso, mais ajuste necessário.
7. **Como afinas hiperparâmetros sem enganar a avaliação?**
   *Avalia:* método.
   *Boa resposta:* Validação cruzada, busca aleatória ou bayesiana, conjunto de teste tocado uma só vez.
8. **Como desenhas um teste A/B?**
   *Avalia:* experimentação.
   *Boa resposta:* Hipótese, métrica principal, tamanho da amostra, aleatorização, duração, não espreitar a meio, análise.
9. **Como previsões de procura mensal com sazonalidade?**
   *Avalia:* séries temporais.
   *Boa resposta:* Validação temporal (sem misturar o futuro), modelos de base (sazonal ingénuo), ARIMA, Prophet ou boosting com variáveis de calendário e feriados.
10. **Como colocas um modelo em produção?**
    *Avalia:* MLOps básico.
    *Boa resposta:* Empacotar o pré-processamento com o modelo, API ou execução em lotes, versões, monitorizar desempenho e desvio dos dados.
11. **O desempenho do modelo caiu em produção. Porquê e o que fazes?**
    *Avalia:* operação.
    *Boa resposta:* Desvio dos dados ou do comportamento (data/concept drift), problemas na fonte; comparar distribuições, retreinar, alertas.
12. **Como trabalhas com classes desequilibradas?**
    *Avalia:* técnica.
    *Boa resposta:* Pesos de classe, reamostragem, métricas adequadas, ajustar o limiar.
13. **O que é validação cruzada e quando não a podes usar normalmente?**
    *Avalia:* rigor.
    *Boa resposta:* Dividir em k partes; em séries temporais e dados agrupados (o mesmo cliente) é preciso validação específica.
14. **Como explicas a previsão de um caso individual?**
    *Avalia:* interpretabilidade.
    *Boa resposta:* SHAP ou LIME, mostrar as variáveis que mais pesaram para aquele caso.
15. **Como trabalhas com os engenheiros que vão manter o teu modelo?**
    *Avalia:* colaboração.
    *Boa resposta:* Código limpo e testado, requisitos claros, documentação do modelo, acordos sobre monitorização.

### Sénior

6. **Como decides se um problema precisa mesmo de machine learning?**
   *Avalia:* juízo.
   *Boa resposta:* Se regras simples resolvem, usar regras; ML quando há padrões complexos, dados suficientes e o erro é aceitável; custo de manter.
7. **Como medes o valor de negócio de um modelo?**
   *Avalia:* impacto.
   *Boa resposta:* Traduzir em Kz (fraude evitada, stock poupado), comparar com a situação sem modelo, experiência controlada.
8. **Como montas uma plataforma de dados e modelos para uma equipa pequena?**
   *Avalia:* arquitectura.
   *Boa resposta:* O mínimo: dados versionados, registo de experiências e modelos, pipelines reprodutíveis, monitorização; evitar complexidade antes de precisar.
9. **Como lidas com modelos de linguagem (LLM) num produto?**
   *Avalia:* actualidade e prudência.
   *Boa resposta:* Casos onde ajudam, avaliação com exemplos reais, guardas contra respostas erradas, custo, privacidade (não enviar dados pessoais sem base legal), revisão humana onde importa.
10. **Como garantes reprodutibilidade das análises?**
    *Avalia:* rigor de equipa.
    *Boa resposta:* Código em Git, ambientes fixos, sementes aleatórias, dados versionados, notebooks transformados em pipelines.
11. **Como priorizas a lista de projectos de dados?**
    *Avalia:* gestão.
    *Boa resposta:* Valor, viabilidade (dados existem?), risco, alinhamento com a estratégia; provas de conceito curtas.
12. **Como garantes conformidade com a lei de protecção de dados?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Base legal, minimização, anonimização, acessos, retenção, avaliação de impacto em dados sensíveis.
13. **Como fazes crescer cientistas júnior?**
    *Avalia:* liderança.
    *Boa resposta:* Revisão de métodos, leitura em grupo, pares, autonomia gradual, apresentar trabalho.
14. **Um gestor quer que o modelo "prove" uma conclusão já decidida. O que fazes?**
    *Avalia:* integridade.
    *Boa resposta:* Mostrar o que os dados dizem, com clareza e respeito; não manipular; propor como testar a hipótese.
15. **Conta um modelo teu que falhou em produção.**
    *Avalia:* maturidade.
    *Boa resposta:* Causa, impacto, correcção, mudanças no processo.

---

## TEC-06 Engenharia de Dados e Bases de Dados

**Carreiras:** engenheiro-de-dados, administrador-de-base-de-dados. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas de SQL, desempenho de bases de dados, cópias de segurança e pipelines que levam dados de um sistema para outro."

### Comuns (C)

1. **Uma consulta está lenta. Como a optimizas?**
   *Avalia:* desempenho.
   *Boa resposta:* Plano de execução (`EXPLAIN`), índices certos, evitar `SELECT *` e funções em colunas filtradas, reescrever joins, estatísticas actualizadas. Sénior: desenho do esquema e particionamento.
2. **Como garantes que nunca perdes dados?**
   *Avalia:* responsabilidade.
   *Boa resposta:* Cópias automáticas fora do servidor, logs de transacções para recuperar até ao minuto, testes de restauro, réplicas; RPO/RTO.
3. **Qual é a diferença entre OLTP e OLAP?**
   *Avalia:* conceitos.
   *Boa resposta:* OLTP: muitas transacções pequenas (sistema de vendas); OLAP: análises sobre grandes volumes (armazém de dados); esquemas diferentes.
4. **Como controlas quem acede a que dados?**
   *Avalia:* segurança.
   *Boa resposta:* Menor privilégio, contas por aplicação, papéis, sem acesso directo de pessoas a produção sem registo, encriptação, auditoria.
5. **O que é normalização e quando desnormalizas?**
   *Avalia:* modelação.
   *Boa resposta:* Evitar repetição e incoerência (formas normais); desnormalizar para leitura rápida em relatórios, com consciência do custo.

### Júnior

6. **Qual é a diferença entre DELETE, TRUNCATE e DROP?**
   *Avalia:* SQL base.
   *Boa resposta:* DELETE apaga linhas (com WHERE, registado); TRUNCATE esvazia a tabela; DROP apaga a tabela.
7. **O que são as propriedades ACID?**
   *Avalia:* fundamentos.
   *Boa resposta:* Atomicidade, Consistência, Isolamento, Durabilidade, com exemplo simples.
8. **O que é uma chave primária e porque deve ser estável?**
   *Avalia:* modelação.
   *Boa resposta:* Identifica cada linha de forma única; se mudar, quebra as referências.
9. **Como fazes uma cópia de segurança em MySQL ou PostgreSQL?**
   *Avalia:* prática.
   *Boa resposta:* `mysqldump` ou `pg_dump`, agendado, comprimido, guardado fora do servidor, e testar o restauro.
10. **O que é ETL?**
    *Avalia:* conceitos de pipelines.
    *Boa resposta:* Extrair, Transformar, Carregar; exemplo: vendas diárias de um sistema para um armazém de dados.
11. **O que é uma view e um stored procedure?**
    *Avalia:* objectos da base de dados.
    *Boa resposta:* View: consulta guardada vista como tabela; procedure: código guardado na base de dados; prós e contras.
12. **Que tipo de coluna usas para dinheiro e para datas?**
    *Avalia:* cuidado com tipos.
    *Boa resposta:* DECIMAL (nunca FLOAT) para dinheiro; DATE/DATETIME com fuso definido; utf8mb4 para texto com acentos e emojis.
13. **Já usaste Python para mover ou tratar dados?**
    *Avalia:* programação.
    *Boa resposta:* Exemplo com pandas ou um script que lê de uma fonte e grava noutra.
14. **Como verificas se um carregamento de dados correu bem?**
    *Avalia:* qualidade de dados.
    *Boa resposta:* Contar linhas, somas de controlo, verificar nulos e duplicados, comparar com a origem.
15. **O que fazes antes de correr um comando que altera dados em produção?**
    *Avalia:* prudência.
    *Boa resposta:* Cópia de segurança, testar em staging, `SELECT` com o mesmo `WHERE` primeiro, transacção, outra pessoa a rever.

### Pleno

6. **Explica os níveis de isolamento e um problema que cada um evita.**
   *Avalia:* concorrência.
   *Boa resposta:* Read uncommitted, read committed, repeatable read, serializable; leituras sujas, não repetíveis, fantasmas.
7. **Como desenhas um pipeline incremental em vez de recarregar tudo?**
   *Avalia:* eficiência.
   *Boa resposta:* Marca de última alteração ou CDC, chaves para upsert, idempotência, reprocessar uma janela.
8. **Como orquestras pipelines com dependências?**
   *Avalia:* ferramentas.
   *Boa resposta:* Airflow, Dagster ou o agendador disponível; tarefas idempotentes, tentativas, alertas, histórico.
9. **Como configuras replicação e para quê?**
   *Avalia:* alta disponibilidade.
   *Boa resposta:* Primária e réplicas para leitura e recuperação; atraso da réplica, promoção em falha.
10. **Como monitorizas a saúde de uma base de dados?**
    *Avalia:* operação.
    *Boa resposta:* Espaço, ligações, consultas lentas, bloqueios, atraso de réplica, alertas.
11. **Como resolves um deadlock?**
    *Avalia:* concorrência.
    *Boa resposta:* Ler o registo do deadlock, aceder às tabelas sempre pela mesma ordem, transacções curtas, índices que reduzem bloqueios, repetir a transacção na aplicação.
12. **Data lake, data warehouse: diferenças?**
    *Avalia:* arquitectura de dados.
    *Boa resposta:* Lake guarda dados brutos de todos os formatos; warehouse dados estruturados e modelados para análise; lakehouse junta os dois.
13. **Como tratas dados pessoais num pipeline?**
    *Avalia:* privacidade.
    *Boa resposta:* Mascarar ou pseudonimizar cedo, acessos mínimos, retenção, registos de quem acedeu.
14. **Como fazes a migração de uma base de dados para outro servidor com pouca paragem?**
    *Avalia:* prática.
    *Boa resposta:* Réplica a sincronizar, janela curta de troca, verificação, plano de retorno.
15. **Como testas código de dados (SQL, transformações)?**
    *Avalia:* qualidade.
    *Boa resposta:* Testes com dados pequenos conhecidos, testes de qualidade (dbt tests, Great Expectations), revisão de código, CI.

### Sénior

6. **Desenha a arquitectura de dados de uma empresa com vários sistemas desligados.**
   *Avalia:* visão.
   *Boa resposta:* Mapear fontes, ingestão, camada bruta/limpa/de negócio, armazém, catálogo, segurança; começar pelo caso de maior valor.
7. **Como escolhes entre nuvem e servidores próprios em Angola?**
   *Avalia:* contexto local.
   *Boa resposta:* Latência, custo em divisas, lei sobre localização de dados, competências, energia e conectividade locais; soluções híbridas.
8. **Como desenhas a recuperação de desastre?**
   *Avalia:* continuidade.
   *Boa resposta:* RPO/RTO por sistema, cópias noutro local, réplicas, procedimentos escritos e testados.
9. **Como fazes particionamento e sharding, e quando?**
   *Avalia:* escala.
   *Boa resposta:* Particionar por data ou chave quando a tabela é enorme; sharding quando um servidor não chega; complexidade que traz.
10. **Como montas governança e catálogo de dados?**
    *Avalia:* organização.
    *Boa resposta:* Donos dos dados, dicionário, linhagem, classificação de sensibilidade, políticas de acesso.
11. **Como controlas o custo de uma plataforma de dados?**
    *Avalia:* gestão.
    *Boa resposta:* Medir uso, arquivar dados frios, optimizar consultas caras, reservar capacidade, limites.
12. **Como planeias a actualização de versão de uma base de dados crítica?**
    *Avalia:* operação de risco.
    *Boa resposta:* Testes de compatibilidade, ensaio em cópia, janela acordada, cópia antes, plano de retorno.
13. **Como formas a equipa e defines padrões?**
    *Avalia:* liderança.
    *Boa resposta:* Guias de modelação e nomes, revisões, documentação, formação, rotação de tarefas de suporte.
14. **Como respondes a uma fuga de dados?**
    *Avalia:* incidente.
    *Boa resposta:* Conter, avaliar o que saiu, preservar provas, informar a direcção e a autoridade e os afectados conforme a lei, corrigir a causa.
15. **Conta uma decisão de arquitectura de dados que voltarias a tomar e uma que não.**
    *Avalia:* maturidade.
    *Boa resposta:* Dois casos reais com o contexto, resultado e aprendizagem.

---

## TEC-07 Sistemas e Redes

**Carreiras:** administrador-de-sistemas, administrador-de-redes. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre redes (IP, DNS, VLAN), servidores Windows e Linux, cópias de segurança e o que fazes quando a rede cai."

### Comuns (C)

1. **Ninguém no escritório tem Internet. Como investigas?**
   *Avalia:* diagnóstico por camadas.
   *Boa resposta:* Físico (cabos, luzes, energia, router), IP (`ipconfig`, gateway), `ping` ao gateway e a um IP externo, DNS (`nslookup`), operadora. Sénior: monitorização que avisa antes dos utilizadores, ligação de reserva.
2. **Como fazes as cópias de segurança dos servidores da empresa?**
   *Avalia:* protecção de dados.
   *Boa resposta:* Regra 3-2-1 (3 cópias, 2 meios, 1 fora do local), automáticas, encriptadas, testar o restauro. Pleno/Sénior: protecção contra ransomware (cópia imutável ou desligada).
3. **Como proteges a empresa contra cortes de energia?**
   *Avalia:* realidade local.
   *Boa resposta:* UPS com autonomia calculada, gerador, desligar servidores por ordem quando a bateria acaba, alertas, testes periódicos.
4. **Como dás acessos a um funcionário novo e os tiras quando sai?**
   *Avalia:* gestão de identidades.
   *Boa resposta:* Pedido aprovado, contas por papel (Active Directory, grupos), menor privilégio; à saída, desactivar no mesmo dia, recolher o equipamento, mudar senhas partilhadas.
5. **Como documentas a infraestrutura?**
   *Avalia:* organização.
   *Boa resposta:* Mapa da rede, inventário, endereços IP, senhas num cofre, procedimentos; actualizado a cada mudança.

### Júnior

6. **Qual é a diferença entre um switch e um router?**
   *Avalia:* fundamentos de redes.
   *Boa resposta:* O switch liga aparelhos na mesma rede (MAC); o router liga redes diferentes (IP).
7. **O que são DHCP e DNS?**
   *Avalia:* serviços de rede.
   *Boa resposta:* DHCP dá endereços IP automaticamente; DNS traduz nomes em IPs.
8. **Explica um endereço como 192.168.1.10/24.**
   *Avalia:* endereçamento IP.
   *Boa resposta:* IP privado, máscara 255.255.255.0, rede 192.168.1.0, 254 endereços úteis.
9. **Qual é a diferença entre TCP e UDP?**
   *Avalia:* protocolos.
   *Boa resposta:* TCP com ligação e garantia de entrega (web, email); UDP sem garantia e mais rápido (voz, vídeo, DNS).
10. **Que comandos Linux usas para ver disco, memória e processos?**
    *Avalia:* Linux prático.
    *Boa resposta:* `df -h`, `free -h`, `top`/`htop`, `ps`, `journalctl`, `systemctl status`.
11. **O que é o Active Directory?**
    *Avalia:* Windows Server.
    *Boa resposta:* O serviço de directório da Microsoft: utilizadores, computadores, grupos e políticas num só lugar.
12. **Como crimpas um cabo de rede e como o testas?**
    *Avalia:* trabalho prático.
    *Boa resposta:* Norma T568A/B, ordem das cores, testador de cabos; limite de 100 m.
13. **O que é uma VPN?**
    *Avalia:* acesso remoto.
    *Boa resposta:* Túnel encriptado para aceder à rede da empresa a partir de fora, em segurança.
14. **Um utilizador diz que o computador está lento. O que verificas?**
    *Avalia:* método.
    *Boa resposta:* Disco cheio, processos, memória, vírus, actualizações, disco a falhar; resolver e explicar ao utilizador.
15. **Que certificações conheces ou estás a fazer?**
    *Avalia:* plano de aprendizagem.
    *Boa resposta:* CCNA, CompTIA Network+, Microsoft, LPI; o que já estudou e a data prevista.

### Pleno

6. **O que são VLAN e porque se usam?**
   *Avalia:* segmentação.
   *Boa resposta:* Dividir uma rede física em várias lógicas (visitantes, funcionários, câmaras) por segurança e organização; trunk e routing entre VLAN.
7. **Como montas o Wi-Fi de um escritório que recebe visitantes?**
   *Avalia:* desenho de rede.
   *Boa resposta:* Rede de visitantes isolada, WPA2/WPA3 Enterprise para funcionários, pontos de acesso planeados, limites de banda.
8. **Como automatizas tarefas repetidas nos servidores?**
   *Avalia:* scripting.
   *Boa resposta:* PowerShell, Bash, Ansible; exemplo concreto (criar utilizadores, limpar logs).
9. **Como fazes actualizações de segurança sem parar o negócio?**
   *Avalia:* gestão de patches.
   *Boa resposta:* Inventário, testar num grupo piloto, janela de manutenção, cópia antes, plano de retorno.
10. **Como funciona uma firewall e que regras aplicas por defeito?**
    *Avalia:* segurança de rede.
    *Boa resposta:* Filtra tráfego por regras; negar tudo e abrir só o necessário, registos, revisão periódica.
11. **Como montas a monitorização dos servidores e da rede?**
    *Avalia:* operação.
    *Boa resposta:* Zabbix, PRTG ou similar; CPU, disco, serviços, largura de banda; alertas para o telemóvel.
12. **O que é virtualização e que vantagens tem?**
    *Avalia:* infraestrutura moderna.
    *Boa resposta:* Vários servidores virtuais numa máquina (Hyper-V, VMware, Proxmox); melhor uso do hardware, cópias e recuperação mais fáceis.
13. **Como ligas duas filiais (Luanda e Benguela) de forma segura?**
    *Avalia:* redes remotas.
    *Boa resposta:* VPN site-to-site ou MPLS da operadora, redundância, endereçamento sem sobreposição.
14. **Como reages a ransomware num computador da empresa?**
    *Avalia:* resposta a incidentes.
    *Boa resposta:* Desligar da rede, não pagar, avisar o responsável, ver até onde chegou, restaurar de cópias limpas, corrigir a causa.
15. **Como priorizas vários pedidos ao mesmo tempo?**
    *Avalia:* gestão do trabalho.
    *Boa resposta:* Impacto e urgência, sistema de tickets, comunicar prazos.

### Sénior

6. **Desenha a rede e os servidores de uma empresa com 300 funcionários e 3 filiais.**
   *Avalia:* arquitectura.
   *Boa resposta:* Núcleo redundante, VLAN, firewall, ligações entre filiais, servidores virtualizados, cópias, identidade centralizada, monitorização; justificar os custos.
7. **Nuvem, servidores locais ou híbrido?**
   *Avalia:* decisão estratégica.
   *Boa resposta:* Custo em divisas, qualidade da Internet, lei sobre os dados, competências; email e colaboração na nuvem, sistemas críticos conforme o caso.
8. **Como desenhas um plano de continuidade de negócio para a TI?**
   *Avalia:* resiliência.
   *Boa resposta:* Sistemas críticos, RPO/RTO, local de recuperação, procedimentos, testes anuais.
9. **Como reduzes a superfície de ataque da infraestrutura?**
   *Avalia:* segurança.
   *Boa resposta:* Segmentação, MFA, contas privilegiadas separadas, endurecimento, actualizações, EDR, registos centralizados.
10. **Como geres contratos com operadoras e fornecedores?**
    *Avalia:* gestão.
    *Boa resposta:* SLA claros, penalidades, redundância com operadoras diferentes, revisão do desempenho.
11. **Como planeias o orçamento de infraestrutura do ano?**
    *Avalia:* visão financeira.
    *Boa resposta:* Ciclo de vida dos equipamentos, licenças, crescimento, riscos, prioridades acordadas com a direcção.
12. **Como garantes o cumprimento de normas (ISO 27001, regras do BNA na banca)?**
    *Avalia:* conformidade.
    *Boa resposta:* Políticas, controlos, evidências, auditorias internas, melhoria contínua.
13. **Como organizas a equipa e os turnos de suporte?**
    *Avalia:* liderança.
    *Boa resposta:* Papéis claros, escalas, documentação, formação cruzada, não depender de uma só pessoa.
14. **Como migras o email de 300 pessoas para outra plataforma?**
    *Avalia:* gestão de projecto técnico.
    *Boa resposta:* Plano, piloto, comunicação, migração por fases, apoio no dia, plano de retorno.
15. **Conta a pior falha que geriste e o que mudaste depois.**
    *Avalia:* maturidade.
    *Boa resposta:* Caso real, decisões tomadas, causa raiz, melhorias.

---

## TEC-08 DevOps e Cloud

**Carreiras:** engenheiro-devops. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre Linux, CI/CD, containers, cloud, monitorização e como pões código em produção sem medo."

### Comuns (C)

1. **Descreve um pipeline de CI/CD que já montaste ou montarias.**
   *Avalia:* automação da entrega.
   *Boa resposta:* Em cada push: instalar, lint, testes, build; artefacto com versão; deploy para staging, depois produção com aprovação. Pleno/Sénior: deploy sem paragem, rollback automático, segredos protegidos.
2. **O site caiu às 3h da manhã. O que fazes?**
   *Avalia:* resposta a incidentes.
   *Boa resposta:* Ver alertas e logs, o último deploy, os recursos do servidor; restaurar o serviço primeiro (reverter, reiniciar), comunicar, investigar depois, post-mortem.
3. **Como guardas segredos (senhas, chaves de API)?**
   *Avalia:* segurança.
   *Boa resposta:* Nunca no Git; variáveis de ambiente, segredos do CI, cofre (Vault, Secrets Manager); rodar chaves; scanners de segredos.
4. **O que é Infraestrutura como Código e porquê?**
   *Avalia:* práticas DevOps.
   *Boa resposta:* Descrever servidores e redes em ficheiros (Terraform, Ansible): repetível, revisto, versionado; acaba com servidores que ninguém sabe como foram montados.
5. **Como sabes que um sistema está saudável?**
   *Avalia:* observabilidade.
   *Boa resposta:* Métricas (latência, erros, tráfego, saturação), logs centralizados, health checks, alertas com acção clara. Sénior: SLO e orçamento de erros.

### Júnior

6. **O que é um container e qual é a diferença para uma máquina virtual?**
   *Avalia:* fundamentos.
   *Boa resposta:* O container partilha o kernel e empacota a aplicação com as dependências; a VM tem um sistema operativo completo; o container é mais leve.
7. **Escreve um Dockerfile simples para uma aplicação web.**
   *Avalia:* Docker na prática.
   *Boa resposta:* Imagem base, copiar primeiro as dependências (cache), instalar, copiar o código, utilizador não-root, `EXPOSE`, `CMD`.
8. **Que comandos Linux usas para ver logs e processos?**
   *Avalia:* Linux.
   *Boa resposta:* `tail -f`, `journalctl -u`, `ps aux`, `top`, `ss -tulpn`, `df -h`, `grep`.
9. **O que é SSH e como entras num servidor de forma segura?**
   *Avalia:* acesso remoto.
   *Boa resposta:* Chaves em vez de senhas, login de root desactivado, firewall, `~/.ssh/config`.
10. **Como usas o Git para preparar um deploy (ramos, tags)?**
    *Avalia:* controlo de versões.
    *Boa resposta:* Ramos curtos, pull requests, main sempre pronta a implantar, tags de versão.
11. **O que é um load balancer?**
    *Avalia:* conceitos de cloud.
    *Boa resposta:* Distribui pedidos por vários servidores com health checks; permite escalar e manter o serviço.
12. **O que são DNS e um certificado TLS? Como se renova um certificado?**
    *Avalia:* web em produção.
    *Boa resposta:* Nome → IP; TLS encripta (HTTPS); Let's Encrypt com renovação automática (certbot) e alerta antes de expirar.
13. **Que serviços de cloud conheces (AWS, Azure, GCP)?**
    *Avalia:* panorama.
    *Boa resposta:* Computação (EC2), armazenamento (S3), base de dados gerida (RDS), IAM; um projecto ou laboratório feito.
14. **Escreve um script Bash que apaga logs com mais de 7 dias.**
    *Avalia:* scripting.
    *Boa resposta:* `find /var/log/app -name "*.log" -mtime +7 -delete`, testar primeiro sem `-delete`, agendar com cron.
15. **O que fazes antes de mexer num servidor de produção?**
    *Avalia:* prudência.
    *Boa resposta:* Plano escrito, cópia ou snapshot, janela combinada, saber como voltar atrás, avisar a equipa.

### Pleno

6. **Explica Kubernetes: pod, deployment, service, ingress.**
   *Avalia:* orquestração.
   *Boa resposta:* Pod: um ou mais containers; deployment: réplicas e actualizações; service: endereço estável; ingress: entrada HTTP.
7. **Como fazes um deploy sem tempo de paragem?**
   *Avalia:* estratégias de deploy.
   *Boa resposta:* Rolling, blue-green ou canary; migrações compatíveis com as duas versões; health checks; rollback rápido.
8. **Como usas Terraform em equipa sem estragar o estado?**
   *Avalia:* IaC na prática.
   *Boa resposta:* Estado remoto com bloqueio, `plan` revisto no pull request, módulos, ambientes separados.
9. **Como reduzes a conta da cloud?**
   *Avalia:* FinOps.
   *Boa resposta:* Desligar o que não se usa, dimensionar bem, instâncias reservadas ou spot, armazenamento por camadas, etiquetas por equipa.
10. **Como montas logs centralizados?**
    *Avalia:* observabilidade.
    *Boa resposta:* Recolher (Fluent Bit, Promtail), guardar (Loki, ELK, CloudWatch), retenção definida, sem dados pessoais, pesquisa e alertas.
11. **Como proteges a cadeia de fornecimento do software (dependências, imagens)?**
    *Avalia:* DevSecOps.
    *Boa resposta:* Versões fixas, análise de vulnerabilidades (Trivy, Dependabot), imagens mínimas, assinaturas, revisão das dependências novas.
12. **Como fazes deploy num alojamento partilhado sem Docker nem processos permanentes?**
    *Avalia:* adaptação a restrições reais.
    *Boa resposta:* Build no CI, enviar o artefacto (rsync/SFTP), pasta de versões com link simbólico para trocar, cron para as filas, migrações controladas.
13. **Como defines alertas que não acordam ninguém por nada?**
    *Avalia:* qualidade dos alertas.
    *Boa resposta:* Alertar sobre sintomas para o utilizador, limiares com histórico, cada alerta com acção e dono, rever os falsos alarmes.
14. **Como geres configurações diferentes por ambiente?**
    *Avalia:* organização.
    *Boa resposta:* A mesma imagem em todos, configuração por variáveis, segredos separados, staging parecido com produção.
15. **Como escreves um post-mortem?**
    *Avalia:* cultura.
    *Boa resposta:* Linha do tempo, impacto, causa raiz, o que correu bem e mal, acções com dono; sem culpar pessoas.

### Sénior

6. **Desenha a plataforma de deploy para 10 equipas de produto.**
   *Avalia:* engenharia de plataforma.
   *Boa resposta:* Modelos de pipeline reutilizáveis, ambientes self-service, segurança por defeito, observabilidade comum, documentação; equilíbrio entre liberdade e padrões.
7. **Como defines SLO e orçamento de erros?**
   *Avalia:* fiabilidade (SRE).
   *Boa resposta:* Indicadores do ponto de vista do utilizador, objectivo realista (ex.: 99,5%), um orçamento que decide entre lançar e estabilizar.
8. **Como desenhas a recuperação de desastre na cloud?**
   *Avalia:* resiliência.
   *Boa resposta:* Várias zonas ou regiões, cópias noutra região, infraestrutura recriável por código, testes de recuperação.
9. **Como escolhes entre um serviço gerido pelo fornecedor e um gerido por nós?**
   *Avalia:* trade-offs.
   *Boa resposta:* Custo total (incluindo pessoas), dependência do fornecedor, competências, conformidade.
10. **Como pões a segurança em toda a plataforma?**
    *Avalia:* visão de segurança.
    *Boa resposta:* Menor privilégio (IAM), redes privadas, encriptação, registos de auditoria, scanners no CI, políticas como código.
11. **Como levas uma empresa tradicional a adoptar DevOps?**
    *Avalia:* mudança de cultura.
    *Boa resposta:* Começar com uma equipa piloto, ganhos visíveis (deploys mais rápidos e seguros), formação, métricas DORA.
12. **Que métricas usas para medir a entrega de software?**
    *Avalia:* gestão por dados.
    *Boa resposta:* DORA: frequência de deploy, tempo até produção, taxa de falhas, tempo de recuperação.
13. **Como planeias a capacidade para um pico (ex.: inscrições no ensino superior)?**
    *Avalia:* planeamento.
    *Boa resposta:* Dados de anos anteriores, testes de carga, autoescala, cache, filas, ensaio antes do dia, equipa de prevenção.
14. **Como fazes crescer engenheiros júnior em DevOps?**
    *Avalia:* liderança.
    *Boa resposta:* Tarefas com risco controlado, pares em incidentes, documentação, rotação de prevenção acompanhada.
15. **Conta o maior incidente que lideraste.**
    *Avalia:* maturidade.
    *Boa resposta:* Impacto, decisões em tempo real, comunicação, causa raiz, mudanças permanentes.

---

## TEC-09 Suporte e Hardware

**Carreiras:** tecnico-de-suporte, tecnico-de-hardware. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre resolver avarias de computadores e impressoras, Windows e redes simples, e sobretudo sobre como atendes um utilizador nervoso."

### Comuns (C)

1. **Um director furioso diz que o portátil não liga, antes de uma reunião. O que fazes?**
   *Avalia:* atendimento sob pressão.
   *Boa resposta:* Manter a calma, ouvir, solução rápida para a reunião (portátil de reserva), diagnosticar depois; dizer o que está a fazer.
2. **Como diagnosticas um computador que não liga?**
   *Avalia:* método.
   *Boa resposta:* Tomada e carregador, bateria, fonte, LEDs e bips, RAM (tirar e voltar a pôr), testar peça a peça. Pleno/Sénior: registar a avaria para ver padrões.
3. **Como explicas uma solução a alguém que não percebe nada de informática?**
   *Avalia:* comunicação.
   *Boa resposta:* Linguagem simples, sem jargão, passos curtos, confirmar que percebeu, deixar instruções escritas.
4. **Para que serve um sistema de tickets e como o usas?**
   *Avalia:* organização.
   *Boa resposta:* Registar, priorizar, acompanhar e medir pedidos; descrever bem o problema e a solução para a próxima vez.
5. **Que cuidados tens com os dados do utilizador quando reparas o computador?**
   *Avalia:* ética e privacidade.
   *Boa resposta:* Não abrir ficheiros pessoais, pedir autorização, cópia antes de formatar, apagar com segurança os discos que saem.

### Júnior

6. **Quais são os componentes principais de um computador?**
   *Avalia:* fundamentos.
   *Boa resposta:* Processador, RAM, disco (HDD/SSD), placa-mãe, fonte, placa gráfica; a função de cada um.
7. **Como instalas o Windows e deixas o computador pronto para um funcionário?**
   *Avalia:* prática.
   *Boa resposta:* Pen de instalação, drivers, actualizações, antivírus, programas da empresa, juntar ao domínio, conta do utilizador.
8. **A impressora de rede não imprime. O que verificas?**
   *Avalia:* problemas comuns.
   *Boa resposta:* Ligada, papel e tinta, fila de impressão, IP da impressora, driver, reiniciar o spooler.
9. **Como removes um vírus?**
   *Avalia:* segurança básica.
   *Boa resposta:* Desligar da rede, antivírus actualizado em modo seguro, ferramentas de remoção, mudar senhas; nos casos graves, reinstalar.
10. **Qual é a diferença entre HDD e SSD? Vale a pena trocar?**
    *Avalia:* hardware.
    *Boa resposta:* O SSD não tem peças móveis e é muito mais rápido; trocar dá vida nova a computadores antigos.
11. **Como configuras o email da empresa no telemóvel de um utilizador?**
    *Avalia:* tarefas do dia a dia.
    *Boa resposta:* App (Outlook, Gmail), conta da empresa, MFA, regras de segurança do telemóvel.
12. **O que é uma descarga electrostática e como te proteges?**
    *Avalia:* cuidados de bancada.
    *Boa resposta:* Electricidade estática que estraga peças; pulseira antiestática, tocar em metal ligado à terra, tapete.
13. **Como ligas um computador à rede e verificas se tem Internet?**
    *Avalia:* redes básicas.
    *Boa resposta:* Cabo ou Wi-Fi, `ipconfig`, `ping` ao gateway e a um site.
14. **Como lidas com dez pedidos ao mesmo tempo?**
    *Avalia:* prioridades.
    *Boa resposta:* Impacto (quantas pessoas, se pára o trabalho) e urgência; avisar quem espera.
15. **Já reparaste computadores ou telemóveis por conta própria? Conta.**
    *Avalia:* experiência prática.
    *Boa resposta:* Casos concretos, o que aprendeu, como ganhou a confiança dos clientes.

### Pleno

6. **Como fazes suporte remoto de forma segura?**
   *Avalia:* ferramentas e segurança.
   *Boa resposta:* Ferramenta aprovada pela empresa, autorização do utilizador em cada sessão, nunca pedir senhas, registar a sessão.
7. **Como geres o inventário de equipamentos?**
   *Avalia:* organização.
   *Boa resposta:* Etiqueta em cada equipamento, ferramenta de inventário, quem tem o quê, garantias, ciclo de vida.
8. **Como escreves artigos para a base de conhecimento?**
   *Avalia:* reduzir pedidos repetidos.
   *Boa resposta:* Problemas frequentes, passos com imagens, linguagem simples, manter actualizado.
9. **Como geres contas no Active Directory ou no Microsoft 365?**
   *Avalia:* administração.
   *Boa resposta:* Criar, repor senha, grupos, licenças, MFA, desactivar à saída.
10. **Como preparas 50 computadores iguais depressa?**
    *Avalia:* eficiência.
    *Boa resposta:* Imagem padrão (clonagem), Intune ou outra ferramenta de implantação, scripts.
11. **Como diagnosticas uma placa-mãe avariada?**
    *Avalia:* hardware avançado.
    *Boa resposta:* Excluir as outras peças, inspecção visual (condensadores), multímetro, placa de diagnóstico, ver se compensa reparar.
12. **Quando passas um problema ao nível seguinte?**
    *Avalia:* juízo.
    *Boa resposta:* Quando passa do tempo ou das permissões, com tudo o que já tentou documentado.
13. **Como medes a qualidade do suporte?**
    *Avalia:* métricas.
    *Boa resposta:* Tempo de primeira resposta e de resolução, resolvido à primeira, satisfação.
14. **Como lidas com os fornecedores nas garantias?**
    *Avalia:* gestão externa.
    *Boa resposta:* Registar números de série e garantias, abrir o pedido com os dados completos, acompanhar os prazos.
15. **Como formas os utilizadores para evitar problemas (phishing, senhas)?**
    *Avalia:* prevenção.
    *Boa resposta:* Sessões curtas, exemplos reais, simulações, lembretes.

### Sénior

6. **Como organizas um serviço de suporte para 500 utilizadores?**
   *Avalia:* desenho do serviço.
   *Boa resposta:* Níveis (N1, N2, N3), ferramenta de tickets, SLA, base de conhecimento, escalas, métricas.
7. **O que é ITIL e que práticas aplicas?**
   *Avalia:* boas práticas.
   *Boa resposta:* Gestão de incidentes, problemas e mudanças, catálogo de serviços; adaptado ao tamanho da empresa.
8. **Como planeias a renovação do parque informático?**
   *Avalia:* planeamento.
   *Boa resposta:* Idade e estado, custo de manter contra trocar, orçamento, fases, reaproveitar ou doar com os discos apagados.
9. **Como defines SLA com os departamentos?**
   *Avalia:* gestão de expectativas.
   *Boa resposta:* Por prioridade, realistas, medidos e revistos.
10. **Como reduzes os pedidos que chegam ao suporte?**
    *Avalia:* melhoria contínua.
    *Boa resposta:* Analisar as causas frequentes, self-service, automação, formação, gestão de problemas.
11. **Como geres a equipa de técnicos e o desempenho deles?**
    *Avalia:* liderança.
    *Boa resposta:* Objectivos claros, acompanhamento, formação, reconhecimento, distribuição justa do trabalho.
12. **Como escolhes fornecedores de hardware?**
    *Avalia:* compras técnicas.
    *Boa resposta:* Custo total, garantia e assistência em Angola, peças disponíveis, padronização.
13. **O que fazes com os equipamentos em fim de vida?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Apagar os dados com segurança, registar, reciclagem certificada ou doação.
14. **Há um problema recorrente que nenhum técnico resolve. O que fazes?**
    *Avalia:* gestão de problemas.
    *Boa resposta:* Recolher dados, análise de causa raiz, envolver o fornecedor, solução definitiva.
15. **Conta uma melhoria que fizeste no serviço e o resultado.**
    *Avalia:* impacto.
    *Boa resposta:* Caso concreto, com o antes e o depois medidos.

---

## TEC-10 Cibersegurança

**Carreiras:** analista-de-ciberseguranca. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre ameaças comuns, análise de alertas, resposta a incidentes, redes e as regras de segurança que a empresa tem de cumprir."

### Comuns (C)

1. **Recebes um alerta de muitos logins falhados numa conta. O que fazes?**
   *Avalia:* análise de alertas.
   *Boa resposta:* Ver a origem (IP, país) e o padrão (força bruta, password spraying), se houve algum sucesso, bloquear IP ou conta, MFA, informar o utilizador. Sénior: regras que detectam e respondem sozinhas.
2. **Explica a tríade CIA.**
   *Avalia:* fundamentos.
   *Boa resposta:* Confidencialidade, Integridade, Disponibilidade, com um exemplo de ataque a cada uma.
3. **Um funcionário clicou num link de phishing. Quais são os passos?**
   *Avalia:* resposta a incidentes.
   *Boa resposta:* Isolar o equipamento, mudar senhas, ver se as credenciais foram roubadas e usadas, procurar quem mais recebeu o email, bloquear o domínio, lições aprendidas.
4. **Como explicas o risco a uma direcção que só vê custos?**
   *Avalia:* comunicação de risco.
   *Boa resposta:* Probabilidade e impacto em Kz, casos reais de empresas atacadas, multas, reputação; uma proposta proporcional.
5. **Como te manténs actualizado sobre ameaças?**
   *Avalia:* aprendizagem contínua.
   *Boa resposta:* Boletins (CERT, fornecedores), CVE, comunidades, laboratórios (TryHackMe, HackTheBox), conferências.

### Júnior

6. **Qual é a diferença entre vírus, worm, trojan e ransomware?**
   *Avalia:* conhecer as ameaças.
   *Boa resposta:* Definição e forma de propagação de cada um, com exemplo.
7. **O que é encriptação simétrica e assimétrica?**
   *Avalia:* criptografia básica.
   *Boa resposta:* A mesma chave (AES) contra um par pública/privada (RSA); o HTTPS usa as duas.
8. **O que é hashing e para que serve?**
   *Avalia:* fundamentos.
   *Boa resposta:* Resumo de sentido único; verificar integridade e guardar senhas (com sal e algoritmo lento).
9. **Que portas conheces e quais são perigosas abertas à Internet?**
   *Avalia:* redes.
   *Boa resposta:* 22 SSH, 80/443 HTTP(S), 3389 RDP, 445 SMB, 3306 MySQL; RDP e SMB expostos são alvos frequentes.
10. **O que é um SIEM?**
    *Avalia:* ferramentas de SOC.
    *Boa resposta:* Junta os registos de muitos sistemas, correlaciona e gera alertas (Splunk, Wazuh, Sentinel).
11. **O que é o OWASP Top 10? Dá três exemplos.**
    *Avalia:* segurança das aplicações.
    *Boa resposta:* Lista dos riscos web mais comuns: controlo de acesso falhado, injecção, configurações erradas.
12. **Como analisas um email suspeito?**
    *Avalia:* análise prática.
    *Boa resposta:* Remetente real e cabeçalhos (SPF, DKIM), links sem clicar, anexos numa sandbox, urgência e erros.
13. **O que é MFA e porque é tão eficaz?**
    *Avalia:* controlos.
    *Boa resposta:* Mais do que um factor; uma senha roubada não chega; preferir app ou chave física ao SMS.
14. **Que laboratórios ou CTF já fizeste?**
    *Avalia:* prática.
    *Boa resposta:* Plataformas e desafios concretos, o que aprendeu.
15. **Se encontrares uma falha no sistema de outra empresa, o que fazes?**
    *Avalia:* ética.
    *Boa resposta:* Não explorar, não divulgar, avisar a empresa de forma responsável; só testar com autorização escrita.

### Pleno

6. **Quais são as fases da resposta a incidentes?**
   *Avalia:* processo.
   *Boa resposta:* Preparação, identificação, contenção, erradicação, recuperação, lições aprendidas (NIST).
7. **Como avalias vulnerabilidades e priorizas as correcções?**
   *Avalia:* gestão de vulnerabilidades.
   *Boa resposta:* Scanner (Nessus, OpenVAS), CVSS com contexto (exposto à Internet, já explorado, dados críticos), prazos por gravidade.
8. **O que é o MITRE ATT&CK e como o usas?**
   *Avalia:* análise de ameaças.
   *Boa resposta:* Catálogo das tácticas e técnicas dos atacantes; mapear as detecções e as lacunas.
9. **Como escreves uma regra de detecção sem gerar ruído?**
   *Avalia:* engenharia de detecção.
   *Boa resposta:* Comportamento específico, testar com dados históricos, excepções justificadas, medir falsos positivos.
10. **Como proteges o Active Directory?**
    *Avalia:* segurança da identidade.
    *Boa resposta:* Contas privilegiadas separadas, menor privilégio, LAPS, vigiar alterações a grupos, desligar protocolos antigos.
11. **Como fazes uma análise forense básica de um computador comprometido?**
    *Avalia:* forense.
    *Boa resposta:* Preservar provas (imagem do disco, memória), cadeia de custódia, linha do tempo, indicadores de compromisso.
12. **Como avalias a segurança de um fornecedor?**
    *Avalia:* risco de terceiros.
    *Boa resposta:* Questionário, certificações, cláusulas no contrato, acessos mínimos, revisão periódica.
13. **O que é um teste de intrusão e como difere de uma auditoria?**
    *Avalia:* serviços de segurança.
    *Boa resposta:* O pentest tenta explorar, com autorização e âmbito definidos; a auditoria verifica se os controlos cumprem uma norma.
14. **Como proteges aplicações web em produção?**
    *Avalia:* AppSec.
    *Boa resposta:* WAF, cabeçalhos de segurança e CSP, revisão de código, scanners no CI, gestão de segredos.
15. **Como montas um programa de sensibilização?**
    *Avalia:* factor humano.
    *Boa resposta:* Formações curtas, simulações de phishing, métricas de cliques e de reportes, reconhecimento.

### Sénior

6. **Como montas um SOC numa empresa média?**
   *Avalia:* visão.
   *Boa resposta:* Fontes de registos prioritárias, SIEM, playbooks, turnos próprios ou serviço externo, métricas (tempo de detecção e de resposta).
7. **Como desenhas uma arquitectura Zero Trust?**
   *Avalia:* arquitectura.
   *Boa resposta:* Verificar sempre a identidade e o estado do aparelho, menor privilégio, micro-segmentação, monitorização contínua.
8. **Como alinhas a segurança com a lei angolana de protecção de dados e as regras do sector?**
   *Avalia:* conformidade.
   *Boa resposta:* Mapear os dados pessoais, base legal, notificar violações à APD, regras do BNA na banca, políticas e evidências.
9. **Como fazes gestão de risco de cibersegurança?**
   *Avalia:* risco.
   *Boa resposta:* Inventário de activos, ameaças, probabilidade e impacto, tratamento (mitigar, transferir, aceitar), registo de riscos.
10. **Como geres uma crise de ransomware em toda a empresa?**
    *Avalia:* liderança em crise.
    *Boa resposta:* Equipa de crise, isolar, comunicação interna e externa, decisão sobre pagar (normalmente não), restauro por prioridade, autoridades, seguro.
11. **Como defines o orçamento de segurança?**
    *Avalia:* gestão.
    *Boa resposta:* A partir do risco e das lacunas, os controlos que mais reduzem o risco por cada Kz, um roteiro de vários anos.
12. **Como implementas a ISO 27001?**
    *Avalia:* normas.
    *Boa resposta:* Âmbito, avaliação de risco, controlos do Anexo A, políticas, auditorias internas, melhoria contínua.
13. **Como pões a red team e a blue team a trabalhar juntas?**
    *Avalia:* maturidade da equipa.
    *Boa resposta:* Exercícios purple team, partilha dos resultados, melhoria das detecções.
14. **Como formas e seguras analistas numa área com falta de talento?**
    *Avalia:* liderança.
    *Boa resposta:* Plano de carreira, certificações, rotação de tarefas, evitar o esgotamento com turnos justos e automação.
15. **Conta o incidente mais sério que geriste.**
    *Avalia:* maturidade.
    *Boa resposta:* Caso real, decisões, impacto contido, lições.

---

## TEC-11 Telecomunicações

**Carreiras:** tecnico-de-telecomunicacoes, engenheiro-de-telecomunicacoes. **Roupa:** `obra`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre redes móveis, fibra óptica, rádio, trabalho em torres, segurança e como resolves avarias na rede."

### Comuns (C)

1. **Um site da rede móvel está em baixo. Como investigas?**
   *Avalia:* diagnóstico.
   *Boa resposta:* Alarmes no NOC, energia (rede, gerador, baterias, combustível), transmissão (fibra ou micro-ondas), equipamento rádio; deslocação em segurança. Sénior: análise das causas recorrentes.
2. **Que regras de segurança segues no trabalho em altura e com electricidade?**
   *Avalia:* segurança.
   *Boa resposta:* Formação, arnês com dois pontos de ancoragem, capacete, autorização de trabalho, bloqueio de energia, nunca subir sozinho, exposição a radiofrequência.
3. **Explica o caminho de uma chamada de telemóvel.**
   *Avalia:* visão da rede.
   *Boa resposta:* Telemóvel → antena (eNodeB/gNodeB) → transmissão → núcleo da rede → outro operador ou utilizador.
4. **Como trabalhas com fornecedores e equipas de campo nas províncias?**
   *Avalia:* coordenação.
   *Boa resposta:* Ordens de trabalho claras, procedimentos, comunicação regular, verificação do trabalho feito, segurança.
5. **Que indicadores mostram a qualidade de uma rede móvel?**
   *Avalia:* KPI de rede.
   *Boa resposta:* Disponibilidade, chamadas caídas, acessibilidade, débito de dados, cobertura (RSRP), congestionamento.

### Júnior

6. **Qual é a diferença entre 2G, 3G, 4G e 5G?**
   *Avalia:* fundamentos.
   *Boa resposta:* Voz e SMS; dados lentos; dados rápidos (LTE); latência muito baixa e mais capacidade; o que existe em Angola.
7. **Como funciona a fibra óptica e como se faz uma fusão?**
   *Avalia:* transmissão óptica.
   *Boa resposta:* Luz em vidro, com reflexão total; preparar, clivar, fundir, proteger; medir as perdas.
8. **Para que serve um OTDR?**
   *Avalia:* instrumentos.
   *Boa resposta:* Medir perdas e encontrar a que distância está uma quebra na fibra.
9. **O que são dB e dBm?**
   *Avalia:* medidas.
   *Boa resposta:* dB é uma relação entre potências; dBm é potência em relação a 1 mW; usados nas perdas da fibra e nos níveis de sinal.
10. **O que encontras num site de telecomunicações?**
    *Avalia:* conhecimento de campo.
    *Boa resposta:* Torre, antenas, rádios, rectificadores, baterias, gerador, ar condicionado, transmissão, ligação à terra.
11. **Como se instala e testa uma ligação de micro-ondas?**
    *Avalia:* rádio.
    *Boa resposta:* Linha de vista, alinhamento das antenas, nível de sinal recebido, frequência e licença.
12. **Para que servem a ligação à terra e o pára-raios?**
    *Avalia:* protecção.
    *Boa resposta:* Proteger pessoas e equipamentos de descargas e falhas; medir a resistência da terra.
13. **Que ferramentas usas no dia a dia?**
    *Avalia:* prática.
    *Boa resposta:* Multímetro, OTDR, máquina de fusão, medidor de potência óptica, analisador de espectro, portátil com o software do fabricante.
14. **Como relatas o trabalho feito num site?**
    *Avalia:* organização.
    *Boa resposta:* Fotos antes e depois, ordem de trabalho fechada, peças usadas, medições, observações.
15. **Estás disponível para deslocações e piquetes?**
    *Avalia:* a realidade do trabalho.
    *Boa resposta:* Resposta honesta, com o que pode garantir e em que condições.

### Pleno

6. **Como fazes a optimização da rede rádio (drive test)?**
   *Avalia:* optimização.
   *Boa resposta:* Recolha em percurso, análise de cobertura e interferência, ajustes (inclinação, potência, vizinhanças), nova medição.
7. **Explica GPON e uma rede FTTH.**
   *Avalia:* acesso fixo.
   *Boa resposta:* OLT, divisores, ONT; orçamento óptico; serviços para casas e empresas.
8. **Como planeias a capacidade de uma rede?**
   *Avalia:* planeamento.
   *Boa resposta:* Tráfego na hora de ponta, crescimento, limiares de utilização, expansões a tempo.
9. **Explica IP/MPLS no backbone.**
   *Avalia:* redes de transporte.
   *Boa resposta:* Encaminhamento por etiquetas, VPN de camada 2 e 3, engenharia de tráfego, redundância.
10. **Como reduzes paragens por falta de energia nos sites?**
    *Avalia:* realidade angolana.
    *Boa resposta:* Baterias bem dimensionadas, híbrido solar, manutenção dos geradores, controlo de combustível e de roubos, monitorização remota.
11. **Como planeias uma ligação de micro-ondas?**
    *Avalia:* engenharia rádio.
    *Boa resposta:* Perfil do terreno, zona de Fresnel, frequência, chuva, margem de desvanecimento, disponibilidade.
12. **Como fazes alterações na rede sem afectar os clientes?**
    *Avalia:* gestão de mudanças.
    *Boa resposta:* Pedido aprovado, janela de madrugada, plano de retorno, verificação no fim.
13. **Como lês os KPI e encontras as células com problemas?**
    *Avalia:* análise.
    *Boa resposta:* Piores células, tendência, relação com alarmes e alterações recentes, plano de acção.
14. **Que regulação do sector conheces em Angola?**
    *Avalia:* contexto.
    *Boa resposta:* O INACOM como regulador, licenças de frequências, obrigações de cobertura e de qualidade.
15. **Como orientas técnicos com menos experiência no terreno?**
    *Avalia:* liderança técnica.
    *Boa resposta:* Mostrar, fazer junto, verificar, a segurança sempre primeiro.

### Sénior

6. **Como desenhas a expansão da cobertura para uma província com pouca infraestrutura?**
   *Avalia:* planeamento estratégico.
   *Boa resposta:* Procura e população, sites a energia solar, transmissão por satélite ou micro-ondas, partilha de torres, custo por utilizador, parcerias.
7. **Como planeias a introdução do 5G?**
   *Avalia:* tecnologia e negócio.
   *Boa resposta:* Casos de uso com retorno, espectro, núcleo, transmissão, telemóveis dos clientes, fases.
8. **Partilhar torres com outros operadores: vantagens e riscos?**
   *Avalia:* modelo de negócio.
   *Boa resposta:* Menos custo e menos impacto, mais rapidez; acordos de nível de serviço, prioridades na manutenção.
9. **Como geres fornecedores (Huawei, Ericsson, Nokia) e contratos de manutenção?**
   *Avalia:* gestão.
   *Boa resposta:* SLA, penalidades, peças sobressalentes, transferência de conhecimento.
10. **Como reduzes os custos de operação da rede?**
    *Avalia:* eficiência.
    *Boa resposta:* Energia (solar, baterias de lítio), manutenção preventiva, automação, desligar o equipamento antigo.
11. **Como garantes a resiliência do backbone nacional?**
    *Avalia:* arquitectura.
    *Boa resposta:* Anéis com caminhos diferentes, cabos submarinos e terrestres diversos, protecção automática, planos de recuperação.
12. **Como acompanhas a tecnologia e decides os investimentos?**
    *Avalia:* visão.
    *Boa resposta:* Roteiro, pilotos, retorno, ciclo de vida do equipamento.
13. **Como garantes a segurança e a saúde das equipas de campo?**
    *Avalia:* liderança HSE.
    *Boa resposta:* Procedimentos, formação, inspecções, análise de incidentes, autoridade para parar trabalho inseguro.
14. **Como formas engenheiros angolanos para dependerem menos de expatriados?**
    *Avalia:* desenvolvimento local.
    *Boa resposta:* Planos de formação, certificações, acompanhar especialistas, metas de transferência de conhecimento.
15. **Conta um grande projecto de rede que lideraste.**
    *Avalia:* experiência.
    *Boa resposta:* Âmbito, desafios, resultados medidos.

---

## TEC-12 Design UI/UX

**Carreiras:** designer-ui-ux. **Roupa:** `criativo`.
**Apresentação do Kayé:** "Prepara-te para apresentar o teu portefólio e para perguntas sobre pesquisa com utilizadores, protótipos, acessibilidade e como defendes as tuas decisões."

### Comuns (C)

1. **Apresenta um projecto do teu portefólio, do problema ao resultado.**
   *Avalia:* processo de design.
   *Boa resposta:* O problema e para quem, a pesquisa, as alternativas, porque escolheu esta, testes, o que mudou com o feedback, o resultado. Sénior: impacto medido no negócio.
2. **Como sabes que um design funciona?**
   *Avalia:* validação.
   *Boa resposta:* Testes de usabilidade com utilizadores reais, métricas (conclusão de tarefas, erros, tempo), dados de uso depois do lançamento.
3. **Como desenhas para jovens com telemóveis modestos e pouca rede?**
   *Avalia:* empatia com o contexto local.
   *Boa resposta:* Ecrãs simples, poucos passos, textos claros, imagens leves, áreas de toque grandes, funcionar com pouca rede, testar em aparelhos reais.
4. **O programador diz que o teu design é difícil de fazer. O que fazes?**
   *Avalia:* colaboração.
   *Boa resposta:* Perceber o custo, procurar juntos uma alternativa que mantenha o objectivo, priorizar o essencial, envolver o programador mais cedo da próxima vez.
5. **O que é acessibilidade no design?**
   *Avalia:* inclusão.
   *Boa resposta:* Contraste, tamanho de letra, não depender só da cor, foco visível, textos alternativos, ordem lógica; WCAG.

### Júnior

6. **Qual é a diferença entre UI e UX?**
   *Avalia:* conceitos.
   *Boa resposta:* UX é a experiência toda (o percurso, se resolve o problema); UI é a interface visível (cores, letras, componentes).
7. **Que ferramentas usas e como organizas um ficheiro no Figma?**
   *Avalia:* ferramentas.
   *Boa resposta:* Figma: páginas, componentes, variantes, auto layout, nomes claros, estilos de cor e texto.
8. **O que é um wireframe e um protótipo?**
   *Avalia:* processo.
   *Boa resposta:* Wireframe é a estrutura sem estilo; o protótipo simula a interacção para testar.
9. **Explica hierarquia visual.**
   *Avalia:* fundamentos de design.
   *Boa resposta:* Tamanho, peso, cor, espaço e posição guiam o olhar para o mais importante primeiro.
10. **Como fazes uma entrevista com um utilizador?**
    *Avalia:* pesquisa.
    *Boa resposta:* Perguntas abertas, sobre o comportamento passado e não opiniões sobre o futuro, ouvir mais do que falar, não conduzir.
11. **O que é uma persona e um mapa de jornada?**
    *Avalia:* ferramentas de UX.
    *Boa resposta:* Retrato de um tipo de utilizador baseado em dados; o percurso passo a passo com as emoções e dificuldades.
12. **Como escolhes cores e letras para uma app?**
    *Avalia:* UI.
    *Boa resposta:* Identidade da marca, contraste, legibilidade em ecrã pequeno, poucos tamanhos e pesos, paleta limitada.
13. **O que é um design system?**
    *Avalia:* consistência.
    *Boa resposta:* Conjunto de componentes, regras e tokens reutilizáveis para manter a consistência e acelerar o trabalho.
14. **Como recebes críticas ao teu trabalho?**
    *Avalia:* maturidade.
    *Boa resposta:* Ouvir, perguntar o porquê, separar gosto de problema, iterar.
15. **Que designers ou produtos te inspiram e porquê?**
    *Avalia:* cultura de design.
    *Boa resposta:* Exemplos concretos com razões de design, não só "é bonito".

### Pleno

6. **Como planeias e conduzes um teste de usabilidade?**
   *Avalia:* método.
   *Boa resposta:* Objectivos, tarefas realistas, 5 a 8 participantes, protótipo, pensar em voz alta, registar, sintetizar e priorizar.
7. **Como priorizas problemas encontrados na pesquisa?**
   *Avalia:* juízo.
   *Boa resposta:* Gravidade, frequência, impacto no negócio, esforço; matriz e discussão com o produto.
8. **Como desenhas um fluxo de registo com o mínimo de abandono?**
   *Avalia:* desenho de fluxos.
   *Boa resposta:* Pedir só o essencial, login social, passos curtos com progresso, erros claros, guardar o que foi preenchido.
9. **Como usas dados quantitativos no design?**
   *Avalia:* design com dados.
   *Boa resposta:* Funis, mapas de calor, testes A/B, combinados com pesquisa qualitativa para perceber o porquê.
10. **Como documentas um design para os programadores?**
    *Avalia:* entrega.
    *Boa resposta:* Estados (vazio, erro, a carregar), comportamentos, espaçamentos por tokens, casos limite, anotações, acompanhar a implementação.
11. **Como escreves os textos da interface (microcopy)?**
    *Avalia:* UX writing.
    *Boa resposta:* Claros, curtos, com acção, tom da marca, linguagem do utilizador; mensagens de erro que dizem como resolver.
12. **Como desenhas para várias línguas (pt, en, fr)?**
    *Avalia:* internacionalização.
    *Boa resposta:* Espaço para textos mais longos, nada de texto em imagens, formatos de data e moeda.
13. **Como lidas com um stakeholder que exige uma solução que achas má?**
    *Avalia:* influência.
    *Boa resposta:* Perceber o objectivo por trás, mostrar dados ou testar as duas opções, propor alternativa.
14. **Como evoluis um design system existente?**
    *Avalia:* sistemas.
    *Boa resposta:* Pedidos das equipas, auditoria de inconsistências, versões, documentação, comunicação.
15. **Como desenhas para um utilizador menor de idade?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Linguagem adequada, privacidade por defeito, sem padrões enganadores, consentimento claro.

### Sénior

6. **Como defines a estratégia de design de um produto?**
   *Avalia:* visão.
   *Boa resposta:* Objectivos de negócio e dos utilizadores, princípios de design, métricas de experiência, roteiro.
7. **Como montas uma prática de pesquisa contínua?**
   *Avalia:* pesquisa em escala.
   *Boa resposta:* Recrutamento regular, repositório de descobertas, ritmos de entrevistas, envolver toda a equipa.
8. **Como medes o impacto do design no negócio?**
   *Avalia:* impacto.
   *Boa resposta:* Conversão, retenção, pedidos de suporte, tempo de tarefa; antes e depois.
9. **Como lideras e fazes crescer designers?**
   *Avalia:* liderança.
   *Boa resposta:* Críticas de design regulares, planos de crescimento, autonomia, exposição ao negócio.
10. **Como garantes consistência entre web e Android?**
    *Avalia:* sistemas multiplataforma.
    *Boa resposta:* Tokens comuns, componentes equivalentes, respeitar convenções de cada plataforma onde importa.
11. **Como evitas padrões enganadores (dark patterns) quando o negócio pressiona?**
    *Avalia:* ética.
    *Boa resposta:* Explicar risco de reputação e lei, propor alternativas honestas que também convertem, recusar o inaceitável.
12. **Como integras design no ciclo de produto ágil?**
    *Avalia:* processo.
    *Boa resposta:* Descoberta à frente da entrega, design em pequenas iterações, presença nas cerimónias.
13. **Como decides o que entra no MVP?**
    *Avalia:* produto.
    *Boa resposta:* O mínimo que resolve o problema principal e permite aprender, com qualidade suficiente para confiança.
14. **Como recrutas um designer?**
    *Avalia:* avaliar talento.
    *Boa resposta:* Portefólio com processo, exercício curto e pago ou conversa de caso, colaboração, valores.
15. **Conta um design teu que falhou e o que aprendeste.**
    *Avalia:* maturidade.
    *Boa resposta:* Caso concreto, o que os dados mostraram, como corrigiu.

---

## TEC-13 Design Gráfico e Multimédia

**Carreiras:** designer-grafico. **Roupa:** `criativo`.
**Apresentação do Kayé:** "Prepara-te para mostrar o portefólio e responder sobre identidade visual, ficheiros para gráfica e redes sociais, briefings e prazos."

### Comuns (C)

1. **Mostra três trabalhos teus e explica as escolhas.**
   *Avalia:* portefólio e raciocínio.
   *Boa resposta:* O objectivo do cliente, o público, porque aquelas cores, letras e imagens, o resultado. Sénior: impacto para o cliente e liderança da equipa.
2. **Como trabalhas a partir de um briefing?**
   *Avalia:* processo.
   *Boa resposta:* Perceber objectivo, público, mensagem, formatos, prazo e orçamento; fazer perguntas; referências; propostas; revisões combinadas.
3. **O cliente diz "não gosto" sem explicar. O que fazes?**
   *Avalia:* gestão de clientes.
   *Boa resposta:* Fazer perguntas concretas (cor, tom, imagem), voltar ao objectivo do briefing, mostrar alternativas.
4. **Como garantes que a marca é usada sempre igual?**
   *Avalia:* consistência.
   *Boa resposta:* Manual de marca, modelos, biblioteca de ficheiros, revisão.
5. **Como usas imagens e letras sem problemas de direitos de autor?**
   *Avalia:* ética e lei.
   *Boa resposta:* Bancos com licença, fotografias próprias, fontes livres ou compradas, créditos quando exigidos.

### Júnior

6. **Qual é a diferença entre RGB e CMYK?**
   *Avalia:* fundamentos.
   *Boa resposta:* RGB para ecrã, CMYK para impressão; converter antes de enviar para a gráfica.
7. **O que é resolução e que DPI usas para imprimir?**
   *Avalia:* produção.
   *Boa resposta:* 300 DPI no tamanho final para impressão; 72 a 150 basta para ecrã.
8. **Vectorial e bitmap: diferença?**
   *Avalia:* ferramentas.
   *Boa resposta:* Vector escala sem perder qualidade (Illustrator, logos); bitmap tem píxeis (Photoshop, fotos).
9. **Como preparas um ficheiro para a gráfica?**
   *Avalia:* produção gráfica.
   *Boa resposta:* Sangria, margens de segurança, marcas de corte, CMYK, fontes convertidas ou incorporadas, PDF/X.
10. **Que ferramentas dominas?**
    *Avalia:* competências.
    *Boa resposta:* Illustrator, Photoshop, InDesign, Canva ou Figma, alguma de vídeo; o que faz em cada.
11. **Quais são os princípios de composição que mais usas?**
    *Avalia:* fundamentos.
    *Boa resposta:* Hierarquia, contraste, alinhamento, proximidade, repetição, espaço em branco.
12. **Como escolhes uma combinação de letras?**
    *Avalia:* tipografia.
    *Boa resposta:* Contraste entre título e texto, legibilidade, no máximo duas famílias, coerência com a marca.
13. **Que tamanhos usas para posts e stories?**
    *Avalia:* redes sociais.
    *Boa resposta:* 1080×1080 ou 1080×1350 para feed, 1080×1920 para stories e reels, zonas seguras.
14. **Como geres vários pedidos com prazos curtos?**
    *Avalia:* organização.
    *Boa resposta:* Lista de prioridades, prazos combinados, modelos reutilizáveis, avisar cedo de atrasos.
15. **Fizeste trabalhos para clientes por conta própria?**
    *Avalia:* experiência.
    *Boa resposta:* Casos concretos, como cobrou, o que aprendeu.

### Pleno

6. **Como crias uma identidade visual do zero?**
   *Avalia:* processo de marca.
   *Boa resposta:* Pesquisa do negócio e concorrência, conceito, logótipo e variações, cores, tipografia, aplicações, manual.
7. **Como adaptas uma campanha a vários formatos (outdoor, jornal, redes, vídeo)?**
   *Avalia:* sistemas visuais.
   *Boa resposta:* Elementos-chave que se mantêm, adaptação ao formato e distância de leitura, legibilidade em cada um.
8. **Como fazes motion graphics simples?**
   *Avalia:* multimédia.
   *Boa resposta:* After Effects ou similar, animação curta com propósito, ritmo, exportação para redes.
9. **Como controlas a qualidade da impressão?**
   *Avalia:* produção.
   *Boa resposta:* Prova de cor, visita à gráfica, papel certo, verificar antes da tiragem toda.
10. **Como orçamentas um trabalho?**
    *Avalia:* negócio.
    *Boa resposta:* Horas, complexidade, uso (direitos), revisões incluídas, prazo; contrato simples.
11. **Como lidas com revisões infinitas?**
    *Avalia:* gestão de projecto.
    *Boa resposta:* Número de revisões combinado no início, feedback consolidado, custo adicional explicado.
12. **Como trabalhas com fotógrafos e redactores?**
    *Avalia:* colaboração.
    *Boa resposta:* Briefing comum, referências, direcção na sessão, texto e imagem pensados juntos.
13. **Como medes se uma peça para redes resultou?**
    *Avalia:* resultados.
    *Boa resposta:* Alcance, interacção, cliques; comparar variações.
14. **Como organizas ficheiros e versões da equipa?**
    *Avalia:* organização.
    *Boa resposta:* Pastas por cliente e projecto, nomes com data e versão, ficheiros finais separados, cópias.
15. **Como acompanhas tendências sem perder a identidade da marca?**
    *Avalia:* juízo criativo.
    *Boa resposta:* Usar tendências quando servem a mensagem, manter os elementos da marca.

### Sénior

6. **Como diriges a parte visual de uma campanha nacional?**
   *Avalia:* direcção de arte.
   *Boa resposta:* Conceito, guião visual, equipa, fornecedores, produção, controlo de qualidade, orçamento.
7. **Como apresentas um conceito criativo a um cliente grande?**
   *Avalia:* apresentação.
   *Boa resposta:* Começar pelo problema e pela ideia, mostrar aplicações reais, ligar ao objectivo, preparar objecções.
8. **Como lideras uma equipa criativa?**
   *Avalia:* liderança.
   *Boa resposta:* Briefings claros, críticas construtivas, espaço para ideias, prazos realistas, reconhecimento.
9. **Como fazes o rebranding de uma marca conhecida?**
   *Avalia:* gestão de mudança de marca.
   *Boa resposta:* Perceber o que manter, pesquisa com o público, transição gradual, plano de aplicação.
10. **Como garantes rentabilidade nos projectos?**
    *Avalia:* gestão.
    *Boa resposta:* Controlo de horas, orçamentos realistas, âmbito definido.
11. **Como avalias um designer para contratar?**
    *Avalia:* recrutamento.
    *Boa resposta:* Portefólio, processo, atenção ao detalhe, atitude com feedback.
12. **Como representas a cultura angolana sem cair em clichés?**
    *Avalia:* sensibilidade cultural.
    *Boa resposta:* Pesquisa, referências locais reais, envolver pessoas da comunidade, evitar estereótipos.
13. **Como integras IA generativa no trabalho de forma responsável?**
    *Avalia:* actualidade e ética.
    *Boa resposta:* Para explorar ideias e acelerar tarefas, verificação de direitos, transparência com o cliente, não substituir o conceito.
14. **Como geres a relação com gráficas e produtoras?**
    *Avalia:* fornecedores.
    *Boa resposta:* Fornecedores de confiança, especificações claras, provas, prazos com margem.
15. **Conta a campanha de que mais te orgulhas.**
    *Avalia:* impacto.
    *Boa resposta:* Desafio, ideia, execução, resultado.

---

## TEC-14 Análise de Sistemas e Produto

**Carreiras:** analista-de-sistemas, product-manager. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre levantar requisitos, escrever histórias de utilizador, priorizar e falar com negócio e programadores."

### Comuns (C)

1. **Como levantas requisitos para um sistema novo?**
   *Avalia:* análise.
   *Boa resposta:* Entrevistas com quem usa, observar o trabalho actual, documentos, processos, protótipos para validar, requisitos claros e testáveis. Sénior: alinhar com estratégia e medir valor.
2. **Escreve uma história de utilizador com critérios de aceitação para "recuperar a senha".**
   *Avalia:* especificação.
   *Boa resposta:* "Como utilizador, quero recuperar a senha para voltar a entrar"; critérios em Dado/Quando/Então, incluindo email inexistente e link expirado.
3. **Como priorizas quando tudo é urgente?**
   *Avalia:* priorização.
   *Boa resposta:* Valor e esforço, riscos, dependências, métodos como MoSCoW ou RICE; decisão transparente com os interessados.
4. **Como comunicas com programadores e com o negócio?**
   *Avalia:* tradução entre mundos.
   *Boa resposta:* Com o negócio, objectivos e impacto; com programadores, detalhe e casos limite; documentação comum.
5. **Como sabes que uma funcionalidade foi um sucesso?**
   *Avalia:* resultados.
   *Boa resposta:* Métrica definida antes de construir, medir depois, falar com utilizadores.

### Júnior

6. **O que é um diagrama de casos de uso e de processo (BPMN)?**
   *Avalia:* modelação.
   *Boa resposta:* Quem faz o quê com o sistema; o fluxo do processo com decisões e responsáveis.
7. **Qual é a diferença entre requisitos funcionais e não funcionais?**
   *Avalia:* conceitos.
   *Boa resposta:* O que o sistema faz contra como o faz (desempenho, segurança, disponibilidade).
8. **Como fazes um diagrama entidade-relação simples?**
   *Avalia:* dados.
   *Boa resposta:* Entidades, atributos, relações e cardinalidade; exemplo de escola: aluno, turma, disciplina.
9. **O que é Scrum em poucas palavras?**
   *Avalia:* metodologias.
   *Boa resposta:* Trabalho em sprints, papéis (PO, Scrum Master, equipa), cerimónias, backlog priorizado.
10. **Como confirmas que percebeste bem o que o cliente quer?**
    *Avalia:* validação.
    *Boa resposta:* Repetir por palavras suas, protótipo ou esboço, exemplos concretos, confirmação escrita.
11. **Que SQL sabes para verificar dados?**
    *Avalia:* competências técnicas.
    *Boa resposta:* Consultas simples com filtros e junções.
12. **Como documentas um processo actual de uma empresa?**
    *Avalia:* análise de processos.
    *Boa resposta:* Observar, entrevistar, desenhar o fluxo "como é", identificar problemas.
13. **Como reages quando duas áreas pedem coisas contraditórias?**
    *Avalia:* mediação.
    *Boa resposta:* Perceber o objectivo de cada uma, juntar, procurar solução comum, escalar com opções.
14. **Que ferramentas usas (Jira, Trello, Miro, Figma)?**
    *Avalia:* ferramentas.
    *Boa resposta:* Uso concreto de cada.
15. **Fala de um problema que analisaste e propuseste uma solução.**
    *Avalia:* experiência.
    *Boa resposta:* Caso de estágio ou projecto académico com resultado.

### Pleno

6. **Como fazes descoberta de produto antes de construir?**
   *Avalia:* product discovery.
   *Boa resposta:* Entrevistas, hipóteses, protótipos, testes rápidos, decidir com evidência.
7. **Como defines um MVP?**
   *Avalia:* âmbito.
   *Boa resposta:* O mínimo que testa a hipótese principal com utilizadores reais.
8. **Como geres o backlog?**
   *Avalia:* gestão.
   *Boa resposta:* Priorizado, itens prontos à frente, refinamento regular, eliminar o que já não faz sentido.
9. **Que métricas de produto usas?**
   *Avalia:* análise.
   *Boa resposta:* Activação, retenção, conversão, funis, métrica principal (north star).
10. **Como dizes não a um pedido de um director?**
    *Avalia:* influência.
    *Boa resposta:* Mostrar trade-off com dados e prioridades acordadas, oferecer alternativa ou prazo.
11. **Como fazes análise de integração entre dois sistemas?**
    *Avalia:* análise técnica.
    *Boa resposta:* Dados trocados, formatos, frequência, erros, segurança, responsáveis, documentação da API.
12. **Como desenhas um teste A/B de uma funcionalidade?**
    *Avalia:* experimentação.
    *Boa resposta:* Hipótese, métrica, grupos, duração, decisão.
13. **Como lidas com dívida técnica no planeamento?**
    *Avalia:* equilíbrio.
    *Boa resposta:* Reservar capacidade, explicar o risco ao negócio, priorizar junto com a equipa.
14. **Como escreves um documento de requisitos de produto (PRD)?**
    *Avalia:* especificação.
    *Boa resposta:* Problema, objectivos, utilizadores, âmbito e fora de âmbito, requisitos, métricas, riscos.
15. **Como garantes privacidade e cumprimento legal desde o requisito?**
    *Avalia:* responsabilidade.
    *Boa resposta:* Dados mínimos, consentimento, retenção, revisão jurídica cedo.

### Sénior

6. **Como defines a visão e o roteiro de um produto?**
   *Avalia:* estratégia.
   *Boa resposta:* Mercado, utilizadores, objectivos da empresa, apostas por trimestre, métricas, flexibilidade.
7. **Como decides entrar num novo segmento de utilizadores?**
   *Avalia:* estratégia de produto.
   *Boa resposta:* Tamanho e necessidade, encaixe com o produto, custo, experiências pequenas primeiro.
8. **Como alinhas várias equipas a um objectivo comum?**
   *Avalia:* liderança.
   *Boa resposta:* OKR, dependências claras, comunicação regular, decisões documentadas.
9. **Como avalias o modelo de negócio de uma funcionalidade?**
   *Avalia:* negócio.
   *Boa resposta:* Receita, custo, retenção, impacto na marca; métricas de monetização.
10. **Como geres stakeholders exigentes da administração?**
    *Avalia:* gestão de partes interessadas.
    *Boa resposta:* Comunicação proactiva, dados, expectativas, decisões transparentes.
11. **Como montas a equipa de produto?**
    *Avalia:* organização.
    *Boa resposta:* Papéis, competências, contratação, rituais, autonomia.
12. **Como encerras uma funcionalidade que pouca gente usa?**
    *Avalia:* coragem e processo.
    *Boa resposta:* Dados de uso, impacto, comunicação aos utilizadores, migração, remover código.
13. **Como garantes que o produto não favorece quem paga nas recomendações?**
    *Avalia:* ética de produto.
    *Boa resposta:* Regras claras, separação entre publicidade e conteúdo, transparência, auditoria.
14. **Como fazes crescer gestores de produto júnior?**
    *Avalia:* mentoria.
    *Boa resposta:* Responsabilidade gradual, revisões de decisões, exposição a utilizadores.
15. **Conta um produto que lançaste e o que mediste.**
    *Avalia:* impacto.
    *Boa resposta:* Problema, decisões, métricas antes e depois.

---

## TEC-15 Projetos de TI e Agilidade

**Carreiras:** gestor-de-projetos-de-ti, scrum-master. **Roupa:** `casual`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre planeamento, Scrum e Kanban, riscos, prazos que escorregam e como fazes uma equipa técnica trabalhar bem."

### Comuns (C)

1. **O projecto vai atrasar duas semanas. O que fazes?**
   *Avalia:* gestão de prazos.
   *Boa resposta:* Perceber a causa, opções (reduzir âmbito, mais recursos, novo prazo), comunicar cedo com proposta, ajustar o plano. Sénior: prevenir com riscos e margens.
2. **Explica Scrum: papéis, eventos e artefactos.**
   *Avalia:* fundamentos ágeis.
   *Boa resposta:* PO, Scrum Master, equipa; sprint, planeamento, daily, revisão, retrospectiva; backlog do produto e do sprint, incremento.
3. **Como lidas com um membro da equipa que bloqueia o trabalho dos outros?**
   *Avalia:* gestão de pessoas.
   *Boa resposta:* Conversa privada, perceber a causa, apoio, acordos claros, escalar se necessário.
4. **Como reportas o estado do projecto à direcção?**
   *Avalia:* comunicação.
   *Boa resposta:* Curto: progresso, riscos, decisões necessárias, semáforo honesto.
5. **Como geres riscos?**
   *Avalia:* risco.
   *Boa resposta:* Identificar, avaliar probabilidade e impacto, plano de resposta, dono, revisão regular.

### Júnior

6. **Qual é a diferença entre Scrum e Kanban?**
   *Avalia:* metodologias.
   *Boa resposta:* Scrum em sprints com papéis fixos; Kanban em fluxo contínuo com limite de trabalho em curso.
7. **O que é um diagrama de Gantt e um caminho crítico?**
   *Avalia:* planeamento tradicional.
   *Boa resposta:* Tarefas no tempo com dependências; sequência que determina o prazo final.
8. **Como corres uma daily de 15 minutos?**
   *Avalia:* facilitação.
   *Boa resposta:* Foco no objectivo do sprint, impedimentos, conversas longas para depois.
9. **O que é velocidade e burndown?**
   *Avalia:* métricas ágeis.
   *Boa resposta:* Trabalho feito por sprint; gráfico do trabalho que falta; para prever, não para comparar pessoas.
10. **Como registas e acompanhas tarefas no Jira ou Trello?**
    *Avalia:* ferramentas.
    *Boa resposta:* Tarefas claras, estados, responsáveis, prazos, actualização diária.
11. **O que é uma acta de reunião e o que deve ter?**
    *Avalia:* organização.
    *Boa resposta:* Decisões, acções com dono e prazo, participantes.
12. **Que certificações conheces?**
    *Avalia:* aprendizagem.
    *Boa resposta:* PSM, CSM, PMP, CAPM, PRINCE2; o que estuda.
13. **Como ajudas a equipa quando há um impedimento técnico que não percebes?**
    *Avalia:* humildade e acção.
    *Boa resposta:* Perguntar o que é preciso, encontrar quem resolve, remover barreiras.
14. **Organizaste algum projecto na escola, igreja ou associação?**
    *Avalia:* experiência transferível.
    *Boa resposta:* Caso concreto com planeamento e resultado.
15. **O que é Definição de Pronto?**
    *Avalia:* qualidade.
    *Boa resposta:* Lista acordada de condições para considerar um item terminado (testado, revisto, documentado).

### Pleno

6. **Como conduzes uma retrospectiva útil?**
   *Avalia:* melhoria contínua.
   *Boa resposta:* Ambiente seguro, formato variado, dados do sprint, poucas acções concretas com dono, acompanhar.
7. **Como estimas um projecto com muita incerteza?**
   *Avalia:* estimação.
   *Boa resposta:* Dividir, estimativas relativas, intervalos, entregas pequenas para aprender, rever.
8. **Como geres o âmbito quando o cliente pede sempre mais?**
   *Avalia:* controlo de âmbito.
   *Boa resposta:* Processo de mudança, impacto em prazo e custo, trocas de prioridades.
9. **Como geres fornecedores externos de software?**
   *Avalia:* gestão de contratos.
   *Boa resposta:* Contrato com entregas e critérios de aceitação, reuniões regulares, testes, pagamentos por marco.
10. **Como manténs uma equipa remota ou distribuída alinhada?**
    *Avalia:* coordenação.
    *Boa resposta:* Rituais regulares, documentação escrita, ferramentas, horários de sobreposição.
11. **Como orçamentas e controlas o custo de um projecto de TI?**
    *Avalia:* finanças do projecto.
    *Boa resposta:* Estimativas por componentes, licenças, pessoas, reserva; acompanhar o real contra o previsto.
12. **Como fazes a passagem de um sistema novo para produção (go-live)?**
    *Avalia:* implementação.
    *Boa resposta:* Plano de corte, migração de dados, formação, apoio, plano de retorno, critérios de sucesso.
13. **Como lidas com resistência dos utilizadores a um sistema novo?**
    *Avalia:* gestão da mudança.
    *Boa resposta:* Envolver cedo, formação prática, campeões internos, ouvir e corrigir.
14. **Como proteges a equipa de interrupções?**
    *Avalia:* Scrum Master.
    *Boa resposta:* Canal único para pedidos, PO a priorizar, acordos com gestores.
15. **Que métricas de fluxo usas?**
    *Avalia:* Kanban avançado.
    *Boa resposta:* Lead time, cycle time, throughput, trabalho em curso.

### Sénior

6. **Como geres um programa de vários projectos de TI?**
   *Avalia:* gestão de programas.
   *Boa resposta:* Objectivos comuns, dependências, governação, recursos partilhados, relatórios consolidados.
7. **Como escalas agilidade para várias equipas?**
   *Avalia:* agilidade em escala.
   *Boa resposta:* Coordenação entre equipas (planeamento conjunto), evitar burocracia, frameworks (SAFe, LeSS) só se útil.
8. **Como transformas uma organização tradicional em ágil?**
   *Avalia:* coaching.
   *Boa resposta:* Começar com piloto, formar liderança, adaptar à cultura, medir resultados.
9. **Como recuperas um projecto em crise?**
   *Avalia:* recuperação.
   *Boa resposta:* Diagnóstico rápido, redefinir âmbito, novo plano realista, comunicação franca, vitórias rápidas.
10. **Como seleccionas projectos para o portefólio?**
    *Avalia:* estratégia.
    *Boa resposta:* Alinhamento estratégico, retorno, risco, capacidade.
11. **Como formas gestores de projecto e Scrum Masters?**
    *Avalia:* mentoria.
    *Boa resposta:* Acompanhamento, comunidade de prática, responsabilidade gradual.
12. **Como geres projectos públicos com regras de contratação?**
    *Avalia:* contexto angolano.
    *Boa resposta:* Lei dos Contratos Públicos, prazos de concurso, documentação, transparência.
13. **Como medes o sucesso de um projecto depois de acabar?**
    *Avalia:* valor.
    *Boa resposta:* Benefícios realizados, adopção, satisfação, lições aprendidas.
14. **Como geres um conflito entre dois directores pelo mesmo recurso?**
    *Avalia:* negociação.
    *Boa resposta:* Dados de prioridade, opções, decisão pela governação.
15. **Conta o projecto mais difícil que lideraste.**
    *Avalia:* experiência.
    *Boa resposta:* Contexto, decisões, resultado, lições.

---

## TEC-16 Gestão de TI

**Carreiras:** gestor-de-ti. **Roupa:** `fato`.
**Apresentação do Kayé:** "Prepara-te para perguntas sobre orçamento, equipas, fornecedores, segurança e como a tecnologia ajuda o negócio."

### Comuns (C)

1. **Como alinhas a TI com os objectivos do negócio?**
   *Avalia:* visão estratégica.
   *Boa resposta:* Conhecer o negócio, prioridades com a direcção, projectos com valor claro, métricas. Sénior: plano estratégico de sistemas de informação.
2. **Como geres o orçamento de TI?**
   *Avalia:* finanças.
   *Boa resposta:* Custos fixos (licenças, contratos), investimentos, reservas, controlo mensal; custos em divisas e câmbio.
3. **Como garantes a segurança da informação?**
   *Avalia:* responsabilidade.
   *Boa resposta:* Políticas, cópias, controlos de acesso, formação, actualizações, plano de incidentes.
4. **Como lideras uma equipa técnica?**
   *Avalia:* liderança.
   *Boa resposta:* Objectivos claros, desenvolvimento, reconhecimento, delegação, comunicação.
5. **Como escolhes um fornecedor de software ou serviços?**
   *Avalia:* compras.
   *Boa resposta:* Requisitos, propostas comparáveis, referências, suporte local, custo total, contrato com SLA.

### Júnior

6. **Que serviços de TI uma empresa pequena precisa?**
   *Avalia:* visão base.
   *Boa resposta:* Rede e Internet, email e colaboração, cópias, segurança, suporte, software de gestão.
7. **Como organizas o suporte numa equipa pequena?**
   *Avalia:* organização.
   *Boa resposta:* Tickets, prioridades, base de conhecimento, escalas.
8. **Como fazes o inventário de hardware e licenças?**
   *Avalia:* controlo.
   *Boa resposta:* Ferramenta, etiquetas, responsáveis, datas de renovação.
9. **Como geres pedidos de novos equipamentos?**
   *Avalia:* processo.
   *Boa resposta:* Pedido aprovado, padrões, orçamento, entrega com termo de responsabilidade.
10. **O que é um SLA?**
    *Avalia:* conceitos.
    *Boa resposta:* Acordo de nível de serviço: tempos de resposta e resolução, disponibilidade.
11. **Como reportas o trabalho da equipa ao director?**
    *Avalia:* comunicação.
    *Boa resposta:* Indicadores simples, projectos, problemas e pedidos de decisão.
12. **Que riscos de TI vês numa empresa angolana típica?**
    *Avalia:* contexto.
    *Boa resposta:* Energia, Internet instável, falta de cópias, software sem licença, phishing, dependência de uma pessoa.
13. **Como acompanhas contratos de manutenção?**
    *Avalia:* gestão.
    *Boa resposta:* Datas, SLA, relatórios, renovação a tempo.
14. **Como lidas com pedidos urgentes da direcção?**
    *Avalia:* prioridades.
    *Boa resposta:* Avaliar impacto, responder rápido, sem esquecer o resto.
15. **Que formação queres fazer para crescer na gestão?**
    *Avalia:* plano.
    *Boa resposta:* ITIL, COBIT, gestão de projectos, MBA; razões.

### Pleno

6. **Como fazes a gestão de mudanças nos sistemas?**
   *Avalia:* processos ITIL.
   *Boa resposta:* Pedido, avaliação de risco, aprovação, janela, plano de retorno, revisão.
7. **Como decides entre desenvolver, comprar ou alugar (SaaS) um sistema?**
   *Avalia:* decisão.
   *Boa resposta:* Diferenciação para o negócio, custo total, prazo, competências, dependência.
8. **Como implementas um ERP?**
   *Avalia:* grandes projectos.
   *Boa resposta:* Processos primeiro, escolha do sistema, parceiro, migração, formação, arranque por fases.
9. **Como medes o desempenho da área de TI?**
   *Avalia:* indicadores.
   *Boa resposta:* Disponibilidade, SLA cumpridos, satisfação, projectos no prazo, custo.
10. **Como geres licenças de software e evitas multas?**
    *Avalia:* conformidade.
    *Boa resposta:* Inventário, contratos, auditorias internas, eliminar software sem licença.
11. **Como montas o plano de continuidade?**
    *Avalia:* resiliência.
    *Boa resposta:* Sistemas críticos, cópias, alternativas, testes.
12. **Como reduzes custos sem degradar o serviço?**
    *Avalia:* eficiência.
    *Boa resposta:* Renegociar contratos, eliminar duplicações, padronizar, automatizar.
13. **Como lidas com a saída de um técnico-chave?**
    *Avalia:* risco de pessoas.
    *Boa resposta:* Documentação, passagem de conhecimento, formação cruzada.
14. **Como garantes a protecção dos dados pessoais da empresa?**
    *Avalia:* lei.
    *Boa resposta:* Mapear dados, acessos mínimos, contratos com fornecedores, notificação de violações.
15. **Como convences a direcção a investir em segurança?**
    *Avalia:* influência.
    *Boa resposta:* Risco em Kz, casos reais, plano por fases.

### Sénior

6. **Como desenhas o plano estratégico de sistemas de informação a 3 anos?**
   *Avalia:* estratégia.
   *Boa resposta:* Diagnóstico, objectivos do negócio, arquitectura alvo, roteiro, orçamento, governação.
7. **Como lideras uma transformação digital?**
   *Avalia:* mudança.
   *Boa resposta:* Patrocínio da administração, casos de valor, pessoas e processos antes de ferramentas, medir resultados.
8. **Como implementas governança de TI (COBIT)?**
   *Avalia:* governança.
   *Boa resposta:* Papéis, comités, políticas, indicadores, auditoria.
9. **Como geres o risco de dependência de um fornecedor?**
   *Avalia:* risco.
   *Boa resposta:* Contratos com saída, dados exportáveis, alternativas, padrões abertos.
10. **Como apresentas um investimento de TI ao conselho de administração?**
    *Avalia:* comunicação executiva.
    *Boa resposta:* Problema, opções, custo, retorno, riscos, decisão pedida.
11. **Como organizas a área de TI (interno vs externo)?**
    *Avalia:* desenho organizacional.
    *Boa resposta:* Competências críticas internas, serviços comuns externos, gestão de contratos.
12. **Como lidas com um ciberataque grave como director?**
    *Avalia:* crise.
    *Boa resposta:* Gabinete de crise, contenção, comunicação, autoridades, recuperação, lições.
13. **Como desenvolves a próxima geração de líderes de TI?**
    *Avalia:* sucessão.
    *Boa resposta:* Plano de sucessão, desafios, mentoria, formação.
14. **Como cumpres regulação do sector (BNA, ARSEG, AGT)?**
    *Avalia:* conformidade sectorial.
    *Boa resposta:* Conhecer os requisitos, controlos, relatórios, auditorias.
15. **Conta uma decisão estratégica que tomaste e o resultado.**
    *Avalia:* impacto.
    *Boa resposta:* Contexto, opções, decisão, resultado medido.
