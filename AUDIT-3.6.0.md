# LusoFlow 3.6.0-rc.1 · Auditoria móvel

A candidata parte da [v3.5.0](https://github.com/secaicandido/lusoflow/commit/0c3b3a5b0111736dcb3636416cc178c66915deba). A versão de produção permanece separada. O ensaio usa perfis fictícios em origens locais isoladas.

## Problemas reproduzidos e correcções

| Observação | Alteração | Verificação |
| --- | --- | --- |
| O resumo semanal do desafio media 33 px em Chromium e Firefox. Alguns comandos de regresso mediam 39 px. | Mínimo de 44 px CSS nos controlos revistos, com mais espaço no fim do percurso. | [Toque e percurso](tests/journey.py) e [léxico móvel](tests/lexicon_mobile.py) |
| Com o texto duplicado num ecrã de 320 px, o cabeçalho da inscrição excedia a largura disponível em 68 px. | O cabeçalho, a navegação, os níveis e a fila de acções podem ocupar várias linhas. | [Ampliação do texto](tests/text_resize.py) |
| Até 50 botões de som do léxico tinham o mesmo nome acessível por página. Era necessário voltar ao topo para mudar de página. | O nome inclui a frase visível no léxico e na descoberta. As perguntas de escuta conservam a resposta oculta. Há paginação no fim da lista, contagem de expressões e regresso à pesquisa. | [Léxico sem rede](tests/lexicon_mobile.py) e [matriz de perguntas](tools/quiz_matrix.py) |
| A descoberta da lição não oferecia eliminação directa da gravação. | Os dois ecrãs partilham os mesmos controlos. É possível abandonar um pedido, interromper a captação ou apagar a gravação. | [Privacidade da gravação](tests/recording_privacy.py) e [laboratório](tests/pronunciation.py) |
| Na v3.5.0, após abrir o perfil A e gravar B noutro separador, a confirmação de apagar A eliminava B. | Cada separador compara o valor guardado com a sua última leitura ou gravação. As operações destrutivas voltam a verificar o valor após a confirmação. O aviso também aparece no perfil aberto. | [Dois separadores](tests/quality.py) e [alterações durante a confirmação](tests/resilience.py) |
| O título do separador mantinha-se igual entre perguntas. O botão de som reiniciava a reprodução em curso. | Títulos por actividade e botão de paragem no mesmo lugar. A paragem mantém a resposta oculta. | [Navegação e áudio](tests/navigation_audio.py) |
| Com uma conta simulada, o perfil remoto substituiu uma lição local em curso. Uma avaliação com uma resposta voltou à primeira pergunta. | Confirmação do envio, união das continuações compatíveis e interrupção em caso de conflito. As contas continuam desactivadas no site público. | [Sincronização local simulada](tests/sync_progress.py) |
| Na primeira proposta de alteração, a revisão do instalador mudou para 29 mas a limpeza ainda usava 28. | O limite de limpeza deriva do nome da cache activa. As caches de áudio, de outros tipos e de revisões posteriores são preservadas. | [Migração](tests/migration.py) e [recuperação](tests/resilience.py) |

O ensaio do Firefox deixou de detectar o clique no botão de regresso após uma sequência de redimensionamentos. A instrumentação não recebeu o evento de clique. O mesmo teste passou nos três motores com a margem inferior revista, sem remover a asserção sobre o foco. A causa exacta no navegador continua por confirmar.

## Evidência recolhida

- Chromium 158, Firefox 153 e WebKit 26.5 em Linux passaram o ensaio de texto ampliado. Foram 27 estados por largura, em 320, 390, 680, 768 e 1 024 px, num total de 405 combinações. O teste duplica os tamanhos calculados dos elementos HTML antes de medir o documento e os controlos.
- Os três motores passaram a pesquisa e a navegação depois de encerrar o servidor. A pesquisa sem acento, os resultados vazios, o regresso do foco, o último grupo de lições e a conservação do perfil foram exercitados.
- O microfone virtual de Chromium permitiu testar a rejeição, o cancelamento enquanto a autorização estava pendente, a concessão tardia, a interrupção e a revogação do endereço de áudio. O teste da lição não registou pedidos HTTP nem mudanças no armazenamento local durante a gravação e a eliminação.
- A validação do material confirmou 1 570 excertos em 63 pacotes. A voz local pt-AO tem prioridade. O áudio de reserva é síntese pt-PT.
- Na primeira revisão do PR, as migrações para a cache 29 passaram em Chromium a partir das caches 5, 17, 19, 20, 27 e 28, correspondentes à v2.0.0, v3.3.0, v3.4.0, v3.4.1, ao estado após o PR #33 e à v3.5.0. Os ensaios verificaram o perfil antes e depois da actualização, reabertura offline, 40 XP, retomas e importação da cópia anterior. Onde já existiam, foram também verificadas favoritas, gravações de progresso no C1 e a cache de áudio.
- A [ficha de ensaio](docs/essai-mobile.html) foi verificada nos três motores com respostas sintéticas. O teste comparou o ficheiro descarregado com o texto apresentado, cancelou e confirmou a reposição da ficha e verificou a ausência de pedidos HTTP.

## Retoma da candidata em 2027-01-01

O ponto de partida f2bc1b9 já usava a cache 30. Em Chromium 158, a simulação de pageshow com persisted=true sem evento storage deixou o diálogo de perfil sem aviso. Com a cache 31, [quality.py](tests/quality.py) confirmou o alerta antes de editar, o estado B2 em memória sem substituir C1 no disco e o nível C1 após recarregar offline. O ensaio simula a notificação de regresso e não comprova a suspensão real num telefone. A migração adicional desde f2bc1b9 preservou 40 XP, retomas, áudio e importação anterior.

### Foco após correcções longas · cache 32

Na quinta pergunta da lição de ID 262 em Firefox 153, «Voir mon bilan» tinha foco mas ocupava o intervalo vertical 301,4–361,4 px numa janela de 568 × 250 px, mesmo após 2,5 s. A aplicação verifica a posição no quadro seguinte ao foco e desloca o botão se necessário. O limite de espera e a asserção de visibilidade foram mantidos. A repetição isolada do C1 passou com 40 lições, 200 respostas e 917 alvos. A verificação de privacidade inclui agora uma autorização do microfone virtual concedida após eventos simulados de saída e regresso.

As oito migrações em Chromium 158 das caches 5, 17, 19, 20, 27, 28, 30 e 31 para 32 passaram com 40 XP, retoma de lição e avaliação, reabertura offline e restauro da cópia anterior. Durante a transição para 31, a expectativa independente de cache ainda apontava para 30 e falhou. A expectativa acompanha agora a revisão do instalador.

## Regressão histórica da cache 32 · 51b74df

[Extractos dos registos e códigos de saída](docs/REGRESSAO-3.6.0.txt). Em Linux com Playwright 1.62.0, passaram 33 suites, 8 migrações separadas, a sintaxe dos scripts da aplicação e os 1 570 excertos em 63 pacotes. A distribuição habitual do Chrome devolveu HTTP 403. Usámos CHROME com Chromium 158.0.8127.0 de @sparticuz/chromium, Firefox 153 e WebKit 26.5 do Playwright, com bibliotecas locais para WebKit. Estas dependências servem apenas aos testes.

| Motor | Alvos por teclado | 320 × 568 com erros e espaçamento | 568 × 250 com acertos | Texto a 200% |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 5 837 | 7 250 | 7 250 | 135 |
| Firefox | 5 849 | 7 250 | 7 250 | 135 |
| WebKit | 5 809 | 7 250 | 7 250 | 135 |

A matriz exercitou 43 500 respostas nos controlos renderizados, em cinco rotações, incluindo escuta e transcrição. Cada percurso por teclado verificou 290 lições e 1 450 respostas com reabertura após a terceira resposta. Em WebKit o servidor foi encerrado sem forçar a opção offline do navegador. A prova de publicação abriu a aplicação local em /lusoflow/. O ensaio em produção e o uso de perfis reais ficaram fora desta execução.

## Reproduzir

Na raiz do projecto, usa Bash, Python, Node.js e uma cópia Git com as tags disponíveis. As dependências de teste são instaladas fora do projecto.

```bash
set -eu
work="$(mktemp -d)"
python3 -m venv "$work/venv"
source "$work/venv/bin/activate"
python3 -m pip install playwright==1.62.0
python3 -m playwright install chromium firefox webkit
npm install --prefix "$work" axe-core@4.10.3 jsdom@26.1.0 @guidepup/virtual-screen-reader@0.36.0
export NODE_PATH="$work/node_modules"
for f in *.js; do node --check "$f"; done
python3 tools/audio.py
for test in tests/*.py; do
  case "$test" in tests/shell_assets.py|tests/migration.py) continue ;; esac
  python3 "$test"
done
for ref in v2.0.0 v3.3.0 v3.4.0 v3.4.1 c087dd4c69d1d6fcca733dba9274df1ce6f6dcf7 v3.5.0 f2bc1b9 02f0a29 3725967 03d185c; do
  git worktree add --detach "$work/$ref" "$ref"
  LUSO_PREVIOUS="$work/$ref" python3 tests/migration.py
  git worktree remove "$work/$ref"
done
```

Para incluir todas as lições na prova por teclado, executa o comando abaixo. O teste abre cada lição por código e usa o teclado na descoberta, nas perguntas e nas correcções. Interrompe a lição após a terceira resposta, recarrega sem servidor disponível e verifica a retoma e a persistência do histórico. As respostas incluem erros intencionais.

```bash
python3 tests/keyboard_course.py --all
```

Para variar a posição de cada expressão nas cinco perguntas, executa a bateria complementar. O comando com `--errors` escolhe respostas erradas e tenta inverter a ordem das palavras. Se a inversão for válida, respeita a classificação do curso. Nos níveis iniciais, uma mesma modalidade pode repetir-se.

```bash
for engine in chromium firefox webkit; do
  python3 tools/quiz_matrix.py --engine "$engine" --spacing --errors
  python3 tools/quiz_matrix.py --engine "$engine" --width 568 --height 250
done
```

## Limites e ensaio com participantes

Os tamanhos simulados não medem o comportamento do teclado físico ou virtual de um aparelho específico. O leitor virtual e as verificações automáticas não demonstram conformidade integral com as WCAG. O jsdom avisa que não calcula os estilos de pseudoelementos. A comparação entre separadores reduz o risco de sobrescrita, mas o armazenamento local não oferece uma transacção atómica de leitura e escrita entre janelas.

Ainda não há sessões com participantes, testes em aparelhos físicos, avaliação por utilizadores habituais de TalkBack e VoiceOver ou validação humana da pronúncia. Usar o [guião em francês](docs/ESSAI-MOBILE.md) e uma origem de ensaio isolada. Documentar cada bloqueio e repetir a tarefa afectada antes de propor uma versão estável.

## Prática livre · cache 33 · 2027-01-01

Sobre 3725967, o classificador partilhado pelo quiz e pela avaliação conserva modelos e alternativas, aceita omissão de acentos e recusa contrastes explícitos seleccionados (por exemplo, avô em vez de avó). Não interpreta frases arbitrárias. As quatro novas variantes acrescentam Eu às chaves 182, 466, 688 e 901. O teste editorial reconstrói as 250 lições históricas com a impressão original intacta e verifica o C1. Uma mensagem de negação inicialmente perdeu a indicação de formulação não reconhecida no C1. A correcção repôs a indicação e a suite passou.

[Prática livre](tests/free_practice.py) passou em Chromium 158, Firefox 153 e WebKit 26.5 em Linux. Servidor desligado após instalação. Perfil fictício, controlos reais e ordem de itens preparada para os casos específicos. Por motor, 12 sessões seguidas no Pré-A1, 60 respostas, zero pedidos externos observados. Sem conta, anúncio obrigatório ou bloqueio. A prova cobre estas sessões, não todos os usos futuros. A repetição em A1 manteve perfil, respostas e armazenamento inalterados na primeira e na última pergunta. Com quota simulada esgotada, o perfil anterior permaneceu intacto e a cópia exportada conservou a sessão de 40 XP. Em Chromium, passaram migrações de v3.5.0 e 3725967 para a cache 33 com reabertura offline, retomas e restauro. Os registos anteriores da cache 32 continuam históricos.

## Léxico e plano · cache 34 · 2027-01-01

Sobre 1bbdc88, a pesquisa cruza o texto bilingue com o estado derivado das sessões concluídas. Não foi criada outra fila nem foram alteradas as medalhas favoritas. A prova inicial detectou que a classe opt sobrepunha o atributo hidden do botão sem resultados. O CSS passou a respeitar esse atributo. Em Chromium 158, Firefox 153 e WebKit 26.5, tests/lexicon_mobile.py confirmou com o servidor desligado 8 itens vencidos, 3 com erro e 5 a consolidar, as 3 escolhas de actividade, exercício sem pontos, retorno do foco e preservação do perfil e rascunho. tests/free_practice.py voltou a passar. tests/text_resize.py incluiu o ensaio livre e o plano expandido, com 145 combinações por motor (435 ao todo). tests/learning.py e tests/srs.py passaram em Chromium.

## Áudio a pedido · cache 35 · 2027-01-01

Base 712215b. Um grupo de 25 excertos por lição, partilhado com as lições vizinhas. Apenas após acção explícita, a preparação verifica tamanho, resumo SHA-256 e presença das cinco frases na cópia local. A prova tests/prepare_audio.py passou nos três motores em Linux. Servidor desligado após preparação, cinco eventos de reprodução por motor, com saída silenciada. Cancelamento, resposta truncada, quota esgotada e reparação de um pacote alterado com o mesmo tamanho foram exercitados. O perfil manteve-se inalterado. A cache pode ser libertada pelo navegador. Não se promete disponibilidade permanente. A confirmação refere-se à cópia e não à qualidade da voz.

O teste tests/audio.py passou com os leitores existentes. Ao reconstruir pacotes, executar python3 tools/audio.py --manifest e verificar o diff de speech.js. O comando sem opções verifica os 1 570 excertos nos 63 pacotes e a tabela dos 58 pacotes de lições. Os diálogos continuam com cache a pedido durante a escuta.

## Balanço e treino dos erros · cache 36 · 2027-01-01

A revisão de 973a799 colocava as acções do balanço depois dos erros, medalhas e missões. Agora o aluno pode regressar ao percurso ou praticar apenas os erros da sessão a partir da zona de resultados. Não há novo histórico de prática. A lista fica oculta durante o exercício e o foco regressa ao botão de origem. As provas tests/free_practice.py e tests/lexicon_mobile.py passaram nos três motores, incluindo falha de quota e perfil inalterado. tests/text_resize.py passou 150 combinações por motor (450 no total). Passaram em Chromium tests/quality.py, tests/resilience.py e as migrações para 36 a partir da v3.5.0, 3725967 e 973a799. Não se mediu a aprendizagem de participantes reais.

## Piloto narrativo · cache 37 · 2027-01-01

Sobre b771d3e, as situações ligadas às lições 37, 47 e 51 formam uma sequência temporária. tests/morning.py percorreu o atalho real de Conversas, nove actividades com texto, uma passagem sem responder, as três escolhas do mercado, repetição e saída, em Chromium, Firefox e WebKit. Servidor desligado, perfil fictício e rascunho preservados. A primeira tentativa procurou apenas parte do nome acessível com correspondência exacta. Corrigido o selector, os três motores passaram. tests/dialogues.py conservou a cobertura das 72 actividades originais. Não houve ensaio de transferência com alunos. Os exemplos são didácticos e não informam preços ou itinerários reais.

## Referência da correcção e regressão · cache 38 · 2027-01-01

Base 03d185c. Depois de um erro, « Mieux comprendre » permite seleccionar uma referência em leitura apenas. Contém versão, chave da expressão, modo e categoria. Exclui resposta e identificação do aluno. A selecção deixa a cópia e qualquer partilha ao critério do aluno. A aplicação não escreve na área de transferência nem envia o texto.

[Registo final](docs/REGRESSAO-CACHE-38.txt) com identificadores Git dos ficheiros centrais e resultados em Linux com perfis fictícios.

- 36 programas de teste concluídos com código zero. Três migrações em Chromium desde v3.5.0, 3725967 e 03d185c.
- Chromium, Firefox e WebKit percorreram 1 450 expressões em cinco rotações por cenário. Com erros e espaçamento alterado a 320 × 568 e com acertos a 568 × 250, foram 43 500 respostas ao todo. A matriz verifica a interface, o foco e os registos. Não comprova todas as equivalências linguísticas possíveis.
- 450 combinações de redimensionamento. Nesta revisão o percurso por teclado abrangeu seis lições por motor. A passagem integral por teclado pertence à cache 32.
- Em cada motor, tests/free_practice.py percorreu 12 sessões consecutivas sem rede, conta ou pagamento. Verificou a repetição sem pontos, o perfil após o balanço e a recuperação por cópia perante falta de espaço. A amostra não garante a disponibilidade futura do armazenamento.
- 1 570 gravações em 63 pacotes. Cinco eventos de reprodução por motor na lição preparada sem servidor. A sincronização usou um serviço simulado.

Ficam adiadas as provas em aparelhos físicos, a observação com francófonos e a revisão humana da pronúncia. Não se conclui conformidade WCAG integral.
