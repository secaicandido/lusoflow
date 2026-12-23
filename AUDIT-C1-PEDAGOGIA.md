# Revisão pedagógica do C1

Revisão editorial e funcional de 23 de Dezembro de 2026 sobre a [primeira publicação do C1](https://github.com/secaicandido/lusoflow/commit/da319ef472be12b08dd808ef88df5ddaa673521c). O [relatório inicial](AUDIT-C1.md) descreve a introdução deste nível. Esta revisão examina como o aluno interpreta, reformula e compara respostas nas 40 lições.

## O que mudou para quem aprende

| Observação na versão anterior | Alteração |
| --- | --- |
| Só 44 das 200 frases C1 tinham uma variante registada. | Cada frase tem agora uma variante. As anteriores foram preservadas e as 156 novas elevam o total do curso a 793. |
| Uma resposta equivalente podia ser seguida pela frase de referência sem explicação. | O quiz escrito confirma a aceitação da variante. Uma formulação desconhecida recebe um convite a comparar o texto com o exemplo. |
| Os desafios livres tinham uma instrução e a mesma lista de critérios para todas as lições. | Há 40 exemplos em português e 40 comentários em francês. O aluno pode elaborar a sua resposta antes de abrir **Comparer avec un exemple**. |
| Algumas tarefas pediam informações que o enunciado não fornecia. | Foram revistos 22 textos de contexto e 8 enunciados de produção. A tarefa sobre a pensão do Lubango, por exemplo, distingue a hora de confirmação das regras de cancelamento. |
| Certas explicações ou opções confundiam possibilidade, compromisso e certeza. | Foram revistas 14 traduções francesas, 20 explicações e 27 actividades de interpretação. Houve ainda ajustes em gramática, conversas e leitura. |

A revisão manteve as 200 frases originais em português, as respectivas chaves, os ficheiros de som e as 250 lições dos níveis anteriores. Nenhuma nova dependência é necessária. A cache da aplicação passa a v23, com os mesmos 22 recursos.

## Três exemplos para revisão humana

- **Família, chave 1257.** Tanto « Se me tivesses ouvido até ao fim, terias percebido » como « Terias percebido se me tivesses ouvido até ao fim » exprimem a mesma condição passada. A aplicação aceita as duas ordens.
- **Viagens, lição 264.** A lista tem de ser conferida antes da partida. O guia não informou quando se paga. O exemplo separa a instrução dada da pergunta que o viajante ainda precisa de fazer.
- **Trabalho, lição 280.** « Consigo enviar uma estimativa na sexta » indica a possibilidade de enviar uma estimativa. A pergunta evita transformar a data de envio numa garantia de entrega da encomenda.

## Pistas involuntárias nas perguntas

Na publicação inicial, em 27 das 40 perguntas de interpretação a opção correcta era a mais longa ou empatava no primeiro lugar. Após a revisão são 12, incluindo um empate. A comparação usa o número de caracteres de cada opção, incluindo espaços e pontuação. A ordem visual continua aleatória. A contagem apenas identifica uma pista superficial. Para avaliar a dificuldade real, é necessário observar alunos a responder e a justificar as escolhas.

## Verificação

As 23 baterias terminaram com sucesso na execução final. Os testes específicos de C1 usaram Chromium 158, Firefox 153 e WebKit 26.5. Os testes de áudio e de percurso completo têm métodos distintos. O conjunto dos 22 recursos da aplicação e do service worker ocupa 903.252 bytes antes da compressão, excluindo o áudio carregado a pedido.

Os [comandos de instalação e teste](README.md#testes) usam perfis isolados. Para repetir a migração, definir `LUSO_PREVIOUS` com o caminho de uma cópia do commit `da319ef472be12b08dd808ef88df5ddaa673521c` fora da raiz servida. Para os testes com axe-core e leitor virtual, seguir a [configuração do ambiente](AUDIT-C1.md#como-repetir), substituindo a referência da base anterior por esse commit.

- [Teste editorial](tests/editorial.py) em Chromium. A posição da escrita foi reservada à frase em análise, com quatro respostas pré-preenchidas. O formulário aceitou 200 variantes e rejeitou dez frases que mudavam o sentido. A verificação das chaves e dos textos portugueses usa a impressão digital da primeira publicação do C1.
- [Teste C1](tests/c1.py) em Chromium, Firefox e WebKit. Em cada motor, foram verificados os 40 exemplos e comentários, as 120 opções de interpretação, o teclado, a largura de 320 px, a ausência de alterações no perfil ao consultar exemplos e a retoma offline. Em Chromium, o axe-core também examinou o ecrã com os dois painéis abertos.
- [Avaliações](tests/assessment.py). O teste de C1 respondeu às quatro traduções escritas com variantes e confirmou o resultado nos cinco tipos de tarefa.
- [Migração](tests/migration.py). Um perfil de teste com 40 XP, uma lição A1, uma lição C1 e uma avaliação B2 interrompidas foi reaberto sem rede após a actualização. Uma variante nova completou a quinta resposta C1. Depois de recarregar, o saldo era de 90 XP e os outros rascunhos permaneciam disponíveis.
- [Percurso integral](tests/audit.py) e [áudio](tests/audio.py). A regressão percorreu as 1.450 perguntas e conferiu 14.500 XP num perfil sem erros. Em Chromium, os 1.570 excertos de áudio foram descodificados com sinal.

## Limites e próxima validação

A correcção continua a comparar a resposta com formulações registadas. Os dez contra-exemplos verificam casos concretos, sem demonstrar compreensão automática do sentido. A produção livre continua em auto-avaliação. Não houve certificação de nível, ensaio com alunos, revisão externa por docentes ou validação em telemóveis físicos.

Para a próxima revisão, recomenda-se pedir a falantes de português de Angola e docentes francófonos que avaliem a naturalidade das alternativas, identifiquem leituras igualmente defensáveis e registem exemplos de traduções válidas recusadas. A revisão deve conservar os identificadores e incluir um teste por caso confirmado.
