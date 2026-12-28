# Missões semanais e mensais

| Missão em curso | Álbum de selos |
| --- | --- |
| ![Missão semanal A1 com quatro de doze expressões](docs/mission-semaine.png) | ![Dois selos obtidos com o perfil de teste](docs/album-missions.png) |

As capturas foram feitas em Chromium com um perfil de teste a 320 píxeis. Os ficheiros de imagem servem apenas para documentação. A aplicação desenha os selos em SVG.

## Regras e compatibilidade

A [tabela de objectivos](README.md#mes-missions) define as metas dos seis níveis. A primeira etapa termina ao atingir um terço do objectivo, a segunda aos dois terços e a terceira no total. As duas metas intermédias arredondam para cima. Em A1, por exemplo, o aluno atinge os três marcos semanais com 4, 8 e 12 expressões diferentes.

A semana começa na segunda-feira e termina no domingo. O mês segue o calendário. Uma semana que atravessa a passagem de ano mantém o seu progresso. A aplicação usa a data local de conclusão de cada sessão e ignora registos futuros. A actualização à meia-noite e o regresso ao separador usam o mecanismo já existente dos desafios diários.

A primeira sessão concluída em cada período determina o nível de referência. Para uma revisão mista, vale o nível mais elevado entre as expressões apresentadas. Se houver várias sessões no mesmo dia, vale a ordem registada. A mudança posterior de nível mantém a meta desse período. O botão da missão procura uma lição útil no nível actual, com prioridade para um rascunho que possa contribuir para a meta.

A semana conta cada chave de expressão acertada uma vez. O mês conta cada identificador de lição com pelo menos quatro acertos uma vez. A sessão que atinge a meta recebe o destaque no balanço. O álbum guarda um selo por tipo de missão e período, mesmo que o aluno continue a praticar. Há três desenhos semanais e três mensais. Cada destino volta a aparecer após três períodos da mesma duração.

[missions.js](missions.js) calcula as conquistas a partir do histórico local. Não acrescenta campos ao perfil, não atribui XP nem altera a repetição espaçada. Os registos anteriores à actualização também contam. A importação de uma cópia de segurança reconstrói o álbum com o histórico dessa cópia. O cálculo do arquivo completo só é pedido quando se consulta o álbum, apresentado em grupos de seis selos.

## Verificação local

O [teste das missões](tests/missions.py) correu em Chromium 158, Firefox 153 e WebKit 26.5, com o fuso de Luanda e relógio controlado. Para repetir, segue a [preparação dos testes](README.md#testes) e executa `NODE_PATH="$deps/node_modules" python3 tests/missions.py`.

| Cenário | Resultado observado |
| --- | --- |
| Metas | Os valores imediatamente antes e no limite dos 36 marcos foram verificados para os dois períodos e os seis níveis. A repetição das mesmas respostas e lições não duplicou o progresso. |
| Calendário | Fevereiro com 28 e 29 dias, meses de 30 e 31 dias e passagem de ano deram os intervalos esperados. Sem rede, 1 de Janeiro de 2027 reiniciou o mês e 4 de Janeiro reiniciou a semana. |
| Sessões | Uma resposta guardada num rascunho não contou antes da conclusão. Retomar e concluir a lição perfeita rendeu os 50 XP habituais. |
| Recompensas | Uma sessão completou ambas as missões. Repetir a lição rendeu os XP normais sem novos selos. A primeira expectativa do teste omitia uma semana já concluída. A contagem corrigida confirmou os 12 selos em dois grupos de seis. |
| Interface | Teclado, toque simulado, regresso do foco e larguras de 320, 375, 768 e 1.440 píxeis passaram. O axe-core 4.10.3 não assinalou violações nas duas vistas da missão concluída a 320 píxeis em Chromium, para as regras seleccionadas. |
| Privacidade | Consultar a colecção e atravessar a mudança dos períodos manteve o perfil guardado idêntico. O teste das missões não detectou pedidos externos. |

As 27 suites executáveis terminaram com código zero. A auditoria percorreu os 1.450 exercícios das 290 lições. A migração partiu da [versão integrada pelo PR #32](https://github.com/secaicandido/lusoflow/commit/88cf73a38c35a4cd18f3c64c44ccc022e9c1cb8c) e preservou XP, rascunhos e a avaliação interrompida. A cache v27 contém 25 recursos. A verificação sintáctica do JavaScript e a validação de 1.570 excertos de áudio em 63 pacotes passaram.

Os testes usaram históricos sintéticos. Falta avaliar os objectivos com alunos, a ergonomia em aparelhos físicos e a utilização com leitores de ecrã reais. A verificação automática não demonstra conformidade integral com as WCAG.
