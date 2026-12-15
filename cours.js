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
  {
    id: 52, level: "A1", g: 0,
    title: "Mes coordonnées",
    note: "Présente-toi à un voisin. Remplace les indications par les tiennes et invente un numéro pour t’entraîner.",
    entries: [
      [260, "Tenho vinte anos.", "J’ai vingt ans.", "En portugais aussi, on emploie avoir pour l’âge. Tenho vient de ter.", ["Eu tenho vinte anos."]],
      [261, "Sou de Cabinda.", "Je viens de Cabinda.", "Ser de indique ici l’origine et non un déplacement.", ["Eu sou de Cabinda."]],
      [262, "Vivo no Kilamba.", "J’habite à Kilamba.", "No réunit em et o devant Kilamba.", ["Moro no Kilamba."]],
      [263, "A minha rua é pequena.", "Ma rue est petite.", "Pequena prend un a pour s’accorder avec rua.", ["Minha rua é pequena."]],
      [264, "Qual é o teu número?", "Quel est ton numéro ?", "Qual sert à demander une information précise, comme un numéro.", ["Qual é o teu número de telefone?"]],
    ],
  },
  {
    id: 53, level: "A1", g: 0,
    title: "Chez moi",
    note: "Fais visiter une maison. Montre une pièce ou un objet à chaque phrase.",
    entries: [
      [265, "Esta é a sala.", "Voici le salon.", "Esta reprend le nom féminin sala, ici la pièce où l’on reçoit."],
      [266, "Há dois quartos.", "Il y a deux chambres.", "Há reste au singulier même devant dois quartos."],
      [267, "A cozinha fica aqui.", "La cuisine est ici.", "Ficar indique l’emplacement d’une pièce.", ["A cozinha é aqui."]],
      [268, "A porta está aberta.", "La porte est ouverte.", "Está décrit un état qui peut changer. Aberta s’accorde avec porta."],
      [269, "O quintal é grande.", "La cour est grande.", "Quintal désigne ici une cour derrière ou autour de la maison."],
    ],
  },
  {
    id: 54, level: "A1", g: 0,
    title: "Où sont mes affaires ?",
    note: "Pose une clé et un livre sur une table. Change leur place et décris ce que tu vois.",
    entries: [
      [270, "Onde está a chave?", "Où est la clé ?", "On utilise estar pour localiser un objet que l’on peut déplacer.", ["Onde é que está a chave?"]],
      [271, "Está na mesa.", "C’est sur la table.", "Na peut signifier « sur la » quand un objet repose sur une surface.", ["Está em cima da mesa."]],
      [272, "O livro está no chão.", "Le livre est par terre.", "Chão désigne le sol. No associe em et o."],
      [273, "A mala está vazia.", "Le sac est vide.", "Vazia est le féminin de vazio et s’accorde avec mala."],
      [274, "Os óculos estão aqui.", "Les lunettes sont ici.", "Óculos est au pluriel. On choisit estão au lieu de está."],
    ],
  },
  {
    id: 55, level: "A1", g: 0,
    title: "Mon petit déjeuner",
    note: "Compose un petit déjeuner et demande à une autre personne ce qu’elle préfère.",
    entries: [
      [275, "Tomo o pequeno-almoço cedo.", "Je prends le petit déjeuner tôt.", "Cedo indique que l’action a lieu de bonne heure.", ["Tomo pequeno-almoço cedo."]],
      [276, "Bebo chá sem açúcar.", "Je bois du thé sans sucre.", "Sem indique l’absence. Avec du sucre se dit com açúcar.", ["Eu bebo chá sem açúcar."]],
      [277, "Queres leite?", "Tu veux du lait ?", "Queres est la forme de querer avec tu.", ["Tu queres leite?"]],
      [278, "Prefiro café.", "Je préfère le café.", "Prefiro est la première personne de preferir.", ["Eu prefiro café."]],
      [279, "O pão está quente.", "Le pain est chaud.", "Quente garde la même forme avec pão et avec água."],
    ],
  },
  {
    id: 56, level: "A1", g: 0,
    title: "À la boutique du quartier",
    note: "À Luanda, une cantina peut être une petite boutique. Demande un produit et vérifie la monnaie.",
    entries: [
      [280, "Tem sabão?", "Vous avez du savon ?", "Sabão sert à laver. Ne confonds pas ce mot avec sopa, la soupe."],
      [281, "Quero um saco de arroz.", "Je veux un sac de riz.", "De relie le contenant saco à son contenu arroz.", ["Eu quero um saco de arroz."]],
      [282, "Quanto custa o óleo?", "Combien coûte l’huile ?", "Óleo commence par une voyelle et garde l’article o.", ["Quanto é que custa o óleo?"]],
      [283, "Pago em dinheiro.", "Je paie en espèces.", "Em dinheiro indique le moyen de paiement.", ["Vou pagar em dinheiro."]],
      [284, "Falta o troco.", "Il manque la monnaie.", "Troco est la somme que le vendeur doit rendre."],
    ],
  },
  {
    id: 57, level: "A1", g: 0,
    title: "Une partie de football",
    note: "Propose une partie à un ami. Choisis ensemble le lieu et l’heure.",
    entries: [
      [285, "Gostas de futebol?", "Tu aimes le football ?", "En portugais, gostar demande la préposition de.", ["Tu gostas de futebol?"]],
      [286, "Vamos jogar hoje?", "On joue aujourd’hui ?", "Vamos suivi d’un infinitif peut servir à faire une proposition."],
      [287, "Tenho uma bola.", "J’ai un ballon.", "Bola est féminin, même si « ballon » est masculin.", ["Eu tenho uma bola."]],
      [288, "O campo fica perto.", "Le terrain est tout près.", "Perto indique une courte distance.", ["O campo é perto."]],
      [289, "Jogamos às cinco.", "Nous jouons à cinq heures.", "Jogamos se rapporte à nous. Às introduit l’heure du match.", ["Nós jogamos às cinco."]],
    ],
  },
  {
    id: 58, level: "A1", g: 1,
    title: "À l’arrivée à Luanda",
    note: "Cherche tes bagages à l’aéroport, puis la sortie. Répète la question avec le nom d’un autre lieu.",
    entries: [
      [290, "Chego hoje a Luanda.", "J’arrive aujourd’hui à Luanda.", "Chegar se construit ici avec a devant la ville.", ["Chego a Luanda hoje."]],
      [291, "Este é o meu passaporte.", "Voici mon passeport.", "Este et meu sont masculins comme passaporte."],
      [292, "A minha mala é azul.", "Ma valise est bleue.", "Azul ne change pas de forme au féminin.", ["Minha mala é azul."]],
      [293, "Onde é a saída?", "Où est la sortie ?", "Dans saída, l’accent sur í sépare les sons a et i.", ["Onde fica a saída?"]],
      [294, "O meu irmão espera por mim.", "Mon frère m’attend.", "Après por, « moi » se traduit par mim.", ["O meu irmão está à minha espera."]],
    ],
  },
  {
    id: 59, level: "A1", g: 1,
    title: "À la gare routière",
    note: "Au guichet, demande un billet pour Benguela et vérifie le départ.",
    entries: [
      [295, "Um bilhete para Benguela, por favor.", "Un billet pour Benguela, s’il vous plaît.", "Para introduit la destination du voyage."],
      [296, "A que horas sai o autocarro?", "À quelle heure part le bus ?", "A que horas est au pluriel même quand on demande une seule heure.", ["A que horas parte o autocarro?"]],
      [297, "Sai às nove.", "Il part à neuf heures.", "Sai vient de sair. Le sujet autocarro est déjà connu.", ["Parte às nove."]],
      [298, "Há lugares livres?", "Il y a des places disponibles ?", "Livres s’accorde au pluriel avec lugares."],
      [299, "Quero ir hoje.", "Je veux partir aujourd’hui.", "Après quero, le verbe ir reste à l’infinitif.", ["Quero partir hoje."]],
    ],
  },
  {
    id: 60, level: "A1", g: 1,
    title: "Choisir le bon taxi",
    note: "Demande le trajet avant de monter dans un taxi collectif à Luanda.",
    entries: [
      [300, "Vai para o Benfica?", "Vous allez à Benfica ?", "Ici, Benfica désigne un quartier. Para o marque la destination."],
      [301, "Passa pelo mercado?", "Vous passez par le marché ?", "Pelo est la contraction de por et de o."],
      [302, "Quanto pago até lá?", "Combien dois-je payer jusque-là ?", "Até lá marque la fin du trajet.", ["Quanto é que pago até lá?"]],
      [303, "Somos três.", "Nous sommes trois.", "Somos correspond à nós, même quand ce pronom est absent.", ["Nós somos três."]],
      [304, "Vou sair na próxima paragem.", "Je vais descendre au prochain arrêt.", "Próxima vient avant paragem et s’accorde avec ce nom.", ["Vou descer na próxima paragem."]],
    ],
  },
  {
    id: 61, level: "A1", g: 1,
    title: "Retrouver un ami",
    note: "Indique un point de rencontre facile à reconnaître. Imagine que ton ami ne voit pas encore le bâtiment.",
    entries: [
      [305, "Estou à porta do banco.", "Je suis à l’entrée de la banque.", "À porta de signifie « à l’entrée de ». Do réunit de et o.", ["Estou à entrada do banco."]],
      [306, "Vês a ponte?", "Tu vois le pont ?", "Vês vient de ver. Ponte est féminin en portugais.", ["Tu vês a ponte?"]],
      [307, "A loja fica ao lado.", "La boutique est à côté.", "Ao lado peut s’employer seul quand le repère est déjà connu.", ["A loja é mesmo ao lado."]],
      [308, "Estou de camisa branca.", "Je porte une chemise blanche.", "Estar de peut décrire les vêtements que l’on porte.", ["Estou a usar uma camisa branca."]],
      [309, "Já te vejo!", "Maintenant, je te vois !", "Já indique que la situation vient de changer. Te désigne ton ami."],
    ],
  },
  {
    id: 62, level: "A1", g: 1,
    title: "À la pension",
    note: "Demande une chambre pour une nuit. Vérifie le prix et les services.",
    entries: [
      [310, "Tem um quarto livre?", "Avez-vous une chambre libre ?", "Livre indique ici que la chambre est disponible.", ["Há um quarto livre?"]],
      [311, "É para uma noite.", "C’est pour une nuit.", "Uma s’accorde avec noite, un nom féminin."],
      [312, "Quanto custa por noite?", "Combien ça coûte par nuit ?", "Por indique ici le prix pour chaque nuit.", ["Qual é o preço por noite?"]],
      [313, "Há água quente?", "Il y a de l’eau chaude ?", "Há sert à demander si quelque chose existe."],
      [314, "Aqui está a chave.", "Voici la clé.", "Aqui está sert à présenter ou à remettre un objet."],
    ],
  },
  {
    id: 63, level: "A1", g: 1,
    title: "Commander au restaurant",
    note: "Commande un plat et une boisson. Indique aussi ce que tu ne veux pas.",
    entries: [
      [315, "O que há hoje?", "Qu’est-ce qu’il y a aujourd’hui ?", "O que demande une chose et há signifie « il y a ».", ["O que é que há hoje?"]],
      [316, "Quero peixe com arroz.", "Je veux du poisson avec du riz.", "Com relie le plat principal à son accompagnement.", ["Eu quero peixe com arroz."]],
      [317, "Sem gindungo, por favor.", "Sans piment, s’il vous plaît.", "En Angola, gindungo désigne un piment ou une préparation pimentée.", ["Sem picante, por favor."]],
      [318, "Uma garrafa de água, por favor.", "Une bouteille d’eau, s’il vous plaît.", "Garrafa est féminin. De introduit la boisson."],
      [319, "Posso pagar agora?", "Je peux payer maintenant ?", "Posso sert à demander la permission et précède pagar."],
    ],
  },
  {
    id: 64, level: "A1", g: 1,
    title: "Une sortie à la plage",
    note: "Prépare une sortie à la plage. Dis ce que tu emportes et décris le temps.",
    entries: [
      [320, "Hoje está calor.", "Il fait chaud aujourd’hui.", "Pour parler du temps, on peut dire está calor sans sujet exprimé.", ["Está calor hoje."]],
      [321, "Levo uma toalha.", "J’emporte une serviette.", "Levo vient de levar, emporter quelque chose avec soi.", ["Eu levo uma toalha."]],
      [322, "Tens água?", "Tu as de l’eau ?", "Tens correspond à tu. Tem correspond à ele ou ela.", ["Tu tens água?"]],
      [323, "A praia está cheia.", "La plage est pleine de monde.", "Cheia au féminin s’accorde avec praia."],
      [324, "Voltamos às quatro.", "Nous rentrons à quatre heures.", "La terminaison de voltamos indique que le groupe inclut celui qui parle.", ["Nós voltamos às quatro."]],
    ],
  },
  {
    id: 65, level: "A1", g: 1,
    title: "Un objet perdu",
    note: "Décris un objet perdu en donnant sa couleur et le dernier endroit où tu l’as vu.",
    entries: [
      [325, "Perdi o meu saco.", "J’ai perdu mon sac.", "Perdi indique une action passée et terminée.", ["Eu perdi o meu saco."]],
      [326, "É preto e pequeno.", "Il est noir et petit.", "Les deux adjectifs prennent la forme masculine pour décrire saco."],
      [327, "Tem o meu nome.", "Il porte mon nom.", "Tem a ici pour sujet le sac, et non la personne qui parle."],
      [328, "Está no carro?", "Il est dans la voiture ?", "No indique ici l’intérieur du carro.", ["Está dentro do carro?"]],
      [329, "Já encontrei o saco.", "J’ai retrouvé le sac.", "Já souligne que la recherche a abouti.", ["Encontrei o saco."]],
    ],
  },
  {
    id: 66, level: "A1", g: 2,
    title: "Je m’inscris au cours",
    note: "Au secrétariat, indique ton nom et demande le formulaire d’inscription.",
    entries: [
      [330, "Quero estudar português.", "Je veux étudier le portugais.", "Après quero, on utilise estudar à l’infinitif.", ["Eu quero estudar português."]],
      [331, "O meu apelido é Silva.", "Mon nom de famille est Silva.", "Dans ce formulaire, apelido désigne le nom de famille.", ["O meu sobrenome é Silva."]],
      [332, "Tenho o meu bilhete de identidade.", "J’ai ma carte d’identité.", "En Angola, on entend aussi les initiales BI pour bilhete de identidade.", ["Tenho o meu BI."]],
      [333, "Onde assino?", "Où est-ce que je signe ?", "Assino est la forme de assinar avec eu.", ["Onde é que assino?"]],
      [334, "Preciso de um formulário.", "J’ai besoin d’un formulaire.", "Precisar de exprime un besoin. Garde la préposition de.", ["Eu preciso de um formulário."]],
    ],
  },
  {
    id: 67, level: "A1", g: 2,
    title: "Mon emploi du temps",
    note: "Lis une semaine de cours à voix haute. Remplace les jours par ceux de ton emploi du temps.",
    entries: [
      [335, "Hoje é segunda-feira.", "Aujourd’hui, c’est lundi.", "Le nom du jour s’écrit en minuscules avec un trait d’union."],
      [336, "Tenho aula de manhã.", "J’ai cours le matin.", "De manhã désigne le matin. Demain se dit amanhã.", ["De manhã tenho aula."]],
      [337, "A aula começa às dez.", "Le cours commence à dix heures.", "Começa est au singulier parce que aula est singulier.", ["Às dez começa a aula."]],
      [338, "Na quarta-feira não há aulas.", "Le mercredi, il n’y a pas cours.", "Não há est la forme négative de há.", ["Não há aulas na quarta-feira."]],
      [339, "Estudo à noite.", "J’étudie le soir.", "À noite peut désigner le soir ou la nuit selon le contexte.", ["Eu estudo à noite."]],
    ],
  },
  {
    id: 68, level: "A1", g: 2,
    title: "Dans la salle de cours",
    note: "Écoute les consignes d’une enseignante qui parle à toute la classe. Mime chaque action.",
    entries: [
      [340, "Abram os livros.", "Ouvrez les livres.", "Abram s’adresse ici à plusieurs élèves."],
      [341, "Leiam a frase.", "Lisez la phrase.", "Leiam est une consigne au pluriel du verbe ler."],
      [342, "Escrevam a data.", "Écrivez la date.", "Escrevam vient de escrever. Data peut désigner le jour inscrit sur la page."],
      [343, "Ouçam com atenção.", "Écoutez attentivement.", "Ouçam est une forme de ouvir. Com atenção signifie « avec attention ».", ["Escutem com atenção."]],
      [344, "Fechem os cadernos.", "Fermez les cahiers.", "Fechem vient de fechar, le contraire de abrir."],
    ],
  },
  {
    id: 69, level: "A1", g: 2,
    title: "Un peu de matériel",
    note: "Demande du matériel à la personne assise à côté de toi et remercie-la.",
    entries: [
      [345, "Tens uma caneta?", "Tu as un stylo ?", "Uma convient à caneta, qui est féminin.", ["Tu tens uma caneta?"]],
      [346, "Posso usar o teu lápis?", "Je peux utiliser ton crayon ?", "Teu s’accorde avec lápis et non avec la personne qui le possède.", ["Posso utilizar o teu lápis?"]],
      [347, "Não tenho papel.", "Je n’ai pas de papier.", "Não se place devant tenho. On peut omettre l’article devant papel.", ["Eu não tenho papel."]],
      [348, "Aqui tens a régua.", "Voici la règle.", "Aqui tens permet de tendre un objet à une personne que l’on tutoie."],
      [349, "A borracha é tua?", "La gomme est à toi ?", "Tua au féminin reprend borracha.", ["Esta borracha é tua?"]],
    ],
  },
  {
    id: 70, level: "A1", g: 2,
    title: "J’apprends un mot",
    note: "Pose une question sur un mot que tu entends pour la première fois. Répète ensuite la réponse lentement.",
    entries: [
      [350, "Como se diz isto?", "Comment dit-on ceci ?", "Isto sert à désigner quelque chose près de toi sans le nommer.", ["Como é que se diz isto?"]],
      [351, "Que letra é esta?", "Quelle est cette lettre ?", "Esta est féminin parce que letra l’est aussi.", ["Esta letra é qual?"]],
      [352, "É com dois esses.", "Ça s’écrit avec deux s.", "Le nom de la lettre s est esse. Au pluriel, on écrit esses."],
      [353, "Pode falar devagar?", "Pouvez-vous parler lentement ?", "Devagar indique la manière de parler.", ["Pode falar lentamente?"]],
      [354, "Agora percebo.", "Maintenant, je comprends.", "Percebo peut signifier « je comprends » dans une conversation.", ["Agora entendo."]],
    ],
  },
  {
    id: 71, level: "A1", g: 2,
    title: "À la bibliothèque",
    note: "Cherche un livre, demande une place et renseigne-toi sur l’heure de fermeture.",
    entries: [
      [355, "Procuro um dicionário.", "Je cherche un dictionnaire.", "Procurar prend directement le nom de l’objet recherché.", ["Estou à procura de um dicionário."]],
      [356, "Os livros estão ali.", "Les livres sont là-bas.", "Avec os livros, on emploie estão au pluriel."],
      [357, "Este lugar está livre?", "Cette place est libre ?", "Este accompagne le nom masculin lugar.", ["Este lugar está disponível?"]],
      [358, "Posso levar este livro?", "Je peux emporter ce livre ?", "Levar signifie ici emporter le livre avec soi."],
      [359, "A biblioteca fecha às seis.", "La bibliothèque ferme à six heures.", "Fecha correspond à a biblioteca. Às seis indique l’heure."],
    ],
  },
  {
    id: 72, level: "A1", g: 2,
    title: "Sur le campus de Luanda",
    note: "Oriente une nouvelle étudiante sur le campus. Utilise les bâtiments comme points de repère.",
    entries: [
      [360, "Onde fica a secretaria?", "Où est le secrétariat ?", "Secretaria sans accent désigne le service. Secretária peut désigner une secrétaire.", ["Onde é a secretaria?"]],
      [361, "É no primeiro andar.", "C’est au premier étage.", "Primeiro indique un rang. Il accompagne andar au masculin.", ["Fica no primeiro andar."]],
      [362, "A cantina fica em frente.", "La cantine est en face.", "Ici, em frente situe un bâtiment par rapport à un autre.", ["A cantina é em frente."]],
      [363, "A sala fica à esquerda.", "La salle est à gauche.", "À esquerda donne une indication de position.", ["A sala é à esquerda."]],
      [364, "O jardim fica atrás da escola.", "Le jardin est derrière l’école.", "Atrás de devient atrás da devant a escola.", ["O jardim está atrás da escola."]],
    ],
  },
  {
    id: 73, level: "A1", g: 2,
    title: "Étudier à deux",
    note: "Propose une séance de travail. Répartissez la lecture et l’écriture entre vous.",
    entries: [
      [365, "Estudamos juntos?", "On étudie ensemble ?", "Juntos désigne ici deux garçons ou un groupe mixte.", ["Vamos estudar juntos?"]],
      [366, "Eu leio o texto.", "Je lis le texte.", "Leio est la forme de ler avec eu.", ["Leio o texto."]],
      [367, "Tu escreves as respostas.", "Tu écris les réponses.", "La terminaison de escreves indique tu.", ["Escreves as respostas."]],
      [368, "Qual é a primeira pergunta?", "Quelle est la première question ?", "Primeira s’accorde au féminin avec pergunta."],
      [369, "Vamos corrigir o exercício.", "Nous allons corriger l’exercice.", "Vamos suivi de corrigir indique une action prévue.", ["Nós vamos corrigir o exercício."]],
    ],
  },
  {
    id: 74, level: "A1", g: 2,
    title: "Avant le contrôle",
    note: "Demande la date du contrôle. Puis explique à ton camarade ce que tu dois encore faire.",
    entries: [
      [370, "A prova é amanhã.", "Le contrôle est demain.", "Prova désigne ici une évaluation scolaire.", ["O teste é amanhã."]],
      [371, "Tenho de estudar.", "Je dois étudier.", "Ter de suivi d’un verbe indique une obligation.", ["Tenho que estudar."]],
      [372, "Faltam duas páginas.", "Il reste deux pages.", "Faltam est au pluriel parce que duas páginas est le sujet.", ["Restam duas páginas."]],
      [373, "Já sei a resposta.", "Je connais déjà la réponse.", "Saber s’emploie ici pour une information que l’on connaît.", ["Já conheço a resposta."]],
      [374, "Estou pronto para a prova.", "Je suis prêt pour le contrôle.", "Un garçon dit pronto. Une fille dit pronta.", ["Estou pronto para o teste."]],
    ],
  },
  {
    id: 75, level: "A1", g: 3,
    title: "Je parle de mon métier",
    note: "Présente ton métier et ton lieu de travail. Remplace les professions par celles de tes proches.",
    entries: [
      [375, "Sou estudante.", "Je suis étudiant.", "Estudante garde la même forme pour une femme et pour un homme.", ["Eu sou estudante."]],
      [376, "Trabalho numa loja.", "Je travaille dans une boutique.", "Numa réunit em et uma.", ["Eu trabalho numa loja."]],
      [377, "A Ana é médica.", "Ana est médecin.", "Médica est la forme féminine de médico.", ["Ana é médica."]],
      [378, "O Paulo é motorista.", "Paulo est chauffeur.", "Motorista peut désigner un homme malgré le a final.", ["Paulo é motorista."]],
      [379, "Onde trabalhas?", "Où travailles-tu ?", "Trabalhas s’emploie avec tu. Onde demande le lieu.", ["Onde é que trabalhas?"]],
    ],
  },
  {
    id: 76, level: "A1", g: 3,
    title: "Bienvenue dans l’équipe",
    note: "Accueille une nouvelle collègue et présente-lui deux personnes de ton équipe.",
    entries: [
      [380, "Bem-vinda à equipa!", "Bienvenue dans l’équipe !", "Bienvenue à une femme se dit bem-vinda. À un homme, on dit bem-vindo."],
      [381, "Este é o João.", "Voici João.", "Este sert à présenter un homme qui est près de toi.", ["Este é João."]],
      [382, "Ela é a nossa chefe.", "C’est notre responsable.", "Nossa est féminin parce que la responsable présentée est une femme.", ["Ela é nossa chefe."]],
      [383, "Somos cinco aqui.", "Nous sommes cinq ici.", "Cinco donne la taille du groupe. Aqui précise le lieu.", ["Aqui somos cinco."]],
      [384, "Esta é a tua mesa.", "Voici ton bureau.", "Mesa désigne ici le meuble sur lequel tu travailles.", ["Esta é a tua secretária."]],
    ],
  },
  {
    id: 77, level: "A1", g: 3,
    title: "Mes horaires de travail",
    note: "Explique une journée de travail. Utilise ensuite tes propres heures d’arrivée et de départ.",
    entries: [
      [385, "Entro às sete.", "Je commence à sept heures.", "Entrar peut indiquer le début du travail.", ["Começo às sete."]],
      [386, "Saio às três.", "Je termine à trois heures.", "Sair indique ici le moment de quitter le travail.", ["Termino às três."]],
      [387, "Hoje trabalho em casa.", "Aujourd’hui, je travaille chez moi.", "Em casa signifie « chez soi » sans article.", ["Trabalho em casa hoje."]],
      [388, "A pausa é ao meio-dia.", "La pause est à midi.", "Pour midi, on dit ao meio-dia et non às meio-dia.", ["O intervalo é ao meio-dia."]],
      [389, "Não trabalho ao domingo.", "Je ne travaille pas le dimanche.", "Ao domingo indique une habitude qui revient le dimanche.", ["Não trabalho aos domingos."]],
    ],
  },
  {
    id: 78, level: "A1", g: 3,
    title: "À l’accueil",
    note: "Imagine ton arrivée dans une entreprise. Indique qui tu cherches et accepte de patienter.",
    entries: [
      [390, "Tenho uma reunião.", "J’ai une réunion.", "Reunião est féminin. On emploie donc uma.", ["Eu tenho uma reunião."]],
      [391, "Procuro a senhora Maria.", "Je cherche Madame Maria.", "Senhora est un titre de politesse devant le prénom.", ["Estou à procura da senhora Maria."]],
      [392, "Qual é o seu nome?", "Quel est votre nom ?", "Seu accompagne nome dans cette question polie.", ["Como se chama?"]],
      [393, "Pode esperar aqui.", "Vous pouvez attendre ici.", "Dans cette affirmation, pode donne la permission d’attendre."],
      [394, "Sente-se, por favor.", "Asseyez-vous, s’il vous plaît.", "Se est attaché à sente par un trait d’union dans cette consigne.", ["Por favor, sente-se."]],
    ],
  },
  {
    id: 79, level: "A1", g: 3,
    title: "Au bureau",
    note: "Identifie le matériel du bureau et dis ce qu’il manque pour travailler.",
    entries: [
      [395, "O computador está ligado.", "L’ordinateur est allumé.", "Ligado décrit ici un appareil en marche."],
      [396, "O rato não funciona.", "La souris ne fonctionne pas.", "Devant un ordinateur, rato signifie « souris ».", ["O rato não está a funcionar."]],
      [397, "A impressora está sem papel.", "Il n’y a plus de papier dans l’imprimante.", "Estar sem indique que quelque chose manque.", ["A impressora não tem papel."]],
      [398, "Preciso de um cabo.", "J’ai besoin d’un câble.", "Cabo est masculin. Um indique un seul câble.", ["Eu preciso de um cabo."]],
      [399, "O telefone está na mesa.", "Le téléphone est sur le bureau.", "Na mesa situe le téléphone sur le meuble.", ["O telefone está em cima da mesa."]],
    ],
  },
  {
    id: 80, level: "A1", g: 3,
    title: "Une demande simple",
    note: "Demande une petite faveur à un collègue. Écoute sa réponse et indique si tu peux attendre.",
    entries: [
      [400, "Podes ajudar-me?", "Tu peux m’aider ?", "Podes correspond à tu. Pode est plus formel dans une demande.", ["Podes dar-me uma ajuda?"]],
      [401, "Preciso de ajuda.", "J’ai besoin d’aide.", "Ajuda est un nom dans cette phrase. Il suit de.", ["Eu preciso de ajuda."]],
      [402, "Um minuto, por favor.", "Une minute, s’il vous plaît.", "Minuto est masculin. On dit um minuto."],
      [403, "Agora não posso.", "Je ne peux pas maintenant.", "Não précède posso, même si agora passe en tête.", ["Não posso agora."]],
      [404, "Posso esperar.", "Je peux attendre.", "Après posso, on garde la forme esperar.", ["Eu posso esperar."]],
    ],
  },
  {
    id: 81, level: "A1", g: 3,
    title: "Envoyer un message",
    note: "Prépare un court message pour un collègue. Précise le destinataire et vérifie la réception.",
    entries: [
      [405, "Qual é o teu e-mail?", "Quelle est ton adresse e-mail ?", "Teu marque le tutoiement. E-mail est masculin en portugais.", ["Qual é o teu endereço de e-mail?"]],
      [406, "Envio a mensagem agora.", "J’envoie le message maintenant.", "Mensagem est féminin en portugais, contrairement au français.", ["Agora envio a mensagem."]],
      [407, "O ficheiro é pequeno.", "Le fichier est petit.", "Ficheiro désigne ici un document numérique."],
      [408, "Recebeste a mensagem?", "Tu as reçu le message ?", "La fin de recebeste indique une action passée avec tu.", ["Tu recebeste a mensagem?"]],
      [409, "Já respondi.", "J’ai déjà répondu.", "Respondi vient de responder et indique une réponse déjà donnée.", ["Eu já respondi."]],
    ],
  },
  {
    id: 82, level: "A1", g: 3,
    title: "Préparer la salle",
    note: "Prépare une petite réunion. Compte les sièges et vérifie que tout est prêt.",
    entries: [
      [410, "A reunião é aqui.", "La réunion a lieu ici.", "Ser sert aussi à indiquer le lieu d’un événement.", ["A reunião tem lugar aqui."]],
      [411, "Temos quatro cadeiras.", "Nous avons quatre chaises.", "Temos est la forme de ter avec nós.", ["Nós temos quatro cadeiras."]],
      [412, "Falta uma cadeira.", "Il manque une chaise.", "Falta reste au singulier car il manque une seule chaise."],
      [413, "A água está ali.", "L’eau est là-bas.", "Água commence par une voyelle mais conserve l’article a."],
      [414, "Está tudo pronto.", "Tout est prêt.", "Avec tudo, l’adjectif prend ici la forme pronto.", ["Tudo está pronto."]],
    ],
  },
  {
    id: 83, level: "A1", g: 3,
    title: "À la fin de la journée",
    note: "Dis ce que tu as terminé et prends congé de tes collègues. Rejoue la scène à deux.",
    entries: [
      [415, "Terminei o trabalho.", "J’ai terminé le travail.", "Terminei indique une action achevée. Le verbe est terminar.", ["Acabei o trabalho."]],
      [416, "O relatório está pronto.", "Le rapport est prêt.", "Pronto s’accorde avec relatório au masculin."],
      [417, "Vou para casa.", "Je rentre chez moi.", "Pour dire que l’on rentre chez soi, on emploie para casa sans article.", ["Vou voltar para casa."]],
      [418, "Até segunda-feira!", "À lundi !", "Até devant un jour sert à prendre congé jusqu’à ce jour.", ["Até segunda!"]],
      [419, "Bom fim de semana!", "Bon week-end !", "Bom s’accorde avec fim, le premier nom du groupe fim de semana."],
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
