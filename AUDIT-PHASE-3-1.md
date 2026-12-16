# LusoFlow — fase 3.1: revisão linguística e pedagógica

Base: versão pública v2.0.0, commit `6c522c0bb294cc7920efe733097fdd1d35571d49`.
Candidato: v2.0.1; publicação depende de revisão do PR.

## Escopo e método

- Revisão editorial dos pares bilingues dos cinco níveis, com correcções conservadoras. Não equivale a revisão independente por professores ou falantes nativos.
- 250 lições e 1.250 entradas conservadas, com as mesmas chaves, identificadores, níveis, objectivos e ordem.
- 49 entradas alteradas: 12 Pré-A1, 10 A1, 6 A2, 8 B1 e 13 B2. Em 13 entradas foi alterado pelo menos um elemento do par bilingue.
- 593 variantes distintas, em vez das 553 anteriores (+40 líquidas). A lista de correcções com o antes/depois de cada entrada está em `tests/editorial_changes.json`.
- Não foi feita conversão automática da ortografia portuguesa nem remoção de expressões angolanas. Não se afirma validação regional exaustiva de registos ou sotaques.

Exemplos: chave 131, indicação do modo verbal em francês; 259 e 380, alternativas de género em traduções sem indicação do género; 698, tradução de trânsito; 710, expressão idiomática francesa; 745, futuro após « dès que »; 1214, formulação mais natural em português; 465, remoção de variante que acrescentava uma referência temporal não pedida.

## Pedagogia e avaliação

Cada lição inclui um desafio facultativo de produção oral ou escrita, com instruções adaptadas a 20 combinações de nível e objectivo. Não há avaliação automática, crédito de XP ou imposição de gravação. O aluno verifica se comunicou a ideia, utilizou o vocabulário da lição e adaptou o registo. A prática estende-se para além da tradução de frases isoladas, sem alegar certificação de competências.

Os exercícios de ordenação aceitam as variantes registadas que formem uma frase com as mesmas palavras fornecidas. Os restantes critérios de correcção e a tolerância a acentos/pontuação foram mantidos. A ferramenta pode rejeitar uma tradução não registada e não verifica todos os erros ortográficos. A avaliação continua indicativa, sem medida completa da interacção espontânea, compreensão de textos longos ou produção livre.

Referência pedagógica: [Conselho da Europa — descritores QECR/CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors), volume complementar de 2020, incluindo Pré-A1, produção e interacção.

## Resultados dos testes locais

Executar na raiz do candidato com Python, Playwright e Chromium (variável CHROME opcional).

| Teste | Resultado |
|---|---|
| `tests/audit.py` | PASS — 1.250 perguntas por DOM, 250 lições, 12.500 XP, transições, perfis anteriores, revisão e offline |
| `tests/assessment.py` | PASS — 125 planos, 100 interacções reais, persistência e exportação/importação |
| `tests/quality.py` | PASS — 593 variantes, zero colisões normalizadas dentro de cada lição, protecções e viewports |
| `tests/release.py` | PASS — candidato 2.0.1 em /lusoflow/, cache v6, quiz, avaliação e retoma offline |
| `tests/editorial.py` | PASS — 49 alterações explícitas, impressão digital do currículo 2.0.0 integralmente reconstruída, variantes, 20 desafios e ordenação alternativa em quiz e avaliação |

A sincronização foi simulada e a voz foi testada com recursos virtuais; não houve ensaio com alunos, docentes ou dispositivos físicos. Recomenda-se revisão humana de português de Angola e francês, sobretudo equivalência semântica, registo e pronúncia. Não se afirma conformidade integral com o QECR.
