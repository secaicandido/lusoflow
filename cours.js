const levels = ['Pré-A1', 'A1', 'A2', 'B1', 'B2'],
  goals = ['Vie quotidienne', 'Voyage', 'Études', 'Travail']

// Published IDs and keys are permanent. Source order sets teaching order.
// Entry fields: key, Portuguese, French, feedback, optional alternatives.
const courseData = [
  // Pré-A1
  {
    id: 32, level: "Pré-A1", g: 0,
    title: "Mes tout premiers mots",
    note: "Commence par reconnaître les mots. Écoute-les si tu peux et répète-les doucement. Oui et non suffisent pour tes premières réponses.",
    entries: [
      [160,"Sim.","Oui.","Sim confirme une réponse. Pour la nier, emploie não."],
      [161,"Não.","Non.","Não suffit comme réponse négative. Devant un verbe, on dit par exemple não quero."],
      [162,"Por favor.","S’il vous plaît.","Por favor peut précéder ou suivre une demande."],
      [163,"Desculpa.","Excuse-moi.","Desculpa s’adresse ici à une personne que l’on tutoie."],
      [164,"Adeus!","Au revoir !","Adeus sert à prendre congé."],
    ],
  },
  {
    id: 33, level: "Pré-A1", g: 0,
    title: "Je salue et je remercie",
    note: "Dis Olá à toute heure. Pour remercier, le locuteur emploie traditionnellement obrigado au masculin et obrigada au féminin.",
    entries: [
      [165,"Olá!","Salut !","Olá est une salutation sans indication d’heure."],
      [166,"Obrigado!","Merci ! (dit par un homme)","La forme traditionnelle dépend de la personne qui remercie, ici un homme."],
      [167,"Obrigada!","Merci ! (dit par une femme)","La forme traditionnelle dépend de la personne qui remercie, ici une femme."],
      [168,"De nada.","De rien.","De nada répond à un remerciement."],
      [169,"Tudo bem?","Ça va ?","Tudo bem est une question courante sans verbe exprimé."],
    ],
  },
  {
    id: 34, level: "Pré-A1", g: 0,
    title: "Compter jusqu’à cinq",
    note: "Montre les quantités avec tes doigts. Um et dois deviennent uma et duas devant un nom féminin, comme duas mangas.",
    entries: [
      [170,"Um.","Un.","Um devient uma devant un nom féminin."],
      [171,"Dois.","Deux.","Dois devient duas devant un nom féminin."],
      [172,"Três.","Trois.","Três garde la même forme au masculin et au féminin."],
      [173,"Quatro.","Quatre.","Quatro ne varie pas selon le genre."],
      [174,"Cinco.","Cinq.","Cinco ne varie pas selon le genre."],
    ],
  },
  {
    id: 35, level: "Pré-A1", g: 0,
    title: "Les choses autour de moi",
    note: "Montre un objet et dis son nom. A et o correspondent souvent à la et le, mais le genre peut changer entre les deux langues.",
    entries: [
      [175,"A água","L’eau","Água est féminin, d’où l’article a."],
      [176,"O pão","Le pain","Pão est masculin, d’où l’article o."],
      [177,"A casa","La maison","A précède ici le nom féminin casa."],
      [178,"O táxi","Le taxi","Táxi est masculin, d’où l’article o."],
      [179,"A rua","La rue","Rua est féminin, d’où l’article a."],
    ],
  },
  {
    id: 36, level: "Pré-A1", g: 0,
    title: "Mes premières demandes",
    note: "Associe quero à « je veux ». Ajoute por favor à la fin de ta demande pour être plus poli.",
    entries: [
      [180,"Quero pão.","Je veux du pain.","Quero est la forme de querer avec eu."],
      [181,"Quero água.","Je veux de l’eau.","Água sans article désigne ici une quantité indéterminée."],
      [182,"Não quero.","Je ne veux pas.","Não précède quero pour nier le souhait."],
      [183,"Mais devagar!","Plus lentement !","Mais renforce l’adverbe devagar."],
      [184,"Pode ajudar-me?","Pouvez-vous m’aider ?","Dans ajudar-me, me désigne la personne qui demande de l’aide."],
    ],
  },
  {
    id: 37, level: "Pré-A1", g: 0,
    title: "Ma première conversation",
    note: "Imagine que tu arrives à Luanda. Lis les cinq répliques à voix haute, puis essaie de répondre sans regarder.",
    entries: [
      [185,"Bom dia!","Bonjour !","Dia est masculin malgré le -a final. On dit donc bom dia."],
      [186,"Como estás?","Comment vas-tu ?","Estás est la forme de estar avec tu. Elle sert ici à demander comment va quelqu’un."],
      [187,"Estou bem.","Je vais bien.","Estou est la forme de estar avec eu. Bem décrit ici un état."],
      [188,"E tu?","Et toi ?","E signifie « et ». Avec un accent, é est une forme du verbe ser."],
      [189,"Até logo!","À tout à l’heure !","Até introduit ici un moment futur. Até logo signifie « à tout à l’heure »."],
    ],
  },
  {
    id: 38, level: "Pré-A1", g: 0,
    title: "Compter de six à dix",
    note: "Compte de un à cinq sur une main, puis de six à dix sur l’autre. Dis ensuite les nombres dans le désordre.",
    entries: [
      [190, "Seis.", "Six.", "Seis vient juste après cinco. Le s final fait partie du nombre."],
      [191, "Sete.", "Sept.", "Sete commence comme seis mais se termine par une voyelle."],
      [192, "Oito.", "Huit.", "Le groupe oi de oito se prononce en une seule syllabe, comme dans noite."],
      [193, "Nove.", "Neuf.", "Nove indique ici le nombre 9. Pour un objet neuf, on dit novo ou nova."],
      [194, "Dez.", "Dix.", "Dez se termine par z. Deux groupes de cinq font dez."],
    ],
  },
  {
    id: 39, level: "Pré-A1", g: 0,
    title: "Je me présente",
    note: "Écoute la présentation de Bia. Remplace ensuite Bia et Viana par ton prénom et ton lieu de résidence.",
    entries: [
      [195, "Eu sou a Bia.", "Je suis Bia.", "Eu signifie « je ». En portugais, on peut placer un article devant un prénom."],
      [196, "Moro em Viana.", "J’habite à Viana.", "Devant Viana, em indique le lieu où l’on habite."],
      [197, "Falo francês.", "Je parle français.", "Falo signifie « je parle ». Le nom de la langue commence par une minuscule."],
      [198, "Falo um pouco de português.", "Je parle un peu portugais.", "Um pouco de indique une petite quantité. Garde de devant português."],
      [199, "E você?", "Et vous ?", "Você s’adresse ici à une seule personne. Pour plusieurs personnes, on dit vocês."],
    ],
  },
  {
    id: 40, level: "Pré-A1", g: 0,
    title: "Ma famille en photo",
    note: "Montre une photo de famille et nomme chaque personne. Répète le petit mot o ou a avec le nom.",
    entries: [
      [200, "O pai", "Le père", "Pai désigne le père. Le i final se prononce avec le a."],
      [201, "A mãe", "La mère", "Le signe au-dessus du a de mãe indique un son nasal."],
      [202, "O irmão", "Le frère", "Irmão se termine par le son nasal ão. Le mot commence par i."],
      [203, "A irmã", "La sœur", "Pour passer de irmão à irmã, écoute la différence entre ão et ã."],
      [204, "A avó", "La grand-mère", "Avó avec un ó ouvert désigne la grand-mère. Avô avec ô désigne le grand-père."],
    ],
  },
  {
    id: 41, level: "Pré-A1", g: 2,
    title: "Dans mon sac",
    note: "Sors un objet de ton sac quand tu entends son nom. Puis cache-le et essaie de le nommer.",
    entries: [
      [205, "O livro", "Le livre", "Livro désigne un livre. O est l’article masculin singulier."],
      [206, "O caderno", "Le cahier", "On écrit dans un caderno. Ne le confonds pas avec le livro que tu lis."],
      [207, "A caneta", "Le stylo", "Caneta est féminin en portugais, même si « stylo » est masculin."],
      [208, "O lápis", "Le crayon", "Lápis garde son s au singulier. O lápis désigne un seul crayon."],
      [209, "A mochila", "Le sac à dos", "Dans mochila, ch se prononce comme dans le mot français « chat »."],
    ],
  },
  {
    id: 42, level: "Pré-A1", g: 0,
    title: "À midi à Luanda",
    note: "Imagine ton assiette du midi. Montre ou dessine les aliments que tu reconnais.",
    entries: [
      [210, "O arroz", "Le riz", "Arroz commence par a mais prend l’article masculin o."],
      [211, "O feijão", "Les haricots", "Feijão au singulier peut désigner les haricots servis dans un plat."],
      [212, "O peixe", "Le poisson", "Dans peixe, le x se prononce comme le ch français."],
      [213, "O frango", "Le poulet", "Frango désigne ici le poulet que l’on mange. Le groupe an est nasal."],
      [214, "O funge", "Le funge", "Le funge est une pâte à base de farine de manioc ou de maïs. En Angola, on le sert souvent avec une sauce."],
    ],
  },
  {
    id: 43, level: "Pré-A1", g: 0,
    title: "Je compte au marché",
    note: "Au marché, montre la quantité avec les doigts et répète le groupe entier. Écoute surtout um, uma, dois et duas.",
    entries: [
      [215, "Uma banana", "Une banane", "Uma accompagne le nom féminin banana."],
      [216, "Duas laranjas", "Deux oranges", "Devant laranjas, féminin pluriel, on dit duas et non dois."],
      [217, "Um tomate", "Une tomate", "Tomate est masculin en portugais. On dit um tomate."],
      [218, "Dois pães", "Deux pains", "Le pluriel de pão est pães. Dois accompagne ce nom masculin."],
      [219, "Três ovos", "Trois œufs", "Três reste identique au masculin et au féminin. Ovo prend un s au pluriel."],
    ],
  },
  {
    id: 44, level: "Pré-A1", g: 0,
    title: "Je reconnais les montants",
    note: "Imagine cinq étiquettes en kwanzas. Associe chaque montant entendu à son écriture en chiffres.",
    entries: [
      [220, "Dez kwanzas.", "Dix kwanzas.", "Dez correspond à 10. Après dez, kwanza prend un s."],
      [221, "Vinte kwanzas.", "Vingt kwanzas.", "Vinte correspond à 20, soit deux groupes de dix."],
      [222, "Cinquenta kwanzas.", "Cinquante kwanzas.", "Cinquenta correspond à 50. Ne le confonds pas avec cinco, qui vaut 5."],
      [223, "Cem kwanzas.", "Cent kwanzas.", "Pour 100 exactement devant un nom, on emploie cem."],
      [224, "Mil kwanzas.", "Mille kwanzas.", "Mil correspond à 1 000. On dit simplement mil kwanzas, sans um."],
    ],
  },
  {
    id: 45, level: "Pré-A1", g: 0,
    title: "Un achat au marché",
    note: "Joue les deux rôles. Le client choisit du pain, demande le prix puis paie. Les montants de ce dialogue sont fictifs.",
    entries: [
      [225, "Quero dois pães.", "Je veux deux pains.", "Quero indique ce que tu veux acheter. Deux pains se dit dois pães."],
      [226, "Quanto é?", "Ça fait combien ?", "Au moment de payer, quanto é demande le montant total."],
      [227, "São cinquenta kwanzas.", "Ça fait cinquante kwanzas.", "São est la forme plurielle de ser. Elle accompagne ici cinquenta kwanzas."],
      [228, "Aqui tem.", "Tenez.", "On peut dire aqui tem en tendant de l’argent ou un objet à quelqu’un."],
      [229, "É tudo.", "C’est tout.", "Tudo signifie « tout ». Cette réponse indique que ta commande est terminée."],
    ],
  },
  {
    id: 46, level: "Pré-A1", g: 1,
    title: "Je me repère",
    note: "Place ton sac près de toi, puis plus loin. Montre ensuite la gauche et la droite en répétant les expressions.",
    entries: [
      [230, "Aqui.", "Ici.", "Aqui désigne un endroit proche de la personne qui parle."],
      [231, "Ali.", "Là-bas.", "Ali permet de montrer un endroit plus éloigné, souvent visible."],
      [232, "À esquerda.", "À gauche.", "Esquerda signifie « gauche ». Le premier à indique ici la direction."],
      [233, "À direita.", "À droite.", "Direita indique le côté droit. Ne la confonds pas avec esquerda."],
      [234, "Em frente.", "Tout droit.", "Pour indiquer le chemin, em frente signifie « tout droit ». Les deux mots restent séparés."],
    ],
  },
  {
    id: 47, level: "Pré-A1", g: 1,
    title: "En candongueiro à Luanda",
    note: "Un candongueiro est un taxi collectif. Imagine que tu attends à un arrêt et que tu veux aller au centre.",
    entries: [
      [235, "A paragem", "L’arrêt", "Paragem est féminin. C’est le lieu où tu attends le transport."],
      [236, "Vai para o centro?", "Vous allez au centre ?", "Vai est une forme de ir. Para introduit la destination."],
      [237, "Posso entrar?", "Je peux monter ?", "Entrar signifie « entrer ». Ici, il s’agit de monter dans le véhicule."],
      [238, "Uma pessoa.", "Une personne.", "Pessoa est toujours féminin, quelle que soit la personne qui voyage."],
      [239, "Fico aqui.", "Je descends ici.", "Dans un taxi collectif, fico aqui signale que tu souhaites descendre à cet endroit."],
    ],
  },
  {
    id: 48, level: "Pré-A1", g: 3,
    title: "Quand se retrouver ?",
    note: "Un collègue propose un rendez-vous. Montre sur un calendrier ou une horloge quand tu es disponible.",
    entries: [
      [240, "Hoje.", "Aujourd’hui.", "Hoje désigne le jour où tu parles. Son h initial est muet."],
      [241, "Amanhã.", "Demain.", "Amanhã en un mot signifie « demain ». A manhã en deux mots signifie « le matin »."],
      [242, "Agora.", "Maintenant.", "Agora indique le moment où tu parles, plutôt que la journée entière."],
      [243, "Mais tarde.", "Plus tard.", "Mais devant tarde donne « plus tard ». À tarde signifie « l’après-midi »."],
      [244, "Às oito.", "À huit heures.", "Às précède ici une heure au pluriel. On peut omettre horas."],
    ],
  },
  {
    id: 49, level: "Pré-A1", g: 3,
    title: "Mon premier appel",
    note: "Imagine un appel avec une collègue. Lis une réplique, fais une pause et laisse l’autre personne répondre.",
    entries: [
      [245, "Estou?", "Allô ?", "Au téléphone, estou peut servir à répondre à un appel en portugais."],
      [246, "É a Ana?", "C’est Ana ?", "La voix monte à la fin pour demander si Ana est à l’appareil."],
      [247, "Sou eu.", "C’est moi.", "Le portugais emploie sou, la forme de ser qui va avec eu."],
      [248, "Não ouço bem.", "Je n’entends pas bien.", "Ouço signifie « j’entends ». Le ç devant o se prononce comme un s."],
      [249, "Até já!", "À tout de suite !", "Até já annonce que vous allez bientôt vous retrouver ou vous reparler."],
    ],
  },
  {
    id: 50, level: "Pré-A1", g: 2,
    title: "Quand je ne comprends pas",
    note: "Imagine que la personne en face de toi parle trop vite. Choisis une phrase pour lui demander de t’aider.",
    entries: [
      [250, "Não sei.", "Je ne sais pas.", "Sei vient de saber. Place não avant le verbe pour dire que tu ne sais pas."],
      [251, "Não entendi.", "Je n’ai pas compris.", "Entendi indique ce que tu as compris à l’instant. Não inverse le sens."],
      [252, "Outra vez, por favor.", "Encore une fois, s’il vous plaît.", "Outra vez demande une répétition. Por favor rend la demande plus polie."],
      [253, "Pode escrever?", "Pouvez-vous écrire ?", "Après pode, garde le verbe à l’infinitif, ici escrever."],
      [254, "O que significa?", "Qu’est-ce que ça veut dire ?", "O que sert à demander « quoi ». Significa permet de demander le sens d’un mot."],
    ],
  },
  {
    id: 51, level: "Pré-A1", g: 2,
    title: "Ma première visite à l’école",
    note: "À l’entrée d’une école de Luanda, salue la personne, présente-toi et cherche ta salle. Rejoue ensuite la scène sans lire.",
    entries: [
      [255, "Boa tarde, professora!", "Bonjour, Madame la professeure !", "Boa tarde se dit l’après-midi. Professora désigne une enseignante."],
      [256, "Chamo-me Rui.", "Je m’appelle Rui.", "Dans chamo-me, le pronom me vient après le verbe et s’écrit avec un trait d’union."],
      [257, "Onde é a sala dois?", "Où est la salle numéro deux ?", "Onde demande le lieu. Dois désigne ici le numéro de la salle."],
      [258, "É ali à direita.", "C’est là-bas à droite.", "Ali indique le lieu. À direita précise de quel côté regarder."],
      [259, "Muito obrigado, professora!", "Merci beaucoup, Madame la professeure !", "Rui dit obrigado parce que c’est lui qui remercie. Muito renforce le remerciement."],
    ],
  },
  // A1
  {
    id: 0, level: "A1", g: 0,
    title: "Saluer à Luanda",
    note: "Bom dia se dit le matin. Boa noite sert aussi à prendre congé le soir.",
    entries: [
      [0,"Olá!","Salut !","Olá s’emploie à toute heure."],
      [1,"Bom dia!","Bonjour !","Dia est masculin, d’où bom."],
      [2,"Boa tarde!","Bon après-midi !","Tarde est féminin, d’où boa."],
      [3,"Boa noite!","Bonsoir !","Boa noite sert aussi à prendre congé."],
      [4,"Até amanhã!","À demain !","Até marque ici le prochain rendez-vous."],
    ],
  },
  {
    id: 1, level: "A1", g: 0,
    title: "Faire connaissance",
    note: "Chamo-me signifie littéralement « je m’appelle ». Le pronom sujet est souvent omis.",
    entries: [
      [5,"Como te chamas?","Comment t’appelles-tu ?","Avec tu, chamar prend la terminaison -as. Le pronom te se place avant le verbe après como.",["Como é que te chamas?","Qual é o teu nome?"]],
      [6,"Chamo-me Ana.","Je m’appelle Ana.","Dans chamo-me, le pronom suit le verbe affirmatif.",["Eu chamo-me Ana.","O meu nome é Ana."]],
      [7,"Sou de Luanda.","Je suis de Luanda.","Sou de indique l’origine.",["Eu sou de Luanda."]],
      [8,"Muito prazer!","Enchanté !","Muito renforce le nom prazer."],
      [9,"Onde moras?","Où habites-tu ?","Onde demande le lieu. Avec tu, morar devient moras.",["Onde vives?","Onde é que moras?"]],
    ],
  },
  {
    id: 2, level: "A1", g: 0,
    title: "Au marché",
    note: "Dis quanto custa pour un article et quanto custam pour plusieurs. La monnaie angolaise est le kwanza.",
    entries: [
      [10,"Quanto custa?","Combien ça coûte ?","Quanto interroge sur le prix au singulier.",["Quanto é que custa?"]],
      [11,"São cem kwanzas.","Ça fait cent kwanzas.","São s’accorde ici avec le montant au pluriel.",["São 100 kwanzas.","São cem Kz."]],
      [12,"Quero duas mangas.","Je veux deux mangues.","Manga est féminin. Deux se traduit donc par duas et non dois.",["Eu quero duas mangas."]],
      [13,"Tem troco?","Vous avez de la monnaie ?","Tem peut s’adresser poliment à une personne."],
      [14,"É muito caro.","C’est très cher.","Muito renforce caro et reste invariable."],
    ],
  },
  {
    id: 3, level: "A1", g: 1,
    title: "En ville",
    note: "Ficar sert à situer un lieu. À est la contraction de a et a.",
    entries: [
      [15,"Onde fica o banco?","Où se trouve la banque ?","Ficar situe un lieu fixe.",["Onde é o banco?","Onde é que fica o banco?"]],
      [16,"Vire à esquerda.","Tournez à gauche.","Vire est un impératif de politesse de virar."],
      [17,"Siga em frente.","Continuez tout droit.","Siga vient de seguir et donne une direction.",["Continue em frente."]],
      [18,"É perto daqui.","C’est près d’ici.","Daqui réunit de et aqui."],
      [19,"Fica à direita.","C’est à droite.","À réunit la préposition a et l’article a."],
    ],
  },
  {
    id: 4, level: "A1", g: 1,
    title: "À table",
    note: "En Angola, le funge est une pâte à base de farine de manioc ou de maïs. Queria adoucit une demande.",
    entries: [
      [20,"Queria água.","Je voudrais de l’eau.","Queria est un imparfait de politesse, comme « je voudrais ».",["Gostaria de água.","Eu queria água."]],
      [21,"Gosto de funge.","J’aime le funge.","Gostar se construit avec de.",["Eu gosto de funge."]],
      [22,"Tenho fome.","J’ai faim.","Ter fome correspond à « avoir faim ». Tenho est la forme de ter avec eu.",["Estou com fome.","Eu tenho fome."]],
      [23,"A conta, por favor.","L’addition, s’il vous plaît.","Por favor peut suivre la demande.",["A conta, se faz favor."]],
      [24,"Está delicioso!","C’est délicieux !","Está exprime ici une appréciation du plat."],
    ],
  },
  {
    id: 5, level: "A1", g: 2,
    title: "En classe",
    note: "Pode introduit une demande polie. Dans une phrase négative, não précède le verbe.",
    entries: [
      [25,"Não percebo.","Je ne comprends pas.","La négation não précède le verbe percebo, comme dans não entendo.",["Não entendo.","Eu não percebo."]],
      [26,"Pode repetir?","Pouvez-vous répéter ?","Pode précède un infinitif sans préposition.",["Pode repetir, por favor?"]],
      [27,"Tenho uma dúvida.","J’ai une question.","Tenho vient de ter. Dúvida est féminin."],
      [28,"Como se escreve?","Comment ça s’écrit ?","Se donne ici un sens général, comme « on »."],
      [29,"Abra o livro.","Ouvrez le livre.","Abra est un impératif de politesse de abrir."],
    ],
  },
  {
    id: 6, level: "A1", g: 3,
    title: "Premier emploi",
    note: "Ser décrit la profession. Estar indique ici une présence temporaire.",
    entries: [
      [30,"Sou técnico.","Je suis technicien.","Ser introduit la profession sans article ici.",["Eu sou técnico."]],
      [31,"Trabalho aqui.","Je travaille ici.","La terminaison -o de trabalho indique eu."],
      [32,"Estou no escritório.","Je suis au bureau.","No réunit em et o.",["Eu estou no escritório."]],
      [33,"O chefe chegou.","Le responsable est arrivé.","Chegou indique une arrivée achevée."],
      [34,"A reunião começa agora.","La réunion commence maintenant.","Começa s’accorde avec reunião au singulier."],
    ],
  },
  {
    id: 7, level: "A1", g: 0,
    title: "Les proches",
    note: "Le possessif s’accorde avec le nom qui suit. Minha est féminin et meu masculin.",
    entries: [
      [35,"Esta é a minha mãe.","Voici ma mère.","Esta et minha s’accordent avec mãe."],
      [36,"O meu irmão estuda.","Mon frère étudie.","Meu s’accorde avec irmão, pas avec la personne qui parle."],
      [37,"Tenho duas irmãs.","J’ai deux sœurs.","Irmãs est féminin pluriel. Le nombre dois devient duas."],
      [38,"Vivemos em Benguela.","Nous habitons à Benguela.","La terminaison -emos de vivemos indique nós.",["Moramos em Benguela."]],
      [39,"O meu pai cozinha.","Mon père cuisine.","Cozinha est ici un verbe et non le nom « cuisine »."],
    ],
  },
  // A2
  {
    id: 8, level: "A2", g: 1,
    title: "En candongueiro",
    note: "À Luanda, un candongueiro est un taxi collectif. Descer signifie ici sortir du véhicule.",
    entries: [
      [40,"Este táxi vai ao centro?","Ce taxi va au centre ?","Ao réunit a et o devant centro."],
      [41,"Quanto é a corrida?","Combien coûte la course ?","Quanto interroge sur le montant de la course.",["Quanto custa a corrida?"]],
      [42,"Vou descer aqui.","Je vais descendre ici.","Vou suivi de descer exprime une intention."],
      [43,"Há lugar?","Il reste de la place ?","Há indique ici une existence. Il reste au singulier même dans há lugares.",["Tem lugar?"]],
      [44,"Pode parar ali?","Pouvez-vous vous arrêter là-bas ?","Ali désigne un lieu éloigné, contrairement à aqui."],
    ],
  },
  {
    id: 9, level: "A2", g: 0,
    title: "Organiser sa journée",
    note: "Às se place devant les heures au pluriel. Pour une heure, on dit à uma.",
    entries: [
      [45,"Acordo às seis.","Je me réveille à six heures.","Às précède une heure au pluriel."],
      [46,"Saio de casa cedo.","Je quitte la maison tôt.","Sair de indique le lieu que l’on quitte."],
      [47,"Almoço à uma.","Je déjeune à une heure.","À uma est au singulier, contrairement à às duas."],
      [48,"Volto à tarde.","Je rentre l’après-midi.","À tarde situe l’action dans l’après-midi."],
      [49,"Deito-me tarde.","Je me couche tard.","Dans deito-me, le pronom renvoie au sujet."],
    ],
  },
  {
    id: 10, level: "A2", g: 1,
    title: "Hier à Lobito",
    note: "Le pretérito perfeito portugais exprime une action achevée. Fui est une forme de ir ou de ser selon le contexte.",
    entries: [
      [50,"Ontem fui ao Lobito.","Hier je suis allé à Lobito.","Fui est ici le passé de ir. Ao réunit la préposition a et l’article o."],
      [51,"Visitei a Restinga.","J’ai visité la Restinga.","Visitei indique une visite terminée."],
      [52,"Tirei muitas fotografias.","J’ai pris beaucoup de photos.","Muitas s’accorde au féminin pluriel avec fotografias.",["Tirei muitas fotos."]],
      [53,"Comi peixe grelhado.","J’ai mangé du poisson grillé.","Grelhado s’accorde avec peixe."],
      [54,"Regressei de comboio.","Je suis rentré en train.","De introduit le moyen de transport sans article.",["Voltei de comboio."]],
    ],
  },
  {
    id: 11, level: "A2", g: 2,
    title: "Sur le campus",
    note: "Ir au présent suivi d’un infinitif exprime un projet proche.",
    entries: [
      [55,"Vou estudar amanhã.","Je vais étudier demain.","Vou suivi d’un infinitif annonce un projet."],
      [56,"Vamos fazer um trabalho.","Nous allons faire un devoir.","Vamos indique que le locuteur s’inclut dans le groupe."],
      [57,"A aula vai começar.","Le cours va commencer.","Vai est au singulier comme a aula."],
      [58,"Vou pedir os apontamentos.","Je vais demander les notes de cours.","Pedir prend directement le nom de la chose demandée."],
      [59,"Vais à biblioteca?","Tu vas à la bibliothèque ?","Vais correspond à tu. À réunit a et l’article a."],
    ],
  },
  {
    id: 12, level: "A2", g: 3,
    title: "Au téléphone",
    note: "Estar a suivi de l’infinitif décrit une action en cours. Telemóvel désigne un téléphone portable.",
    entries: [
      [60,"Estou a ligar de Luanda.","J’appelle de Luanda.","Estou a suivi de ligar décrit une action en cours."],
      [61,"Quem fala?","Qui est à l’appareil ?","Quem appelle ici le verbe au singulier.",["Quem está a falar?"]],
      [62,"A rede está fraca.","Le signal est faible.","Fraca s’accorde avec rede au féminin."],
      [63,"Pode falar mais alto?","Pouvez-vous parler plus fort ?","Mais alto modifie la manière de parler."],
      [64,"Ligo mais tarde.","Je rappellerai plus tard.","Ligo est un présent à valeur future grâce à mais tarde.",["Volto a ligar mais tarde."]],
    ],
  },
  {
    id: 13, level: "A2", g: 0,
    title: "Inviter un ami",
    note: "Queres est la forme de querer avec tu. Comigo signifie « avec moi ».",
    entries: [
      [65,"Queres sair comigo?","Tu veux sortir avec moi ?","Queres correspond à tu. Comigo signifie « avec moi »."],
      [66,"Vamos à praia?","On va à la plage ?","Une question avec vamos peut servir d’invitation."],
      [67,"Hoje não posso.","Aujourd’hui je ne peux pas.","Não précède le verbe conjugué posso.",["Não posso hoje."]],
      [68,"Que tal sábado?","Et si on se voyait samedi ?","Que tal introduit une suggestion sans verbe exprimé."],
      [69,"Fica combinado!","C’est entendu !","Fica combinado est une formule pour confirmer un accord."],
    ],
  },
  {
    id: 14, level: "A2", g: 0,
    title: "En boutique",
    note: "Mais… do que permet de comparer. Esta indique un objet proche de la personne qui parle.",
    entries: [
      [70,"Posso experimentar?","Je peux essayer ?","Posso est suivi directement de l’infinitif.",["Posso experimentar isto?"]],
      [71,"Esta camisa é maior.","Cette chemise est plus grande.","Maior exprime déjà le comparatif de grande."],
      [72,"Prefiro a azul.","Je préfère la bleue.","A remplace ici le nom féminin camisa devant azul."],
      [73,"É mais barata do que a outra.","Elle est moins chère que l’autre.","Mais… do que relie les deux éléments comparés."],
      [74,"Vou levar esta.","Je vais prendre celle-ci.","Esta reprend le nom féminin d’un objet proche."],
    ],
  },
  {
    id: 15, level: "A2", g: 3,
    title: "Prendre rendez-vous",
    note: "Podemos permet de faire une proposition. Adiar signifie reporter à plus tard.",
    entries: [
      [75,"Podemos marcar uma reunião?","Pouvons-nous fixer une réunion ?","Podemos suivi d’un infinitif propose une action commune."],
      [76,"Estou livre na terça-feira.","Je suis libre mardi.","Na réunit em et a devant terça-feira."],
      [77,"Pode confirmar a hora?","Pouvez-vous confirmer l’heure ?","Pode suivi d’un infinitif adoucit la demande.",["Pode confirmar o horário?"]],
      [78,"Precisamos de adiar.","Nous devons reporter.","Precisar se construit ici avec de et un infinitif.",["Temos de adiar."]],
      [79,"Até à próxima semana!","À la semaine prochaine !","Próxima s’accorde avec semana."],
    ],
  },
  // B1
  {
    id: 16, level: "B1", g: 0,
    title: "Souvenirs du bairro",
    note: "L’imparfait décrit une habitude passée. Le mot bairro désigne un quartier.",
    entries: [
      [80,"Quando era criança, brincava aqui.","Quand j’étais enfant, je jouais ici.","Era et brincava décrivent une habitude passée."],
      [81,"O bairro era tranquilo.","Le quartier était calme.","Era est l’imparfait de ser."],
      [82,"Íamos a pé para a escola.","Nous allions à l’école à pied.","Íamos est l’imparfait de ir avec nós."],
      [83,"Havia poucas lojas.","Il y avait peu de boutiques.","Havia au sens de « il y avait » reste au singulier."],
      [84,"Um dia, tudo mudou.","Un jour, tout a changé.","Mudou marque un changement ponctuel dans le récit."],
    ],
  },
  {
    id: 17, level: "B1", g: 1,
    title: "Imprévus en route",
    note: "Já avec le plus-que-parfait indique une action antérieure à une autre action passée.",
    entries: [
      [85,"Quando cheguei, o autocarro já tinha partido.","Quand je suis arrivé, le bus était déjà parti.","Tinha partido situe le départ avant l’arrivée."],
      [86,"Tinha perdido o bilhete.","J’avais perdu le billet.","Tinha et le participe perdido expriment l’antériorité."],
      [87,"Tive de esperar duas horas.","J’ai dû attendre deux heures.","Ter de suivi d’un infinitif exprime une obligation."],
      [88,"Por isso, liguei ao hotel.","J’ai donc appelé l’hôtel.","Por isso introduit la conséquence. Ao réunit a et o."],
      [89,"Acabei por chegar a tempo.","J’ai fini par arriver à temps.","Acabar por suivi d’un infinitif exprime le résultat final."],
    ],
  },
  {
    id: 18, level: "B1", g: 2,
    title: "Défendre son avis",
    note: "Acho que affirmatif appelle généralement l’indicatif. Não acho que prend souvent le subjonctif.",
    entries: [
      [90,"Acho que o curso é útil.","Je pense que le cours est utile.","Acho que affirmatif est suivi ici de l’indicatif é."],
      [91,"Não acho que seja fácil.","Je ne pense pas que ce soit facile.","Não acho que introduit ici le subjonctif seja."],
      [92,"Na minha opinião, falta tempo.","À mon avis, le temps manque.","Minha s’accorde avec opinião au féminin."],
      [93,"Concordo em parte.","Je suis en partie d’accord.","Concordo signifie « je suis d’accord ». Em parte limite la portée de cet accord.",["Concordo parcialmente."]],
      [94,"Podes dar um exemplo?","Peux-tu donner un exemple ?","Podes est la forme de poder avec tu."],
    ],
  },
  {
    id: 19, level: "B1", g: 0,
    title: "Demander conseil",
    note: "Sugiro que et é melhor que introduisent le subjonctif. Se fosse a ti introduit une hypothèse.",
    entries: [
      [95,"O que farias no meu lugar?","Que ferais-tu à ma place ?","Farias est le conditionnel de fazer avec tu."],
      [96,"Se fosse a ti, esperava.","À ta place, j’attendrais.","Se fosse exprime une hypothèse. Esperava a ici valeur conditionnelle."],
      [97,"Sugiro que fales com ela.","Je te suggère de lui parler.","Sugiro que appelle le subjonctif fales."],
      [98,"É melhor que saias cedo.","Tu ferais mieux de partir tôt.","É melhor que appelle le subjonctif saias."],
      [99,"Vou pensar nisso.","Je vais y réfléchir.","Nisso réunit em et isso après pensar.",["Vou pensar sobre isso."]],
    ],
  },
  {
    id: 20, level: "B1", g: 3,
    title: "Entretien professionnel",
    note: "Há suivi d’une durée avec un présent correspond souvent à « depuis ».",
    entries: [
      [100,"Trabalho nesta área há três anos.","Je travaille dans ce domaine depuis trois ans.","Le présent avec há indique une durée qui continue."],
      [101,"Candidatei-me a esta vaga.","J’ai postulé à ce poste.","Candidatei-me est le passé de candidatar-se. A introduit le poste."],
      [102,"Sei trabalhar em equipa.","Je sais travailler en équipe.","Saber suivi de l’infinitif exprime une compétence."],
      [103,"Gostaria de saber mais.","J’aimerais en savoir davantage.","Gostaria de permet de formuler un souhait poli.",["Gostaria de saber mais sobre isso."]],
      [104,"Quando posso começar?","Quand puis-je commencer ?","Posso est suivi de l’infinitif começar.",["Quando é que posso começar?"]],
    ],
  },
  {
    id: 21, level: "B1", g: 2,
    title: "Préparer un exposé",
    note: "Para suivi de l’infinitif exprime un but. Para que introduit un verbe au subjonctif.",
    entries: [
      [105,"Antes de mais, agradeço a presença de todos.","Tout d’abord, je remercie tout le monde d’être présent.","Agradeço prend directement le nom de ce pour quoi on remercie."],
      [106,"Escolhemos este tema para mostrar o problema.","Nous avons choisi ce sujet pour montrer le problème.","Para suivi de mostrar introduit le but."],
      [107,"Vou resumir para que todos percebam.","Je vais résumer pour que tout le monde comprenne.","Para que introduit le subjonctif percebam."],
      [108,"Passemos ao segundo ponto.","Passons au deuxième point.","Passemos invite tout le groupe à avancer."],
      [109,"Há alguma pergunta?","Y a-t-il une question ?","Há demande si quelque chose existe.",["Há perguntas?","Alguma pergunta?"]],
    ],
  },
  {
    id: 22, level: "B1", g: 1,
    title: "Projets de week-end",
    note: "Pour un événement futur après quando ou se, le portugais emploie souvent le futur du subjonctif.",
    entries: [
      [110,"Quando chegar, aviso.","Quand j’arriverai, je préviendrai.","Quando suivi du futur du subjonctif situe une action à venir."],
      [111,"Se tiver tempo, vou ao Mussulo.","Si j’ai le temps, j’irai à Mussulo.","Tiver est le futur du subjonctif de ter après se."],
      [112,"Assim que puder, telefono.","Dès que je pourrai, je téléphonerai.","Puder est le futur du subjonctif de poder."],
      [113,"Se chover, ficamos em casa.","S’il pleut, nous restons à la maison.","Se chover exprime une condition future possible.",["Se chover, vamos ficar em casa."]],
      [114,"Quem quiser pode vir.","Qui veut peut venir.","Quiser est le futur du subjonctif de querer."],
    ],
  },
  {
    id: 23, level: "B1", g: 3,
    title: "Résoudre un malentendu",
    note: "Le discours indirect au passé peut faire passer le présent à l’imparfait.",
    entries: [
      [115,"Disse que estava ocupado.","Il a dit qu’il était occupé.","Estava transpose un état au passé après disse."],
      [116,"Pensei que a entrega era hoje.","Je pensais que la livraison était aujourd’hui.","Era rapporte ce que la personne croyait."],
      [117,"Não foi isso que eu quis dizer.","Ce n’est pas ce que je voulais dire.","Quis est le passé de querer. Quis dizer signifie « voulais dire »."],
      [118,"Peço desculpa pela confusão.","Je m’excuse pour la confusion.","Pela réunit por et a pour indiquer la raison des excuses.",["Peço desculpas pela confusão."]],
      [119,"Vamos esclarecer a situação.","Clarifions la situation.","Vamos suivi d’un infinitif propose une action collective."],
    ],
  },
  // B2
  {
    id: 24, level: "B2", g: 0,
    title: "Nuancer un désaccord",
    note: "Embora appelle le subjonctif. Apesar de peut être suivi d’un infinitif personnel.",
    entries: [
      [120,"Embora concorde contigo, tenho dúvidas.","Bien que je sois d’accord avec toi, j’ai des doutes.","Embora appelle le subjonctif concorde."],
      [121,"Apesar de termos pouco tempo, vale a pena tentar.","Même si nous avons peu de temps, cela vaut la peine d’essayer.","Termos est un infinitif personnel dont le sujet est nós."],
      [122,"Não me parece que seja suficiente.","Cela ne me semble pas suffisant.","La négation favorise ici le subjonctif seja."],
      [123,"Até certo ponto, tens razão.","Dans une certaine mesure, tu as raison.","Tens est la forme de ter avec tu dans ter razão."],
      [124,"Ainda assim, prefiro esperar.","Malgré tout, je préfère attendre.","Ainda assim relie une objection à une décision maintenue, comme « malgré cela ».",["Mesmo assim, prefiro esperar."]],
    ],
  },
  {
    id: 25, level: "B2", g: 3,
    title: "Négocier un délai",
    note: "Desde que signifie ici « à condition que » et exige le subjonctif.",
    entries: [
      [125,"Aceitamos, desde que revejam o prazo.","Nous acceptons à condition que vous revoyiez le délai.","Desde que pose une condition et appelle le subjonctif revejam."],
      [126,"Caso haja atrasos, avisaremos.","En cas de retard, nous préviendrons.","Caso appelle le subjonctif haja, au singulier malgré atrasos."],
      [127,"Seria possível antecipar a entrega?","Serait-il possible d’avancer la livraison ?","Seria est le conditionnel de politesse de ser."],
      [128,"Não podemos prescindir desta cláusula.","Nous ne pouvons pas nous passer de cette clause.","Prescindir se construit avec de. Desta réunit de et esta."],
      [129,"Ficou acordado que pagariam em prestações.","Il a été convenu qu’ils paieraient en plusieurs fois.","Pagariam est un futur vu depuis un moment passé."],
    ],
  },
  {
    id: 26, level: "B2", g: 2,
    title: "Analyser des résultats",
    note: "Os dados est une expression au pluriel. Les tournures impersonnelles permettent de distinguer une hypothèse d’un constat.",
    entries: [
      [130,"Os dados sugerem uma melhoria.","Les données suggèrent une amélioration.","Sugerem s’accorde avec os dados au pluriel."],
      [131,"É provável que haja outras causas.","Il est probable qu’il y ait d’autres causes.","É provável que appelle le subjonctif haja."],
      [132,"Convém salientar que a amostra é pequena.","Il convient de souligner que l’échantillon est petit.","Convém suivi d’un infinitif formule une recommandation.",["É importante salientar que a amostra é pequena."]],
      [133,"Não se pode excluir essa hipótese.","On ne peut pas exclure cette hypothèse.","Se donne une valeur passive à excluir."],
      [134,"Torna-se necessário repetir o estudo.","Il devient nécessaire de répéter l’étude.","Necessário se rapporte ici à l’action de répéter."],
    ],
  },
  {
    id: 27, level: "B2", g: 1,
    title: "Regrets de voyage",
    note: "Se tivesse suivi du participe passé exprime une condition passée non réalisée. Teria introduit sa conséquence.",
    entries: [
      [135,"Se tivesse sabido, teria reservado antes.","Si j’avais su, j’aurais réservé plus tôt.","Se tivesse sabido exprime une condition passée non réalisée."],
      [136,"Devia ter confirmado o horário.","J’aurais dû confirmer l’horaire.","Devia ter suivi du participe exprime un regret."],
      [137,"Quem me dera ter ficado mais tempo!","Si seulement j’étais resté plus longtemps !","Quem me dera exprime un souhait difficile à réaliser."],
      [138,"Por pouco não perdi o voo.","J’ai failli rater le vol.","Por pouco não marque un événement évité de justesse."],
      [139,"Acabou por correr melhor do que esperava.","Cela s’est finalement mieux passé que prévu.","Do que introduit la comparaison avec le résultat attendu."],
    ],
  },
  {
    id: 28, level: "B2", g: 0,
    title: "Lire la presse",
    note: "Le conditionnel peut rapporter une information non confirmée. Segundo indique la source.",
    entries: [
      [140,"Segundo o jornal, a obra foi suspensa.","Selon le journal, les travaux ont été suspendus.","Segundo introduit la source. Foi suspensa est une forme passive."],
      [141,"A medida teria sido aprovada ontem.","La mesure aurait été approuvée hier.","Teria sido présente ici une information à confirmer."],
      [142,"Ainda não se sabe ao certo.","On ne sait pas encore avec certitude.","Ainda não signifie « pas encore »."],
      [143,"Tudo indica que haverá mudanças.","Tout indique qu’il y aura des changements.","Haverá est le futur impersonnel de haver."],
      [144,"Resta saber quem vai pagar.","Reste à savoir qui va payer.","Quem introduit une question indirecte après saber."],
    ],
  },
  {
    id: 29, level: "B2", g: 3,
    title: "Courriel formel",
    note: "Les formules de politesse écrites privilégient souvent la troisième personne. Em anexo signifie « en pièce jointe ».",
    entries: [
      [145,"Venho por este meio solicitar uma reunião.","Je vous écris pour solliciter une réunion.","Venho suivi de solicitar est une formule de demande écrite."],
      [146,"Na sequência da nossa conversa, envio a proposta.","Suite à notre conversation, je vous envoie la proposition.","Da réunit de et a devant nossa conversa."],
      [147,"Segue em anexo o relatório.","Vous trouverez le rapport en pièce jointe.","Segue s’accorde avec o relatório placé après le verbe."],
      [148,"Agradeço desde já a atenção dispensada.","Je vous remercie par avance de votre attention.","Dispensada s’accorde au féminin avec atenção.",["Agradeço antecipadamente a atenção dispensada."]],
      [149,"Fico a aguardar a sua resposta.","Je reste dans l’attente de votre réponse.","Ficar a suivi d’un infinitif indique une action qui se prolonge."],
    ],
  },
  {
    id: 30, level: "B2", g: 2,
    title: "Structures de l’argumentation",
    note: "Por um lado est souvent associé à por outro lado. Logo introduit une déduction.",
    entries: [
      [150,"Por um lado, o custo diminuiu.","D’un côté, le coût a diminué.","Por um lado introduit le premier aspect d’un raisonnement."],
      [151,"Por outro lado, a procura aumentou.","De l’autre, la demande a augmenté.","Por outro lado introduit un second point de vue."],
      [152,"Daí que seja preciso agir.","D’où la nécessité d’agir.","Daí que introduit une conséquence au subjonctif."],
      [153,"Isso não implica que todos concordem.","Cela n’implique pas que tout le monde soit d’accord.","Não implica que appelle le subjonctif concordem."],
      [154,"Em suma, é preciso rever o plano.","En somme, il faut revoir le plan.","É preciso suivi d’un infinitif exprime une nécessité.",["Em resumo, é preciso rever o plano."]],
    ],
  },
  {
    id: 31, level: "B2", g: 0,
    title: "Parler comme à Luanda",
    note: "Bué et fixe sont familiers. En Angola, um kota peut désigner une personne plus âgée. Le registre dépend de la relation.",
    entries: [
      [155,"Havia bué de gente.","Il y avait énormément de monde.","Bué de indique une grande quantité dans un registre familier."],
      [156,"A festa foi fixe.","La fête était sympa.","Foi est ici le passé de ser. Fixe est familier."],
      [157,"O kota deu-me um conselho.","L’aîné m’a donné un conseil.","Me désigne la personne qui reçoit le conseil."],
      [158,"Aquela música é uma boa onda.","Cette musique dégage une bonne énergie.","Aquela désigne un élément féminin éloigné."],
      [159,"Num contexto formal, diria de outra maneira.","Dans un contexte formel, je le dirais autrement.","Diria est le conditionnel de dizer."],
    ],
  },
]

