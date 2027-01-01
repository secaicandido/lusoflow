# LusoFlow — notas de versão

## 3.6.0-rc.1 — Em validação

- Referência facultativa de correcção pronta a copiar, sem identificação do aluno, respostas pessoais ou envio de dados. A cache 38 mantém o formato do perfil e a cache separada da voz de reserva.

- Piloto Pré-A1 «Une matinée à Luanda» com três situações existentes, nove actividades e uma pergunta de aplicação ao mercado.
- Acesso directo no balanço às expressões falhadas da sessão, antes das medalhas e missões.
- Preparação opcional do áudio de reserva de cada lição, com tamanho, cancelamento e verificação local.
- Filtros do léxico por revisão vencida, última resposta incorrecta e dificuldade. Prática livre e escolha temporária de actividade sem alterar o plano.
- Quatro variantes adicionais com sujeito explícito, distinção de contrastes acentuados e explicação de uma negação em falta. Tentativa facultativa sem pontuação após erro. O balanço indica o resultado da gravação local e oferece cópia em caso de falha.

- Pesquisa bilingue com contagem de expressões, paginação nos dois extremos da lista e regresso ao campo de pesquisa. Os botões de áudio identificam a frase nos ecrãs de estudo.
- Alvos de toque de pelo menos 44 píxeis CSS nos controlos revistos e mais espaço no fundo do percurso em telemóveis.
- Gravação opcional com cancelamento, eliminação e estados acessíveis nas lições e no laboratório. A aplicação ignora uma autorização tardia após cancelamento.
- Correcções de leitura com texto ampliado. A navegação e os comandos de inscrição podem ocupar mais de uma linha.
- Protecção contra a eliminação ou substituição de um perfil actualizado noutro separador, incluindo alterações durante a confirmação.
- O título do separador identifica a actividade e o número da pergunta sem incluir dados do aluno. O botão de leitura também permite interromper o áudio sem mostrar a transcrição.
- Em instalações com conta, a sincronização pede confirmação e conserva a retoma de lições e avaliações compatíveis. A versão pública continua local.
- A cache v30 usa a própria revisão para identificar cópias antigas. O formato do perfil, a cache de áudio e as chaves do curso mantêm-se.
- [Testes automáticos e limites](AUDIT-3.6.0.md) · [Protocolo para aparelhos físicos](docs/ESSAI-MOBILE.md)

## 3.5.0 — Português de Angola até ao C1, progresso e conquistas

[Notas de versão em francês](RELEASE-v3.5.0.md) · [Validação da actualização](AUDIT-3.5.0.md)

### Percurso e prática

- O C1 acrescenta 40 lições e 200 expressões ao percurso. As 290 lições abrangem seis níveis, do Pré-A1 ao C1. O aluno pode continuar depois do B2, seleccionar C1 directamente ou fazer o teste de posicionamento.
- Cada lição C1 inclui uma pergunta de interpretação, um desafio de produção oral ou escrita e um exemplo comentado. As 200 expressões aceitam uma segunda tradução no quiz escrito.
- A prática C1 inclui quatro diálogos, cinco tópicos de gramática, quatro textos, pronúncia, revisão espaçada e avaliação de fim de nível. A voz local pt-AO tem prioridade. Nove pacotes acrescentam 220 excertos de reserva pt-PT a pedido.
- [Conteúdos do C1](AUDIT-C1.md) · [Revisão pedagógica](AUDIT-C1-PEDAGOGIA.md)

### Acompanhamento da aprendizagem

- **Mes 7 derniers jours** mostra os dias de prática, os XP e a precisão. As animações do balanço, da inscrição e dos resultados respeitam a preferência de movimento reduzido.
- **Mes tendances** compara os últimos 7 ou 30 dias com o período anterior e permite consultar todo o histórico. O aluno pode analisar o desempenho por nível e tema e retomar uma lição sugerida.
- [Balanço semanal](AUDIT-MOTION.md) · [Estatísticas](AUDIT-STATISTIQUES.md)

### Medalhas e missões

- **Mes médailles** reúne seis medalhas com 24 patamares. O aluno pode escolher até três favoritas, pela ordem que quiser, para o perfil e o percurso.
- As missões semanais e mensais adaptam-se ao nível praticado. Cada missão tem três metas e atribui um selo datado. O álbum inclui seis ilustrações de destinos angolanos.
- [Medalhas](AUDIT-MEDALHAS.md) · [Favoritas](AUDIT-FAVORITAS.md) · [Missões](AUDIT-MISSOES.md)

### Actualização e compatibilidade

- O perfil apresenta a versão instalada. A cache v28 contém 25 recursos da aplicação. O áudio utiliza uma cache separada.
- As cópias anteriores continuam válidas. O campo facultativo `favoriteMedals` guarda apenas a ordem das favoritas. As conquistas derivam das sessões concluídas e não alteram os XP nem as revisões.
- A missão semanal passou a usar um atributo próprio para evitar que herdasse os estilos do balanço semanal.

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
