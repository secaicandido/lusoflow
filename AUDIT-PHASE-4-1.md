# Etapa 4.1 — desafios e emblemas

Versão 3.1.0. O calendário local alterna quatro objectivos. As metas de diversidade usam conjuntos de chaves. A meta de acertos conta respostas correctas, incluindo repetições. Uma sessão incompleta só contribui no dia em que é concluída. O botão dá prioridade à retoma, depois a uma revisão adequada ou a uma lição do nível. Não cria sessões artificiais.

A estrela de cada dia e os três emblemas dos últimos sete dias são derivados do histórico, incluindo dias anteriores à actualização. O quadro reflecte uma janela móvel, sem alterar XP, resultados, perfil ou prazos de revisão. A mudança de dia actualiza o cartão sem interromper a tarefa em curso. O relógio e o fuso do aparelho determinam o dia.

## Verificação

Executar os testes da etapa anterior com LUSO_PREVIOUS apontado à versão 3.0.0 e acrescentar `python3 tests/challenges.py`. O teste usa o fuso de Luanda e um relógio controlado. Verifica as quatro metas, chaves repetidas, retoma via botão, pontuação única por sessão, recarga offline, mudança de dia, janela móvel e três emblemas. O primeiro ensaio de actualização revelou que um separador da 3.0.0 aberto antes da primeira instalação não recebia o aviso seguinte. A 3.1.0 acompanha também a tomada de controlo inicial. O teste de migração reabre a versão anterior já instalada antes de simular a troca.

As 16 suites passaram no ensaio final, incluindo a passagem de 3.0.0 para 3.1.0. A bateria multiplataforma percorre uma selecção de fluxos nos três motores. O teste dedicado aos desafios usa Chromium.
