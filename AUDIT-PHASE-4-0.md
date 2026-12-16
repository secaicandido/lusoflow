# Etapa 4.0 — versão 3.0.0

Esta versão reúne o trabalho até ao PR #19. A presença de uma versão candidata no repositório não confirma a publicação em GitHub Pages.

## Actualização a partir da versão 2.0.0

Foi usado o código da revisão 6c522c0bb294cc7920efe733097fdd1d35571d49 de main, servido localmente em /lusoflow/ na mesma origem. No Chromium, o ensaio criou um perfil de teste, concluiu uma lição com 40 XP, deixou outra e uma avaliação B2 na segunda pergunta e exportou o perfil. Após trocar os ficheiros e actualizar o service worker, fechou o separador e abriu a aplicação sem rede. Verificou o conteúdo original de luso-v1, as duas retomas e a importação do ficheiro anterior num segundo contexto.

O primeiro ensaio verificava apenas a cache e por vezes reabria a versão antiga antes da activação. O teste passou a esperar pela mudança do controlador e pelo estado activated. Três repetições consecutivas passaram. A partir da versão 3.0.0, os separadores controlados recebem um aviso de actualização sem recarregamento forçado. A versão 2.0.0 ainda não dispõe desse aviso.

## Reproduzir e rever

Com Python e Playwright configurados como no README, usar uma cópia separada da versão de origem.

```sh
git worktree add --detach ../lusoflow-original 6c522c0bb294cc7920efe733097fdd1d35571d49
LUSO_PREVIOUS=../lusoflow-original python3 tests/migration.py
```

As 14 suites anteriores passaram, além da migração corrigida. Incluem 250 lições, 1.250 entradas, exportação, importação, funcionamento offline, avaliações e os testes de acessibilidade automatizados. A suite platforms percorreu a inscrição, uma lição Pré-A1 e os três pedidos de ajuda em Chromium, Firefox e WebKit. As expectativas de versão e ficheiros da cache estão centralizadas em tests/shell_assets.py.

Antes da distribuição, confirmar o destino da publicação, manter uma cópia da revisão anterior e verificar a versão entregue por Pages num perfil isolado. Após publicação verificar também o funcionamento offline e a retoma. Para reverter, restaurar o código anterior com uma revisão de cache superior, sem remover o perfil local. As contas permanecem desactivadas. A avaliação em aparelhos físicos e a conformidade WCAG integral continuam em aberto.
