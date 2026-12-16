# LusoFlow — fase 3.2: repetição espaçada adaptativa

Base: PR #11 (fase 3.1), commit `f2f698724d1eb00b335c41941acf1cb1778f086e`. A main continua na v2.0.0. Candidato: v2.1.0, não publicado.

## Algoritmo

O novo módulo `srs.js` reconstrói, sem escrita adicional no perfil, o estado por chave de expressão a partir das sessões concluídas. Ordena por data e conserva a ordem persistida para sessões no mesmo dia. O calendário usa dias civis, calculados como ordinais UTC a partir das datas locais guardadas, evitando diferenças de duração de dias por mudanças de hora.

- A primeira resposta correcta agenda um dia; os intervalos base seguintes são 3, 7, 14, 30, 60 e 90 dias, com limite de 90 dias.
- Uma resposta correcta anterior à data prevista não eleva o patamar, nem adia a próxima revisão.
- Um erro repõe o patamar a zero e torna a expressão imediatamente elegível. O indicador de dificuldade (0–4) cresce no máximo uma vez por dia de erro. A recuperação após erro reinicia o intervalo em um dia; sucessos espaçados a partir do patamar 3 reduzem gradualmente a dificuldade. Os factores de intervalo são 1, 0,8, 0,65, 0,5 e 0,4, arredondados por defeito com mínimo de um dia.
- A fila favorece expressões vencidas não tentadas hoje; se todas já tiverem sido tentadas hoje, gira pela ordem das tentativas. Cada sessão contém no máximo cinco chaves. Entre itens não tentados hoje, usa a data de vencimento, último erro, dificuldade e patamar como desempates.
- A dificuldade de tarefa evolui de reconhecimento para escuta/ordenação e tradução escrita. Pré-A1 continua a usar selecção e escuta. Não se usam modelos externos nem IA.
- O painel distingue itens a rever e agendados; os intervalos >=14 dias são uma métrica de calendário, não prova de domínio. A categoria "à consolider" pode sobrepor-se às outras.

## Compatibilidade e limites

O perfil continua com a chave `luso-v1`, os mesmos logs, chaves, XP, rascunhos e avaliações. O agendamento é reconstituído, não uma migração destrutiva. Os históricos antigos têm apenas data, não hora: numa fusão de dispositivos, a ordem no mesmo dia depende da ordem persistida pelo mecanismo de sincronização existente. Sessões com data futura são mantidas no perfil mas não afectam o calendário de hoje. Não se mede tempo de evocação nem confiança subjectiva, e não se afirma validação empírica, adaptação FSRS/SM-2 ou retenção garantida.

A avaliação de fim de nível não acrescenta XP nem altera o histórico SRS; o desafio livre também não. A correcção de tradução continua a aceitar só a frase e as variantes registadas. A instalação offline inclui 13 URLs em cache v7, sem serviços externos adicionais.

## Testes

Executados localmente com Playwright e Chromium. A primeira execução detectou dois erros de actualização nas asserções de contagem e um teste de resposta incorrecta que podia seleccionar uma inversão reconhecida como variante válida desde a fase 3.1. Foram corrigidos: as contagens do corpus continuam 1.250 e o cenário de erro escolhe uma ordenação comprovadamente incorrecta. A rotação entre itens já tentados no mesmo dia também foi reforçada por ordem de tentativa.

| Teste | Validação |
|---|---|
| audit.py | 1.250 perguntas reais, 250 lições, níveis, XP, retoma e perfis antigos |
| assessment.py | 125 planos, 100 interacções, persistência, importação/exportação e sincronização simulada |
| quality.py | 593 variantes, zero colisões normalizadas, cache, segurança, responsividade |
| release.py | candidato v2.1.0 no subdirectório /lusoflow/, quiz, avaliação e offline |
| editorial.py | reconstrução integral da v2.0.0, 49 alterações explícitas e desafios |
| srs.py | intervalos 1–90, repetição antecipada, erros e recuperação, transições de calendário, rotação entre dez itens, histórico legado, retoma offline, XP sem duplicação, tradução com variante e cinco larguras de ecrã |

Na execução final, as seis suites terminaram individualmente com código de saída 0. A regressão validou os 1.250 exercícios e as 250 lições mantidas. O teste SRS confirmou que o XP não é creditado antes do fim da sessão e que cada sessão concluída é contabilizada uma única vez. A sincronização real, dispositivos físicos e revisão linguística independente continuam pendentes.
