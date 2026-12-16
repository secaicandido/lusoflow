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
