# LusoFlow — Continuidade técnica

Actualizado: 2027-01-01. Este documento é um ponto de retoma, não uma certificação de testes. O código, as referências Git e os relatórios de auditoria prevalecem sobre este resumo. Actualizar no final de cada etapa, com resultados verificáveis, commit, pendências e próximo passo.

## 1. Identidade e restrições do projecto
- Plataforma gratuita, em francês, para aprender português de Angola, do Pré-A1 ao C1. Preservar Kiala, o contexto angolano, a experiência offline e o acesso gratuito.
- Aplicação web estática/PWA: HTML, CSS e JavaScript, sem dependência obrigatória de servidor ou IA. GitHub Pages: https://secaicandido.github.io/lusoflow/ . Conta e sincronização Supabase são opcionais e desactivadas na publicação pública. Não expor segredos, activar contas ou enviar dados sem decisão explícita.
- Progresso local, exportação/importação de perfil, sessões interrompidas, revisão espaçada e avaliações devem sobreviver a actualizações. Não renumerar IDs/chaves existentes ou apagar dados. Microfone facultativo, temporário, sem gravação persistente/envio. Voz pt-AO prioritária, reserva sintetizada pt-PT identificada.
- Os testes automáticos não comprovam conformidade integral WCAG 2.2 AA, nível certificado do CECRL, sotaque validado por humanos ou resultados em aparelhos reais.

