# Registos de decisão (ADR)

Um ADR regista uma decisão difícil de desfazer: o contexto, o que se decidiu e as consequências. Serve para daqui a um ano se perceber **porquê**, e não só **o quê**.

- As 12 decisões iniciais estão na tabela de [arquitetura.md, secção 11](../arquitetura.md#11-decisões-registadas).
- As novas ficam aqui, numeradas por ordem. Um ADR não se apaga: se a decisão mudar, escreve-se outro que o substitui.

| # | Decisão | Estado |
|---|---|---|
| [0001](0001-metodologia-devops.md) | Metodologia DevOps com portões de qualidade obrigatórios | Aceite |
| [0002](0002-csp-do-painel-admin.md) | CSP mais permissiva só no painel de administração | Aceite |
| [0003](0003-sessao-web-em-cookie.md) | Sessão da app web em cookie `HttpOnly`, não em `localStorage` | Aceite |
| [0004](0004-containers-fora-de-producao.md) | Containers para desenvolvimento e CI, não na produção atual | Aceite |
| [0005](0005-frontend-primeiro-com-dados-de-demonstracao.md) | Frontend primeiro, com dados de demonstração atrás de uma só porta | Aceite (a faixa "Demonstração" saiu com a 0007) |
| [0006](0006-pdf-do-cv-gerado-no-aparelho.md) | O PDF do CV gera-se no aparelho, por agora (jsPDF) | Aceite |
| [0007](0007-sem-faixa-de-demonstracao.md) | Sem a faixa "Demonstração" no topo dos ecrãs | Aceite |
| [0008](0008-recolha-de-vagas-de-todos-os-sites.md) | Recolha de vagas de todos os sites de emprego, só para estatística | Aceite |
| [0009](0009-catalogo-por-areas-a-comecar-pela-saude.md) | O catálogo cresce por áreas, a começar pela Saúde | Substituída por 0015 |
| [0010](0010-guias-completos-com-fontes-oficiais.md) | Guias completos das profissões com fontes oficiais, um grupo de cada vez | Aceite |
| [0011](0011-catalogo-de-cursos-e-planos-de-estudos.md) | Catálogo de cursos reais e planos de estudos dos decretos | Aceite |
| [0012](0012-conta-obrigatoria-e-onboarding-adaptativo.md) | Conta obrigatória e onboarding adaptativo com guia e voz | Aceite (a voz mudou com a 0013; a conta obrigatória, com a 0021) |
| [0013](0013-voz-do-guia-em-audio-pre-gerado.md) | A voz do guia é áudio gerado de antemão | Aceite |
| [0014](0014-pagina-publica-do-cartao.md) | A página pública do cartão guarda só o que a pessoa escolheu | Aceite |
| [0015](0015-catalogo-largo.md) | Catálogo largo: todas as áreas desde o MVP | Aceite |
| [0016](0016-kursos-livro-tecnico.md) | Kursos: cursos como livro técnico, progresso e certificado no aparelho | Aceite |
| [0017](0017-teste-vocacional-geral-com-valencias.md) | Teste vocacional geral com valências | Aceite |
| [0018](0018-link-da-familia-com-dados-no-fragmento.md) | Link para a família com os dados no fragmento (#) | Aceite |
| [0019](0019-backend-e-migracao-dos-dados.md) | Backend em Laravel e migração dos dados do frontend | Aceite |
| [0020](0020-cobertura-do-frontend-temporaria.md) | Cobertura do frontend abaixo de 90%, temporariamente, com calendário para voltar | Aceite |
| [0021](0021-explorar-sem-conta.md) | Explorar sem conta; o registo só aparece quando a pessoa guarda, comenta ou faz o plano | Aceite |
| [0022](0022-gitleaks-ignora-o-vendor-do-ramo-deploy.md) | O Gitleaks ignora o `vendor/` do ramo `deploy` (código de terceiros), e só isso | Aceite |
| [0023](0023-resumo-das-noticias-por-ia.md) | Cada notícia traz um resumo com os dados que importam (excerto por regras; IA opcional com chave) | Aceite |
| [0024](0024-plano-kaye-plus.md) | Kayé Plus: 1.999 Kz por mês, atrás de uma flag, sem cobrar nada ainda | Aceite |
| [0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md) | Kursos diários: um tópico por dia na conta grátis, certificado só no Plus, e o fim do "tudo grátis" | Aceite |
| [0026](0026-papeis-2fa-copias-e-saude.md) | Papéis da equipa (spatie), 2FA obrigatória no painel, lista de espera cifrada, saúde com token, Pulse, cópias S3 com teste de reposição | Aceite |
| [0027](0027-ia-por-mcp-e-propostas.md) | A IA liga-se por MCP e só escreve propostas; pesquisa em fila com orçamento diário; o import respeita as aprovações | Aceite |
| [0028](0028-painel-completo.md) | Painel completo gerado das tabelas (uma classe base), edições do painel protegidas do import, definições cifradas na base de dados, "Colar vaga" | Aceite |
| [0029](0029-cache-em-ficheiros.md) | As leituras públicas da API não usam a base de dados: respostas, limites de pedidos e definições em ficheiros (contador exato com cadeado), Pulse sem as leituras da cache | Aceite |
| [0030](0030-mentores-contribuem.md) | Os mentores contribuem dentro do Kayé: mentoria grátis e sem preços, papel `mentor` (revisão de entrevistas e CVs, simulações, publicações), anúncios de terceiros só por ligação externa e fora das recomendações | Aceite |
| [0031](0031-instituicoes-reclamam-a-pagina.md) | As instituições reclamam a sua página (a equipa verifica e liga a conta) e propõem alterações aos seus dados, que um revisor aprova como as da IA; cursos e preços numa segunda fase | Aceite |
| [0032](0032-instituicoes-cursos-e-precos.md) | As instituições propõem a faculdade, a duração e a propina dos seus cursos (sempre com o ano letivo); um revisor aprova, a app mostra "Indicado pela instituição" e o import não lhe toca | Aceite |
| [0033](0033-ranking-figurinha-e-preparacao.md) | Ranking Kayé por ligas semanais só com pontos corrigidos no servidor, pseudónimo e menores fora; figurinha do Kayé; Preparação para a Universidade e o Trabalho (grátis limitada, plano no Plus); lembretes de estudo; regra dos testes destes prompts | Aceite |
| [0034](0034-ci-e-a-fonte-de-verdade-dos-testes.md) | Os testes correm só no CI, a fonte de verdade: localmente só os hooks de formatação e lint; merge só com o CI verde no último commit | Aceite |
| [0035](0035-certificado-de-reconhecimento.md) | Kursos: sai a faixa "Versão de teste"; o certificado passa a ser de reconhecimento, sem marca de água, com novo desenho (logótipo, Montserrat, selo do aproveitamento) | Aceite |
| [0036](0036-app-android-so-de-consumo.md) | App Android: só consumo (paga-se no site), sem paywall, com esqueleto próprio e separadores Hoje, Praticar, Explorar e Eu | Aceite |

Modelo para um novo ADR:

```markdown
# NNNN. Título

Data · Estado: Proposta | Aceite | Substituída por NNNN

## Contexto
## Decisão
## Consequências
```
