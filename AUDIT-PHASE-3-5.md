# Fase 3.5 — laboratório de gramática e construção frásica

**Candidato 2.4.0 · 16 de Dezembro de 2026.** Base: fase 3.4, commit `5bd52d6b3e4873668d31ab9419b55d6af269f161` (PR #14). Proposta separada, sem publicar na main.

## Âmbito

25 tópicos originais, cinco por nível (Pré-A1, A1, A2, B1, B2), com explicações contrastivas em francês, exemplos bilingues, 9 tabelas de conjugação com as pessoas correntes e 75 actividades novas (escolha, completamento e construção frásica). São distintas das 1.250 entradas do currículo e das 60 actividades de diálogos.

- Artigos, género, número, concordância, interrogação, negação, ser/estar, ter/ir, possessivos, preposições, contracções, comparação, pronomes, tempos passados, subjonctivo/conjuntivo, condicional, infinitivo pessoal, voz passiva, discurso indirecto e falsos amigos.
- Correcção do completamento com normalização NFC, maiúsculas e espaços, preservando diferenças de acentuação (por exemplo tem/têm, a/à); formas alternativas explicitamente registadas. Não é um corrector de texto livre.
- Construção com palavras seleccionáveis, identificadores distintos para ocorrências repetidas, anulação do último, limpeza e controlo de completude. A correcção é relativa à ordem do modelo, não juízo sobre todas as ordens possíveis.
- Explicações antes da prática e consulta opcional durante o exercício, acertos/erros/saltos, indicação de consulta no balanço temporário.
- Recomendação dos tópicos pela quantidade de expressões vencidas na lição associada, links para a lição e revisão. Nenhuma escrita de perfil, XP, histórico ou calendário.
- Cache v10 com 16 recursos, incluindo grammar.js; nenhum serviço externo, IA, reconhecimento ou microfone no laboratório.

## Testes executados

Python/Playwright, Chromium headless com servidor local, microfone virtual e vozes simuladas nas regressões anteriores. Foi reforçado um exemplo de ordenação para incluir palavras repetidas e clarificada a formulação de alguns exemplos; repetidas todas as nove suites na versão final.

| Comando | Código final | Cobertura verificada |
| --- | ---: | --- |
| `python3 tests/audit.py` | 0 | 250 lições, 1.250 exercícios reais, cinco níveis, perfil, retoma, XP, léxico e persistência |
| `python3 tests/assessment.py` | 0 | 100 perguntas nos cinco níveis, diagnósticos, retoma, importação/exportação e sincronização simulada |
| `python3 tests/quality.py` | 0 | 1.250 entradas, 593 variantes, CSP, ecrãs, cache, microfone, concorrência e privacidade |
| `python3 tests/release.py` | 0 | 2.4.0 em /lusoflow/, PWA, cache, avaliação, XP e retoma offline |
| `python3 tests/editorial.py` | 0 | Reconstrução de 250 lições, 49 alterações editoriais, 593 variantes e 20 desafios |
| `python3 tests/srs.py` | 0 | Intervalos adaptativos, calendário, erros, justiça da fila, XP e retoma |
| `python3 tests/pronunciation.py` | 0 | 1.250 expressões, vozes locais, fallback, gravação virtual, privacidade e offline |
| `python3 tests/dialogues.py` | 0 | 20 situações, 60 actividades, prioridade, assistência, erros, salto, cinco larguras e offline |
| `python3 tests/grammar.py` | 0 | 25 tópicos, 9 tabelas, 75 actividades, acentos, tokens repetidos, ajuda, anulação, reinício, resultado, cinco larguras e offline |

O teste específico confirmou cinco tópicos por nível, nove tabelas, ordenação por expressões vencidas, sensibilidade aos acentos com equivalência Unicode, indicação de consulta da regra, 75 actividades via controlos renderizados, selecção de palavras pelo identificador, incluindo repetições, correcção de resposta errada, salto, ordem invertida, repetição, larguras 320, 375, 768, 1024 e 1440 px, ausência de pedido de microfone, igualdade exacta do perfil em memória e armazenamento e do calendário SRS, recarregamento offline, sem pedidos HTTP externos ou erros JavaScript não tratados.

## Limites e próximos passos

- Os exemplos contrastivos foram redigidos para o projecto; não substituem revisão pedagógica por professores de português de Angola e francês. Não abrangem toda a gramática do QECR nem todas as variantes regionais.
- Os modelos de ordenação e completamento são fechados; outras formulações correctas podem existir. O balanço é temporário, não certificado, sem pontuação de proficiência ou XP.
- SRS recomenda tópicos por lição associada, sem criar calendário próprio para os exercícios gramaticais.
- Continuam recomendados testes em dispositivos físicos, Safari/Firefox, com falantes angolanos e francófonos.