## 2. Estado Git verificado
- Repositório: https://github.com/secaicandido/lusoflow ; branch principal `main` no commit `0c3b3a5b0111736dcb3636416cc178c66915deba`, versão pública v3.5.0 (PR #34 integrado). [Release](https://github.com/secaicandido/lusoflow/releases/tag/v3.5.0).
- 290 lições, 1.450 expressões/exercícios, 1.570 excertos em 63 pacotes. Pré-A1 20, A1 40, A2 50, B1 60, B2 80 e C1 40 lições, cinco expressões por lição. Inclui posicionamento, avaliações, SRS, pronúncia, diálogos, gramática, leitura/escrita, ajuda local, percurso, estatísticas, balanço semanal, 6 medalhas/24 patamares, favoritas e missões semanais/mensais.
- [AUDIT-3.5.0.md](https://github.com/secaicandido/lusoflow/blob/main/AUDIT-3.5.0.md) reporta 27 suites, 5 migrações e 1.570 áudios verificados na versão anterior. Não tratar como resultados actuais da candidata.
- **Ponto de retoma: [PR #35](https://github.com/secaicandido/lusoflow/pull/35), aberto em rascunho, branch `audit/v3.6.0-mobile`, consultar a secção 15 e confirmar o HEAD remoto antes de retomar.** Não criar outra implementação paralela sem verificar mudanças posteriores. PRs antigos empilhados (#13–21, entre outros) não devem ser integrados sem reconciliar o estado actual; parte do trabalho já está presente na versão pública.
- Não integrar PR #35, não abrir release estável nem publicar na main sem autorização explícita; manter alterações em revisão até validar. Não alterar configuração de produção.

## 3. Candidata 3.6.0-rc.1
Leia [AUDIT-3.6.0.md](AUDIT-3.6.0.md), [README.md](README.md), [CHANGELOG.md](CHANGELOG.md) e [docs/ESSAI-MOBILE.md](docs/ESSAI-MOBILE.md). O PR já inclui:
- Léxico bilingue: pesquisa sem acentos, resultados/estado vazio, paginação inferior e retorno à pesquisa; nomes acessíveis específicos nos botões de áudio sem revelar respostas.
- Ampliação a 200%, controlos de toque de 44 px nas áreas revistas, layout/refluxo, navegação por teclado; título por actividade e paragem de áudio.
- Cancelamento de pedidos de microfone pendentes, interrupção/eliminação de gravações, protecção contra separadores obsoletos/importações destrutivas, retoma local e sincronização simulada com conflitos.
- Cache 38 e preservação da cache de áudio; ficha francesa de ensaio com oito tarefas e exportação voluntária local.
- Evidência já documentada: 405 combinações de texto/largura em Linux (Chromium, Firefox, WebKit), 1.570 excertos, seis migrações locais na primeira revisão e testes específicos de privacidade. A secção 9 documenta a regressão da cache 32. Consultar a secção 15 para a cache 38.
- Pendentes: aparelhos físicos Android Chrome/TalkBack e iPhone Safari/VoiceOver, alunos francófonos, validação humana da naturalidade pt-AO e do sotaque. Sem observações reais reportadas. Não inventá-las.

## 4. Protocolo de revisão (estado actual na secção 15)
1. Obter `git status`, `git fetch`, comparar HEAD com `origin/audit/v3.6.0-mobile` e `origin/main`; consultar PR #35 e commits recentes. Preservar alterações locais e não fazer reset destrutivo.
2. Rever documentação, diffs e testes para identificar o que de facto falta; executar regressão final e matriz indicada no relatório. Corrigir falhas reproduzíveis de cada vez, repetir a área afectada e registar resultados exactos, incluindo ambiente e limites.
3. Executar regressão do caminho completo por teclado, modos de quiz incluindo erros, e matriz de viewport/escuta nos três motores. Verificar PWA/migração de seis versões com worktrees isolados, sem tocar no perfil do aluno ou produção.
4. Actualizar relatório e PR com evidências, lista de falhas corrigidas, tarefas ainda abertas e estado do candidato. Usar a ficha em francês para futura validação física; distinguir bloqueios reais por falta de aparelhos/participantes. Manter candidato em rascunho enquanto a evidência ou revisão estiver incompleta.
5. Depois da estabilização, priorizar correcções de aprendizagem/acessibilidade resultantes dos ensaios; só então propor novas funcionalidades ou expansão C2.

## 5. Como repetir
Usar as dependências e comandos exactos em [AUDIT-3.6.0.md](AUDIT-3.6.0.md), incluindo Playwright 1.62.0, axe-core 4.10.3, jsdom 26.1.0 e Guidepup virtual-screen-reader 0.36.0 instalados fora da aplicação. Python, Node.js e Bash; servidor e perfis isolados. Executar `node --check` sobre os JS, `python3 tools/audio.py`, suites executáveis em `tests/` (migração separada), `python3 tests/keyboard_course.py --all`, matriz `tools/quiz_matrix.py` nos três motores com os argumentos do relatório. Não excluir testes para obter resultados verdes. Identificar testes não executados e porquê.

## 6. Protocolo de continuidade
Antes de encerrar cada sessão, actualizar este ficheiro com data, versão/branch/commit, o que foi efectivamente concluído, testes e logs (sem dados pessoais), decisões, limitações, próximo passo único e PR/release. Trabalhar autonomamente em melhorias reversíveis e priorizadas; parar quando a tarefa ficar concluída, surgir um bloqueio que exige intervenção ou a sessão/limite não permitir continuar. Não gastar quota artificialmente. Um novo assistente deve usar este documento como índice, validar contra o Git e retomar o primeiro passo pendente, não reconstruir o projecto.

## 7. Regresso a uma página suspensa · 2027-01-01

Na branch audit/v3.6.0-mobile, candidata 3.6.0-rc.1 do PR #35, partimos de f2bc1b9 (cache 30). O teste em tests/quality.py falhou antes da alteração e passou em Chromium 158 com a cache 31. Ao regressar à página com o perfil aberto, o aviso de conflito aparece mesmo sem evento de armazenamento. A transição foi simulada. A migração de f2bc1b9 para 31 preservou o progresso e o áudio offline. Os registos ficam em AUDIT-3.6.0.md. Próximo passo — concluir a regressão nos três motores. A main permanece em 0c3b3a5.

## 8. Foco no C1 e privacidade · 2027-01-01

Base 02f0a29 na mesma branch e PR #35. Em Firefox, no ID 262, o botão de balanço ficava fora da janela apesar de ter foco. Após a correcção, as 40 lições C1 passaram por teclado em 568 × 250. O teste regista agora a geometria do foco se o problema reaparecer. Em Chromium, o regresso simulado à página após pedido de microfone pendente descartou uma autorização tardia. Oito migrações para a cache 32 passaram. Ver AUDIT-3.6.0.md. Próximo passo — consolidar a regressão completa da cache 32. Continuam pendentes os ensaios físicos e humanos.

## 9. Registo histórico da cache 32 · 2027-01-01

PR #35 em rascunho, audit/v3.6.0-mobile, v3.6.0-rc.1, código testado em 51b74df (cache 32). O commit seguinte só acrescenta documentação. Main em 0c3b3a5, sem publicação. [Registo final](docs/REGRESSAO-3.6.0.txt) e [auditoria](AUDIT-3.6.0.md).

Passaram as 33 suites, 8 migrações, 1 570 excertos, 405 combinações com texto ampliado, seis matrizes (43 500 respostas) e as 290 lições por teclado em cada motor. Na reprodução anterior, também o ID 252 deixava o botão de balanço fora de vista em Firefox. A nova execução integral passou nos três motores. Os testes de microfone usam áudio virtual e os de contas usam simulação.

Próximo passo único — organizar [o ensaio móvel em francês](docs/ESSAI-MOBILE.md) com perfis fictícios, em Android Chrome/TalkBack e iPhone Safari/VoiceOver, com participantes francófonos. Registar resultados reais antes de ponderar a estabilização. Continuam pendentes a revisão humana do português de Angola e do sotaque. Não integrar nem publicar sem autorização.

## 10. Prática livre · 2027-01-01

Base 3725967 no PR #35, candidata 3.6.0-rc.1, cache 33. Implementadas as alterações descritas no fim de AUDIT-3.6.0.md. Passaram tests/free_practice.py nos três motores, tests/editorial.py, tests/quality.py e duas migrações em Chromium. O formato dos perfis mantém-se. Próximo passo autónomo — ligar a revisão espaçada ao léxico. Em separado, adiar os ensaios físicos, os participantes francófonos e a revisão humana da pronúncia. Não condicionam o desenvolvimento técnico. Main 0c3b3a5 sem integração.

## 11. Revisão e autonomia · 2027-01-01

Base 1bbdc88 no PR #35, cache 34. Léxico filtrado e exercício livre, escolha pontual no plano. As três opções preservam a retoma. Os testes de léxico, plano, revisão espaçada, prática e texto ampliado estão documentados em AUDIT-3.6.0.md. Próximo passo autónomo — preparar a voz de reserva de uma lição a pedido, verificar a cópia e testar falhas. Mantêm-se adiados os ensaios humanos e físicos.

## 12. Preparação de áudio · 2027-01-01

Base 712215b, PR #35 em rascunho, cache 35. As 290 lições oferecem preparação facultativa do pacote de reserva pt-PT. Ver AUDIT-3.6.0.md e tests/prepare_audio.py. As provas técnicas não validam a pronúncia. Próximo passo autónomo — dar acesso directo ao treino dos erros da sessão no balanço, antes das recompensas secundárias. Ensaios físicos e humanos adiados.

## 13. Balanço · 2027-01-01

Base 973a799, PR #35, cache 36. Treino opcional dos erros da sessão antes das recompensas secundárias. A prova de perfil preservado e as três migrações constam de AUDIT-3.6.0.md. Próximo passo autónomo — experimentar uma sequência facultativa de três diálogos Pré-A1 já existentes, com progresso temporário e sem XP. Sem alterar a main.

## 14. Piloto de diálogos · 2027-01-01

Base b771d3e, cache 37, PR #35. O piloto reutiliza três situações do Pré-A1 e as falas já instaladas. Passaram tests/morning.py nos três motores e tests/dialogues.py em Chromium. Ver AUDIT-3.6.0.md. Próximo passo autónomo — permitir copiar uma referência de correcção sem divulgar a resposta, testar a privacidade e fechar os registos da revisão. A expansão editorial depende de evidência futura.

## 15. Estado actual · 2027-01-01

PR #35 em rascunho, audit/v3.6.0-mobile, v3.6.0-rc.1, cache 38 sobre 03d185c. A main mantém a v3.5.0. Para localizar a revisão executar `git log -1 -- docs/REGRESSAO-CACHE-38.txt`. A referência de correcção pode ser seleccionada manualmente sem incluir a resposta nem o perfil.

[Regressão](docs/REGRESSAO-CACHE-38.txt) concluída com 36 programas de teste, três migrações em Chromium e seis matrizes com 43 500 respostas. Consultar AUDIT-3.6.0.md para âmbito e limites.

Próximo passo autónomo — alargar os testes de pares mínimos e comparar as classificações antes e depois de cada alteração de variantes, incluindo o exame. A preparação explícita de áudio cobre as lições. Avaliar o custo por diálogo antes de a alargar. As validações físicas, pedagógicas e de pronúncia estão adiadas e não impedem estes testes. Manter o PR em rascunho até autorização.
