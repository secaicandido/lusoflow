# Português de Angola até ao C1

Verificação local de 23 de Dezembro de 2026, a partir de [bdc950e](https://github.com/secaicandido/lusoflow/commit/bdc950ebb0cb3b7c067fd0363e23a0deb8557226). As 23 baterias de regressão passaram na execução final. Esta alteração mantém a versão publicada e o formato dos perfis.

## O que o aluno pratica

O aluno pode escolher C1 na inscrição ou em **Parcours**, aceitar a indicação do teste adaptativo ou continuar depois do B2. O teste de posicionamento tem de 2 a 15 perguntas, conforme os erros e desempates. A avaliação de prática no fim do nível usa 20 perguntas.

As situações trabalham a interpretação de sentidos implícitos, a adequação do registo e a argumentação, com a [grelha do Conselho da Europa](https://rm.coe.int/1680492ff3#page=5) como referência pedagógica. Na primeira lição, um morador de Luanda apoia uma obra e manifesta dúvidas sobre o financiamento. O aluno identifica o alcance dessa reserva, verifica a explicação em francês e relata a reunião a um vizinho ausente.

| Conteúdo | Acrescentado no C1 | Total do percurso |
| --- | ---: | ---: |
| Lições | 40 | 290 |
| Expressões bilingues com quiz | 200 | 1.450 |
| Variantes de tradução aceites | 44 | 637 |
| Diálogos e actividades | 4 e 12 | 24 e 72 |
| Tópicos de gramática e actividades | 5 e 15 | 30 e 90 |
| Textos e actividades de leitura e escrita | 4 e 16 | 24 e 96 |
| Excertos de áudio de reserva | 220 | 1.570 |

Cada objectivo recebe dez lições. As 40 propostas de produção e as 40 perguntas facultativas de **Lire entre les lignes** ficam fora das 200 perguntas do quiz. A interpretação permite novas tentativas, sem guardar a escolha nem alterar as revisões ou os XP. O perfil continua a guardar as cinco respostas da lição.

## Resultados observados

- **Percurso e avaliação.** O teste geral respondeu pelo navegador às 1.450 perguntas das 290 lições e verificou 14.500 XP, a persistência e as 29 páginas do léxico. No C1, o percurso de erros validou 200 explicações e revisões. A transição B2 → C1 e o acesso às estatísticas depois do C1 passaram.
- **Compatibilidade.** As 250 lições anteriores continuam com os IDs 0 a 249 e as chaves 0 a 1249. O teste de migração abriu um perfil da base anterior, conservou os 40 XP de teste, retomou a lição e a avaliação sem rede e restaurou uma exportação antiga. Num perfil com o percurso até ao B2 concluído, a retoma da primeira lição C1 passou de 12.500 para 12.550 XP.
- **Três motores.** Em Chromium 158, Firefox 153 e WebKit 26.5, o teste específico abriu o nível a partir da inscrição, verificou as 40 tarefas e as 120 escolhas de interpretação, o teclado, a retoma da quinta resposta com um único crédito de 50 XP e a retoma da avaliação. O servidor local recusou os pedidos após a instalação. Chromium e Firefox também passaram ao modo offline do Playwright.
- **Acessibilidade.** Em Chromium, o axe-core 4.10.3 não detectou violações nas regras seleccionadas no ecrã C1 com a interpretação aberta. A verificação incluiu o foco, o teclado e a largura de 320 px. Falta validar a experiência com utilizadores de tecnologias de apoio e em aparelhos físicos.
- **Áudio e instalação.** O gerador verificou 1.570 excertos em 63 ficheiros. A descodificação em Chromium encontrou sinal nos 1.570. Os nove ficheiros novos pesam 2.980.869 bytes no conjunto e são pedidos por grupo quando necessário. A cache v22 da aplicação guarda 22 recursos, separados do áudio.
- **Privacidade.** O percurso local testado não fez pedidos externos. A sincronização foi testada com respostas simuladas e a gravação com microfone virtual.

## Falhas encontradas e corrigidas

Um título repetido tornava a pesquisa ambígua. A lição passou a chamar-se « Défendre une méthode devant le jury ». O selector dos seis níveis ficou em duas filas nos ecrãs mais estreitos. O teste de navegação passou a verificar C1 e B2 explicitamente. Uma verificação visual revelou duas frases unidas na explicação de respostas erradas. A correcção de pontuação tem agora um teste para todas as opções.

## Como repetir

Segue as [instruções de teste](README.md#testes) para instalar Playwright, os três motores e o axe-core. A bateria de acessibilidade usa também `@guidepup/virtual-screen-reader`. Para reproduzir o conjunto completo com Bash, a partir da raiz deste ramo, usa uma cópia da base anterior fora da pasta servida.

```sh
set -e
deps="$(mktemp -d)"
npm install --prefix "$deps" axe-core@4.10.3 @guidepup/virtual-screen-reader@0.33.0 jsdom@31.3.0
export NODE_PATH="$deps/node_modules"
export LUSO_PREVIOUS="$deps/previous"
git worktree add --detach "$LUSO_PREVIOUS" bdc950ebb0cb3b7c067fd0363e23a0deb8557226
for file in *.js; do node --check "$file"; done
python3 tools/audio.py
for test in tests/*.py; do
  if [ "$test" != tests/shell_assets.py ]; then python3 "$test"; fi
done
```

O ficheiro `tests/shell_assets.py` é um módulo de apoio. As 23 baterias incluem [C1](tests/c1.py), [percurso integral](tests/audit.py), [migração](tests/migration.py), [avaliações](tests/assessment.py), [áudio](tests/audio.py) e as restantes regressões do projecto. A cobertura por motor varia conforme a bateria.

## Limites pedagógicos

A conclusão do percurso indica prática na aplicação. Não certifica proficiência C1. Uma tradução válida fora das variantes previstas pode ser recusada, e a produção livre exige auto-avaliação ou revisão humana. A voz local pt-AO continua prioritária. A voz de reserva é uma síntese pt-PT. A presença de sinal não estabelece a qualidade da dicção. Recomenda-se revisão por docentes e falantes de português de Angola e de francês antes de apresentar o conteúdo como validado.