function buildCurriculum(rows) {
  const lessons = [], corpus = [], tips = [], alternatives = {}
  const byLevel = new Map(levels.map(level => [level, []]))
  const text = value => typeof value === 'string' && value.trim().length > 0
  const check = (ok, where) => {
    if (!ok) throw new Error('Invalid curriculum: ' + where)
  }
  check(Array.isArray(rows) && rows.length, 'empty course')
  for (const { id, title, level, g, note, entries } of rows) {
    const label = 'lesson ' + id
    check(Number.isInteger(id) && id >= 0 && id < rows.length && !lessons[id], label)
    check(byLevel.has(level) && Number.isInteger(g) && goals[g], label + ' level/goal')
    check(text(title) && text(note), label + ' title/note')
    check(Array.isArray(entries) && entries.length === 5, label + ' size')
    const items = entries.map(([key, pt, fr, tip, variants = []]) => {
      const field = label + ' entry ' + key
      check(Number.isInteger(key) && Math.floor(key / 5) === id && !corpus[key], field)
      check([pt, fr, tip].every(text), field + ' translation/feedback')
      check(Array.isArray(variants) && variants.every(text), field + ' variants')
      tips[key] = tip
      if (variants.length) alternatives[key] = variants
      return corpus[key] = { key, id, pt, fr }
    })
    for (const lang of ['pt', 'fr']) {
      const choices = items.map(x => x[lang].trim().toLowerCase())
      check(new Set(choices).size === items.length, label + ' duplicate ' + lang)
    }
    const lesson = { id, title, g, note, level, items }
    lessons[id] = lesson
    byLevel.get(level).push(lesson)
  }
  return { lessons, corpus, tips, alternatives, byLevel }
}
const { lessons, corpus, tips, alternatives, byLevel } = buildCurriculum(courseData)

function accepts(x, input) {
  const value = norm(input)
  return [x.pt, ...(alternatives[x.key] || [])].some(s => norm(s) === value)
}
