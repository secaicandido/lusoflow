# LusoFlow — notas de versão

## Em desenvolvimento · missões semanais e mensais

- Em **Mes missions**, a semana recompensa expressões diferentes acertadas e o mês recompensa lições diferentes validadas. Os objectivos têm três etapas e adaptam-se do Pré-A1 ao C1.
- Cada missão concluída dá direito a um selo datado. O álbum reúne seis ilustrações originais de destinos angolanos e reconhece as conquistas de sessões antigas.
- As missões usam o histórico local e funcionam offline. Mantêm-se o perfil, os XP, as medalhas, os desafios diários e o calendário de revisão. A cache passa a v27. [Critérios e testes](AUDIT-MISSOES.md).

## Em desenvolvimento · medalhas favoritas

- O aluno pode destacar até três medalhas no perfil e no percurso, pela ordem que escolher. O patamar acompanha a evolução de cada medalha.
- Os detalhes de uma medalha conquistada permitem adicioná-la ou retirá-la directamente. O perfil permite rever a selecção antes de a guardar.
- A escolha é facultativa e acompanha a cópia de segurança. A aplicação aceita perfis anteriores e preserva os XP, os rascunhos e o histórico de aprendizagem. A cache passa a v26. [Critérios e testes](AUDIT-FAVORITAS.md).

## Em desenvolvimento · medalhas de Angola

- A colecção **Mes médailles** reúne seis ilustrações originais e 24 patamares. Cada medalha mostra a meta seguinte e as datas das conquistas anteriores.
- O balanço de fim de sessão destaca os novos patamares. A animação respeita a preferência do dispositivo por movimento reduzido.
- O histórico anterior entra no cálculo. Mantêm-se os quatro emblemas originais, os desafios semanais, o formato do perfil, os XP e a revisão espaçada. A cache v25 inclui o módulo das medalhas. [Critérios e testes](AUDIT-MEDALHAS.md).

## Em desenvolvimento · estatísticas de aprendizagem

- Em **Progrès → Mes tendances**, o aluno pode consultar os últimos 7 ou 30 dias ou todo o histórico. Pode comparar a precisão entre períodos e ver os resultados por nível e tema.
- O painel distingue as expressões recuperadas das que ainda precisam de prática e permite retomar a lição sugerida.
- A cache passa a v24. O perfil, o cálculo dos XP e o calendário de revisões mantêm-se. [Critérios e testes](AUDIT-STATISTIQUES.md).

## Em desenvolvimento · revisão pedagógica do C1

- Cada uma das 200 frases C1 tem uma segunda tradução aceite em português. O quiz distingue a aceitação de uma variante da apresentação da resposta de referência.
- Cada desafio livre C1 inclui um exemplo em português e uma pergunta de auto-avaliação em francês. O aluno escolhe quando consultar o exemplo.
- A revisão clarifica enunciados, traduções, explicações e opções de interpretação. Os modelos são ilustrativos e não recebem nota.
- A cache da aplicação passa a v23. Mantêm-se as chaves das frases, os ficheiros de áudio, o histórico de estudo e as regras dos XP. [Análise e testes](AUDIT-C1-PEDAGOGIA.md).

## Em desenvolvimento · português de Angola até ao C1

- O C1 acrescenta 40 lições com 200 expressões bilingues, 40 exercícios de interpretação e 40 propostas de produção oral ou escrita. Há dez lições para cada objectivo.
- O aluno pode escolher C1, obter uma indicação pelo teste de nível ou continuar depois do B2. O C1 inclui avaliação de prática, revisão espaçada, pronúncia, quatro diálogos, cinco tópicos de gramática e quatro textos com produção orientada.
- Os seis níveis cabem em duas filas nos ecrãs mais estreitos. As respostas escritas do C1 aceitam várias linhas. A interpretação é facultativa e não altera os XP.
- A cache v22 mantém os 22 recursos da aplicação. Nove grupos de áudio acrescentam 220 excertos de reserva pt-PT a pedido. A voz local pt-AO mantém a prioridade. Os identificadores anteriores e o formato dos perfis mantêm-se. [Auditoria do C1](AUDIT-C1.md).

