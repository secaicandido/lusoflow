// Original fictional reading documents; examples are not live announcements or news.
// [related lesson, title, genre, Portuguese text, French translation,
// two questions: [question, [correct, distractor, distractor], evidence in French],
// cloze [prompt, acceptable written forms], writing [instruction, advisory word range,
// three self-check criteria, one possible Portuguese model]]
const literacyRows = [
[37,"Un petit message","Message","Olá, Ana! Sou o Paulo. Estou em casa. Até amanhã!","Salut, Ana ! Je suis Paulo. Je suis à la maison. À demain !",
[["Qui écrit ?",["Paulo","Ana","Le professeur"],"« Sou o Paulo » indique qui écrit."],["Où est Paulo ?",["À la maison","Au marché","À l’école"],"« Estou em casa » indique le lieu."]],
["Complète avec le mot du texte : Até ___!",["amanhã"]],
["Écris un petit message à un ami : salue-le, présente-toi et prends congé.",[4,15],["J’ai salué mon ami.","J’ai indiqué mon prénom ou un prénom inventé.","J’ai pris congé."],"Olá, Bia! Sou o João. Até amanhã!"]],
[47,"Une pancarte de taxi","Pancarte","Táxi para Viana. Duas vagas. Saída às oito. Obrigado.","Taxi pour Viana. Deux places libres. Départ à huit heures. Merci.",
[["Quelle est la destination ?",["Viana","Lobito","Huambo"],"« para Viana » indique la destination."],["Combien de places ?",["Deux","Une","Trois"],"« Duas vagas » indique deux places."]],
["Complète : ___ às oito. (départ)",["saída"]],
["Écris une petite pancarte pour un taxi : destination, une place et heure.",[4,15],["J’ai indiqué une destination.","J’ai indiqué une place.","J’ai indiqué l’heure."],"Táxi para o centro. Uma vaga. Saída às nove."]],
[51,"Dans la salle de cours","Note","A aula é hoje. A aula é na sala três. O livro está na mesa. Bom estudo!","Le cours a lieu aujourd’hui. C’est la salle trois. Le livre est sur la table. Bonne étude !",
[["Quand a lieu le cours ?",["Aujourd’hui","Demain","Samedi"],"« hoje » signifie aujourd’hui."],["Où est le livre ?",["Sur la table","Dans le sac","À la maison"],"« na mesa » indique la table."]],
["Complète : O livro está na ___.",["mesa"]],
["Écris une petite note de classe : indique le jour, la salle et un objet.",[5,18],["J’ai indiqué le jour.","J’ai indiqué la salle.","J’ai nommé un objet."],"A aula é amanhã. Sala dois. O caderno está na mesa."]],
[48,"Heure de rendez-vous","Message","Bom dia! Reunião amanhã, às nove. Local: escritório. Até logo!","Bonjour ! Réunion demain, à neuf heures. Lieu : bureau. À tout à l’heure !",
[["Quand est la réunion ?",["Demain","Aujourd’hui","Hier"],"« amanhã » indique demain."],["À quelle heure ?",["Neuf heures","Huit heures","Dix heures"],"« às nove » indique l’heure."]],
["Complète : Reunião amanhã, ___ nove.",["às"]],
["Écris une note de rendez-vous : salue, indique une heure et un lieu.",[4,15],["J’ai commencé par une salutation.","J’ai indiqué l’heure.","J’ai indiqué le lieu."],"Bom dia! Reunião às dez. Local: escritório."]],
[2,"La liste de Sofia","Liste et message","Sofia vai ao mercado do bairro. Na lista tem pão, duas mangas e um quilo de arroz. Ela não precisa de peixe. Depois das compras, vai visitar a irmã.","Sofia va au marché du quartier. Sur sa liste, il y a du pain, deux mangues et un kilo de riz. Elle n’a pas besoin de poisson. Après les courses, elle va rendre visite à sa sœur.",
[["Que ne doit-elle pas acheter ?",["Du poisson","Du riz","Du pain"],"« não precisa de peixe » exclut le poisson."],["Que fait-elle ensuite ?",["Elle rend visite à sa sœur","Elle travaille au marché","Elle prend son petit déjeuner"],"« depois das compras » indique la suite."]],
["Écris le nombre en portugais : ___ mangas.",["duas"]],
["Écris un message à un proche avec trois produits à acheter et une activité après les courses.",[12,30],["J’ai cité trois produits.","J’ai indiqué une quantité.","J’ai indiqué une activité suivante."],"Olá! Compra pão, três mangas e arroz, por favor. Depois das compras, vamos visitar a avó."]],
[59,"Le billet de voyage","Note de voyage","Bilhete de viagem: Luanda – Benguela. Partida às sete da manhã. O passageiro deve chegar à estação meia hora antes. A bagagem pequena vai com o passageiro. Guarde o bilhete até ao fim da viagem.","Billet : Luanda – Benguela. Départ à sept heures du matin. Le passager doit arriver à la gare une demi-heure avant. Le petit bagage reste avec le passager. Conservez le billet jusqu’à la fin du voyage.",
[["Quand faut-il arriver ?",["À six heures et demie","À sept heures","À huit heures"],"Une demi-heure avant sept heures : six heures et demie."],["Que faut-il conserver ?",["Le billet","La valise d’un autre passager","Le plan de Benguela"],"« Guarde o bilhete » donne cette consigne."]],
["Complète : O passageiro deve chegar ___ estação.",["à"]],
["Écris à un ami pour lui indiquer ta destination, ton heure de départ et ton heure d’arrivée à la gare.",[15,35],["J’ai indiqué une destination.","J’ai indiqué l’heure du départ.","J’ai donné l’heure d’arrivée à la gare."],"Olá, Luís! Vou para Benguela. O autocarro sai às sete e vou chegar à estação às seis e meia."]],
[71,"La bibliothèque","Affiche","A biblioteca da escola está aberta de segunda a sexta, das oito às quinze horas. Os alunos podem ler na sala ou levar um livro para casa durante uma semana. Para levar um livro emprestado, mostrem o cartão de estudante.","La bibliothèque de l’école est ouverte du lundi au vendredi, de huit à quinze heures. Les élèves peuvent lire dans la salle ou emporter un livre chez eux pendant une semaine. Pour emprunter un livre, montrez votre carte d’étudiant.",
[["Quel jour est-elle fermée selon l’affiche ?",["Dimanche","Mardi","Jeudi"],"L’ouverture annoncée couvre lundi à vendredi."],["Que montrer pour prendre un livre ?",["La carte d’étudiant","Un billet de bus","Une facture"],"La dernière phrase demande la carte d’étudiant."]],
["Complète : durante ___ semana.",["uma"]],
["Écris un message à un camarade : propose d’aller à la bibliothèque, indique un jour et l’objet à apporter.",[15,35],["J’ai proposé une visite.","J’ai indiqué un jour ou une heure.","J’ai rappelé d’apporter la carte."],"Olá, vamos à biblioteca na terça-feira às dez? Leva o cartão de estudante. Quero consultar um livro contigo."]],
[78,"Une visite au bureau","Message professionnel","Bom dia, senhora Isabel. O senhor Mateus está à sua espera no primeiro andar. A reunião começa às dez horas, na sala cinco. Se chegar antes, pode esperar na recepção. Obrigado pela visita.","Bonjour, madame Isabel. Monsieur Mateus vous attend au premier étage. La réunion commence à dix heures, salle cinq. Si vous arrivez avant, vous pouvez attendre à la réception. Merci de votre visite.",
[["À quel étage est Mateus ?",["Premier","Deuxième","Rez-de-chaussée"],"« no primeiro andar » indique le premier étage."],["Où attendre si on arrive tôt ?",["À la réception","Dans le taxi","Au marché"],"« pode esperar na recepção » donne le lieu d’attente."]],
["Complète : na ___ cinco. (salle)",["sala"]],
["Écris une courte note professionnelle à un visiteur : salutation, heure et salle de réunion, formule de politesse.",[15,40],["J’ai utilisé une salutation polie.","J’ai indiqué l’heure et la salle.","J’ai terminé poliment."],"Bom dia, senhora Ana. A reunião começa às onze, na sala dois. Pode esperar na recepção. Obrigado pela visita."]],
[86,"La recette de la muamba","Recette familiale","No domingo, a família da Joana vai preparar muamba. Primeiro, ela tempera o frango e corta a cebola. Depois, o irmão vai buscar os quiabos e o óleo de palma. Como a mãe prefere um prato menos picante, a família coloca pouco gindungo. Quando o almoço estiver pronto, todos vão comer juntos no quintal.","Dimanche, la famille de Joana va préparer la muamba. D’abord, elle assaisonne le poulet et coupe l’oignon. Ensuite, son frère va chercher les gombos et l’huile de palme. Comme la mère préfère un plat moins épicé, la famille met peu de piment. Quand le déjeuner sera prêt, tous vont manger ensemble dans la cour.",
[["Pourquoi peu de gindungo ?",["La mère préfère moins épicé","Il n’y a plus d’huile","Le frère n’aime pas le poulet"],"« menos picante » explique la quantité de piment."],["Qui va chercher les gombos ?",["Le frère","La mère","Joana"],"« o irmão vai buscar » indique la personne."]],
["Complète : A família coloca ___ gindungo. (peu de)",["pouco"]],
["Raconte comment tu prépares un plat simple : ingrédients, deux étapes dans l’ordre et une préférence.",[30,60],["J’ai cité des ingrédients.","J’ai utilisé des mots d’ordre comme primeiro et depois.","J’ai expliqué une préférence."],"Primeiro, lavo o arroz e corto a cebola. Depois, preparo o frango com um pouco de óleo. Prefiro usar pouco sal. Quando o arroz estiver pronto, sirvo tudo com legumes."]],
[97,"Un trajet modifié","Avis de voyage fictif","Aviso aos passageiros: devido a uma avaria, o autocarro que devia sair de Lobito às catorze horas vai partir às quinze e meia. Os bilhetes continuam válidos. Quem não puder esperar deve dirigir-se ao balcão para pedir informações sobre a troca de bilhete. A empresa pede desculpa pelo atraso e agradece a compreensão.","Avis aux passagers : à cause d’une panne, le bus qui devait partir de Lobito à quatorze heures partira à quinze heures trente. Les billets restent valides. Les personnes qui ne peuvent pas attendre doivent se rendre au guichet pour obtenir des renseignements sur l’échange du billet. L’entreprise présente ses excuses pour le retard et remercie de la compréhension.",
[["Combien dure le retard ?",["Une heure et demie","Trente minutes","Deux heures"],"De 14 h à 15 h 30, il s’écoule 90 minutes."],["Que faire si on ne peut pas attendre ?",["Se renseigner au guichet sur un échange","Jeter le billet","Monter sans billet"],"Le guichet donne des renseignements sur l’échange."]],
["Complète : Os bilhetes continuam ___.",["válidos"]],
["Écris à une personne qui t’attend : explique le retard, donne la nouvelle heure et propose une solution.",[30,60],["J’ai expliqué la raison du retard.","J’ai donné la nouvelle heure.","J’ai proposé une solution ou un avertissement."],"Olá, o autocarro avariou e só sai às quinze e meia. Vou chegar mais tarde do que pensava. Não precisas de esperar na estação. Ligo-te quando estiver perto do destino."]],
[110,"Organiser un exposé","Courriel informel","Olá, colegas! Para o trabalho de grupo de sexta-feira, proponho que cada pessoa prepare dois diapositivos. A Sara vai procurar exemplos, o Rui fica responsável pelas imagens e eu escrevo a conclusão. Podemos reunir na biblioteca amanhã às doze. Se alguém não conseguir ir, envie as suas notas antes da reunião. Assim teremos tempo para organizar tudo.","Salut, camarades ! Pour le travail de groupe de vendredi, je propose que chacun prépare deux diapositives. Sara va chercher des exemples, Rui s’occupe des images et j’écris la conclusion. Nous pouvons nous réunir demain à midi à la bibliothèque. Si quelqu’un ne peut pas venir, qu’il envoie ses notes avant la réunion. Ainsi nous aurons le temps de tout organiser.",
[["Qui prépare les images ?",["Rui","Sara","L’auteur"],"« o Rui fica responsável pelas imagens » attribue cette tâche."],["Que faire si on ne peut pas venir ?",["Envoyer ses notes avant la réunion","Ne rien préparer","Changer la date sans consulter"],"L’auteur demande l’envoi des notes avant la réunion."]],
["Complète : antes ___ reunião. (de + a)",["da"]],
["Réponds au groupe : confirme une tâche, explique si tu peux venir et propose un moyen de partager tes notes.",[30,65],["J’ai confirmé ma tâche.","J’ai dit si je suis disponible.","J’ai proposé un moyen de partager les notes."],"Olá, colegas! Posso procurar alguns exemplos sobre o tema. Amanhã não consigo ir à biblioteca às doze, porque tenho outra aula. Envio as minhas notas por mensagem antes da reunião."]],
[120,"Un retard au travail","Courriel professionnel","Bom dia, senhora directora. Informo que estou a caminho do escritório, mas o trânsito está parado devido a obras na estrada. Prevejo chegar cerca de meia hora mais tarde. Já enviei o relatório ao meu colega, para que a reunião possa começar sem mim. Peço desculpa pelo transtorno e aviso assim que chegar.","Bonjour, madame la directrice. Je vous informe que je suis en route pour le bureau, mais la circulation est à l’arrêt à cause de travaux sur la route. Je prévois d’arriver avec environ une demi-heure de retard. J’ai déjà envoyé le rapport à mon collègue, afin que la réunion puisse commencer sans moi. Je m’excuse pour le dérangement et préviendrai dès mon arrivée.",
[["Pourquoi le retard ?",["Des travaux sur la route","Une maladie","Une réunion à domicile"],"« devido a obras na estrada » indique la raison."],["Quelle mesure a déjà été prise ?",["Le rapport a été envoyé au collègue","La réunion a été annulée","Le rapport a été jeté"],"« Já enviei o relatório » indique une action terminée."]],
["Complète : Peço desculpa ___ transtorno. (por + o)",["pelo"]],
["Écris un courriel de retard à ton responsable : raison, prévision d’arrivée et mesure pour limiter l’impact.",[30,65],["J’ai employé une salutation professionnelle.","J’ai expliqué le retard et l’heure estimée.","J’ai proposé une mesure concrète et une formule de politesse."],"Bom dia, senhor responsável. O transporte está atrasado e prevejo chegar às nove e meia. Já enviei o documento à equipa para que possa continuar o trabalho. Peço desculpa pelo atraso."]],
[129,"Uma iniciativa no bairro","Article fictif","Na semana passada, alguns moradores de um bairro de Luanda reuniram-se para discutir o excesso de lixo perto da escola. Em vez de esperar que outra pessoa resolvesse o problema, criaram um grupo de voluntários e combinaram uma limpeza no sábado. Nem todos puderam participar, mas alguns ofereceram sacos e luvas. A escola propôs depois colocar cartazes sobre a separação do lixo. O grupo quer repetir a iniciativa mensalmente, embora reconheça que a limpeza não substitui uma recolha regular de resíduos.","La semaine dernière, des habitants d’un quartier de Luanda se sont réunis pour discuter de l’excès de déchets près de l’école. Au lieu d’attendre que quelqu’un d’autre résolve le problème, ils ont créé un groupe de bénévoles et prévu un nettoyage samedi. Tous n’ont pas pu participer, mais certains ont offert des sacs et des gants. L’école a ensuite proposé d’afficher des posters sur le tri. Le groupe veut répéter l’initiative chaque mois, tout en reconnaissant que le nettoyage ne remplace pas une collecte régulière des déchets.",
[["Quel est le but immédiat ?",["Nettoyer les abords de l’école","Fermer l’école","Remplacer définitivement la collecte"],"Le groupe organise une action de nettoyage samedi."],["Quelle limite est reconnue ?",["Le nettoyage ne remplace pas une collecte régulière","Tous les volontaires ont refusé","La séparation des déchets est impossible"],"La dernière phrase pose explicitement cette limite."]],
["Complète : A iniciativa não ___ uma recolha regular.",["substitui"]],
["Écris un court article proposant une initiative pour ton quartier : problème, actions possibles et limite.",[50,90],["J’ai décrit le problème avec précision.","J’ai proposé au moins deux actions concrètes.","J’ai expliqué une limite ou une difficulté."],"No nosso bairro, há lixo acumulado junto à paragem. Proponho organizar uma limpeza com os moradores e colocar avisos junto aos pontos de recolha. Os voluntários podem dividir as tarefas e reunir uma vez por mês. No entanto, a iniciativa não substitui o serviço regular de recolha, pelo que será necessário dialogar com os responsáveis."]],
[141,"Changer d’itinéraire","Récit de voyage","Durante uma viagem a Malanje, o grupo descobriu que a estrada habitual estava interrompida. O motorista apresentou duas alternativas: voltar à cidade e esperar por informações, ou seguir por um percurso mais longo que passava por outra localidade. Embora o segundo caminho acrescentasse quase uma hora, os passageiros preferiram continuar, pois tinham reservado alojamento. Antes de partir, telefonaram à pensão para avisar do atraso. A decisão não eliminou a demora, mas permitiu que chegassem ao destino sem perder a reserva.","Lors d’un voyage à Malanje, le groupe a découvert que la route habituelle était coupée. Le chauffeur a présenté deux options : retourner en ville et attendre des informations, ou suivre un trajet plus long passant par une autre localité. Bien que le second trajet ajoute presque une heure, les passagers ont préféré continuer, car ils avaient réservé un hébergement. Avant de partir, ils ont téléphoné à la pension pour signaler le retard. La décision n’a pas éliminé le retard, mais leur a permis d’arriver sans perdre la réservation.",
[["Pourquoi continuer malgré le détour ?",["Pour ne pas perdre la réservation","Pour visiter un musée","Parce que le trajet était plus court"],"Le texte précise qu’ils avaient réservé un hébergement."],["Quel est le résultat de la décision ?",["Arriver en gardant la réservation","Éliminer tout retard","Annuler le séjour"],"La dernière phrase distingue retard et conservation de la réservation."]],
["Complète : telefonaram à pensão para avisar ___ atraso.",["do"]],
["Raconte un imprévu de voyage inventé : alternatives, décision motivée et résultat.",[55,95],["J’ai raconté l’imprévu au passé.","J’ai présenté deux alternatives et motivé la décision.","J’ai expliqué le résultat."],"Durante uma viagem, o autocarro atrasou-se por causa de uma avaria. Podíamos esperar pelo transporte seguinte ou procurar um táxi colectivo. Escolhemos esperar, porque o bilhete continuava válido e era mais económico. Avisámos a família e chegámos duas horas mais tarde. Embora a viagem tenha sido cansativa, conseguimos evitar uma despesa adicional. A viagem não foi cancelada."]],
[155,"Lire avec esprit critique","Résumé fictif","Um texto apresentado numa aula analisa as vantagens de estudar em grupo. Segundo a autora, explicar uma matéria a outra pessoa permite identificar dúvidas que passam despercebidas durante o estudo individual. Contudo, ela alerta que um grupo sem objectivos claros pode perder tempo em conversas pouco relacionadas com a tarefa. Por isso, recomenda combinar períodos de estudo individual com encontros em que cada participante tenha uma responsabilidade. A autora não afirma que todos os alunos devam seguir o mesmo método; prefere que escolham uma estratégia adequada às suas dificuldades.","Un texte présenté en classe analyse les avantages d’étudier en groupe. Selon l’autrice, expliquer une matière à une autre personne permet d’identifier les doutes qui passent inaperçus lors du travail individuel. Toutefois, elle avertit qu’un groupe sans objectifs clairs peut perdre du temps dans des discussions peu liées à la tâche. Elle recommande donc de combiner des périodes individuelles et des rencontres où chaque participant a une responsabilité. L’autrice n’affirme pas que tous doivent suivre la même méthode ; elle préfère une stratégie adaptée à leurs difficultés.",
[["Quel est le bénéfice décrit ?",["Identifier des doutes en expliquant","Éliminer tout travail individuel","Garantir la réussite"],"L’explication à autrui permet d’identifier ses difficultés."],["Quelle est la recommandation nuancée ?",["Combiner étude individuelle et groupe structuré","Étudier uniquement en groupe","Interdire les rencontres de groupe"],"« combinar períodos de estudo individual com encontros » résume la proposition."]],
["Complète : um grupo sem objectivos ___ pode perder tempo.",["claros"]],
["Résume la thèse et la réserve de l’autrice, puis donne ton avis avec un exemple.",[55,95],["J’ai résumé l’idée principale sans déformer le texte.","J’ai mentionné une limite.","J’ai donné mon avis et un exemple."],"A autora considera útil estudar em grupo, porque explicar a matéria ajuda a descobrir dúvidas. No entanto, um grupo sem objectivos pode perder tempo. Concordo com a combinação de estudo individual e colectivo: quando estudo programação, tento primeiro resolver o problema sozinho e depois comparo as soluções com os colegas. Assim, cada participante contribui para a discussão."]],
[168,"Un diagnostic avant devis","Rapport technique fictif","Recebemos um computador que não inicia correctamente. O cliente informou que o problema apareceu depois de uma falha de energia. Durante a primeira verificação, confirmámos que a tomada e o cabo funcionam. Ainda não foi possível identificar a causa da avaria; por isso, não consideramos adequado substituir componentes sem testes adicionais. Propomos verificar a fonte de alimentação e os restantes elementos antes de apresentar um orçamento. O cliente será informado do resultado e poderá decidir se pretende prosseguir. O objectivo é evitar despesas desnecessárias.","Nous avons reçu un ordinateur qui ne démarre pas correctement. Le client indique que le problème est apparu après une coupure électrique. Lors de la première vérification, nous avons confirmé que la prise et le câble fonctionnent. Nous n’avons pas encore pu identifier la cause ; nous ne jugeons donc pas approprié de remplacer les composants sans tests complémentaires. Nous proposons de vérifier l’alimentation et les autres éléments avant de donner un devis. Le client sera informé du résultat et décidera s’il veut poursuivre. L’objectif est d’éviter des dépenses inutiles.",
[["Quelle est la cause certaine de la panne ?",["Elle n’est pas encore identifiée","Le câble","La prise"],"Le rapport distingue ce qui est confirmé et la cause inconnue."],["Quand le devis sera-t-il présenté ?",["Après les tests supplémentaires","Avant tout test","Seulement après avoir remplacé les composants"],"Le devis suit les vérifications proposées."]],
["Complète : antes de apresentar um ___.",["orçamento"]],
["Rédige une courte réponse professionnelle à un client : état du diagnostic, étape suivante et absence de garantie prématurée.",[55,100],["J’ai distingué les faits établis des hypothèses.","J’ai précisé la prochaine étape.","J’ai gardé un ton professionnel sans promesse prématurée."],"Bom dia. Verificámos que o cabo e a tomada estão em boas condições. A causa da avaria ainda não está confirmada, pelo que precisamos de efectuar testes adicionais. Informaremos o resultado antes de recomendar qualquer substituição e apresentaremos um orçamento para a sua aprovação. O prazo será confirmado após a verificação. Agradecemos a sua compreensão."]],
[179,"Contester une facture avec mesure","Lettre formelle fictive","Exmos. Senhores, venho solicitar a revisão da factura referente ao serviço prestado no mês passado. O montante final é superior ao indicado no orçamento inicialmente aceite. Compreendo que determinados trabalhos adicionais possam justificar uma alteração; contudo, não encontrei no documento qualquer descrição desses serviços nem a respectiva autorização. Assim, agradeço que me enviem a discriminação dos encargos e esclareçam a origem da diferença. Caso se confirme um erro de facturação, solicito a emissão de uma factura corrigida. Pretendo resolver a questão de forma cordial e manter uma boa relação com a vossa empresa. Fico a aguardar uma resposta por escrito.","Madame, Monsieur, je demande la révision de la facture relative au service fourni le mois dernier. Le montant final est supérieur au devis accepté au départ. Je comprends que certains travaux supplémentaires puissent justifier une modification ; toutefois, je n’ai trouvé dans le document ni description de ces services ni autorisation correspondante. Je vous remercie donc de m’envoyer le détail des frais et d’expliquer l’origine de la différence. Si une erreur de facturation est confirmée, je demande une facture corrigée. Je souhaite résoudre la question cordialement et maintenir de bonnes relations avec votre entreprise. J’attends une réponse écrite.",
[["L’auteur affirme-t-il qu’une erreur est certaine ?",["Non, il demande une vérification","Oui, il affirme une fraude","Oui, il refuse toute prestation supplémentaire"],"« Caso se confirme » présente l’erreur comme une éventualité."],["Quelle demande précède une éventuelle correction ?",["Le détail des frais et leur justification","Le remboursement de tous les frais sans examen","La suppression du devis initial"],"Il demande « a discriminação dos encargos » et l’origine de la différence."]],
["Complète : Caso se ___ um erro de facturação. (confirmar, conjuntivo)",["confirme"]],
["Rédige une réclamation formelle fictive : objet, faits, réserve prudente, demande précise et conclusion courtoise.",[80,140],["J’ai exposé des faits sans accusation non prouvée.","J’ai formulé une demande précise et conditionnelle.","J’ai utilisé un registre formel et une conclusion courtoise."],"Exmos. Senhores, venho solicitar esclarecimentos sobre a factura relativa à reparação do meu equipamento. O montante indicado é diferente do orçamento que aceitei. É possível que tenham sido necessários trabalhos adicionais, mas não recebi informação sobre esses encargos. Agradeço que enviem a descrição dos serviços e a respectiva justificação. Caso se verifique uma cobrança indevida, solicito a correcção da factura. Espero que possamos resolver a situação de forma satisfatória para ambas as partes. Fico a aguardar a vossa resposta. Com os melhores cumprimentos."]],
[195,"Un séjour interrompu","Article d’analyse fictif","A interrupção imprevista de um serviço de transporte pode afectar não só os horários dos passageiros, mas também as reservas que fizeram noutros locais. Numa situação fictícia, um grupo que planeava visitar o litoral angolano viu a viagem cancelada devido a uma avaria. A empresa disponibilizou uma alternativa para o dia seguinte, sem garantir a mesma hora de partida. Alguns passageiros aceitaram a remarcação; outros preferiram pedir informações sobre o reembolso, pois tinham compromissos que não podiam adiar. O caso mostra que a solução mais conveniente depende das circunstâncias individuais. Uma comunicação atempada e a apresentação clara das opções ajudam a reduzir a incerteza, ainda que não eliminem todos os prejuízos decorrentes da interrupção.","L’interruption imprévue d’un service de transport peut affecter non seulement les horaires des passagers, mais aussi leurs réservations ailleurs. Dans une situation fictive, un groupe qui projetait de visiter le littoral angolais a vu son voyage annulé à cause d’une panne. L’entreprise a proposé une solution pour le lendemain, sans garantir la même heure. Certains passagers ont accepté le report ; d’autres se sont renseignés sur le remboursement, car ils avaient des engagements impossibles à reporter. Le cas montre que la meilleure solution dépend des circonstances individuelles. Communiquer à temps et présenter clairement les options réduit l’incertitude, sans éliminer toutes les pertes dues à l’interruption.",
[["Pourquoi les choix des passagers divergent-ils ?",["Leurs engagements ne sont pas les mêmes","L’entreprise garantit deux horaires identiques","Tous les passagers refusent le report"],"Certains engagements ne peuvent pas être reportés."],["Que peut faire une bonne communication ?",["Réduire l’incertitude sans tout résoudre","Éliminer tous les préjudices","Garantir le départ initial"],"La dernière phrase reconnaît le bénéfice et sa limite."]],
["Complète : ainda que não ___ todos os prejuízos. (eliminar, conjuntivo)",["eliminem"]],
["Écris une analyse proposant deux réponses à une annulation fictive, en nuançant leurs avantages et limites.",[85,145],["J’ai exposé deux solutions différentes.","J’ai comparé leurs bénéfices et leurs limites.","J’ai formulé une conclusion nuancée."],"Perante a anulação de uma viagem, a empresa pode propor a remarcação ou explicar como solicitar o reembolso. A primeira opção é adequada aos passageiros que dispõem de flexibilidade, mas pode obrigá-los a alterar outras reservas. O reembolso permite procurar uma alternativa, embora não garanta que exista transporte disponível. Por isso, considero essencial comunicar as opções com antecedência e indicar claramente o que cada uma implica. Nenhuma medida elimina todos os inconvenientes, mas uma decisão informada pode reduzir os seus efeitos. Cada passageiro deve avaliar as suas prioridades."]],
[26,"Une enquête à interpréter","Synthèse fictive","Num exercício de metodologia, uma turma comparou os resultados de dois testes realizados antes e depois de uma actividade de revisão. A média do segundo teste foi superior à do primeiro, levando alguns estudantes a considerar que a revisão tinha sido eficaz. No entanto, os testes não continham as mesmas perguntas e a turma não tinha um grupo de comparação. Além disso, alguns participantes tinham estudado por iniciativa própria. O relatório reconhece a melhoria observada, mas distingue essa observação de uma conclusão sobre a sua causa. Uma investigação mais rigorosa deveria controlar as condições de avaliação e recolher informação sobre o estudo dos participantes. Só assim seria possível sustentar uma interpretação mais precisa dos resultados.","Dans un exercice de méthodologie, une classe a comparé deux tests réalisés avant et après une activité de révision. La moyenne du second était supérieure à celle du premier, ce qui a amené certains étudiants à penser que la révision était efficace. Cependant, les questions différaient et il n’y avait pas de groupe de comparaison. De plus, certains participants avaient étudié de leur propre initiative. Le rapport reconnaît l’amélioration observée, mais distingue cette observation d’une conclusion sur sa cause. Une recherche plus rigoureuse devrait contrôler les conditions d’évaluation et recueillir des renseignements sur l’étude des participants. Cela permettrait de soutenir une interprétation plus précise.",
[["Quelle conclusion est justifiée ?",["Une amélioration a été observée, sans causalité établie","La révision est certainement la seule cause","Aucun résultat ne s’est amélioré"],"Le rapport sépare explicitement l’observation de l’explication causale."],["Pourquoi améliorer le protocole ?",["Les questions et conditions n’étaient pas contrôlées","La moyenne n’a pas été calculée","Tous les participants avaient le même niveau"],"Le texte cite des questions différentes, l’absence de comparaison et l’étude individuelle."]],
["Complète : uma interpretação mais precisa ___ resultados. (de + os)",["dos"]],
["Rédige un paragraphe académique : observation, deux limites méthodologiques et proposition d’amélioration, sans affirmer une cause.",[90,155],["J’ai distingué le résultat observé de la causalité.","J’ai cité au moins deux limites.","J’ai proposé une amélioration méthodologique."],"Os resultados indicam uma melhoria na média da segunda avaliação. Contudo, esta observação não permite atribuir a melhoria exclusivamente à actividade de revisão. As perguntas dos testes eram diferentes e não existia um grupo de comparação, pelo que outros factores poderão ter influenciado o desempenho. Para melhorar o estudo, seria pertinente utilizar instrumentos de dificuldade semelhante, definir procedimentos comuns e recolher informação sobre a preparação individual. Assim, os dados poderiam ser interpretados com maior rigor, sem confundir associação e causalidade. Uma nova avaliação permitiria comparar também a consistência da melhoria."]],
[25,"Une proposition de délai","Courriel professionnel fictif","Exma. Senhora Directora, na sequência da reunião de ontem, venho apresentar uma proposta de ajustamento do calendário de entrega. A equipa concluiu a maior parte das tarefas previstas, mas a integração dos documentos recebidos esta semana exige verificações adicionais. Manter o prazo inicial implicaria reduzir o tempo destinado à revisão, o que poderia comprometer a qualidade do trabalho. Proponho, por esse motivo, entregar uma versão preliminar na sexta-feira e reservar a segunda-feira para a conclusão e validação final. Esta solução permitiria que os restantes departamentos começassem a consultar o material sem que a equipa abdicasse das verificações necessárias. Naturalmente, estamos disponíveis para discutir uma alternativa caso esta proposta interfira com outras prioridades do projecto. Agradeço a atenção dispensada.","Madame la directrice, à la suite de la réunion d’hier, je propose un ajustement du calendrier de livraison. L’équipe a terminé la plupart des tâches, mais l’intégration des documents reçus cette semaine exige des vérifications supplémentaires. Maintenir le délai initial réduirait le temps de révision, ce qui pourrait compromettre la qualité. Je propose donc une version préliminaire vendredi et la finalisation et validation lundi. Cela permettrait aux autres départements de commencer à consulter le matériel sans renoncer aux vérifications. Nous sommes bien entendu disponibles pour discuter d’une alternative si cette proposition interfère avec d’autres priorités. Merci de votre attention.",
[["Quel compromis est proposé ?",["Version préliminaire vendredi, validation lundi","Livraison définitive vendredi sans révision","Report sans date ni version"],"Le texte indique les deux livraisons et leurs dates."],["Quel est l’argument principal pour le compromis ?",["Préserver la qualité tout en permettant l’accès au matériel","Éviter de travailler avec les autres départements","Supprimer les vérifications"],"Le courriel explique que le compromis préserve les vérifications et permet la consultation."]],
["Complète : caso esta proposta ___ com outras prioridades. (interferir, conjuntivo)",["interfira"]],
["Écris un courriel formel négociant un délai : faits, impact, compromis avec deux échéances, ouverture à la discussion.",[90,155],["J’ai justifié l’ajustement par des faits et un impact concret.","J’ai proposé deux échéances réalisables.","J’ai adopté un ton formel, ouvert à la discussion."],"Exma. Senhora Directora, venho propor uma alteração ao calendário de entrega do relatório. A recolha de informação está concluída, mas os dados recebidos recentemente exigem uma revisão adicional. Para evitar a apresentação de resultados insuficientemente verificados, proponho disponibilizar uma síntese preliminar na quinta-feira e entregar a versão final na segunda-feira. Deste modo, os colegas poderão antecipar a leitura sem comprometer o rigor do documento. Caso estas datas não sejam compatíveis com as prioridades da equipa, estou disponível para analisar outras soluções. Agradeço a compreensão. Fico a aguardar a sua orientação."]]
]
const literacyTexts=literacyRows.map((r,id)=>({id,lesson:r[0],level:lessons[r[0]].level,goal:lessons[r[0]].g,title:r[1],genre:r[2],pt:r[3],fr:r[4],questions:r[5],cloze:r[6],writing:r[7]}))
function literacyRecommendations(level,logs,goal) {
  const dueKeys=new Set(reviewSchedule(logs).queue.map(x=>x.k))
  return literacyTexts.filter(x=>x.level===level).map(x=>({x,due:lessons[x.lesson].items.filter(i=>dueKeys.has(i.key)).length}))
    .sort((a,b)=>b.due-a.due||Number(b.x.goal===goal)-Number(a.x.goal===goal)||a.x.id-b.x.id)
}
function literacyWordCount(text) {return text.trim()?text.trim().split(/\s+/u).length:0}
function literacyNorm(text) {return String(text).normalize('NFC').trim().toLowerCase().replace(/\s+/gu,' ')}

