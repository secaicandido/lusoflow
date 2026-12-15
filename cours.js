const levels = ['Pré-A1', 'A1', 'A2', 'B1', 'B2'],
  goals = ['Vie quotidienne', 'Voyage', 'Études', 'Travail']
const lessons =
  `Saluer à Luanda|0|Bom dia se dit le matin. Boa noite sert aussi à prendre congé le soir.|Olá !=Salut !|Bom dia !=Bonjour !|Boa tarde !=Bon après-midi !|Boa noite !=Bonsoir !|Até amanhã !=À demain !
Faire connaissance|0|Chamo-me signifie littéralement « je m’appelle ». Le pronom sujet est souvent omis.|Como te chamas ?=Comment t’appelles-tu ?|Chamo-me Ana.=Je m’appelle Ana.|Sou de Luanda.=Je suis de Luanda.|Muito prazer !=Enchanté !|Onde moras ?=Où habites-tu ?
Au marché|0|Dis quanto custa pour un article et quanto custam pour plusieurs. La monnaie angolaise est le kwanza.|Quanto custa ?=Combien ça coûte ?|São cem kwanzas.=Ça fait cent kwanzas.|Quero duas mangas.=Je veux deux mangues.|Tem troco ?=Vous avez de la monnaie ?|É muito caro.=C’est très cher.
En ville|1|Ficar sert à situer un lieu. À est la contraction de a et a.|Onde fica o banco ?=Où se trouve la banque ?|Vire à esquerda.=Tournez à gauche.|Siga em frente.=Continuez tout droit.|É perto daqui.=C’est près d’ici.|Fica à direita.=C’est à droite.
À table|1|En Angola, le funge est une pâte à base de farine de manioc ou de maïs. Queria adoucit une demande.|Queria água.=Je voudrais de l’eau.|Gosto de funge.=J’aime le funge.|Tenho fome.=J’ai faim.|A conta, por favor.=L’addition, s’il vous plaît.|Está delicioso !=C’est délicieux !
En classe|2|Pode introduit une demande polie. Dans une phrase négative, não précède le verbe.|Não percebo.=Je ne comprends pas.|Pode repetir ?=Pouvez-vous répéter ?|Tenho uma dúvida.=J’ai une question.|Como se escreve ?=Comment ça s’écrit ?|Abra o livro.=Ouvrez le livre.
Premier emploi|3|Ser décrit la profession. Estar indique ici une présence temporaire.|Sou técnico.=Je suis technicien.|Trabalho aqui.=Je travaille ici.|Estou no escritório.=Je suis au bureau.|O chefe chegou.=Le responsable est arrivé.|A reunião começa agora.=La réunion commence maintenant.
Les proches|0|Le possessif s’accorde avec le nom qui suit. Minha est féminin et meu masculin.|Esta é a minha mãe.=Voici ma mère.|O meu irmão estuda.=Mon frère étudie.|Tenho duas irmãs.=J’ai deux sœurs.|Vivemos em Benguela.=Nous habitons à Benguela.|O meu pai cozinha.=Mon père cuisine.
En candongueiro|1|À Luanda, un candongueiro est un taxi collectif. Descer signifie ici sortir du véhicule.|Este táxi vai ao centro ?=Ce taxi va au centre ?|Quanto é a corrida ?=Combien coûte la course ?|Vou descer aqui.=Je vais descendre ici.|Há lugar ?=Il reste de la place ?|Pode parar ali ?=Pouvez-vous vous arrêter là-bas ?
Organiser sa journée|0|Às se place devant les heures au pluriel. Pour une heure, on dit à uma.|Acordo às seis.=Je me réveille à six heures.|Saio de casa cedo.=Je quitte la maison tôt.|Almoço à uma.=Je déjeune à une heure.|Volto à tarde.=Je rentre l’après-midi.|Deito-me tarde.=Je me couche tard.
Hier à Lobito|1|Le pretérito perfeito portugais exprime une action achevée. Fui est une forme de ir ou de ser selon le contexte.|Ontem fui ao Lobito.=Hier je suis allé à Lobito.|Visitei a Restinga.=J’ai visité la Restinga.|Tirei muitas fotografias.=J’ai pris beaucoup de photos.|Comi peixe grelhado.=J’ai mangé du poisson grillé.|Regressei de comboio.=Je suis rentré en train.
Sur le campus|2|Ir au présent suivi d’un infinitif exprime un projet proche.|Vou estudar amanhã.=Je vais étudier demain.|Vamos fazer um trabalho.=Nous allons faire un devoir.|A aula vai começar.=Le cours va commencer.|Vou pedir os apontamentos.=Je vais demander les notes de cours.|Vais à biblioteca ?=Tu vas à la bibliothèque ?
Au téléphone|3|Estar a suivi de l’infinitif décrit une action en cours. Telemóvel désigne un téléphone portable.|Estou a ligar de Luanda.=J’appelle de Luanda.|Quem fala ?=Qui est à l’appareil ?|A rede está fraca.=Le signal est faible.|Pode falar mais alto ?=Pouvez-vous parler plus fort ?|Ligo mais tarde.=Je rappellerai plus tard.
Inviter un ami|0|Queres est la forme de querer avec tu. Comigo signifie « avec moi ».|Queres sair comigo ?=Tu veux sortir avec moi ?|Vamos à praia ?=On va à la plage ?|Hoje não posso.=Aujourd’hui je ne peux pas.|Que tal sábado ?=Et si on se voyait samedi ?|Fica combinado !=C’est entendu !
En boutique|0|Mais… do que permet de comparer. Esta indique un objet proche de la personne qui parle.|Posso experimentar ?=Je peux essayer ?|Esta camisa é maior.=Cette chemise est plus grande.|Prefiro a azul.=Je préfère la bleue.|É mais barata do que a outra.=Elle est moins chère que l’autre.|Vou levar esta.=Je vais prendre celle-ci.
Prendre rendez-vous|3|Podemos permet de faire une proposition. Adiar signifie reporter à plus tard.|Podemos marcar uma reunião ?=Pouvons-nous fixer une réunion ?|Estou livre na terça-feira.=Je suis libre mardi.|Pode confirmar a hora ?=Pouvez-vous confirmer l’heure ?|Precisamos de adiar.=Nous devons reporter.|Até à próxima semana !=À la semaine prochaine !
Souvenirs du bairro|0|L’imparfait décrit une habitude passée. Le mot bairro désigne un quartier.|Quando era criança, brincava aqui.=Quand j’étais enfant, je jouais ici.|O bairro era tranquilo.=Le quartier était calme.|Íamos a pé para a escola.=Nous allions à l’école à pied.|Havia poucas lojas.=Il y avait peu de boutiques.|Um dia, tudo mudou.=Un jour, tout a changé.
Imprévus en route|1|Já avec le plus-que-parfait indique une action antérieure à une autre action passée.|Quando cheguei, o autocarro já tinha partido.=Quand je suis arrivé, le bus était déjà parti.|Tinha perdido o bilhete.=J’avais perdu le billet.|Tive de esperar duas horas.=J’ai dû attendre deux heures.|Por isso, liguei ao hotel.=J’ai donc appelé l’hôtel.|Acabei por chegar a tempo.=J’ai fini par arriver à temps.
Défendre son avis|2|Acho que affirmatif appelle généralement l’indicatif. Não acho que prend souvent le subjonctif.|Acho que o curso é útil.=Je pense que le cours est utile.|Não acho que seja fácil.=Je ne pense pas que ce soit facile.|Na minha opinião, falta tempo.=À mon avis, le temps manque.|Concordo em parte.=Je suis en partie d’accord.|Podes dar um exemplo ?=Peux-tu donner un exemple ?
Demander conseil|0|Sugiro que et é melhor que introduisent le subjonctif. Se fosse a ti introduit une hypothèse.|O que farias no meu lugar ?=Que ferais-tu à ma place ?|Se fosse a ti, esperava.=À ta place, j’attendrais.|Sugiro que fales com ela.=Je te suggère de lui parler.|É melhor que saias cedo.=Tu ferais mieux de partir tôt.|Vou pensar nisso.=Je vais y réfléchir.
Entretien professionnel|3|Há suivi d’une durée avec un présent correspond souvent à « depuis ».|Trabalho nesta área há três anos.=Je travaille dans ce domaine depuis trois ans.|Candidatei-me a esta vaga.=J’ai postulé à ce poste.|Sei trabalhar em equipa.=Je sais travailler en équipe.|Gostaria de saber mais.=J’aimerais en savoir davantage.|Quando posso começar ?=Quand puis-je commencer ?
Préparer un exposé|2|Para suivi de l’infinitif exprime un but. Para que introduit un verbe au subjonctif.|Antes de mais, agradeço a presença de todos.=Tout d’abord, je remercie tout le monde d’être présent.|Escolhemos este tema para mostrar o problema.=Nous avons choisi ce sujet pour montrer le problème.|Vou resumir para que todos percebam.=Je vais résumer pour que tout le monde comprenne.|Passemos ao segundo ponto.=Passons au deuxième point.|Há alguma pergunta ?=Y a-t-il une question ?
Projets de week-end|1|Pour un événement futur après quando ou se, le portugais emploie souvent le futur du subjonctif.|Quando chegar, aviso.=Quand j’arriverai, je préviendrai.|Se tiver tempo, vou ao Mussulo.=Si j’ai le temps, j’irai à Mussulo.|Assim que puder, telefono.=Dès que je pourrai, je téléphonerai.|Se chover, ficamos em casa.=S’il pleut, nous restons à la maison.|Quem quiser pode vir.=Qui veut peut venir.
Résoudre un malentendu|3|Le discours indirect au passé peut faire passer le présent à l’imparfait.|Disse que estava ocupado.=Il a dit qu’il était occupé.|Pensei que a entrega era hoje.=Je pensais que la livraison était aujourd’hui.|Não foi isso que eu quis dizer.=Ce n’est pas ce que je voulais dire.|Peço desculpa pela confusão.=Je m’excuse pour la confusion.|Vamos esclarecer a situação.=Clarifions la situation.
Nuancer un désaccord|0|Embora appelle le subjonctif. Apesar de peut être suivi d’un infinitif personnel.|Embora concorde contigo, tenho dúvidas.=Bien que je sois d’accord avec toi, j’ai des doutes.|Apesar de termos pouco tempo, vale a pena tentar.=Même si nous avons peu de temps, cela vaut la peine d’essayer.|Não me parece que seja suficiente.=Cela ne me semble pas suffisant.|Até certo ponto, tens razão.=Dans une certaine mesure, tu as raison.|Ainda assim, prefiro esperar.=Malgré tout, je préfère attendre.
Négocier un délai|3|Desde que signifie ici « à condition que » et exige le subjonctif.|Aceitamos, desde que revejam o prazo.=Nous acceptons à condition que vous revoyiez le délai.|Caso haja atrasos, avisaremos.=En cas de retard, nous préviendrons.|Seria possível antecipar a entrega ?=Serait-il possible d’avancer la livraison ?|Não podemos prescindir desta cláusula.=Nous ne pouvons pas nous passer de cette clause.|Ficou acordado que pagariam em prestações.=Il a été convenu qu’ils paieraient en plusieurs fois.
Analyser des résultats|2|Os dados est une expression au pluriel. Les tournures impersonnelles permettent de distinguer une hypothèse d’un constat.|Os dados sugerem uma melhoria.=Les données suggèrent une amélioration.|É provável que haja outras causas.=Il est probable qu’il y ait d’autres causes.|Convém salientar que a amostra é pequena.=Il convient de souligner que l’échantillon est petit.|Não se pode excluir essa hipótese.=On ne peut pas exclure cette hypothèse.|Torna-se necessário repetir o estudo.=Il devient nécessaire de répéter l’étude.
Regrets de voyage|1|Se tivesse suivi du participe passé exprime une condition passée non réalisée. Teria introduit sa conséquence.|Se tivesse sabido, teria reservado antes.=Si j’avais su, j’aurais réservé plus tôt.|Devia ter confirmado o horário.=J’aurais dû confirmer l’horaire.|Quem me dera ter ficado mais tempo !=Si seulement j’étais resté plus longtemps !|Por pouco não perdi o voo.=J’ai failli rater le vol.|Acabou por correr melhor do que esperava.=Cela s’est finalement mieux passé que prévu.
Lire la presse|0|Le conditionnel peut rapporter une information non confirmée. Segundo indique la source.|Segundo o jornal, a obra foi suspensa.=Selon le journal, les travaux ont été suspendus.|A medida teria sido aprovada ontem.=La mesure aurait été approuvée hier.|Ainda não se sabe ao certo.=On ne sait pas encore avec certitude.|Tudo indica que haverá mudanças.=Tout indique qu’il y aura des changements.|Resta saber quem vai pagar.=Reste à savoir qui va payer.
Courriel formel|3|Les formules de politesse écrites privilégient souvent la troisième personne. Em anexo signifie « en pièce jointe ».|Venho por este meio solicitar uma reunião.=Je vous écris pour solliciter une réunion.|Na sequência da nossa conversa, envio a proposta.=Suite à notre conversation, je vous envoie la proposition.|Segue em anexo o relatório.=Vous trouverez le rapport en pièce jointe.|Agradeço desde já a atenção dispensada.=Je vous remercie par avance de votre attention.|Fico a aguardar a sua resposta.=Je reste dans l’attente de votre réponse.
Structures de l’argumentation|2|Por um lado est souvent associé à por outro lado. Logo introduit une déduction.|Por um lado, o custo diminuiu.=D’un côté, le coût a diminué.|Por outro lado, a procura aumentou.=De l’autre, la demande a augmenté.|Daí que seja preciso agir.=D’où la nécessité d’agir.|Isso não implica que todos concordem.=Cela n’implique pas que tout le monde soit d’accord.|Em suma, é preciso rever o plano.=En somme, il faut revoir le plan.
Parler comme à Luanda|0|Bué et fixe sont familiers. En Angola, um kota peut désigner une personne plus âgée. Le registre dépend de la relation.|Havia bué de gente.=Il y avait énormément de monde.|A festa foi fixe.=La fête était sympa.|O kota deu-me um conselho.=L’aîné m’a donné un conseil.|Aquela música é uma boa onda.=Cette musique dégage une bonne énergie.|Num contexto formal, diria de outra maneira.=Dans un contexte formel, je le dirais autrement.
Mes tout premiers mots|0|Commence par reconnaître les mots. Écoute-les si tu peux et répète-les doucement. Oui et non suffisent pour tes premières réponses.|Sim.=Oui.|Não.=Non.|Por favor.=S’il vous plaît.|Desculpa.=Excuse-moi.|Adeus !=Au revoir !
Je salue et je remercie|0|Dis Olá à toute heure. Pour remercier, le locuteur emploie traditionnellement obrigado au masculin et obrigada au féminin.|Olá !=Salut !|Obrigado !=Merci ! (dit par un homme)|Obrigada !=Merci ! (dit par une femme)|De nada.=De rien.|Tudo bem ?=Ça va ?
Compter jusqu’à cinq|0|Montre les quantités avec tes doigts. Um et dois deviennent uma et duas devant un nom féminin, comme duas mangas.|Um.=Un.|Dois.=Deux.|Três.=Trois.|Quatro.=Quatre.|Cinco.=Cinq.
Les choses autour de moi|0|Montre un objet et dis son nom. A et o correspondent souvent à la et le, mais le genre peut changer entre les deux langues.|A água=L’eau|O pão=Le pain|A casa=La maison|O táxi=Le taxi|A rua=La rue
Mes premières demandes|0|Associe quero à « je veux ». Ajoute por favor à la fin de ta demande pour être plus poli.|Quero pão.=Je veux du pain.|Quero água.=Je veux de l’eau.|Não quero.=Je ne veux pas.|Mais devagar !=Plus lentement !|Pode ajudar-me ?=Pouvez-vous m’aider ?
Ma première conversation|0|Imagine que tu arrives à Luanda. Lis les cinq répliques à voix haute, puis essaie de répondre sans regarder.|Bom dia !=Bonjour !|Como estás ?=Comment vas-tu ?|Estou bem.=Je vais bien.|E tu ?=Et toi ?|Até logo !=À tout à l’heure !`
    .split('\n')
    .map((row, id) => {
      const [title, g, note, ...lines] = row.split('|')
      return {
        id,
        title,
        g: +g,
        note,
        level: id >= 32 ? levels[0] : levels[1 + (id >> 3)],
        items: lines.map((l, i) => {
          const [pt, fr] = l.split('=')
          return { key: id * 5 + i, id, pt: pt.replace(/ ([?!])/g, '$1'), fr }
        }),
      }
    })
