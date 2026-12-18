# Etapa 4.5 — percurso interactivo e balanço das sessões

**18 de Dezembro de 2026 · Candidata 3.4.0 · Testes locais**

A base desta revisão é a versão 3.3.0, [revisão 7a351ac](https://github.com/secaicandido/lusoflow/commit/7a351acd81775a5bea67c368843ad5243529fc9b). Os 61 ficheiros de partida foram comparados com os objectos Git dessa revisão. O relatório descreve a candidata à integração. A publicação no GitHub Pages fica fora desta etapa.

## O que muda para quem estuda

A Kiala acompanha a inscrição, reage à correcção de cada resposta e assinala novas conquistas no balanço. A indicação escrita continua disponível com o movimento reduzido. As ilustrações usam SVG local e as animações têm duração limitada.

O percurso mantém a ordem das lições de cada objectivo e mostra grupos de cinco. Abre os que contêm a próxima lição e as sessões interrompidas. No B2, quem concluiu as primeiras 75 lições pode saltar directamente para a 76.ª. Os atalhos para ecrãs pequenos levam o foco ao desafio, aos laboratórios, às revisões ou ao plano diário.

A aplicação calcula os emblemas a partir do histórico, comparando as conquistas anteriores com as da sessão acabada de concluir. A apresentação de um emblema não atribui XP. A chave `luso-v1`, o formato dos dados, os identificadores do curso e os intervalos de revisão mantêm-se. A cache `lusoflow-18` contém 20 recursos, incluindo `journey.js`.

## Resultados

Passaram as 19 baterias de testes. O Node validou a sintaxe dos 15 ficheiros JavaScript da raiz. Os testes usaram perfis isolados e servidores HTTP locais.

| Área | Resultado observado |
| --- | --- |
| Curso e avaliações | 250 lições, 1.250 exercícios accionados pela interface, 593 variantes aceites e 100 perguntas de avaliação. O percurso sem erros terminou com 12.500 XP, que se mantiveram após a reabertura. |
| Percurso e teclado | Chromium 158, Firefox 153 e WebKit 26.5. Os cinco passos de inscrição e os cinco níveis com todos os grupos abertos couberam em 11 larguras entre 320 e 1.440 px, sem deslocamento horizontal da página. Botões de lição com pelo menos 44 px de altura. Os atalhos, a abertura de grupos, a selecção do nível e a navegação por teclado passaram nos três motores. |
| Retoma | Em cada motor, o teste preparou 75 lições B2 concluídas e respondeu à primeira pergunta da lição 76 pela interface. Depois de desligar o servidor e recarregar, a sessão prosseguiu com uma resposta guardada. O conteúdo do perfil local permaneceu idêntico e a cache continha os 20 recursos previstos. |
| Emblemas e animações | O teste verificou os quatro emblemas **Premier pas**, **Sans faute**, **100 XP** e **7 jours**, incluindo sessões posteriores sem anúncio repetido. Confirmou as reacções a acertos e erros e a ausência de animações em movimento reduzido. No Chromium, verificou também a duração finita das animações de celebração. |
| Actualização | Em ensaios separados a partir de 3.3.0 e 2.0.0, o Chromium preservou o perfil guardado, com 40 XP, uma lição interrompida e a avaliação B2 na segunda pergunta. A reabertura sem rede e a importação da cópia anterior num perfil novo passaram em ambos. |
| Acessibilidade | O axe-core 4.14.1 não encontrou violações nas regras seleccionadas em 22 estados, incluindo dois grupos abertos e o resumo com novos emblemas. O leitor virtual Guidepup verificou a navegação e o título em oito páginas reconstruídas com jsdom. |
| Laboratórios | O teste de pronúncia percorreu 1.250 expressões. Os testes dos restantes laboratórios exercitaram 60 actividades de conversação, 75 de gramática e 80 de leitura e escrita. |
| Continuidade e privacidade | Passaram os testes de revisão espaçada, plano diário, desafios, ajuda, exportação, importação e recuperação após falha da actualização da cache. O novo teste de percurso não observou pedidos HTTP externos nem erros de JavaScript nos três motores. |

## Falhas encontradas e repetição

- Os testes de qualidade e consolidação detectaram controlos de grupos recolhidos que o Chromium ainda apresentava com dimensões, mas sem texto visível. Uma primeira tentativa com rótulos explícitos entrou em conflito com os nomes visíveis. A solução final oculta a lista enquanto o grupo estiver fechado e usa o título da lição no próprio botão. Os testes afectados e a auditoria de acessibilidade voltaram a passar antes da repetição completa.
- A simulação de perda de rede do Playwright devolveu um erro interno no WebKit ao recarregar. O teste final encerra o servidor de origem antes de recarregar nos três motores. No Chromium e no Firefox, também activa o modo offline do Playwright. No WebKit, o resultado demonstra a retoma com a origem indisponível e não simula o modo de avião do dispositivo.

## Reprodução

Executar os [testes no README](README.md#testes) a partir da raiz da candidata e instalar as [dependências de acessibilidade](AUDIT-PHASE-3-7.md). Para comparar as migrações, indicar em `LUSO_PREVIOUS` o directório que contém o `sw.js` de cada versão anterior.

```sh
for file in *.js; do node --check "$file" || exit 1; done
python3 -m playwright install chromium firefox webkit
python3 tests/journey.py
python3 tests/platforms.py
NODE_PATH="$audit_dir/node_modules" python3 tests/accessibility.py
LUSO_PREVIOUS=../lusoflow-3.3.0 python3 tests/migration.py
LUSO_PREVIOUS=../lusoflow-2.0.0 python3 tests/migration.py
```

## Limites e revisão antes de publicar

O microfone foi virtual e a sincronização e as extensões de ajuda usaram simulações. A fase não introduz fornecedores de IA. Os testes automáticos não certificam conformidade integral com as WCAG nem avaliam a qualidade do sotaque.

Antes da publicação, verificar num telemóvel físico a retoma de uma lição sem ligação, a navegação com leitor de ecrã e o balanço com redução de movimento. Para reverter uma futura distribuição, conservar o perfil, usar uma revisão de cache superior à última distribuída e repetir os testes de instalação e migração, conforme o [procedimento de recuperação](AUDIT-PHASE-4-4.md#recuperação).