let literacyLevel=null,literacySession=null
function literacyCard() {
  return '<section class="card evaluation-card"><div><h2>📖 Lecture et écriture</h2><p>20 textes · compréhension, complétion et rédaction guidée.</p></div>'+
    button('Explorer les textes',"literacyOpen()",'opt')+'</section>'
}
function literacyOpen() {
  literacyLevel=stage
  go('literacy')
}
function literacyLeave() {
  // Never retain free text when leaving the module. No storage, profile or API access.
  const draft=document.querySelector('#literacy-draft')
  if(draft)draft.value=''
  literacySession=null
}
function literacyHome() {
  literacyLeave()
  literacyLevel ||=stage
  main.innerHTML='<div class="panel lab-panel literacy-panel">'+button(icon('back')+' Parcours',"go('home')",'ghost')+
    '<h1>Lecture et écriture</h1><p>Lis des documents fictifs inspirés du quotidien angolais et rédige en portugais. Trois activités corrigées, puis une rédaction guidée sans note.</p>'+
    '<div class="card lab-filters"><label for="literacy-level">Niveau</label><select id="literacy-level" onchange="literacyLevel=this.value;literacyHome();document.querySelector(\'#literacy-level\').focus()">'+
    levels.map(l=>'<option'+(l===literacyLevel?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></div>'+
    '<div class="grid">'+literacyRecommendations(literacyLevel,p.logs,p.goal).map(({x,due})=>button('<small>'+esc(x.genre)+' · '+esc(goals[x.goal])+(due?' · '+due+' expression(s) de la leçon à revoir':'')+'</small>'+esc(x.title),'literacyStart('+x.id+')','opt')).join('')+'</div>'+
    '<p class="sub">Les textes liés aux leçons ayant des expressions échues passent en premier. Aucun texte personnel n’est enregistré ou envoyé.</p></div>'
  focusPage()
}
function literacyStart(id) {
  const x=literacyTexts[id]
  if(!x)return
  literacyLevel=x.level
  literacySession={x,step:0,answers:[],translated:false,locked:false,draft:'',checks:[false,false,false],compared:false,writing:null}
  literacyRender()
}
function literacyDocument(s) {
  return '<article class="card literacy-document"><small>'+esc(s.x.genre)+' · document fictif</small><h2>'+esc(s.x.title)+'</h2>'+
    '<p lang="pt-AO" class="literacy-source">'+esc(s.x.pt)+'</p>'+
    '<button id="literacy-translate" class="ghost" onclick="literacyTranslate()"'+(s.translated?' disabled':'')+'>Afficher la traduction française</button>'+
    '<div id="literacy-translation"'+(s.translated?'':' hidden')+'><h3>Traduction</h3><p>'+ (s.translated?esc(s.x.fr):'')+'</p></div></article>'
}
function literacyTranslate() {
  const s=literacySession
  if(!s||s.translated||s.step>3)return
  s.translated=true
  $('#literacy-translation').innerHTML='<h3>Traduction</h3><p>'+esc(s.x.fr)+'</p>'
  $('#literacy-translation').hidden=false
  $('#literacy-translate').disabled=true
  const revealed=$('#literacy-translation')
  revealed.tabIndex=-1
  revealed.focus()
}
function literacyChoices(s) {
  const offset=(s.x.id+s.step)%3
  return [0,1,2].map(i=>({index:(i+offset)%3,value:s.x.questions[s.step][1][(i+offset)%3]}))
}
function literacyRender() {
  const s=literacySession,x=s.x
  if(s.step===4)return literacyResults()
  const activity=s.step<2?'Compréhension · question '+(s.step+1):s.step===2?'Compléter en portugais':'Rédaction guidée'
  main.innerHTML='<div class="panel lab-panel literacy-panel">'+button(icon('back')+' Textes','literacyHome()','ghost')+
    '<h1>'+esc(x.title)+'</h1>'+
    '<progress aria-label="Activité" max="4" value="'+(s.step+1)+'"></progress>'+literacyDocument(s)+
    '<div class="card lab-exercise"><small>'+activity+' · '+(s.step+1)+' / 4</small>'+
    (s.step<2?'<h2>'+esc(x.questions[s.step][0])+'</h2><div id="literacy-choices">'+literacyChoices(s).map(o=>button(esc(o.value),'literacyAnswer('+o.index+')','opt')).join('')+'</div>':
    s.step===2?'<h2>'+esc(x.cloze[0])+'</h2><form id="literacy-form" onsubmit="event.preventDefault();literacyAnswer(document.querySelector(\'#literacy-input\').value)"><label for="literacy-input">Réponse (accents compris)</label><input id="literacy-input" lang="pt-AO" spellcheck="false" autocomplete="off" required maxlength="150"><button type="submit" class="opt">Vérifier</button></form>':
    '<h2>'+esc(x.writing[0])+'</h2><p>Objectif indicatif : '+x.writing[1][0]+'–'+x.writing[1][1]+' mots. Tu peux écrire moins ou plus. Pas de correction automatique du texte libre.</p>'+
    '<label for="literacy-draft">Ton texte en portugais</label><textarea id="literacy-draft" lang="pt-AO" rows="7" maxlength="4000" autocomplete="off" oninput="literacyDraft(this.value)"></textarea>'+
    '<p id="literacy-count" role="status">0 mot(s)</p><p class="sub">Brouillon temporaire, effacé en quittant ce texte ou en rechargeant. N’écris pas de données personnelles.</p>'+
    '<button id="literacy-compare" class="primary" onclick="literacyCompare()" disabled>Comparer avec un exemple</button><div id="literacy-review" hidden></div>')+
    '<button id="literacy-skip" class="ghost" onclick="literacySkip()">Passer</button><div id="literacy-feedback" role="status"></div></div></div>'
  if(s.step===3){
    $('#literacy-draft').value=s.draft
    literacyDraft(s.draft)
  }
  focusPage()
}
function literacyAnswer(value) {
  const s=literacySession
  if(!s||s.step>2||s.locked)return
  if(value!==null&&s.step<2&&![0,1,2].includes(value))return
  if(value!==null&&s.step===2&&(typeof value!=='string'||!value.trim()))return
  const x=s.x
  const ok=value!==null&&(s.step<2?value===0:x.cloze[1].some(a=>literacyNorm(a)===literacyNorm(value)))
  s.locked=true
  s.answers.push({ok,skipped:value===null,assisted:s.translated})
  document.querySelectorAll('#literacy-choices button,#literacy-form input,#literacy-form button,#literacy-skip').forEach(el=>el.disabled=true)
  const explanation=s.step<2?'<p>Réponse attendue : '+esc(x.questions[s.step][1][0])+'</p><p>'+esc(x.questions[s.step][2])+'</p>':
    '<p>Forme attendue : <b lang="pt-AO">'+x.cloze[1].map(esc).join(' / ')+'</b></p><p>Compare les lettres et les accents avec ceux du texte.</p>'
  $('#literacy-feedback').innerHTML='<div class="hint"><h3>'+(value===null?'Activité passée':ok?'Muito bem !':'À retravailler')+'</h3>'+explanation+'</div>'+
    button('Continuer','literacyNext()','opt')
  $('#literacy-feedback button').focus()
}
function literacyNext() {
  const s=literacySession
  if(!s?.locked||s.step>2)return
  s.step++;s.locked=false
  literacyRender()
}
function literacyDraft(value) {
  const s=literacySession
  if(!s||s.step!==3||s.writing)return
  s.draft=String(value).slice(0,4000)
  $('#literacy-count').textContent=literacyWordCount(s.draft)+' mot(s) · objectif indicatif'
  $('#literacy-compare').disabled=!s.draft.trim()
  if(s.compared) {
    s.compared=false;s.checks=[false,false,false]
    $('#literacy-review').hidden=true
    $('#literacy-review').innerHTML=''
  }
}
function literacyCompare() {
  const s=literacySession
  if(!s||s.step!==3||s.writing||!s.draft.trim())return
  s.compared=true
  $('#literacy-review').innerHTML='<div class="hint"><h3>Un exemple possible</h3><p lang="pt-AO">'+esc(s.x.writing[3])+'</p><p>Ton texte peut être différent. Vérifie ces critères toi-même ; ce n’est pas une note.</p></div>'+
    '<fieldset class="literacy-checks"><legend>Ma relecture</legend>'+s.x.writing[2].map((c,i)=>'<label><input type="checkbox" onchange="literacyCheck('+i+',this.checked)"'+(s.checks[i]?' checked':'')+'> '+esc(c)+'</label>').join('')+'</fieldset>'+
    '<button class="opt" onclick="literacyFinishWriting()">Terminer ma relecture</button>'
  $('#literacy-review').hidden=false
  $('#literacy-review button').focus()
}
function literacyCheck(i,checked) {
  const s=literacySession
  if(s?.compared&&[0,1,2].includes(i))s.checks[i]=Boolean(checked)
}
function literacyFinishWriting() {
  const s=literacySession
  if(!s||s.step!==3||!s.compared||!s.draft.trim()||s.writing)return
  s.writing={skipped:false,words:literacyWordCount(s.draft),checks:s.checks.slice()}
  s.draft=''
  s.step=4
  literacyRender()
}
function literacySkip() {
  const s=literacySession
  if(!s)return
  if(s.step<3)return literacyAnswer(null)
  if(s.step===3){s.writing={skipped:true};s.draft='';s.step=4;literacyRender()}
}
function literacyResults() {
  const s=literacySession,x=s.x,w=s.writing
  main.innerHTML='<div class="panel lab-panel literacy-panel">'+button(icon('back')+' Textes','literacyHome()','ghost')+
    '<div class="card"><h1>Bilan de lecture et d’écriture</h1><h2>'+s.answers.filter(a=>a.ok).length+' / 3 activités corrigées réussies</h2>'+
    ['Compréhension 1','Compréhension 2','Complétion'].map((label,i)=>'<p>'+label+' · '+(s.answers[i].skipped?'Passée':s.answers[i].ok?'Réussie':'À retravailler')+(s.answers[i].assisted?' · traduction consultée':'')+'</p>').join('')+
    '<hr><h2>Rédaction guidée</h2>'+(w.skipped?'<p>Passée.</p>':'<p>'+w.words+' mot(s) · '+w.checks.filter(Boolean).length+' / 3 critères déclarés vérifiés</p><p>Auto-évaluation, pas une note de qualité. Ton brouillon a été effacé.</p>')+
    '<p>Ce bilan est temporaire, sans XP, sans certification ni changement du calendrier.</p></div>'+
    '<div class="card"><h2>Pour continuer</h2>'+button('Revoir la leçon : '+esc(lessons[x.lesson].title),'start('+x.lesson+')','opt')+
    (due().length?button('Ouvrir les révisions du jour','start(-1)','opt'):'')+button('Relire le texte','literacyStart('+x.id+')','opt')+'</div></div>'
  focusPage()
}
