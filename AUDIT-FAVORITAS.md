# Personalização do perfil com medalhas favoritas

O aluno pode destacar até três das [seis medalhas conquistáveis](README.md#mes-médailles). O limite mantém os três símbolos visíveis lado a lado no perfil a 320 píxeis. A selecção é facultativa.

| Escolher as medalhas | Consultar o perfil |
| --- | --- |
| ![Selecção numerada de Lua, Kiala e Semba](docs/choix-favorites.png) | ![Perfil de teste com as três medalhas por ordem](docs/profil-favorites.png) |

As capturas mostram o navegador Chromium com um perfil de teste. A aplicação não descarrega estas imagens.

## Comportamento

- **Profil** permite escolher, retirar e ordenar as medalhas antes de guardar. Voltar a seleccionar uma medalha retirada coloca-a na última posição. Cancelar conserva a selecção anterior.
- **Progrès** e o balanço da sessão permitem adicionar ou retirar uma medalha directamente nos detalhes. Uma estrela marca as favoritas na galeria. Ao atingir o limite, o aluno tem de libertar um lugar para adicionar outra.
- **Parcours** mostra as favoritas junto ao nome. A alteração actualiza os símbolos sem reconstruir o percurso nem fechar as unidades em uso.
- A preferência não atribui XP, não altera a data de conquista e não dá acesso a um patamar que o histórico não sustente.

## Progresso e recuperação

O campo facultativo `favoriteMedals` de `luso-v1` contém apenas identificadores de família pela ordem escolhida. Os nomes, desenhos e patamares vêm do catálogo e do histórico de sessões. A leitura de um perfil anterior não requer a criação do campo. Retirar a última favorita elimina o campo.

A importação mantém os primeiros três identificadores distintos de medalhas obtidas, ignorando valores desconhecidos ou indevidos. O ficheiro importado substitui o perfil local após confirmação. Se uma gravação falhar, a selecção guardada continua em vigor e o aluno recebe um aviso. O tratamento de conflitos entre separadores continua a exigir que se recarregue a página no separador desactualizado.

## Verificação local

O [teste das favoritas](tests/favorites.py) foi executado em Chromium 158, Firefox 153 e WebKit 26.5. Para o repetir, segue a [preparação dos testes](README.md#testes) e executa `NODE_PATH="$deps/node_modules" python3 tests/favorites.py`.

| Caso | Resultado observado |
| --- | --- |
| Perfil sem conquistas | A indicação inicial explica como obter Kiala. A selecção de medalhas bloqueadas fica indisponível. |
| Conquista e evolução | Kiala apareceu em Bronze no percurso e passou a Prata ao atingir dez lições distintas. |
| Ordem e limite | A quarta escolha foi impedida. Cancelar manteve os dados anteriores. Guardar a nova ordem só alterou a preferência. |
| Exportação e importação | O teste descarregou uma cópia real e importou-a pelo selector de ficheiros. A importação filtrou entradas inválidas e a quarta medalha. |
| Sem ligação | A selecção sobreviveu ao recarregamento e foi possível remover todas as favoritas sem rede. O teste não registou pedidos externos. |
| Erros de escrita | Uma falha de armazenamento simulada preservou a escolha anterior. Uma nova tentativa guardou a alteração. A escrita por outro separador impediu a substituição do perfil mais recente. |
| Acessibilidade | Foram exercitados teclado, toque simulado, regresso do foco, movimento reduzido e larguras de 320, 375, 768 e 1.440 píxeis. O axe-core 4.10.3 não detectou violações nas duas vistas verificadas em Chromium a 320 píxeis. |

A validação usou perfis de teste e navegadores automatizados. A experiência em aparelhos físicos e com leitores de ecrã reais ainda requer avaliação. As verificações não demonstram conformidade integral com as WCAG.

## Regressão

Na primeira execução, a função que preparava a etiqueta de cada medalha não devolvia os valores de apresentação. A abertura da galeria falhou. Depois da correcção, as 26 suites executáveis terminaram com código zero. A auditoria percorreu os 1.450 exercícios das 290 lições. O teste de migração partiu da [versão integrada pelo PR #31](https://github.com/secaicandido/lusoflow/commit/e925ebef1827b836bbc2bf88e4504e8d25f2f840), actualizou a cache para v26 e confirmou a preservação dos XP, das lições interrompidas e da avaliação em curso. A validação sintáctica de JavaScript e a verificação de 1.570 excertos de áudio em 63 pacotes também passaram.