## Em desenvolvimento · balanço semanal

- **Progrès → Mes 7 derniers jours** apresenta dias de prática, XP e precisão. O aluno escolhe a vista e pode repetir a animação. **Voir ma semaine** abre o mesmo balanço no fim da lição ou revisão.
- As saudações da Kiala, os títulos da inscrição e os resultados da sessão aparecem em sequência. Os botões permanecem disponíveis. A preferência de movimento reduzido dá acesso imediato ao resultado.
- A cache v21 inclui `recap.js`. O balanço lê as sessões existentes e funciona offline. Mantêm-se o formato dos perfis, os exercícios, o áudio, as regras de XP e o calendário de revisões. [Análise e testes](AUDIT-MOTION.md).

## 3.4.1 — correcção de áudio · 20 de Dezembro de 2026

- A reprodução aguarda a lista de vozes e aceita português local sem região. A prioridade continua a ser pt-AO. O aviso que interrompia o quiz foi substituído por informação junto ao botão de escuta.
- Se faltar a voz local ou a síntese falhar, a aplicação usa [1 350 excertos sintéticos pt-PT](audio/README.md) do próprio site. Apenas os grupos pedidos entram na cache de áudio. Sem áudio, o aluno pode continuar com o texto.
- O leitor permite iniciar a escuta quando o navegador bloqueia a reprodução automática, sem revelar logo a resposta. Mudar de pergunta, sair ou gravar a voz interrompe a leitura.
- A cache da aplicação passa a v20. A estrutura do perfil, os XP e a repetição espaçada mantêm-se.

## 3.4.0 — etapas 4.5 a 4.7 · 20 de Dezembro de 2026

- A Kiala acompanha as cinco etapas de inscrição, reage às respostas e destaca os novos emblemas no balanço. As animações respeitam a preferência de redução de movimento do dispositivo.
- O percurso agrupa as lições de cinco em cinco, indica o que já foi concluído e dá acesso directo à próxima lição. Em ecrãs pequenos, há atalhos para o desafio, os quatro laboratórios, as revisões e o plano do dia.
- Ao voltar na inscrição ou fechar o teste de nível, o foco regressa à etapa certa. Os laboratórios mostram o título ao abrir a actividade. As respostas ficam imóveis durante a animação de entrada e as correcções adaptam-se à altura disponível.
- Ajustar o tempo diário mantém a actividade, a redacção temporária e o balanço no ecrã correspondente. O plano e o contador reflectem a nova meta.
- A cache v19 inclui 20 recursos locais. A chave do perfil, a atribuição de XP e o calendário de revisão mantêm-se. [Percurso interactivo](AUDIT-PHASE-4-5.md) e [validação da candidata](AUDIT-PHASE-4-6.md).

## 3.3.0 — etapas 4.3 e 4.4 · 17 de Dezembro de 2026

- **Mieux comprendre** reúne a nota da lição, as variantes aceites e um desafio curto depois da correcção dos quizzes e revisões. Funciona offline e mantém as avaliações independentes.
- A integração facultativa de IA exige uma acção por pedido e permite cancelar. Nenhum fornecedor, modelo ou chave foi incluído. Os módulos antigos que dependem de dados além de `pt` e `fr` precisam de adaptação.
- Cache v17 com 19 recursos. O formato do perfil, os XP e a agenda de revisão permanecem iguais. [Contrato da ajuda](AUDIT-PHASE-4-3.md) e [verificação da versão](AUDIT-PHASE-4-4.md).

## 3.2.0 — etapa 4.2

