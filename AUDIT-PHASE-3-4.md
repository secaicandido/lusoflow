# Fase 3.4 — compreensão auditiva e conversação contextualizada

**Candidato 2.3.0 · 16 de Dezembro de 2026.** Base: fase 3.3, commit `3048fea3f82f4d41c4e024f3c5fad87bddda39b5` (PR #13). Proposta empilhada, sem publicação na main.

## Âmbito

20 situações originais, quatro por nível (Pré-A1, A1, A2, B1, B2) e uma para cada objectivo (quotidiano, viagem, estudos, trabalho). Cada situação contém três réplicas bilingues, uma pergunta de compreensão, um ditado diferente e uma escolha de resposta numa conversa guiada com continuação. Total: 60 novas actividades, distintas das 1.250 entradas do currículo original.

Exemplos: candongueiro, mercado, muamba, alteração de sala na faculdade, atraso no trânsito, avaria informática, contestação de factura, análise de resultados e negociação de prazo.

- Síntese de frases em sequência, voz declarada local pt-AO prioritária, alternativas pt-PT/pt-BR identificadas como outros sotaques, velocidades 0,65 e 0,86, paragem, texto bilingue a pedido.
- Feedback de acerto/erro e salto, resposta esperada, balanço temporário com indicação de tarefas assistidas ou sem escuta completa. O ditado aceita diferenças de acentuação, maiúsculas e pontuação por normalização; não é um corrector de texto livre.
- Situações ordenadas pelos termos vencidos da lição associada; desempate pelo objectivo. Ligações à lição, pronúncia e revisão do dia. Não são criadas revisões para frases novas nem atribuídos XP pelo módulo.
- Nenhuma migração ou campo de perfil, chamada externa, microfone, reconhecimento ou IA. A navegação, ocultação da página e saída interrompem a sequência. Currículo, chaves, histórico, avaliações e SRS preservados.
- Cache v9 com 15 recursos, incluindo dialogues.js.

## Testes executados

Python/Playwright, Chromium headless com servidor local, vozes simuladas e microfone virtual para regressão da etapa anterior. Corrigida uma asserção do novo teste que usava o texto renderizado sujeito à transformação visual, passando a verificar o conteúdo do botão. Adicionada a indicação de escuta incompleta; repetidas todas as oito suites na versão final.

| Comando | Código final | Cobertura verificada |
| --- | ---: | --- |
| `python3 tests/audit.py` | 0 | 250 lições, 1.250 exercícios reais, cinco níveis, perfil, retoma, XP, léxico e persistência |
| `python3 tests/assessment.py` | 0 | 100 perguntas reais, avaliações por nível, diagnósticos, importação/exportação, sincronização simulada |
| `python3 tests/quality.py` | 0 | 1.250 entradas, 593 variantes, CSP, 20 combinações de ecrã/rota mais quiz, cache, microfone e concorrência |
| `python3 tests/release.py` | 0 | 2.3.0 em /lusoflow/, PWA, cache, avaliação, XP e retoma offline |
| `python3 tests/editorial.py` | 0 | Reconstrução de 250 lições, 49 alterações editoriais, variantes e 20 desafios |
| `python3 tests/srs.py` | 0 | Intervalos adaptativos, calendário, erros, justiça da fila, XP e retoma |
| `python3 tests/pronunciation.py` | 0 | 1.250 expressões, prioridades de voz, fallback, gravação virtual de 12 segundos, privacidade e offline |
| `python3 tests/dialogues.py` | 0 | 20 situações e 60 actividades através dos controlos reais, prioridades, assistência, erros, salto, replay, 5 larguras e offline |

O teste específico confirmou as 20 combinações nível/objectivo; ordenação por termos vencidos; reprodução sequencial das três réplicas com vozes simuladas pt-AO > pt-PT > pt-BR e rejeição remota; velocidades; texto assistido; 60 actividades correctas por interface; ditado normalizado, erro e salto; balanço, ausência de escuta completa indicada, cancelamento ao sair e ocultar; larguras 320, 375, 768, 1024 e 1440 px; nenhum pedido de microfone, igualdade exacta do perfil e calendário; recarregamento offline, sem pedidos HTTP externos ou erros JS não tratados.

## Limites

- Os testes verificam a selecção e sequência da voz, não a compreensão acústica real; o áudio depende do dispositivo, podendo usar a mesma voz nos dois papéis. Não foram integradas gravações humanas angolanas nem validada a fonética ou o conteúdo por falantes regionais.
- As conversas são escolhas guiadas, não conversação livre nem avaliação de proficiência oral. O balanço de três actividades é temporário e não certifica o QECR.
- A recomendação SRS é ao nível da lição relacionada, não um novo calendário para os diálogos; as revisões existentes mantêm o seu comportamento.
- Continuam recomendados testes com Safari/Firefox, dispositivos físicos Android/iOS, professores/falantes locais e amostras de áudio autorizadas.
