# 0031. As instituições reclamam a sua página e propõem alterações, que a equipa revê

2 de dezembro de 2026 · Estado: Aceite

## Contexto

- O roadmap (Fase 4) previa que as instituições "reclamam a sua página e atualizam cursos e preços".
- O [ADR 0030](0030-mentores-contribuem.md) já criou as contas de instituição, mas só a equipa as liga no painel, e por agora só servem para anunciar.
- O catálogo já aceita propostas da IA e do painel: a tabela `revisions`, as regras de cada campo em `ContentTypes` e a aprovação por um revisor ([ADR 0027](0027-ia-por-mcp-e-propostas.md), [ADR 0028](0028-painel-completo.md)).
- O Kayé mostra dados com fonte e data. Nada pago entra nas recomendações (CLAUDE.md).

## Decisão

1. **Reclamar a página.** Na página de uma instituição real e publicada, uma pessoa com conta e maior de 18 anos diz qual é o seu cargo e porque fala pela instituição (`institution_claims`).
   - A equipa verifica fora da app: telefone da instituição, documento ou email do domínio oficial.
   - Depois aceita no painel, o que liga a conta com as regras de sempre (até 3 contas, uma instituição por conta), ou recusa com uma nota.
   - Cada pessoa tem no máximo um pedido à espera. As instituições de "Exemplo" não se reclamam.
2. **Propor alterações à página.** Uma conta de instituição propõe mudanças aos seus próprios dados: `summary` (só em português; o inglês e o francês vêm da tradução), `website`, `phone`, `email`, `address`, `maps_url` e `min_age`.
   - Cada proposta é uma `revision` normal, com o autor e uma fonte: o site da instituição, ou a ligação que ela indicar.
   - Um revisor (`content.publish`) aprova ou rejeita, como as da IA.
   - O nome, o tipo e a natureza (pública ou privada) ficam com a equipa. A instituição nunca escreve diretamente no catálogo.
3. **Cursos e preços** ficam para uma segunda fase, com um ADR próprio. Precisam de tipos novos em `ContentTypes` (`course_offer`, `tuition_fee`) e de decidir como se mostra um preço dado pela instituição (por exemplo, "indicado pela instituição a <data>").
4. **Sem pagamentos.** Reclamar e propor é grátis. Uma instituição com conta não aparece antes das outras e não muda nenhuma recomendação.

## Consequências

- O revisor passa a ver na lista de propostas as da IA, as do painel e as das instituições, cada uma com o seu autor.
- Os campos aprovados deixam de ser escritos pelo `kaye:import` (regra do ADR 0027), por isso a página fica como a instituição a corrigiu.
- `institution_claims` guarda o nome da conta e o que a pessoa escreveu. É dado pessoal: só quem gere a equipa (`staff.manage`) o vê, e vai com a conta.
