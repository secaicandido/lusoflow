# Fase 3.6 — compreensão leitora e produção escrita

**Candidato 2.5.0 · 16 de Dezembro de 2026.** Base: fase 3.5, commit `044565b3038dc6c91e6da7b7a0e934b20e1b3f61` (PR #15). Proposta separada, sem publicar na main.

## Âmbito

20 documentos originais fictícios e bilingues, quatro por nível do Pré-A1 ao B2, um por objectivo (quotidiano, viagem, estudos, trabalho). A extensão dos textos aumenta entre os cinco níveis: mensagens e placas, listas, avisos, receitas, e-mails, relatos, artigos fictícios, sínteses académicas e cartas profissionais. São exemplos pedagógicos inspirados no contexto angolano, não notícias, horários ou avisos reais.

- 80 actividades novas: 40 questões de interpretação, 20 completamentos escritos a partir dos textos e 20 produções orientadas. Distintas das 1.250 entradas, 60 actividades de diálogo e 75 de gramática.
- Tradução francesa opcional sinalizada após consulta; compreensão com evidência textual e completamentos com correcção de acentos e normalização de caixa, espaços e Unicode.
- Propostas de escrita com objectivos indicativos de extensão, contador de palavras, exemplo possível, três critérios específicos de auto-avaliação. Modificar a redacção após consultar o exemplo reinicia a lista de revisão.
- Balanço de 3 actividades corrigidas separado da redacção auto-avaliada, sem nota de qualidade linguística. Nenhuma avaliação automática de texto livre.
- Recomendações pela quantidade de expressões vencidas na lição associada, desempate pelo objectivo; ligações à lição e à revisão. Sem atribuir XP, adicionar registos ou alterar prazos.
- Redacções temporárias em memória: descarte ao concluir, sair ou recarregar; não entram no perfil, ficheiro de exportação ou sincronização. Nenhum envio de texto, pedido de microfone ou IA. Estrutura explícita de consigna, critérios e exemplo para eventual avaliação futura, não implementada.
- Cache v11 com 17 recursos, incluindo literacy.js.

## Testes executados

Python/Playwright, Chromium headless e servidor local. Regressão de voz simulada e gravação por microfone virtual nos módulos anteriores. A primeira execução do teste novo detectou um escape incorrecto de quebra de linha na expressão JavaScript do próprio teste; a asserção foi corrigida. As dez suites foram novamente executadas na versão final.

| Comando | Código final | Cobertura verificada |
| --- | ---: | --- |
| `python3 tests/audit.py` | 0 | 250 lições, 1.250 exercícios reais, cinco níveis, perfil, retoma, XP, léxico e persistência |
| `python3 tests/assessment.py` | 0 | 100 perguntas nos cinco níveis, diagnósticos, retoma, exportação/importação e sincronização simulada |
| `python3 tests/quality.py` | 0 | 1.250 entradas, 593 variantes, CSP, ecrãs, cache, concorrência e privacidade |
| `python3 tests/release.py` | 0 | 2.5.0 em /lusoflow/, PWA, cache, avaliação, XP e retoma offline |
| `python3 tests/editorial.py` | 0 | Reconstrução de 250 lições, 49 alterações editoriais, 593 variantes e 20 desafios |
| `python3 tests/srs.py` | 0 | Intervalos adaptativos, calendário, erros, justiça da fila, XP e retoma |
| `python3 tests/pronunciation.py` | 0 | 1.250 expressões, vozes locais, fallback, microfone virtual, privacidade e offline |
| `python3 tests/dialogues.py` | 0 | 20 situações, 60 actividades, assistência, erros, salto, cinco larguras e offline |
| `python3 tests/grammar.py` | 0 | 25 tópicos, 9 tabelas e 75 actividades, acentuação, tokens, ajuda e offline |
| `python3 tests/literacy.py` | 0 | 20 documentos, 80 actividades, progressão de extensão, apoio bilingue, escrita, privacidade e offline |

O teste específico confirmou 20 combinações nível/objectivo, crescimento estrito da extensão entre níveis, exemplos de escrita dentro da extensão indicativa, prioridades SRS, assistência por tradução, interpretação e completamento, contador de palavras e entrada vazia, texto semelhante a HTML sem injecção, reinício dos critérios após editar, separação de balanços, 80 actividades via controlos renderizados, respostas erradas, salto, repetição, descarte do rascunho na conclusão e saída, adaptação a 320, 375, 768, 1024 e 1440 px, ausência de microfone, igualdade exacta do perfil e calendário, recarregamento offline, zero pedidos HTTP externos ou erros não tratados.

## Limites e próximos passos

- A extensão crescente dos textos é um indicador de progressão editorial, não uma validação de níveis QECR. Os documentos e traduções necessitam de revisão por professores/falantes de português de Angola e francês; não foi feita avaliação humana externa.
- A escrita livre é auto-avaliada, sem classificação automática nem certificação. Uma resposta válida pode diferir do exemplo. O contador usa palavras separadas por espaços.
- Não foi criado sistema de salvamento de redacções, nem calendário próprio para este módulo. O aluno é informado de que o rascunho será descartado; qualquer persistência futura requer opção explícita e política de privacidade.
- Testes em dispositivos físicos, Safari/Firefox e com estudantes reais continuam recomendados.
