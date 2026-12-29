# Etapa 4.2 — plano de estudo adaptativo

Versão 3.2.0. O aluno activa as sugestões em Parcours. O perfil só recebe o campo opcional `studyPlan: true` quando o plano está activo. A desactivação remove essa preferência, sem apagar os dados de estudo. O ficheiro de exportação inclui a preferência e a importação só reconhece o booleano verdadeiro. O cálculo ocorre no dispositivo e não requer conta, IA ou serviço externo. A sincronização facultativa, se configurada pelo operador, mantém a prioridade do perfil remoto.

## Critérios das sugestões

1. Uma sessão interrompida do nível actual ou uma revisão em curso tem prioridade. Segue-se a avaliação em curso do nível.
2. A fila de revisão já existente mantém os seus prazos e pode incluir outros níveis.
3. A última avaliação do nível nos últimos 30 dias pode sugerir um laboratório para a competência com menos de três acertos em quatro. Uma competência com assistência fica fora desta comparação. O resultado é um indicador de prática.
4. Com pelo menos duas sessões de lição do nível, menos de 60% de acertos nas últimas três disponíveis e uma lição ainda por validar com erros, o plano propõe leitura ou escuta das respectivas expressões.
5. A ordem do percurso, o objectivo e a variedade de actividades completam as opções. Ao terminar o nível, o aluno pode consultar a avaliação. O plano não muda de nível sozinho.

Contam os minutos de sessões concluídas no dia. Até cinco minutos restantes dão uma opção, até dez dão duas e acima de dez surgem até três. As sugestões são alternativas, sem previsão da duração de cada exercício. Atingir o objectivo de tempo apresenta uma pausa opcional. As regras são heurísticas de estudo, sem validação pedagógica externa.

## Resultados

As 17 suites terminaram com código 0 em ambiente local. A suite específica `python3 tests/learning.py` verificou 100 combinações de nível, objectivo e tempo, retoma, revisão, desempenho recente, dias futuros, objectivo atingido, conclusão de nível, cinco tipos de competência, exclusão da escuta assistida, avaliação interrompida e desactivação offline. Não observou pedidos HTTP externos.

A regressão incluiu as 250 lições e 1.250 entradas. O axe-core não reportou violações nas regras seleccionadas em 18 estados, incluindo os dois cartões expandidos. A suite platforms passou em Chromium 158, Firefox 153 e WebKit 26.5. A cobertura dos três motores é parcial. Os testes específicos do plano e dos desafios foram executados em Chromium.

O teste de migração passou a partir da versão 3.1.0 e, em execução adicional, directamente da 2.0.0 na revisão 6c522c0. Ambos preservaram o perfil de teste com 40 XP e as duas actividades em curso, reabriram offline e recuperaram a cópia de segurança anterior. Não houve intervenção em perfis reais. A publicação, o teste em aparelhos físicos, a avaliação WCAG integral e as contas remotas ficam fora destes resultados.
