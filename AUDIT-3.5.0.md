# LusoFlow 3.5.0 — validação da candidata

Os testes partiram da versão pública com as missões já integradas no commit [c087dd4](https://github.com/secaicandido/lusoflow/commit/c087dd4c69d1d6fcca733dba9274df1ce6f6dcf7). A última release formal usada como referência foi a [v3.4.1](https://github.com/secaicandido/lusoflow/releases/tag/v3.4.1). O site e a release indicavam 3.4.1 no HTML, embora o site já incluísse o C1 e as conquistas.

A candidata identifica-se como **3.5.0** no HTML e no rodapé de **Profil**. A cache da aplicação passa para **lusoflow-28**, com 25 recursos. O serviço de áudio mantém a cache independente. A publicação no GitHub Pages e a criação da release no GitHub são passos distintos.

## Migração e conservação do progresso

O [teste de migração](tests/migration.py) instalou cada versão anterior num servidor local sob `/lusoflow/`, criou um perfil, exportou uma cópia de segurança e substituiu a aplicação na mesma origem. Para cada ponto de partida foram usados os ficheiros da aplicação obtidos do GitHub, conferidos pelos identificadores dos ficheiros no respectivo commit.

| Ponto de partida | Cache anterior | Resultado |
| --- | --- | --- |
| [v2.0.0](https://github.com/secaicandido/lusoflow/tree/v2.0.0) | v5 | Passou |
| [v3.3.0](https://github.com/secaicandido/lusoflow/tree/v3.3.0) | v17 | Passou |
| [v3.4.0](https://github.com/secaicandido/lusoflow/tree/v3.4.0) | v19 | Passou |
| [v3.4.1](https://github.com/secaicandido/lusoflow/tree/v3.4.1) | v20 | Passou |
| [main após o PR #33](https://github.com/secaicandido/lusoflow/pull/33) | v27 | Passou |

- Nas cinco actualizações, a aplicação eliminou a cache anterior e reabriu sem rede. O conteúdo de `luso-v1` permaneceu idêntico durante a actualização e a consulta das estatísticas. O perfil conservou os 40 XP, a lição A1 interrompida e a pergunta seguinte da avaliação B2. A cópia anterior foi importada noutro contexto do navegador.
- A comparação com a v3.4.1 abrangeu as 1.250 chaves de expressão existentes, as ligações às respectivas lições, os níveis e os textos em português. A comparação com a base do PR #33 abrangeu as 1.450 entradas. Em ambas, um excerto do pacote `c0.bin` carregado antes da actualização voltou a estar disponível sem rede.
- No percurso de actualização desde a cache v27, Kiala manteve-se nas favoritas. Retomar a quinta pergunta de uma lição C1, enviar uma variante aceite e recarregar a página elevou o total de 40 para 90 XP, preservando os outros rascunhos.

## Verificações integradas

Após a correcção dos estilos, as **27 suites executáveis** terminaram com código zero. A verificação sintáctica dos ficheiros JavaScript também passou.

| Área | Resultado local |
| --- | --- |
| Curso | 290 lições e 1.450 exercícios percorridos pela interface. O teste editorial aceitou as 200 variantes do C1 e rejeitou dez exemplos que mudavam o sentido. |
| Áudio | 1.570 excertos em 63 pacotes validados. O Chromium descodificou os 1.450 excertos do percurso e os 120 dos diálogos com sinal. |
| Dados antigos | Os 54 pacotes de áudio da v3.4.1 mantêm os mesmos identificadores de conteúdo no Git. Não foi necessário invalidar as cópias de áudio já guardadas. |
| Aplicação instalada | A instalação local no caminho `/lusoflow/` passou com os 25 recursos esperados. Os testes de resiliência confirmaram que uma actualização incompleta não substitui a cache em uso. |

O [teste de lançamento](tests/release.py) detectou que o selo da missão semanal partilhava a classe `week` com o balanço semanal e herdava os seus estilos. A missão usa agora `data-period`. A repetição do teste confirmou um único balanço, as tendências, as seis medalhas, a escolha de uma favorita, as duas missões e a retoma da avaliação sem rede.

A verificação complementar numa largura de 320 píxeis em Chromium 158, Firefox 153 e WebKit 26.5 confirmou o número da versão visível no perfil, os títulos e a favorita na representação acessível da página, e o isolamento dos estilos ao alternar entre semana e mês.

O leitor virtual passou as verificações de navegação e de títulos. O jsdom avisou que não implementa o cálculo de estilos de pseudoelementos. Os testes automáticos não demonstram conformidade integral com as WCAG. Não houve ensaios em aparelhos físicos com leitores de ecrã reais, avaliação por alunos ou validação do sotaque por falantes angolanos. A voz de reserva continua a ser uma síntese pt-PT.

## Repetir os testes

Na raiz de uma cópia Git com as tags disponíveis, usa Bash, Python, Node.js e os navegadores do Playwright. O exemplo instala as dependências de teste fora da aplicação. A variável `CHROME` pode indicar outro executável Chromium compatível.

```bash
set -eu
work="$(mktemp -d)"
python3 -m venv "$work/venv"
source "$work/venv/bin/activate"
python3 -m pip install playwright==1.62.0
python3 -m playwright install chromium firefox webkit
npm install --prefix "$work" axe-core@4.10.3 jsdom@26.1.0 @guidepup/virtual-screen-reader@0.36.0
export NODE_PATH="$work/node_modules"
for script in *.js; do node --check "$script"; done
python3 tools/audio.py
for test in tests/*.py; do
  case "$test" in
    tests/shell_assets.py|tests/migration.py) continue ;;
  esac
  python3 "$test"
done
for ref in v2.0.0 v3.3.0 v3.4.0 v3.4.1 c087dd4c69d1d6fcca733dba9274df1ce6f6dcf7; do
  git worktree add --detach "$work/$ref" "$ref"
  LUSO_PREVIOUS="$work/$ref" python3 tests/migration.py
  git worktree remove "$work/$ref"
done
```

## Publicação e recuperação

Depois da integração, verificar a execução do GitHub Pages para o commit integrado e a versão indicada no perfil. Usar esse commit para a tag `v3.5.0` e as [notas em francês](RELEASE-v3.5.0.md) para a release. A publicação de uma tag anterior ao merge deixaria de fora o identificador da versão e a actualização da cache.

Se for necessário recuar, preparar uma correcção baseada no commit anterior compatível com C1 e favoritas. Usar uma revisão de cache superior à última distribuída, repetir os testes de actualização e preservar os dados locais. Não foi realizada uma reversão no site público.
