# Etapa 3.8 — acessibilidade e compatibilidade

Base no PR #17, revisão 668d328. Candidato em revisão, sem publicação. Referência [WCAG 2.2 A e AA](https://www.w3.org/TR/WCAG22/). Esta avaliação combina revisão de código e amostras de interacção. Cada linha regista uma evidência parcial ou uma questão em aberto, sem atribuir conformidade global.

## Matriz por critério

| Critério | Observação e limite |
| --- | --- |
| 1.1.1 | Kiala tem descrição e a marca decorativa usa alt vazio. Rever os restantes SVG. |
| 1.2.1 | Diálogo com transcrição e quiz com frase revelável. Testar todas as alternativas sem voz. |
| 1.2.2 | Sem vídeo pré-gravado sincronizado identificado no percurso local. |
| 1.2.3 | Sem vídeo que requeira descrição na amostra. |
| 1.2.4 | Sem emissão audiovisual em directo identificada. |
| 1.2.5 | Sem vídeo pré-gravado identificado. |
| 1.3.1 | Estrutura de títulos e etiquetas amostrada. Rever tabelas de conjugação. |
| 1.3.2 | Ordem inicial verificada com Guidepup. Rever sequência completa dos balanços. |
| 1.3.3 | Instruções textuais nas actividades observadas. Rever todas as consignas. |
| 1.3.4 | Sem bloqueio de orientação identificado. Validar rotação física. |
| 1.3.5 | Nome com autocomplete given-name. Verificar campos de conta opcional. |
| 1.4.1 | Selecção com ícone e estado acessível na inscrição. Rever erros sem cor. |
| 1.4.2 | Síntese cancelada ao navegar. Verificar paragem de falas automáticas longas. |
| 1.4.3 | Testes de contraste com axe. Estados de interacção exigem inspecção. |
| 1.4.4 | Largura equivalente a 200% testada. Falta ampliação nativa do texto. |
| 1.4.5 | Texto HTML nos exercícios amostrados. Rever imagens com texto. |
| 1.4.10 | Refluxo a 320 px. Verificar cortes internos e tabelas manualmente. |
| 1.4.11 | Limites de campos reforçados na etapa anterior. Medir ícones e estados activos. |
| 1.4.12 | Oito páginas com espaçamento aumentado em Chromium. Rever sobreposições. |
| 1.4.13 | Nenhuma ajuda exclusivamente por hover observada nos fluxos testados. |
| 2.1.1 | Teclado da inscrição ao balanço Pré-A1. Faltam os outros percursos completos. |
| 2.1.2 | Escape fecha o perfil. Rever saída dos restantes diálogos. |
| 2.1.4 | Sem atalhos de carácter único identificados na amostra. |
| 2.2.1 | Gravação limitada a 12 segundos. Rever possibilidade de extensão. |
| 2.2.2 | Animações da inscrição finitas. Rever conteúdos actualizados automaticamente. |
| 2.3.1 | Sem flashes intencionais identificados. Sem medição instrumental. |
| 2.4.1 | Ligação de salto testada na consolidação. |
| 2.4.2 | Título global em francês. Rever identificação de vistas internas. |
| 2.4.3 | Foco transferido para os três conteúdos revelados. Rever regresso após modais. |
| 2.4.4 | Ligação de salto com finalidade explícita. Rever ligações secundárias. |
| 2.4.5 | Percurso e léxico oferecem caminhos complementares. Rever alcance dos laboratórios. |
| 2.4.6 | Títulos das oito vistas anunciados. Verificar botões de áudio repetidos. |
| 2.4.7 | Estilos de foco presentes. Rever visibilidade em todos os temas. |
| 2.4.11 | Verificado destino do foco. Falta confirmar ausência de obstrução em cada controlo. |
| 2.5.1 | Acções simples nos fluxos observados. Sem gesto multiponto obrigatório identificado. |
| 2.5.2 | Botões usam click. Testar cancelamento por afastamento do dedo. |
| 2.5.3 | Etiquetas de navegação coincidem com nomes acessíveis. Rever comandos de voz. |
| 2.5.4 | Sem acção dependente de movimento identificada. |
| 2.5.7 | Ordenação por botões disponível sem arrastar. |
| 2.5.8 | Regras axe 2.2 AA activas. Medir estados dinâmicos restantes. |
| 3.1.1 | Documento em francês com lang fr. |
| 3.1.2 | Marcações pt-AO no léxico e exercícios. Rever frases mistas. |
| 3.2.1 | Percurso por Tab sem avanço involuntário observado. |
| 3.2.2 | Rever efeitos de mudanças em select no perfil. |
| 3.2.3 | Navegação comum nas oito vistas. Rever excepções durante sessões. |
| 3.2.4 | Controlos de áudio reutilizados. Rever consistência dos rótulos. |
| 3.2.6 | Verificar posição das opções de ajuda recorrentes. |
| 3.3.1 | Validação de nome vazio e feedback de quiz. Rever anúncios de importação. |
| 3.3.2 | Etiquetas visíveis de nome, pesquisa e resposta. Rever configurações. |
| 3.3.3 | Quiz apresenta resposta esperada e dica. Rever recuperação de erro de conta. |
| 3.3.4 | Eliminação local com confirmação testada. Rever substituição por importação. |
| 3.3.7 | Perfil recuperado após recarga. Rever pedidos repetidos na edição. |
| 3.3.8 | Conta remota inactiva no modo local. Validar autenticação antes de activar. |
| 4.1.2 | Estado de selecção exposto na inscrição. Rever widgets dinâmicos. |
| 4.1.3 | Regiões de estado no léxico e na ordenação. Validar anúncios nativos. |

## Resultados reproduzíveis

As 12 suites da etapa anterior terminaram com código 0 em Chromium, incluindo 250 lições, 1.250 entradas, 17 estados com axe-core e oito vistas com leitor virtual. A nova suite platforms.py passou em Chromium 158.0.8127.0, Firefox 153.0 e WebKit 26.5 em Linux sem interface gráfica.

Em cada motor, Tab e Enter permitiram criar o perfil, iniciar uma lição Pré-A1, responder a cinco perguntas e chegar ao balanço. A abertura dos laboratórios foi preparada por JavaScript. O teste activa a ajuda por teclado e confirma o foco no conteúdo revelado após desactivar o botão. A recarga preservou o perfil serializado. Foram verificadas oito vistas em 640 e 320 px, equivalentes ao espaço horizontal de 1280 px a 200% e 400%. O ensaio não accionou o zoom nativo.

Na repetição sequencial em servidor local, Chromium levou 6,83 s desde o início da navegação até ao fim do carregamento com o campo de nome visível. Simulação de 150 ms de latência, 1 Mbit/s de descarga, 0,5 Mbit/s de envio e CPU 4 vezes mais lenta. Uma observação isolada, sem inferência sobre desempenho típico. Firefox e WebKit correram sem limitação. Chrome de distribuição comercial, Safari, aparelhos físicos e leitores nativos continuam fora desta execução.

Com Playwright instalado, executar na raiz do projecto em ambiente com as dependências dos motores disponíveis.

```sh
python3 -m playwright install chromium firefox webkit
python3 tests/platforms.py
```

Para repetir um motor, acrescentar chromium, firefox ou webkit ao comando de teste. A variável CHROME permite indicar o executável Chromium. Antes da publicação, actualizar a versão da cache para distribuir as alterações aos perfis instalados. Mantém-se a versão candidata da branch de origem.
