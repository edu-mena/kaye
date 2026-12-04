# 0034. O CI é a fonte de verdade dos testes

4 de dezembro de 2026 · Estado: Aceite

## Contexto

- O [ADR 0001](0001-metodologia-devops.md) e o CLAUDE.md pediam que se corressem localmente os mesmos portões que o CI antes de dar uma tarefa por feita.
- No prompt 5 do ranking (4/12/2026), uma tarefa de uma hora gastou cerca de 30 minutos só em testes locais: a suite completa do Vitest com cobertura (717 s, dos quais só 19% a correr testes; o resto a preparar o ambiente de cada ficheiro), o build e os testes end-to-end (8 min).
- O CI corre tudo isso em cada PR, e mais (auditorias, Semgrep, Gitleaks, Trivy, end-to-end contra o container de produção). Correr tudo também localmente é repetir o trabalho do CI.
- O deploy corre em cada push para o `main`, sem esperar pelo CI: o que protege a produção é só não fazer merge sem o CI verde.

## Decisão

O Eduardo decidiu a 4/12/2026: **os testes correm só no CI.**

1. **O CI é a fonte de verdade.** Um PR só entra no `main` com **todos os jobs do CI verdes no último commit**. Se um commit novo chega ao PR (um merge, uma correção), espera-se pelo CI outra vez antes do merge.
2. **Localmente não se corre nenhum teste** (nem Vitest, nem PHPUnit, nem end-to-end), nem a cobertura, nem o build. Ficam só os *hooks* do lefthook que já correm sozinhos em cada commit (formatação e lint, alguns segundos).
3. **Se o CI falhar, corrige-se no mesmo PR**, com um commit novo, e espera-se pelo CI verde.
4. A mutação manual de um controlo de segurança (desligá-lo e ver um teste falhar) também se faz no CI: um commit com o controlo desligado, o CI vermelho a provar que um teste o apanha, e um commit que o volta a ligar.

Nenhum portão muda: os mesmos limites (PHPStan no máximo, cobertura, zero avisos, duplicação ≤ 3%, CSP estrita) continuam a bloquear o merge, só que no CI.

## Consequências

- Uma alteração fica pronta para PR sem esperar por testes locais: o tempo de espera passa a ser o do CI, em paralelo com o resto do trabalho.
- Uma falha pode aparecer só no CI, alguns minutos depois de abrir o PR. É aceitável: corrige-se no mesmo PR, e nada chega ao `main` sem o CI verde.
- Com a proteção do `main` ainda por configurar ([engenharia.md](../engenharia.md#fluxo-de-trabalho)), a regra 1 depende de disciplina: quem faz o merge confirma o CI verde. Quando a proteção estiver ligada, o GitHub passa a garanti-lo.
