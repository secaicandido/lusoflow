# Animações e balanço dos últimos sete dias

Análise de 21 de Dezembro de 2026, sobre a base [v3.4.1](https://github.com/secaicandido/lusoflow/releases/tag/v3.4.1). O objectivo foi dar ao aluno uma forma de reconhecer o esforço da semana sem interromper um exercício.

## Percurso observado no GH Wrapped

Percorri a [experiência pública](https://gh-wrapped-2026.vercel.app/) em português com um perfil público de exemplo, sem autenticação. Mudei o idioma, desliguei o som, introduzi o identificador, passei pelo carregamento, accionei «Derrubar tudo» e mantive o botão de contagem premido. Visitei as 12 cenas, respondi ao palpite das linguagens e repeti o quadro final.

| Momento | O que acontece na referência | Decisão no LusoFlow |
| --- | --- | --- |
| Entrada e preparação | As letras entram em tempos diferentes. A frase de apoio vem depois. O utilizador inicia a contagem. | A saudação da Kiala ganha uma onda curta nas letras. As palavras do título e a barra da inscrição entram em sequência. Os controlos aceitam imediatamente o toque ou o teclado. |
| 1 a 4 · Total, maior dia, série e dia da semana | Um número ou uma palavra ocupa o primeiro plano. A cor muda de uma cena para outra. A navegação permite escolher uma cena e repeti-la. | Em **Rythme**, cada uma das sete casas corresponde a um dia real. Um visto indica uma sessão concluída. Cada casa entra com um pequeno ressalto. |
| 5 a 7 · Linguagens, idade do código e projectos | Primeiro faz-se um palpite. A resposta substitui a pergunta. As cenas seguintes destacam a idade média e o projecto principal. | A resposta certa do quiz recebe um destaque breve. A frase correcta, a tradução e a explicação de um erro permanecem legíveis. O balanço não acrescenta perguntas. |
| 8 e 9 · Hora mais tardia e palavra do ano | Um dado em destaque é acompanhado de uma explicação curta. | **XP** mostra a soma dos pontos com medalhas em rotação e o número de expressões distintas acertadas. As medalhas são decorativas. |
| 10 e 11 · Figurinhas e animal do perfil | A apresentação aproxima os números de uma personagem. | **Précision** desenha um arco à volta da Kiala. A percentagem e a fracção de acertos ficam em texto. |
| 12 · O ano todo | Os totais aparecem em sequência, com opções de repetição, partilha e nova consulta. | O fim da sessão revela sucessivamente acertos, precisão e XP. **Voir ma semaine** abre a retrospectiva. Também está disponível em **Progrès**. |

A captura de algumas cenas gráficas demorou demasiado ou mostrou uma área vazia. A análise cobre o percurso, os textos, as interacções e as transições visíveis. Não validei toda a física 3D, o som, a autenticação ou a exportação e partilha. Não usei código nem ficheiros do site de referência.

## Dados e movimento

O [módulo da retrospectiva](recap.js) utiliza a mesma janela de sete datas locais do desafio diário. Inclui hoje e os seis dias anteriores. Uma lição e uma revisão no mesmo dia representam duas sessões e um dia activo. A taxa de acerto é arredondada só depois de somar as respostas. Repetir uma expressão correcta soma os XP normais, mas a expressão só é contada uma vez na lista de expressões distintas. Se não houver sessões, a aplicação orienta o aluno para a primeira actividade.

Cada vista pode ser escolhida ou repetida sem alterar o perfil. O texto acessível contém o resultado final e as datas de prática. Os valores intermédios do contador ficam fora dos anúncios do leitor de ecrã. Mudar de vista cancela a contagem anterior. Sair termina o ciclo. A preferência de movimento reduzido desactiva as animações, esconde a repetição visual e mostra os resultados finais imediatamente.

O contador dura no máximo 760 ms. As sete casas terminam a entrada em 910 ms. Os controlos ocupam posições fixas durante as transições. A apresentação usa CSS, SVG e JavaScript do próprio projecto, sem instalação adicional, novos serviços, partilha de resultados ou alterações ao formato do perfil. A cache v21 inclui os 22 recursos da aplicação. Os ficheiros de voz continuam na cache de áudio a pedido.

## Como verificar

1. Abre a aplicação com um perfil sem sessões. Em **Progrès**, confirma o convite para começar.
2. Termina uma lição ou revisão. No balanço, confirma a correcção de eventuais erros e selecciona **Voir ma semaine**.
3. Percorre **Rythme**, **XP** e **Précision** por toque ou por Tab e Enter. Usa **Rejouer l’animation**. Confere os números com o histórico diário.
4. Activa a redução de movimento no sistema e repete. Depois da primeira instalação da cache, reabre a aplicação sem rede e verifica a mesma semana.

Os [comandos de teste](README.md#testes) incluem o [teste da retrospectiva](tests/recap.py). Os perfis usados para a validação são de teste. Os resultados em motores automatizados não comprovam conformidade integral com as WCAG nem substituem ensaios com leitores de ecrã e telemóveis físicos.

## Verificações desta alteração

As 22 baterias em `tests/` terminaram com código de saída zero na execução final. A verificação do áudio descodificou 1 250 excertos do curso e 100 falas de diálogos com sinal sonoro. A validação foi local, em perfis de navegador isolados.

| Verificação | Resultado observado |
| --- | --- |
| Retrospectiva em Chromium 158, Firefox 153 e WebKit 26.5 | Os dados de teste deram 2 dias, 3 sessões, 60 XP, 3 expressões distintas e 6 acertos em 11 respostas (55 %). As sessões anteriores à janela e as de data futura ficaram de fora. Também passaram os casos sem histórico, sem acertos e com 100 %. |
| Navegação | O teste percorreu as três vistas em 320, 390, 650, 651, 768 e 1 280 px, com alvos de pelo menos 44 × 44 px. O foco permaneceu no botão. A repetição e as mudanças rápidas mantiveram o perfil gravado byte a byte. |
| Acessibilidade | O axe-core 4.10.3 verificou 26 estados da aplicação e as três vistas da semana nas regras seleccionadas. O leitor virtual verificou oito percursos. Os controlos da inscrição, lições e respostas tiveram deslocamento medido de 0 px durante a entrada nos três motores. |
| Actualização | A migração desde a v3.4.1 conservou 40 XP no perfil de teste, retomou a lição e a avaliação offline e restaurou a exportação anterior. |
| Curso | A regressão percorreu as 250 lições e 1 250 exercícios. O teste de qualidade verificou ainda 593 variantes de resposta. |

### Falhas detectadas e repetição dos testes

- O teste de acessibilidade interceptou a entrada de «Boa ! +10 XP» com contraste de 1,04 para 1. Retirei a transparência das animações de texto e acrescentei uma verificação dos fotogramas da correcção. A nova execução do axe-core terminou sem violações nas regras testadas.
- A emulação offline do Playwright em WebKit devolveu um erro interno ao recarregar. Segui o mesmo método do teste de áudio do projecto. O servidor local devolveu HTTP 503 para todos os recursos nos três motores. Chromium e Firefox tiveram também a rede desactivada. A reabertura, a contagem e a repetição funcionaram nos três motores.
