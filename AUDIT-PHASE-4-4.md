# Etapa 4.4 — verificação do LusoFlow 3.3.0

Em 17 de Dezembro de 2026 voltámos a testar o código do [PR #24](https://github.com/secaicandido/lusoflow/pull/24) na revisão [7fd8ecb](https://github.com/secaicandido/lusoflow/commit/7fd8ecbfd08c6b9049a94f6b28647646b8d9389d). Os 60 ficheiros da cópia correspondiam aos do GitHub. A preparação final da versão alterou apenas a documentação. O [relatório da etapa 4.3](AUDIT-PHASE-4-3.md) descreve a ajuda e o contrato dos módulos facultativos.

## Resultados locais

As 18 suites passaram e o Node validou a sintaxe dos 14 ficheiros JavaScript da raiz. Os comandos de reprodução estão no [README](README.md#testes) e nos relatórios de [acessibilidade](AUDIT-PHASE-3-7.md) e [plataformas](AUDIT-PHASE-3-8.md).

| Área | Evidência |
| --- | --- |
| Curso | 250 lições, 1.250 exercícios e 593 variantes. O teste do percurso verificou as respostas, os XP e a persistência. |
| Instalação | No endereço local com o caminho `/lusoflow/`, a versão 3.3.0 guardou os 19 recursos previstos na cache `lusoflow-17`. Foi possível retomar a avaliação B2 sem rede. |
| Actualizações | Em ensaios separados a partir das versões 3.2.0 e 2.0.0, o perfil de teste manteve 40 XP, uma lição e uma avaliação interrompidas. A importação da cópia anterior também passou. |
| Ajuda | A ajuda local funcionou sem rede. O teste com módulos simulados verificou a autorização por pedido, o cancelamento e o descarte de respostas tardias. Sem pedidos HTTP externos observados nesse teste. |
| Acessibilidade | O axe-core não indicou violações nas regras seleccionadas em 20 estados. A leitura virtual verificou a navegação e os títulos em oito páginas. |
| Navegadores | Chromium 158, Firefox 153 e WebKit 26.5 concluíram o percurso por teclado. O primeiro arranque do WebKit exigiu repor bibliotecas no ambiente de teste. Depois disso, repetimos a suite completa dos três motores. |

Os testes usaram perfis isolados, microfone virtual e simulações para a sincronização e a extensão de IA. Não foi configurado nenhum fornecedor de IA. Os resultados não certificam conformidade integral com as WCAG nem substituem testes com pessoas, leitores de ecrã reais e dispositivos físicos.

## Verificar a distribuição

1. Confirmar a conclusão da execução do GitHub Pages para a revisão integrada na `main`.
2. Abrir [LusoFlow](https://secaicandido.github.io/lusoflow/) num perfil de teste e confirmar `application-version` igual a `3.3.0` e os 19 recursos da cache.
3. Responder a uma pergunta e abrir **Mieux comprendre**. Voltar a abrir a aplicação sem rede, retomar a lição e confirmar que o progresso não foi atribuído duas vezes.
4. Num navegador com uma sessão antiga, concluir a actividade antes de recarregar a página. Não limpar o armazenamento local para forçar a actualização.

## Recuperação

A revisão anterior da aplicação é [44e2b15](https://github.com/secaicandido/lusoflow/commit/44e2b1564489814a6b7292bd097d749415f7c166). Se for necessário voltar a esse código, preparar uma correcção numa branch separada, conservar a chave de perfil `luso-v1` e usar uma revisão de cache superior à última distribuída. Actualizar em conjunto a lista de recursos, a limpeza de caches antigas e as expectativas de `tests/shell_assets.py`. Repetir os testes de instalação e de migração antes de publicar. Este procedimento de reversão não foi executado na produção.