- Plano de estudo facultativo com recomendações justificadas por objectivo, nível, tempo disponível, retomas, revisões e avaliações recentes.
- Preferência de activação guardada no perfil. Cache v16, sem alterações à atribuição de XP ou aos intervalos de revisão. [Relatório](AUDIT-PHASE-4-2.md).

## 3.1.0 — etapa 4.1

- Quatro desafios rotativos, balanço de sete dias e três emblemas recalculados a partir das sessões concluídas. Sem novo registo de XP.
- Cache v15, aviso de actualização também após a primeira instalação e [testes dos desafios](AUDIT-PHASE-4-1.md).

## 3.0.0 — etapa 4.0

- Consolidação do percurso e dos laboratórios, cache v14 e aviso de actualização nos separadores já controlados, sem interromper uma actividade.
- Teste de migração com o código anterior, retoma offline e importação da cópia de segurança. [Relatório](AUDIT-PHASE-4-0.md).

## 2.7.0 — proposta da etapa 3.9

- Protecção de perfis ilegíveis, cancelamento de importações obsoletas e verificações adicionais na sincronização opcional.
- Restrição dos elementos script, cache v13 com uma única cópia do HTML e testes de recuperação. [Relatório](AUDIT-PHASE-3-9.md).

## Etapa 3.8 — em revisão

- Foco no conteúdo revelado nos laboratórios de gramática, escuta e leitura.
- Testes de teclado, refluxo e persistência em três motores. [Auditoria](AUDIT-PHASE-3-8.md).

## 2.6.0 — proposta (fase 3.7)

- Ligação para saltar a navegação, foco preservado na construção de frases e nomes acessíveis para as acções de adicionar e retirar palavras.
- Histórico diário agrupado numa passagem e paginado em 30 dias. Índice do léxico criado ao pesquisar pela primeira vez.
- Actualização da cache entregue ao ciclo de vida do service worker, sem recarga diária de todos os recursos. Cache v12.
- Auditoria integrada de teclado, larguras, funcionamento offline e preservação de dados. [Relatório](AUDIT-PHASE-3-7.md). Proposta sem publicação na main.

## 2.5.0 — proposta (fase 3.6)

- 20 documentos originais fictícios, quatro por nível Pré-A1–B2, equilibrados pelos quatro objectivos e graduados em extensão. 80 actividades novas: 40 perguntas de compreensão, 20 completamentos e 20 produções orientadas.
- Tradução francesa opcional com indicação de assistência, correcção das perguntas e completamentos, contador indicativo de palavras, exemplo possível e três critérios de auto-revisão por tarefa.
- Balanço separado das respostas corrigidas e da escrita auto-avaliada; rascunhos temporários eliminados ao terminar ou sair. Nenhum envio ou armazenamento do texto pessoal, reconhecimento ou IA.
- Recomendação pela lição relacionada com expressões vencidas, sem alterar perfil, XP ou calendário. Cache v11, documentação e testes. [Relatório](AUDIT-PHASE-3-6.md). Proposta não publicada na main.

## 2.4.0 — proposta (fase 3.5)

- Laboratório de gramática contrastiva português/francês com 25 tópicos (cinco por nível Pré-A1–B2), 9 tabelas de conjugação e 75 actividades novas: escolha, completamento e construção frásica.
- Correcção de formas com acentuação significativa; ordenação de palavras com identificadores distintos para repetições, anulação e reinício.
- Recomendações por lições com expressões vencidas, balanço temporário e ligação a revisão; perfil, XP, histórico e calendário preservados.
- Cache v10, documentação e testes. [Relatório](AUDIT-PHASE-3-5.md). Proposta não publicada na main.

## 2.3.0 — proposta (fase 3.4)

