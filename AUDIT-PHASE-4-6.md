# Etapa 4.6 — validação da experiência móvel e preparação da versão 3.4.0

**18 de Dezembro de 2026 · [PR #25](https://github.com/secaicandido/lusoflow/pull/25) · Candidata em revisão**

A revisão partiu dos 64 ficheiros do [commit 1a54aa0](https://github.com/secaicandido/lusoflow/commit/1a54aa0abb750837b92e081250aa84cf09dfce8f) da [etapa 4.5](AUDIT-PHASE-4-5.md). A versão continua a ser 3.4.0. A nova cache `lusoflow-19` substitui a cache 18 da primeira candidata. Os 20 recursos continuam locais. O perfil usa a mesma chave `luso-v1`.

## Problemas reproduzidos e correcções

| Situação observada | Comportamento verificado após a correcção |
| --- | --- |
| Ao voltar na inscrição, o foco passava para o corpo da página. No fim do teste de nível, podia ficar no botão de uma janela já fechada. | O foco volta ao título da etapa ou à opção de nível recomendada. Ao fechar o perfil, regressa ao botão de perfil. Trocar de opção mantém a ilustração no lugar. |
| Em 320 × 480 px, escolher o último tema de gramática, leitura ou conversação deixava o título acima da área visível. | O título recebe o foco e fica visível nos três motores. Os botões testados de avatar, navegação, níveis e atalhos têm pelo menos 44 × 44 px. |
| Alterar o tempo diário durante um exercício de gramática devolvia o aluno à lista de temas. | A aplicação actualiza o contador e o plano sem reiniciar a actividade. O teste também confirmou que uma redacção de ensaio permaneceu aberta, ficou fora do armazenamento local e foi removida ao sair do texto. |
| Com 568 × 250 px disponíveis, uma correcção B2 podia deixar o botão **Continuer** parcial ou totalmente fora da área visível. | A correcção e a acção aparecem lado a lado. Em 320 × 240 px, quando o texto é longo, o foco começa no resultado e duas pressões de **Tab** levam ao botão de continuação, passando pelo áudio. |
| A primeira regressão completa parou num clique numa resposta de leitura. Com o ponteiro a 1 px do limite inferior, a posição do botão alternava 2 px entre fotogramas. | Retirámos a translação do botão ao apontar e ao premir. O ponteiro manteve-se sobre a mesma resposta nos 12 fotogramas medidos. A repetição isolada concluiu as 80 actividades de leitura e escrita. |

## Movimento e estabilidade dos controlos

O teste mediu a posição dos botões em píxeis CSS, num ecrã emulado de 390 × 820, com movimento permitido e as fontes carregadas. Comparou o canto superior esquerdo de cada botão com a posição inicial em sucessivas chamadas de `requestAnimationFrame` durante pelo menos 470 ms. A tabela mostra o maior deslocamento observado por grupo. Os três motores deram os mesmos resultados.

| Grupo | Etapa 4.5 | Etapa 4.6 |
| --- | ---: | ---: |
| Opções de inscrição | 7 px | 0 px |
| Lições do grupo aberto | 7 px | 0 px |
| Respostas do quiz | 14 px | 0 px |

As animações passaram para a Kiala, os marcadores e os símbolos das opções. O ensaio confirmou a reacção da mascote a um acerto e a interrupção das animações ao activar a redução de movimento. A medição avalia a estabilidade dos botões. A fluidez percebida e a taxa de fotogramas num telemóvel físico continuam por medir.

## Regressão e actualização

- O primeiro ensaio completo terminou com 19 baterias aprovadas e uma falha em `literacy.py`. Depois da correcção e da repetição isolada, as 20 baterias passaram em conjunto. A sintaxe dos 15 ficheiros JavaScript foi validada pelo Node.
- O teste do curso percorreu as 250 lições e os 1.250 exercícios, com 12.500 XP no percurso sem erros após reabrir a aplicação. O teste editorial confirmou as 593 variantes. As avaliações incluíram 100 perguntas e os laboratórios cobriram pronúncia, 60 actividades de conversação, 75 de gramática e 80 de leitura e escrita.
- Chromium 158, Firefox 153 e WebKit 26.5 executaram os testes de plataformas, percurso e interacção táctil. Em cada motor, o percurso retomou a lição 76 do B2 com o servidor local desligado. O modo offline do Playwright foi usado adicionalmente no Chromium e no Firefox. O ensaio de toque usou `has_touch` nos três motores e `is_mobile` apenas no Chromium e no WebKit.
- No Chromium, a instalação sob `/lusoflow/` guardou os 20 recursos previstos. Em ensaios separados a partir de 2.0.0, 3.3.0 e da candidata 3.4.0 com cache 18, a reabertura offline preservou o perfil, os 40 XP, uma lição interrompida e a segunda pergunta da avaliação B2. A importação da cópia anterior passou nos três casos.
- O axe-core 4.14.1 não assinalou violações nas regras seleccionadas em 26 estados do Chromium. A bateria inclui agora a pergunta e o resultado do teste de nível e duas correcções B2 com pouca altura disponível. O Guidepup verificou oito páginas com leitor virtual em jsdom. Não houve pedidos HTTP externos observados no teste móvel.

## Como repetir

Usámos Node 24 e Playwright 1.62.0. Executar os [testes do README](README.md#testes) a partir da raiz do projecto e instalar as [dependências do leitor virtual e do axe-core](AUDIT-PHASE-3-7.md#verificação-complementar-de-acessibilidade). Para cada migração, indicar a pasta da revisão anterior que contém o respectivo `sw.js`.

```sh
for file in *.js; do node --check "$file" || exit 1; done
python3 -m playwright install chromium firefox webkit
python3 tests/platforms.py
python3 tests/journey.py
python3 tests/mobile.py
NODE_PATH="$audit_dir/node_modules" python3 tests/accessibility.py
LUSO_PREVIOUS=../lusoflow-2.0.0 python3 tests/migration.py
LUSO_PREVIOUS=../lusoflow-3.3.0 python3 tests/migration.py
LUSO_PREVIOUS=../lusoflow-1a54aa0 python3 tests/migration.py
```

## Verificação recomendada antes da publicação

Os testes foram locais. Usaram perfis isolados, microfone virtual e simulações da sincronização e das extensões de ajuda. Não houve ensaios com alunos, telemóveis físicos, TalkBack ou VoiceOver. Estes resultados não certificam conformidade integral com as WCAG.

1. Abrir a candidata num ambiente de teste HTTPS. Em Android com TalkBack e iPhone com VoiceOver, verificar a inscrição, o regresso do teste de nível, a escolha do avatar e o anúncio da próxima lição. Registar modelo, sistema, navegador, leitor e resultado observado.
2. Numa lição B2, rodar o aparelho e responder com o teclado virtual aberto. Confirmar a leitura da correcção e o acesso à acção seguinte. Repetir com movimento reduzido. Avaliar se a animação da Kiala interfere com os toques.
3. Alterar a meta durante uma redacção com texto fictício. Fechar o perfil e confirmar que o texto continua disponível. Sair do laboratório e confirmar que o texto foi descartado.
4. Após a primeira instalação, activar o modo de avião e retomar uma sessão interrompida. Confirmar a resposta guardada, terminar e verificar que os XP entram uma única vez.

## Distribuição e recuperação

Esta etapa mantém a candidata no PR. Depois de autorizada a publicação, confirmar que a execução do GitHub Pages corresponde ao commit integrado, que `application-version` vale `3.4.0` e que a cache 19 contém os 20 recursos. Confirmar a actualização num separador que tinha a versão anterior sem forçar o recarregamento durante a actividade.

Se for necessário recuperar a versão 3.3.0, usar [7a351ac](https://github.com/secaicandido/lusoflow/commit/7a351acd81775a5bea67c368843ad5243529fc9b) como referência do código, preservar o armazenamento local e preparar uma revisão de cache superior à última distribuída. Repetir os testes de instalação e migração antes de integrar a correcção. O procedimento de recuperação não foi executado no site público.