const corpus = lessons.flatMap((l) => l.items)

// Only explicit equivalents for translation. Word ordering stays literal.
const alternatives = {
  5: ['Como é que te chamas?', 'Qual é o teu nome?'],
  6: ['Eu chamo-me Ana.', 'O meu nome é Ana.'],
  7: ['Eu sou de Luanda.'],
  9: ['Onde vives?', 'Onde é que moras?'],
  10: ['Quanto é que custa?'],
  11: ['São 100 kwanzas.', 'São cem Kz.'],
  12: ['Eu quero duas mangas.'],
  15: ['Onde é o banco?', 'Onde é que fica o banco?'],
  17: ['Continue em frente.'],
  20: ['Gostaria de água.', 'Eu queria água.'],
  21: ['Eu gosto de funge.'],
  22: ['Estou com fome.', 'Eu tenho fome.'],
  23: ['A conta, se faz favor.'],
  25: ['Não entendo.', 'Eu não percebo.'],
  26: ['Pode repetir, por favor?'],
  30: ['Eu sou técnico.'],
  32: ['Eu estou no escritório.'],
  38: ['Moramos em Benguela.'],
  41: ['Quanto custa a corrida?'],
  43: ['Tem lugar?'],
  52: ['Tirei muitas fotos.'],
  54: ['Voltei de comboio.'],
  61: ['Quem está a falar?'],
  64: ['Volto a ligar mais tarde.'],
  67: ['Não posso hoje.'],
  70: ['Posso experimentar isto?'],
  77: ['Pode confirmar o horário?'],
  78: ['Temos de adiar.'],
  93: ['Concordo parcialmente.'],
  99: ['Vou pensar sobre isso.'],
  103: ['Gostaria de saber mais sobre isso.'],
  104: ['Quando é que posso começar?'],
  109: ['Há perguntas?', 'Alguma pergunta?'],
  113: ['Se chover, vamos ficar em casa.'],
  118: ['Peço desculpas pela confusão.'],
  124: ['Mesmo assim, prefiro esperar.'],
  132: ['É importante salientar que a amostra é pequena.'],
  148: ['Agradeço antecipadamente a atenção dispensada.'],
  154: ['Em resumo, é preciso rever o plano.'],
}
function accepts(x, input) {
  const value = norm(input)
  return [x.pt, ...(alternatives[x.key] || [])].some(s => norm(s) === value)
}
// Une ligne par leçon, dans le même ordre que les expressions.
const tips = `Olá s’emploie à toute heure.|Dia est masculin, d’où bom.|Tarde est féminin, d’où boa.|Boa noite sert aussi à prendre congé.|Até marque ici le prochain rendez-vous.
Avec tu, chamar prend la terminaison -as. Le pronom te se place avant le verbe après como.|Dans chamo-me, le pronom suit le verbe affirmatif.|Sou de indique l’origine.|Muito renforce le nom prazer.|Onde demande le lieu. Avec tu, morar devient moras.
Quanto interroge sur le prix au singulier.|São s’accorde ici avec le montant au pluriel.|Manga est féminin. Deux se traduit donc par duas et non dois.|Tem peut s’adresser poliment à une personne.|Muito renforce caro et reste invariable.
Ficar situe un lieu fixe.|Vire est un impératif de politesse de virar.|Siga vient de seguir et donne une direction.|Daqui réunit de et aqui.|À réunit la préposition a et l’article a.
Queria est un imparfait de politesse, comme « je voudrais ».|Gostar se construit avec de.|Ter fome correspond à « avoir faim ». Tenho est la forme de ter avec eu.|Por favor peut suivre la demande.|Está exprime ici une appréciation du plat.
La négation não précède le verbe percebo, comme dans não entendo.|Pode précède un infinitif sans préposition.|Tenho vient de ter. Dúvida est féminin.|Se donne ici un sens général, comme « on ».|Abra est un impératif de politesse de abrir.
Ser introduit la profession sans article ici.|La terminaison -o de trabalho indique eu.|No réunit em et o.|Chegou indique une arrivée achevée.|Começa s’accorde avec reunião au singulier.
Esta et minha s’accordent avec mãe.|Meu s’accorde avec irmão, pas avec la personne qui parle.|Irmãs est féminin pluriel. Le nombre dois devient duas.|La terminaison -emos de vivemos indique nós.|Cozinha est ici un verbe et non le nom « cuisine ».
Ao réunit a et o devant centro.|Quanto interroge sur le montant de la course.|Vou suivi de descer exprime une intention.|Há indique ici une existence. Il reste au singulier même dans há lugares.|Ali désigne un lieu éloigné, contrairement à aqui.
Às précède une heure au pluriel.|Sair de indique le lieu que l’on quitte.|À uma est au singulier, contrairement à às duas.|À tarde situe l’action dans l’après-midi.|Dans deito-me, le pronom renvoie au sujet.
Fui est ici le passé de ir. Ao réunit la préposition a et l’article o.|Visitei indique une visite terminée.|Muitas s’accorde au féminin pluriel avec fotografias.|Grelhado s’accorde avec peixe.|De introduit le moyen de transport sans article.
Vou suivi d’un infinitif annonce un projet.|Vamos indique que le locuteur s’inclut dans le groupe.|Vai est au singulier comme a aula.|Pedir prend directement le nom de la chose demandée.|Vais correspond à tu. À réunit a et l’article a.
Estou a suivi de ligar décrit une action en cours.|Quem appelle ici le verbe au singulier.|Fraca s’accorde avec rede au féminin.|Mais alto modifie la manière de parler.|Ligo est un présent à valeur future grâce à mais tarde.
Queres correspond à tu. Comigo signifie « avec moi ».|Une question avec vamos peut servir d’invitation.|Não précède le verbe conjugué posso.|Que tal introduit une suggestion sans verbe exprimé.|Fica combinado est une formule pour confirmer un accord.
Posso est suivi directement de l’infinitif.|Maior exprime déjà le comparatif de grande.|A remplace ici le nom féminin camisa devant azul.|Mais… do que relie les deux éléments comparés.|Esta reprend le nom féminin d’un objet proche.
Podemos suivi d’un infinitif propose une action commune.|Na réunit em et a devant terça-feira.|Pode suivi d’un infinitif adoucit la demande.|Precisar se construit ici avec de et un infinitif.|Próxima s’accorde avec semana.
Era et brincava décrivent une habitude passée.|Era est l’imparfait de ser.|Íamos est l’imparfait de ir avec nós.|Havia au sens de « il y avait » reste au singulier.|Mudou marque un changement ponctuel dans le récit.
Tinha partido situe le départ avant l’arrivée.|Tinha et le participe perdido expriment l’antériorité.|Ter de suivi d’un infinitif exprime une obligation.|Por isso introduit la conséquence. Ao réunit a et o.|Acabar por suivi d’un infinitif exprime le résultat final.
Acho que affirmatif est suivi ici de l’indicatif é.|Não acho que introduit ici le subjonctif seja.|Minha s’accorde avec opinião au féminin.|Concordo signifie « je suis d’accord ». Em parte limite la portée de cet accord.|Podes est la forme de poder avec tu.
Farias est le conditionnel de fazer avec tu.|Se fosse exprime une hypothèse. Esperava a ici valeur conditionnelle.|Sugiro que appelle le subjonctif fales.|É melhor que appelle le subjonctif saias.|Nisso réunit em et isso après pensar.
Le présent avec há indique une durée qui continue.|Candidatei-me est le passé de candidatar-se. A introduit le poste.|Saber suivi de l’infinitif exprime une compétence.|Gostaria de permet de formuler un souhait poli.|Posso est suivi de l’infinitif começar.
Agradeço prend directement le nom de ce pour quoi on remercie.|Para suivi de mostrar introduit le but.|Para que introduit le subjonctif percebam.|Passemos invite tout le groupe à avancer.|Há demande si quelque chose existe.
Quando suivi du futur du subjonctif situe une action à venir.|Tiver est le futur du subjonctif de ter après se.|Puder est le futur du subjonctif de poder.|Se chover exprime une condition future possible.|Quiser est le futur du subjonctif de querer.
Estava transpose un état au passé après disse.|Era rapporte ce que la personne croyait.|Quis est le passé de querer. Quis dizer signifie « voulais dire ».|Pela réunit por et a pour indiquer la raison des excuses.|Vamos suivi d’un infinitif propose une action collective.
Embora appelle le subjonctif concorde.|Termos est un infinitif personnel dont le sujet est nós.|La négation favorise ici le subjonctif seja.|Tens est la forme de ter avec tu dans ter razão.|Ainda assim relie une objection à une décision maintenue, comme « malgré cela ».
Desde que pose une condition et appelle le subjonctif revejam.|Caso appelle le subjonctif haja, au singulier malgré atrasos.|Seria est le conditionnel de politesse de ser.|Prescindir se construit avec de. Desta réunit de et esta.|Pagariam est un futur vu depuis un moment passé.
Sugerem s’accorde avec os dados au pluriel.|É provável que appelle le subjonctif haja.|Convém suivi d’un infinitif formule une recommandation.|Se donne une valeur passive à excluir.|Necessário se rapporte ici à l’action de répéter.
Se tivesse sabido exprime une condition passée non réalisée.|Devia ter suivi du participe exprime un regret.|Quem me dera exprime un souhait difficile à réaliser.|Por pouco não marque un événement évité de justesse.|Do que introduit la comparaison avec le résultat attendu.
Segundo introduit la source. Foi suspensa est une forme passive.|Teria sido présente ici une information à confirmer.|Ainda não signifie « pas encore ».|Haverá est le futur impersonnel de haver.|Quem introduit une question indirecte après saber.
Venho suivi de solicitar est une formule de demande écrite.|Da réunit de et a devant nossa conversa.|Segue s’accorde avec o relatório placé après le verbe.|Dispensada s’accorde au féminin avec atenção.|Ficar a suivi d’un infinitif indique une action qui se prolonge.
Por um lado introduit le premier aspect d’un raisonnement.|Por outro lado introduit un second point de vue.|Daí que introduit une conséquence au subjonctif.|Não implica que appelle le subjonctif concordem.|É preciso suivi d’un infinitif exprime une nécessité.
Bué de indique une grande quantité dans un registre familier.|Foi est ici le passé de ser. Fixe est familier.|Me désigne la personne qui reçoit le conseil.|Aquela désigne un élément féminin éloigné.|Diria est le conditionnel de dizer.
Sim confirme une réponse. Pour la nier, emploie não.|Não suffit comme réponse négative. Devant un verbe, on dit par exemple não quero.|Por favor peut précéder ou suivre une demande.|Desculpa s’adresse ici à une personne que l’on tutoie.|Adeus sert à prendre congé.
Olá est une salutation sans indication d’heure.|La forme traditionnelle dépend de la personne qui remercie, ici un homme.|La forme traditionnelle dépend de la personne qui remercie, ici une femme.|De nada répond à un remerciement.|Tudo bem est une question courante sans verbe exprimé.
Um devient uma devant un nom féminin.|Dois devient duas devant un nom féminin.|Três garde la même forme au masculin et au féminin.|Quatro ne varie pas selon le genre.|Cinco ne varie pas selon le genre.
Água est féminin, d’où l’article a.|Pão est masculin, d’où l’article o.|A précède ici le nom féminin casa.|Táxi est masculin, d’où l’article o.|Rua est féminin, d’où l’article a.
Quero est la forme de querer avec eu.|Água sans article désigne ici une quantité indéterminée.|Não précède quero pour nier le souhait.|Mais renforce l’adverbe devagar.|Dans ajudar-me, me désigne la personne qui demande de l’aide.
Dia est masculin malgré le -a final. On dit donc bom dia.|Estás est la forme de estar avec tu. Elle sert ici à demander comment va quelqu’un.|Estou est la forme de estar avec eu. Bem décrit ici un état.|E signifie « et ». Avec un accent, é est une forme du verbe ser.|Até introduit ici un moment futur. Até logo signifie « à tout à l’heure ».`.split(/\n|\|/)
