# Etapa 4.3 — ajuda após a correcção e integração facultativa de IA

Versão candidata 3.3.0, baseada na 3.2.0. A aplicação funciona sem modelo de IA, conta, chave ou serviço adicional. Os conselhos vêm dos textos já incluídos no curso de português de Angola.

## Experiência do aluno

Após responder num quiz ou na revisão, o aluno pode abrir **Mieux comprendre**. O painel reúne a explicação da expressão, a nota da lição, eventuais variantes aceites e uma tarefa oral ou escrita do nível e tema da lição. Se a resposta estiver errada, a explicação que já aparece na correcção fica fora do painel. O botão para avançar mantém o foco e a tecla Tab permite chegar à ajuda.

A consulta é facultativa e não muda a correcção, os XP ou os intervalos de revisão. A contagem normal de tempo de estudo continua a aplicar-se. O teste de posicionamento e as avaliações de fim de nível mantêm o comportamento anterior. A cache `lusoflow-17` inclui 19 recursos. Se `tutor.js` falhar no primeiro carregamento, o percurso e a correcção habitual continuam disponíveis.

## Interface para programadores

O exemplo seguinte simula uma explicação no dispositivo. Serve para testar a interface numa cópia de desenvolvimento depois de carregar os scripts. O LusoFlow não executa este exemplo por defeito.

```js
const remover = window.LusoFlow.installTutor({
  name: 'Démonstration locale',
  mode: 'local',
  explain({pt, fr}, {version, signal}) {
    if (version !== 1 || signal.aborted) return ''
    return `Lis « ${pt} » à voix haute. Cache le texte et traduis « ${fr} ».`
  }
})
```

Para testar, responde a uma pergunta, abre **Mieux comprendre** e verifica o nome, o modo e as duas frases antes de solicitar a explicação. Executa `remover()` para retirar esse módulo ou `window.LusoFlow.removeTutor()` para retirar o módulo activo. Cada registo substitui o anterior, fecha o painel e interrompe o pedido anterior. O registo vale para a página actual.

- `name` deve ter conteúdo e até 64 unidades UTF-16. `mode` aceita `local` ou `remote`. O módulo deve declarar o modo real de funcionamento.
- `explain` recebe dois objectos congelados. O primeiro contém apenas `pt` e `fr` da entrada do curso. O segundo contém `version: 1` e um `AbortSignal`. Não são entregues o nome, o perfil, a resposta do aluno, a voz ou os identificadores da lição.
- A função devolve texto simples ou uma promessa desse texto. O limite é de 800 unidades UTF-16. O resultado aparece numa região de estado através de `textContent`. Erros, resultados vazios ou inválidos dão origem a um aviso genérico. O perfil e os ficheiros de exportação não guardam pedidos, autorizações nem respostas do módulo.
- A forma anterior `installTutor(fn)` continua a ser reconhecida e é tratada como remota. Funções que usavam outros campos da entrada devem adaptar-se aos dois textos. A propriedade directa `window.LusoFlow.explain` deixou de estar disponível.

## Autorização, cancelamento e limites

Abrir o painel não chama o módulo. Cada pedido exige uma acção própria, depois de o aluno ver o que vai ser partilhado. O modo remoto avisa que a ligação pode revelar o endereço IP e fica indisponível quando o navegador indica que está sem rede. O modo local pode funcionar offline.

Durante a espera, o botão permite cancelar. Ao fim de dez segundos, ao fechar o painel, avançar, sair, ocultar a página ou retirar o módulo, a aplicação sinaliza a interrupção e ignora resultados tardios. A perda de rede interrompe um pedido remoto. O fornecedor deve respeitar o sinal e evitar bloquear a execução da página. Cancelar não recupera dados já transmitidos.

Um script instalado na própria página tem os mesmos privilégios que a aplicação. A limitação dos argumentos não isola código de terceiros. Só se deve instalar código revisto. A política de segurança de conteúdo permanece igual. Antes de ligar um serviço real, é necessário rever os destinos permitidos, a política de retenção, a protecção de menores, o custo e a qualidade das explicações em francês e português de Angola. Segredos de acesso devem permanecer no servidor.

## Verificações realizadas

As 18 suites locais terminaram com código 0. Os 14 ficheiros JavaScript da raiz passaram no `node --check`.

| Verificação | Resultado observado |
| --- | --- |
| Regressão do curso | 250 lições, 1.250 exercícios, léxico, XP, estatísticas e retoma. |
| [Ajuda e privacidade](tests/tutor.py) | Conteúdos disponíveis nas 1.250 entradas. Ensaios de teclado, variantes, autorização por pedido, argumentos, texto sem execução de HTML, falhas, tempo limite, troca de módulo, perda de rede e resultados tardios. Nenhum pedido HTTP externo observado no cenário com módulos simulados. |
| Resiliência | Ajuda local disponível ao reabrir sem rede. Num ensaio separado, a aplicação corrigiu a resposta e avançou com o carregamento de `tutor.js` bloqueado. |
| [Actualização](tests/migration.py) | A partir da 3.2.0 e, num ensaio adicional, da 2.0.0. O perfil de teste manteve 40 XP, a lição e a avaliação B2 em curso, com reabertura offline e recuperação da exportação antiga. |
| [Acessibilidade](tests/accessibility.py) | O axe-core não reportou violações nas regras seleccionadas em 20 estados. Os dois painéis abertos couberam em 320 píxeis com espaçamento aumentado. |
| [Plataformas](tests/platforms.py) | Chromium 158, Firefox 153 e WebKit 26.5 concluíram o percurso de teclado, incluindo abrir a ajuda e voltar ao botão de avanço. |

Para reproduzir, segue os [testes do README](README.md#testes) e as instruções de acessibilidade e plataformas aí indicadas. Para o ensaio de migração, usa uma cópia separada da versão de origem.

```sh
git worktree add --detach ../lusoflow-320 44e2b1564489814a6b7292bd097d749415f7c166
LUSO_PREVIOUS=../lusoflow-320 python3 tests/migration.py
```

Os ensaios específicos de módulos usam simulações no Chromium. Não houve acesso a perfis reais, avaliação de um modelo ou ligação a um fornecedor de IA. A cobertura entre motores é parcial. Os testes automáticos não demonstram conformidade integral com as WCAG nem substituem a avaliação com leitores de ecrã e aparelhos físicos.
