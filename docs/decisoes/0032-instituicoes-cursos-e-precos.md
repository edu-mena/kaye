# 0032. As instituições propõem a duração e a propina dos seus cursos

2 de dezembro de 2026 · Estado: Aceite

## Contexto

- O [ADR 0031](0031-instituicoes-reclamam-a-pagina.md) deixou os cursos e os preços para uma segunda fase.
- Hoje a duração e o horário de muitos cursos são estimados pelo nível e pelo tipo de instituição. A propina só aparece quando há uma fonte publicada (`tuition_fees`); sem ela, a app estima uma faixa (`domain/fees.ts`).
- Muitas instituições angolanas não publicam a propina no site. Quem a sabe com certeza é a própria instituição.
- As propostas passam pelo motor de revisões ([ADR 0027](0027-ia-por-mcp-e-propostas.md)), que trabalha com linhas identificadas por `slug`. `course_offers` tem `slug`, mas `tuition_fees` não.

## Decisão

1. **O que a instituição propõe em cada um dos seus cursos:**
   - a duração, em meses;
   - a faculdade ou a escola;
   - a propina mensal, em kwanzas, sempre com o ano letivo a que se refere ("2026/27").
2. **Uma proposta é uma `revision` do curso** (`course_offer`), como as alterações à página.
   - A propina e o ano letivo são dois campos do curso, `monthly_fee` e `fee_year`, que não são colunas. Quando um revisor aprova a proposta, o curso escreve-os em `tuition_fees`: uma linha por curso e ano letivo, marcada `stated_by_institution`.
   - Um revisor aprova ou rejeita a proposta, e a instituição nunca escreve diretamente.
   - Só se propõe para cursos da própria instituição.
3. **Como se mostra o preço:** "Indicado pela instituição · 2026/27", com a ligação para a fonte que ela indicou (por omissão, o site dela). Fica claro que não foi o Kayé a encontrá-lo numa página pública, mas que um revisor o leu.
4. **O import não toca numa propina indicada pela instituição**, tal como não toca nos campos aprovados.
5. **Fora desta fase:**
   - Cursos novos: a instituição pede-os à equipa, que os cria no painel, porque precisam de um curso do catálogo e de carreiras ligadas.
   - O horário e o plano de estudos.
6. **Sem vantagem:** uma propina indicada conta como qualquer propina publicada. Não muda a ordem das listas nem as recomendações, e não há pagamentos.

## Consequências

- O revisor vê as propostas de propina na mesma lista das outras, com o valor anterior ao lado.
- Uma propina nova para outro ano letivo não apaga a do ano anterior. A app mostra a mais recente.
- Se uma instituição indicar um preço errado de propósito, o revisor rejeita-o. Se já estiver publicado, a equipa corrige-o no painel, como qualquer propina.
