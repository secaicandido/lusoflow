# Estatísticas de aprendizagem

Em **Progrès → Mes tendances**, o aluno pode verificar se acertou mais vezes, identificar os temas que ainda exigem prática e retomar uma lição. O painel aparece após a primeira sessão concluída. O balanço de fim de sessão e a vista semanal mantêm os seus próprios controlos.

## Como se calculam os resultados

O painel lê as respostas dos quizzes de lições e das revisões concluídas no dispositivo. Ficam de fora os rascunhos, os registos futuros, os testes de nível e as actividades dos laboratórios. Os dias seguem a data local registada na conclusão da sessão.

| Escolha | Intervalo | Comparação |
| --- | --- | --- |
| 7 jours | Hoje e os seis dias anteriores, um valor por dia | Os sete dias imediatamente anteriores a esse intervalo |
| 30 jours | Hoje e os 29 dias anteriores, em seis blocos de cinco dias | Os 30 dias imediatamente anteriores a esse intervalo |
| Tout | Da primeira sessão até hoje, em até sete blocos | Sem período anterior |

Cada resposta conta uma vez, incluindo tentativas repetidas. Por exemplo, acertar a única pergunta de uma revisão e depois duas das cinco perguntas de uma lição dá três acertos em seis tentativas, ou 50 %. O painel subtrai as percentagens arredondadas dos dois períodos e só apresenta a diferença quando há respostas em ambos. Os exercícios podem ter graus de dificuldade diferentes. A diferença descreve o histórico de acertos e não certifica um nível de proficiência.

As vistas por nível e tema usam a chave de cada expressão para encontrar a lição de origem. Uma revisão que mistura B2 e C1 contribui para ambos, mesmo que o aluno tenha entretanto mudado o nível no perfil.

Uma expressão falhada várias vezes conta uma vez no total de expressões com erros. Considera-se recuperada se a última tentativa do período foi correcta. Para ordenar respostas do mesmo dia, usa-se a ordem das sessões guardadas. A sugestão abre a lição com mais expressões distintas ainda por recuperar. Em caso de empate, escolhe-se o menor identificador de lição. Se houver um rascunho, a aplicação retoma-o.

## Privacidade e compatibilidade

[insights.js](insights.js) calcula os valores ao abrir o painel ou ao mudar o intervalo. Não cria novas chaves de armazenamento nem envia dados. O perfil continua a usar `luso-v1`. A leitura dos resultados não altera os XP nem o calendário de revisão. A cache v24 inclui o novo módulo entre os 23 recursos da aplicação. O áudio continua numa cache separada.

## Verificação local

O [teste do painel](tests/insights.py) correu em Chromium 158, Firefox 153 e WebKit 26.5. Para o repetir, segue as [instruções de teste](README.md) e executa `NODE_PATH="$deps/node_modules" python3 tests/insights.py`.

- O teste com sessões de tamanhos diferentes confirmou 3/9 nos últimos sete dias e 1/3 nos sete anteriores, ambos com 33 %. Nos últimos 30 dias foram 5/13 contra 2/3 no período anterior, uma diferença de −29 pontos após arredondamento.
- O teste distinguiu períodos vazios de 0 % de acertos e verificou um ano bissexto, um histórico sintético de 1.500 sessões e uma revisão com expressões de dois níveis.
- No perfil de teste com as 290 lições concluídas e quatro respostas certas por lição, as três vistas somaram 1.160 acertos em 1.450 respostas (80 %). Os seis níveis e os quatro temas estavam representados.
- A verificação dos filtros compara os nomes e totais apresentados com os valores esperados. Durante a revisão visual, o botão de tema ficava seleccionado enquanto as linhas continuavam a mostrar datas. A correcção actualiza também a vista dos dados.
- A navegação por teclado preservou o foco. Com movimento reduzido, as três vistas ficaram sem animações nas larguras de 320, 375, 768 e 1.440 píxeis. O axe-core 4.10.3 não assinalou violações nos três gráficos do painel em Chromium a 320 píxeis, com a explicação aberta.
- O conteúdo do perfil guardado foi idêntico antes e depois da utilização dos filtros. A reabertura sem acesso ao servidor permitiu iniciar a lição recomendada e retomar a pergunta seguinte sem creditar XP por uma sessão incompleta.

Os testes automáticos não cobrem a experiência de utilização em aparelhos físicos ou com leitores de ecrã reais. Os dados de ensaio são sintéticos.

## Regressão

As 24 suites executáveis em `tests/` terminaram com código zero. A auditoria percorreu os 1.450 exercícios das 290 lições através da interface. O teste de migração usou a árvore de [6b8664d](https://github.com/secaicandido/lusoflow/commit/6b8664d8fda1917297942ea4c4510bf0e1f4e673) como versão anterior e verificou a retoma offline, os XP e a importação de uma cópia de segurança. Após acrescentar a verificação dos totais das 290 lições, o teste do painel voltou a passar nos três motores.

A verificação sintáctica dos ficheiros JavaScript passou. A execução de `python3 tools/audio.py` validou os 1.570 excertos em 63 pacotes. A qualidade da pronúncia não foi avaliada nesta etapa.
