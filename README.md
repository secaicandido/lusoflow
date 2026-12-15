# LusoFlow 🇦🇴

**Apprendre le portugais d’Angola en français, gratuitement, à son rythme.**

[Commencer une leçon](https://secaicandido.github.io/lusoflow/) · [Guide en français](#premiers-pas) · [História do projecto](#como-nasceu-o-lusoflow) · [Testes](#testes)

## Como nasceu o LusoFlow

Um vizinho meu, que vive em Angola, pediu-me ajuda para melhorar o seu francês. Contou-me que as aplicações que encontrava eram pagas ou ofereciam muito pouco na versão gratuita. Queria estudar, mas tinha dificuldade em encontrar uma ferramenta que lhe permitisse continuar a praticar.

Essa conversa deu-me a ideia de criar uma aplicação gratuita para aprender línguas. Comecei por uma necessidade que também faz parte do dia-a-dia em Angola. Como pode alguém que fala francês aprender a pedir uma informação, apanhar um candongueiro ou participar numa aula em português?

Foi assim que nasceu o LusoFlow. Escolhi o francês para as explicações e o português de Angola para as conversas. Quis que até alguém que só sabe dizer «olá» pudesse começar, cometer erros, voltar no dia seguinte e perceber o que já consegue dizer.

**Cláudio Cândido** · [@secaicandido](https://github.com/secaicandido)

## Premiers pas

1. [Ouvre LusoFlow](https://secaicandido.github.io/lusoflow/), indique un prénom ou un pseudo et choisis un avatar. Kiala, l’hippotrague noir d’Angola, t’accompagne.
2. Choisis ta langue maternelle, puis ton point de départ. Si tu connais seulement quelques salutations, sélectionne **Je pars de zéro**. Si tu hésites, **Je ne sais pas** ouvre un test facultatif de 2 à 12 questions. Deux bonnes réponses permettent de passer au palier suivant. Deux erreurs au même palier arrêtent le test. En cas d’égalité, une troisième question départage les réponses.
3. Choisis ton objectif et ton rythme, de 5 à 30 minutes par jour. À partir du niveau A1, les thèmes liés à ton objectif passent en premier.
4. Découvre cinq expressions, écoute-les et réponds au quiz. Consulte ton bilan, puis revois tes erreurs dans **Révision du jour**.

| Parcours | Leçons | Exemples |
| --- | ---: | --- |
| Pré-A1 | 6 | Reconnaître les premiers mots, compter, demander de l’eau |
| A1 | 8 | Se présenter, demander son chemin, payer en kwanzas |
| A2 | 8 | Prendre un candongueiro, téléphoner, fixer un rendez-vous |
| B1 | 8 | Raconter un souvenir, préparer un exposé, expliquer un malentendu |
| B2 | 8 | Nuancer un désaccord, négocier un délai, rédiger un courriel |

Les **38 leçons et 190 entrées bilingues** forment un parcours de pratique. Certaines expressions reviennent dans plusieurs situations. Le test propose un point de départ indicatif et ne délivre aucune certification.

### Progrès et confidentialité

- Une bonne réponse vaut 10 XP. Quatre bonnes réponses sur cinq valident une leçon. Chaque réponse est sauvegardée dans ce navigateur. Sur la page Parcours, choisis **Reprendre** pour continuer à la question suivante ou **Recommencer** pour effacer les réponses partielles. Les XP et les statistiques ne sont comptés qu’à la dernière réponse. Une réponse non envoyée reste hors de la sauvegarde.
- Les erreurs sont à revoir immédiatement. Les bonnes réponses reviennent après 1, 3, 7, 14 puis 30 jours. Chaque révision propose jusqu’à cinq expressions.
- **Progrès** affiche le temps, la précision, les XP et l’historique des jours de pratique. Le temps inclut la découverte des phrases, avec l’onglet visible.
- Le profil reste dans ce navigateur. Avant de changer d’appareil ou d’effacer tes données, choisis **Avatar → Compte et sauvegarde → Exporter mon profil**. Sur le nouvel appareil, sélectionne **Importer**. Garde ce fichier privé.
- Les leçons fonctionnent hors ligne après le premier chargement complet. Les voix dépendent de l’appareil. Le micro est facultatif. Tu peux réécouter ta voix localement, sans note automatique de prononciation.

## Desenvolvimento

O projecto usa HTML, CSS, SVG e JavaScript nativo. Não requer compilação, chaves de API ou IA. Para executar localmente com Python 3, usa os seguintes comandos.

```sh
git clone https://github.com/secaicandido/lusoflow.git
cd lusoflow
python3 -m http.server 8000
```

Abre [localhost:8000](http://localhost:8000/). O GitHub Pages publica a raiz da branch `main`. Após a abertura online com o serviço activo, o navegador revalida os recursos em segundo plano. O conjunto actualizado fica disponível na abertura seguinte. Mantém a lista de recursos em `sw.js` actualizada quando adicionares ou removeres ficheiros.

| Ficheiro | Responsabilidade |
| --- | --- |
| `cours.js` | Lições, notas e traduções. Preserva a ordem dos IDs antigos. O Pré-A1 usa os IDs 32 a 37 para manter o histórico da versão anterior. |
| `app.js` | Perfil, teste, exercícios, áudio, revisões e estatísticas |
| `art.js` e `style.css` | Kiala, avatares, animações e apresentação adaptável |
| `sync.js` e `setup.sql` | Importação, exportação e integração opcional com Supabase |
| `sw.js` e `manifest.webmanifest` | Cache e instalação nos navegadores compatíveis |

A leitura dá prioridade às vozes pt-AO, pt-PT e pt-BR, por essa ordem. A tradução escrita aceita diferenças de acentuação e pontuação e as variantes explícitas de `alternatives` em `cours.js`. A ordenação de palavras mantém a frase original. Após um erro, a aplicação mostra uma explicação em francês para a expressão em causa. A lista `tips` segue a ordem das 190 entradas. A fonte Nunito é distribuída com a [licença OFL](OFL.txt).

## Testes

O [teste de regressão](tests/audit.py) usa um servidor temporário e perfis isolados do Chromium. Executa os comandos a partir da raiz do projecto, preferencialmente num ambiente virtual.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/audit.py
```

A bateria verifica o perfil, os cinco resultados do teste adaptativo, os desempates, a retoma offline, as variantes de tradução, a actualização da cache, as 190 entradas dos quizzes, o léxico, as estatísticas, a revisão, os ficheiros de recuperação e o funcionamento offline. Inclui larguras de 320 a 1440 píxeis. Usa microfone virtual e respostas simuladas do Supabase. A qualidade do sotaque, a ergonomia em aparelhos físicos e o isolamento de contas reais exigem testes separados.

## Contas opcionais

A versão pública funciona em modo local. A autenticação online está desactivada. Para activar numa instalação própria, cria um projecto Supabase, executa [setup.sql](setup.sql), activa a autenticação por e-mail e configura o endereço do site. Preenche apenas `endpoint` e `publicKey` em `sync.js` com o URL e a chave **publicável**. Nunca publiques uma chave secreta ou `service_role`.

A sincronização é manual ao iniciar sessão. O perfil remoto tem prioridade e os históricos são combinados. Evita edições simultâneas. Antes de abrir o serviço ao público, valida o isolamento entre duas contas, os procedimentos de eliminação de dados e as informações de privacidade.

## Como contribuir

Para sugerir uma correcção, abre uma [issue](https://github.com/secaicandido/lusoflow/issues) com o nome da lição, a frase original, a alternativa proposta e uma situação em que a usarias. São especialmente úteis exemplos de diferentes regiões de Angola. Evita publicar dados pessoais ou cópias do teu perfil.
