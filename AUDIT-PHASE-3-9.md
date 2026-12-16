# Etapa 3.9 — preparação da versão 2.7.0

Base no PR #18, revisão 8c804a0. Candidato para revisão, sem publicação.

## Alterações e recuperação

- Um registo local ilegível exige confirmação antes de ser substituído. Recusar mantém o original e deixa a sessão actual em memória. Exportar essa sessão antes de sair. A aplicação não repara ficheiros danificados.
- Uma importação pendente é descartada se o diálogo fechar, a selecção mudar ou o perfil local for alterado noutro separador. Em caso de conflito, exportar primeiro os dados em memória e recarregar antes de repetir a importação.
- A sincronização opcional verifica se o formulário continua activo e se houve conflito. Uma resposta tardia depois do envio não deve substituir alterações locais. Fechar o diálogo não desfaz envios já efectuados. Contas continuam desactivadas por omissão.
- A directiva script-src-elem restringe elementos script à própria origem nos navegadores compatíveis. Os eventos inline continuam permitidos. A aplicação mantém a chave luso-v1 e o formato existente.
- A cache v13 guarda 16 URLs. A raiz usa a entrada index.html, evitando a segunda cópia do HTML. A limpeza preserva nomes não numéricos e versões posteriores. O primeiro ensaio detectou falha offline ao recarregar com #main-content. A resolução da raiz passou a ignorar também fragmentos.

## Verificação local

Todos os ficheiros JavaScript da raiz passaram em node --check. As 14 suites terminaram com código 0 após a correcção. Executar os testes do README, os complementos de acessibilidade e plataformas descritos nas auditorias 3.7 e 3.8, e o novo teste tests/resilience.py.

| Suites | Evidência |
| --- | --- |
| audit, assessment, editorial, srs | 250 lições, 1.250 entradas, 593 variantes, avaliações, XP, retoma e revisão |
| pronunciation, dialogues, grammar, literacy | Microfone virtual, 60 actividades de diálogo, 75 de gramática e 80 de leitura e escrita |
| quality, release, consolidation, accessibility | Política de conteúdo, instalação em subdirectório, funcionamento offline, histórico extenso, teclado e auditoria automatizada |
| platforms | Inscrição, lição Pré-A1, balanço, foco e persistência em Chromium, Firefox e WebKit |
| resilience | Recusa e confirmação de substituição, leitura tardia, conflito, actualização simulada e recarga offline pela raiz, index.html, consulta e fragmento |

A simulação usa o código actual do service worker com o número anterior para preparar a cache. Não reproduz uma instalação histórica completa. A sincronização usa respostas simuladas. Não houve auditoria externa de segurança, validação de contas reais ou certificação WCAG.

## Antes de publicar

1. Rever a sequência de PRs e testar a actualização a partir de uma instalação real com cópia exportada. Confirmar importação, XP, avaliações e retoma após fechar e reabrir sem rede.
2. Validar em aparelhos físicos os pontos em aberto na matriz da etapa 3.8. Manter a autenticação desactivada até validar isolamento entre contas.
3. Em caso de regressão, restaurar o código aprovado com um número de cache novo e superior, preservando os dados locais. Verificar a activação e a recarga antes de retomar a distribuição.
