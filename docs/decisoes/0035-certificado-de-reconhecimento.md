# 0035. Kursos: certificado de reconhecimento, sem a faixa "Versão de teste"

5 de dezembro de 2026 · Estado: Aceite (substitui uma parte da [0016](0016-kursos-livro-tecnico.md) e da [0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md))

## Contexto

- A [0016](0016-kursos-livro-tecnico.md) pôs uma faixa "Versão de teste: o conteúdo está em revisão e o certificado ainda não tem validade." em todos os ecrãs dos Kursos e a marca de água "SEM VALIDADE" no certificado. A [0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md) previa tirá-las quando houvesse verificação no servidor.
- Os Kursos já são o centro do produto (tópico diário, exame, certificado no Plus) e o certificado tinha um aspeto pobre (tarefa do roadmap de 3/12/2026).
- O Eduardo pediu (5/12/2026) para tirar o aviso e redesenhar o certificado como um reconhecimento do Kayé: quem termina um Kurso em kayeangola.com recebe-o, com o aproveitamento que teve.

## Decisão

- A faixa sai de todos os ecrãs dos Kursos. O componente `TestBanner` e o texto `kursos.banner` foram apagados.
- O certificado chama-se **Certificado de reconhecimento**: "atribuído a [nome], por ter terminado o Kurso Kayé [curso · nível] em kayeangola.com, com um aproveitamento de [X%]". Sem marca de água.
- Não diz que vale como grau ou curso reconhecido: é formação livre do Kayé ("Formação livre do Kayé · kayeangola.com", com as horas de estudo e o código). A nota da página da carreira ("Um certificado online não substitui um curso reconhecido em Angola") mantém-se.
- Desenho aprovado pelo Eduardo (5/12/2026), em `certificatePdf.ts`:
  - A4 deitado; texto à esquerda em fundo claro; à direita, uma faixa azul-noite com cápsulas e círculos que sobem como o traço do logótipo; o aproveitamento num selo dourado na borda da faixa.
  - Uma só fonte, a Montserrat (a mesma TTF dos CVs, `public/fonts/cv/`), sem espaçamento extra entre letras.
  - O logótipo horizontal do Kayé (`public/certificate/kaye-logo.png`) com "Mentoria Académica e de Carreira" por baixo.
  - Sem rede, o PDF sai na mesma, em Helvetica e sem logótipo.
- O curso entra no CV sem "(versão de teste, sem validade)".
- O resto da 0016 mantém-se: o PDF é gerado no aparelho e o conteúdo vem só de fontes livres.

## Consequências

- O certificado ainda não tem verificação pública: o código está no PDF, mas não há página que o confirme. Fica para quando houver o código de verificação no servidor (roadmap, prompt dos Kursos diários).
- Sem a faixa, quem lê um Kurso já não vê que o conteúdo ainda está em revisão. Os erros que aparecerem corrigem-se como os da restante app.
