# LusoFlow — notas de versão

## 2.1.0 — proposta (fase 3.2)

- Repetição espaçada adaptativa por expressão, com intervalos de referência de 1, 3, 7, 14, 30, 60 e 90 dias, ajustados à dificuldade.
- Repetições antecipadas e sucessos no mesmo dia não aumentam o intervalo; erros reiniciam a progressão, e a fila roda para evitar bloqueios.
- Revisões com dificuldade de tarefa adaptada ao histórico; painel de revisões e previsão de próxima data.
- Nenhum novo campo de perfil; o algoritmo reconstrói as datas a partir do histórico existente sem afectar XP, sessões ou identificadores.
- Cache v7 e testes de calendário, retoma offline, rotação, legado, XP e interface. [Relatório](AUDIT-PHASE-3-2.md). Proposta não publicada na main.

## 2.0.1 — proposta (fase 3.1)

- Revisão editorial de 49 entradas, incluindo 13 correcções de pares bilingues e explicações/variantes; 593 variantes registadas (40 adicionais em termos líquidos).
- Desafios facultativos de produção oral ou escrita, com 20 combinações de nível e objectivo, sem XP ou avaliação automatizada.
- Ordenação de palavras aceita variantes registadas construíveis com os mesmos elementos, no quiz e nas avaliações.
- Identificadores e progresso preservados; cache offline v6 e manifesto de alterações editoriais auditável.
- [Relatório de revisão e testes](AUDIT-PHASE-3-1.md). Ainda não publicado na main.

## 2.0.0 — 2026-12-16

Segunda fase do projecto. A aplicação destina-se a francófonos que querem aprender português de Angola: gratuita, em JavaScript nativo, sem serviços de IA obrigatórios.

- 250 lições e 1.250 entradas bilingues, de Pré-A1 a B2, com 553 variantes de resposta.
- Pré-A1 para quem parte do zero, nivelamento adaptativo, quatro objectivos e metas de aprendizagem diárias.
- Avaliações finais opcionais: 20 perguntas por tentativa, diagnóstico por tarefa e situação, recomendações de revisão.
- Perfil local, histórico, XP, revisão espaçada, retoma de sessões, exportação/importação e eliminação local confirmada.
- Cache offline v5, vozes portuguesas locais, melhoria de foco/etiquetas e protecção contra gravação por separador desactualizado.
- A sincronização online e a extensão de IA permanecem desactivadas por defeito.

Auditoria: [resultados, limitações e testes](AUDIT-PHASE-2-8.md). As avaliações não certificam o QECR; revisão humana da pedagogia, testes em Safari/Firefox/dispositivos físicos e integração Supabase real continuam recomendados.

Distribuição: [GitHub Pages](https://secaicandido.github.io/lusoflow/).