- 20 situações originais do quotidiano angolano, quatro por nível do Pré-A1 ao B2, com 60 novas actividades: compreensão auditiva, ditado e conversação guiada.
- Síntese local sequencial com prioridade pt-AO, dois ritmos, paragem, transcrição bilingue e indicação de assistência ou escuta incompleta no balanço.
- Recomendações das situações pelo calendário de revisão e objectivo; ligação à lição, pronúncia e revisão existente. Nenhum novo campo de perfil, XP ou alteração automática de prazos.
- Sem serviços pagos, captura do microfone, IA, reconhecimento ou classificação de conversação livre.
- Cache v9 e testes de regressão. [Relatório](AUDIT-PHASE-3-4.md). Proposta não publicada na main.

## 2.2.0 — proposta (fase 3.3)

- Laboratório de pronúncia em francês, com as 1.250 expressões existentes do Pré-A1 ao B2, selecção de nível/lição, tradução, dois ritmos e auto-avaliação.
- Prioridade às vozes locais pt-AO, pt-PT e pt-BR; as alternativas são identificadas como outros sotaques. Transcrição sempre disponível.
- Captura facultativa até 12 segundos, reprodução e eliminação local, encerramento das faixas e invalidação de permissões pendentes ao sair ou ocultar a página.
- Sem reconhecimento remoto, IA, classificação automática, alterações de perfil, XP ou revisão.
- Cache v8 e nova bateria de testes. [Relatório](AUDIT-PHASE-3-3.md). Proposta não publicada na main.

## 2.1.0 — proposta (fase 3.2)

- Repetição espaçada adaptativa por expressão, com intervalos de referência de 1, 3, 7, 14, 30, 60 e 90 dias, ajustados à dificuldade.
- Repetições antecipadas e sucessos no mesmo dia não aumentam o intervalo; erros reiniciam a progressão, e a fila roda para evitar bloqueios.
- Revisões com dificuldade de tarefa adaptada ao histórico; painel de revisões e previsão de próxima data.
- Nenhum novo campo de perfil; o algoritmo reconstrói as datas a partir do histórico existente sem afectar XP, sessões ou identificadores.
- Cache v7 e testes de calendário, retoma offline, rotação, legado, XP e interface. [Relatório](AUDIT-PHASE-3-2.md). Proposta não publicada na main.

## 2.0.1 — proposta (fase 3.1)

- Revisão editorial de 49 entradas, incluindo 13 correcções de pares bilingues e explicações/variantes; 593 variantes registadas (40 adicionais em termos líquidos).
- Desafios facultativos de produção oral ou escrita, com 20 combinações de nível e objectivo, sem XP ou avaliação automatizada.
- Ordenação de palavras aceita variantes registadas construíveis com os mesmos elementos, no quiz e nas avaliações.
- Identificadores e progresso preservados; cache offline v6 e manifesto de alterações editoriais auditável.
- [Relatório de revisão e testes](AUDIT-PHASE-3-1.md). Ainda não publicado na main.

## 2.0.0 — 2026-12-16

Segunda fase do projecto. A aplicação destina-se a francófonos que querem aprender português de Angola: gratuita, em JavaScript nativo, sem serviços de IA obrigatórios.

- 250 lições e 1.250 entradas bilingues, de Pré-A1 a B2, com 553 variantes de resposta.
- Pré-A1 para quem parte do zero, nivelamento adaptativo, quatro objectivos e metas de aprendizagem diárias.
- Avaliações finais opcionais: 20 perguntas por tentativa, diagnóstico por tarefa e situação, recomendações de revisão.
- Perfil local, histórico, XP, revisão espaçada, retoma de sessões, exportação/importação e eliminação local confirmada.
- Cache offline v5, vozes portuguesas locais, melhoria de foco/etiquetas e protecção contra gravação por separador desactualizado.
- A sincronização online e a extensão de IA permanecem desactivadas por defeito.

Auditoria: [resultados, limitações e testes](AUDIT-PHASE-2-8.md). As avaliações não certificam o QECR; revisão humana da pedagogia, testes em Safari/Firefox/dispositivos físicos e integração Supabase real continuam recomendados.

Distribuição: [GitHub Pages](https://secaicandido.github.io/lusoflow/).
