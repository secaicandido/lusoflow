# Fase 3.7 — consolidação e auditoria integrada

**Candidato 2.6.0 · 16 de Dezembro de 2026.** Base de trabalho da fase 3.6, commit `038baff99b67120c4e7f3888ab13fbea7a4d79c1` (PR #16). Proposta numa branch separada, sem publicação na main.

## Alterações

- Ligação de salto para o conteúdo principal e indicação de navegação activa. Os exercícios de construção frásica, incluindo a avaliação de nível, identificam as acções de adicionar e retirar e preservam o foco após a alteração. A frase construída é anunciada por uma região de estado.
- Agrupamento do histórico numa passagem pelos registos. O histórico apresenta até 30 dias por página, mantendo as métricas e a navegação por teclado.
- O índice normalizado do léxico é construído na primeira pesquisa. A pesquisa continua a aceitar português e francês e mantém a paginação existente.
- Removida a revalidação diária de todos os recursos em cada perfil. O ciclo de actualização do service worker gere a instalação do conjunto completo. A cache passa a v12, com 17 URLs.
- Sem alterações ao formato do perfil, às chaves das expressões, aos critérios de XP ou ao calendário de revisão. Mantêm-se as funcionalidades dos laboratórios e as opções de exportação e importação.

## Testes executados

Servidor HTTP local, Python, Playwright e Chromium headless. Todas as 11 suites terminaram com código 0 na versão candidata.

| Comando | Resultado | Cobertura |
| --- | ---: | --- |
| `python3 tests/audit.py` | 0 | 250 lições, 1.250 entradas, cinco níveis, XP, revisão, retoma e léxico |
| `python3 tests/assessment.py` | 0 | Avaliações, limiares, retoma, exportação e sincronização simulada |
| `python3 tests/quality.py` | 0 | 593 variantes, CSP, cache, privacidade, perfil e concorrência |
| `python3 tests/release.py` | 0 | Instalação em subdirectório, PWA e retoma offline |
| `python3 tests/editorial.py` | 0 | Reconstrução do currículo, variantes e ordenação |
| `python3 tests/srs.py` | 0 | Intervalos adaptativos, fila, XP e retoma |
| `python3 tests/pronunciation.py` | 0 | Voz local, microfone virtual, limites e descarte |
| `python3 tests/dialogues.py` | 0 | 60 actividades de diálogo e escuta |
| `python3 tests/grammar.py` | 0 | 25 tópicos e 75 actividades |
| `python3 tests/literacy.py` | 0 | 20 documentos, 80 actividades e descarte da escrita |
| `python3 tests/consolidation.py` | 0 | Teclado, foco, histórico extenso, 40 combinações de ecrã e página, offline e perfil intacto |

O teste de consolidação compara os totais agrupados com o algoritmo anterior em 1.500 sessões distribuídas por 750 dias. Confirma uma visita por sessão no agrupamento, 25 páginas de 30 dias e manutenção do foco na construção de frases. Verifica também ausência de pedidos HTTP externos no fluxo local testado.

## Limites

- A redução de trabalho no histórico é estrutural. Não foi medido um ganho de latência em dispositivos reais. Os módulos JavaScript continuam a ser carregados na abertura.
- A acessibilidade foi verificada por testes de teclado, nomes de controlos, foco e larguras de 320 a 1440 px. Falta uma avaliação manual com leitores de ecrã e utilizadores com deficiência. Não se declara conformidade WCAG.
- O funcionamento offline depende da instalação inicial completa. A actualização de um separador já aberto pode exigir reabertura. É necessário aumentar a versão da cache quando os recursos distribuídos mudarem.
- A qualidade das vozes, a instalação PWA e a ergonomia em Safari, Firefox e dispositivos físicos continuam por validar. A sincronização foi testada com respostas simuladas.

## Verificação complementar de acessibilidade

O teste adicional usa Chromium com o perfil táctil emulado Pixel 5. O axe-core verifica as regras automáticas das etiquetas wcag2a, wcag2aa, wcag21a e wcag21aa nas páginas de percurso, léxico, progresso, avaliação, pronúncia, diálogos, gramática e leitura. O Guidepup percorre o início de cada documento renderizado, reconstruído em jsdom, e verifica os anúncios da ligação de salto, navegação, conteúdo principal e título. A paginação do léxico passa a focar o primeiro título e a pesquisa anuncia a quantidade de lições e a página.

Para repetir na raiz do projecto com Node 24 e o Playwright configurado conforme o README, executa os comandos seguintes. As dependências são exclusivas dos testes.

```sh
audit_dir=$(mktemp -d)
npm install --prefix "$audit_dir" @guidepup/virtual-screen-reader@0.33.0 jsdom@26.1.0 axe-core@4.14.1
NODE_PATH="$audit_dir/node_modules" python3 tests/accessibility.py
```

### Protocolo em aparelhos físicos ainda por executar

Usar um perfil de teste em Android com Chrome e TalkBack e em iPhone com Safari e VoiceOver. Registar modelo, versões do sistema, navegador e leitor, resultado esperado e anúncio observado em cada passo.

1. Percorrer a navegação por gestos e activar a ligação de salto. Confirmar que o leitor passa ao conteúdo principal.
2. Pesquisar «água» no léxico e limpar a pesquisa. Avançar uma página e confirmar o anúncio do primeiro título e a ausência de perda de foco.
3. Num quiz e numa avaliação, adicionar e retirar uma palavra. Confirmar a ordem anunciada, a possibilidade de corrigir e o acesso à validação.
4. Ampliar o texto, rodar o aparelho e verificar se todos os controlos continuam utilizáveis. Reabrir sem rede após a instalação e confirmar o progresso.

A leitura virtual não reproduz a voz, os gestos nem o comportamento das tecnologias assistivas nativas. Estes ensaios físicos permanecem em aberto.

O ensaio complementar passou nas oito páginas, sem violações detectadas pelas regras automáticas seleccionadas. O teste táctil de mudança de página do léxico também passou.

## Avaliação WCAG 2.2 AA em curso

Referência normativa [WCAG 2.2 do W3C](https://www.w3.org/TR/WCAG22/#conformance-reqs). O objectivo abrange os critérios A e AA nas páginas completas e em todos os passos de cada processo. Esta matriz de trabalho identifica o que exige revisão. Nenhum grupo recebe aprovação integral pela mera ausência de alertas.

O comando complementar acima inclui agora a etiqueta wcag22aa. Foram verificados 17 estados com axe-core (cinco passos de inscrição, oito páginas, perfil, lição, primeira pergunta e respectivo feedback). A passagem inicial detectou baixo contraste durante a entrada do painel. Retirámos a transição de opacidade e mantivemos o movimento breve. A repetição terminou sem violações automáticas nas regras seleccionadas. Os testes com leitor virtual continuam limitados às oito páginas.

| Critérios | Evidência e trabalho restante |
| --- | --- |
| 1.1.1, 1.2.1–1.2.5 | Verificar a equivalência das transcrições em cada modo de áudio e documentar a aplicabilidade dos critérios de multimédia sincronizada. |
| 1.3.1–1.3.5 | Nomes e títulos testados por amostragem. Rever ordem de leitura, orientação, tabelas e identificação dos campos pessoais. |
| 1.4.1–1.4.5, 1.4.10–1.4.13 | Reforçados os limites dos campos. Oito páginas sem transbordo horizontal a 320 px com espaçamento aumentado. Inspeccionar cortes internos, zoom, contraste de estados interactivos e controlo do áudio. |
| 2.1.1, 2.1.2, 2.1.4 | Teclado nos avatares e ordenação, Escape no perfil. Percorrer também gravação, recuperação de dados e todos os diálogos. |
| 2.2.1, 2.2.2, 2.3.1 | Animações decorativas limitadas a um ciclo. Rever o limite de gravação, temporizações e flashes. |
| 2.4.1–2.4.7, 2.4.11 | Ligação de salto, foco e títulos testados parcialmente. Verificar foco visível e desobstruído com zoom e teclado virtual em cada etapa. |
| 2.5.1–2.5.4, 2.5.7, 2.5.8 | Toque emulado no léxico e teste automático de alvos. Rever cancelamento de gestos, dimensões, alternativas e comandos por voz. |
| 3.1.1, 3.1.2 | Francês no documento e português angolano no léxico e transcrição do quiz. Rever alternância de idioma em todo o conteúdo. |
| 3.2.1–3.2.4, 3.2.6 | Rever previsibilidade da navegação, mudanças de contexto e consistência da ajuda. |
| 3.3.1–3.3.4, 3.3.7, 3.3.8 | Acrescentadas etiquetas visíveis. Exercitar erros, confirmação de eliminação, entradas repetidas e autenticação quando activada. |
| 4.1.2, 4.1.3 | Selecções expostas com aria-pressed, nome do diálogo pelo título e anúncios de estado. Verificar anúncios dinâmicos com tecnologias assistivas nativas. |

Para encerrar cada critério, registar versão, fluxo, ambiente, evidência, resultado e justificação de eventuais exclusões. Corrigir e repetir falhas antes de emitir qualquer declaração de conformidade.
