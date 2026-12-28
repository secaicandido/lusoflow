# Medalhas de Angola

![Exemplo de seis medalhas com 12 dos 24 patamares atingidos](docs/medailles.png)

A captura mostra a aplicação em Chromium com um perfil de teste. A imagem serve apenas para documentação. A aplicação desenha as seis medalhas em SVG, sem descarregar imagens ou fontes adicionais.

## Regras

A [tabela para os alunos](README.md#mes-médailles) apresenta as 24 metas. As designações de raridade são nomes fixos dos quatro patamares. Não medimos a frequência com que outros alunos os atingem. O símbolo ×3 indica que o aluno já conquistou Bronze, Prata e Ouro nessa medalha.

O módulo [medals.js](medals.js) percorre as sessões concluídas por data local, mantendo a ordem de gravação dentro de cada dia. Ignora datas futuras. Cada medalha conta identificadores de lição, datas ou chaves de expressão distintas. Para Semba, uma resposta certa posterior a um erro marca a primeira recuperação da expressão. Um erro posterior não anula esse marco. A vista **Mes tendances** continua a mostrar o desempenho no intervalo escolhido, incluindo erros recentes.

O balanço compara os patamares antes e depois da sessão acabada de concluir. Abrir o histórico ou importar um perfil não repete as animações das conquistas passadas. A colecção reflecte sempre o histórico do perfil activo. Apagar ou substituir esse histórico também altera a colecção. As medalhas não atribuem XP, não reprogramam revisões e não usam um contador separado.

## Verificação local

A base foi a [integração do PR #30](https://github.com/secaicandido/lusoflow/commit/f9d4041d87f882953d28380cdf8aa625df9aa8b5). As 25 suites executáveis terminaram com código zero. Para repetir a verificação específica, segue a [preparação dos testes](README.md#testes) e executa `NODE_PATH="$deps/node_modules" python3 tests/medals.py`.

| Verificação | Resultado observado |
| --- | --- |
| [Medalhas](tests/medals.py) | Em Chromium 158, Firefox 153 e WebKit 26.5, os 24 patamares respeitaram os limites testados imediatamente antes e no valor da meta. Sessões duplicadas não aumentaram o total. |
| Balanço | Uma lição perfeita desbloqueou Kiala e Kalandula. Repeti-la manteve os XP normais da prática sem repetir as medalhas. Um rascunho com quatro respostas manteve a colecção a zero até à conclusão. |
| Histórico e privacidade | Um perfil de teste com 200 lições distintas atingiu 24/24. O perfil guardado manteve-se idêntico após a consulta e a reabertura offline. O teste das medalhas não registou pedidos externos. |
| Interacção | A galeria e os detalhes passaram as verificações de largura a 320, 375, 768 e 1.440 píxeis. Foram testados o toque simulado, o teclado, o regresso do foco e a preferência por movimento reduzido. |
| Acessibilidade | O axe-core 4.10.3 não assinalou violações na galeria completa nem no diálogo de Imbondeiro no Chromium a 320 píxeis, segundo as regras seleccionadas. |
| Regressão | A auditoria percorreu as 290 lições e os 1.450 exercícios. O verificador de áudio validou 1.570 excertos em 63 pacotes. A actualização da cache para v25 preservou o perfil, os XP e a retoma offline. |

As sessões usadas nos testes são sintéticas. A verificação automática não comprova conformidade integral com as WCAG. Falta avaliar a utilização das medalhas em aparelhos físicos e com leitores de ecrã reais.
