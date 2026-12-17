// Each situation references an existing curriculum lesson. All content is original.
// [lesson, title, setting, bilingual dialogue, comprehension question,
 //  three French choices (correct first), dictation PT/FR, role-play instruction,
 //  bilingual prompt, three Portuguese replies (correct first), bilingual continuation]
const dialogueRows = [
[37,"Saluer dans le bairro","Tu rencontres une voisine le matin.",[["Bom dia!","Bonjour !"],["Olá! Como estás?","Salut ! Comment vas-tu ?"],["Estou bem.","Je vais bien."]],"Comment va la personne ?",["Bien","Mal","Elle ne répond pas"],["Até logo!","À tout à l’heure !"],"Réponds que tu vas bien.",["Tudo bem?","Ça va ?"],["Estou bem.","Quero pão.","Boa noite."],["Que bom!","Tant mieux !"]],
[47,"Prendre un candongueiro","Tu attends un taxi collectif à Luanda.",[["Vai para Viana?","Vous allez à Viana ?"],["Sim, entra.","Oui, monte."],["Obrigado.","Merci."]],"Où va le taxi ?",["À Viana","À Lobito","À Huambo"],["Quanto custa?","Combien ça coûte ?"],"Demande le prix.",["Entra, por favor.","Monte, s’il te plaît."],["Quanto custa?","Estou bem.","Adeus!"],["São mil kwanzas.","C’est mille kwanzas."]],
[51,"À l’école","Tu cherches ta classe.",[["Bom dia, professora.","Bonjour, madame la professeure."],["A sala é aqui.","La salle est ici."],["Obrigada.","Merci."]],"Où est la salle ?",["Ici","Loin","Elle est fermée"],["Pode ajudar-me?","Pouvez-vous m’aider ?"],"Demande de l’aide.",["Olá, tudo bem?","Salut, ça va ?"],["Pode ajudar-me?","Até amanhã.","Quero água."],["Sim, claro.","Oui, bien sûr."]],
[48,"Fixer une heure","Un collègue propose un rendez-vous.",[["Hoje?","Aujourd’hui ?"],["Não, amanhã.","Non, demain."],["Às oito.","À huit heures."]],"Quand est le rendez-vous ?",["Demain à huit heures","Aujourd’hui à huit heures","Demain à cinq heures"],["Até amanhã!","À demain !"],"Confirme que tu viens demain.",["Amanhã, às oito?","Demain à huit heures ?"],["Sim.","Não quero.","Boa noite."],["Combinado!","Entendu !"]],
[2,"Acheter des mangas","Tu es au mercado.",[["Bom dia. Tem mangas?","Bonjour. Vous avez des mangues ?"],["Tenho. Quantas quer?","J’en ai. Combien en voulez-vous ?"],["Quero duas mangas.","Je veux deux mangues."]],"Combien de mangues ?",["Deux","Trois","Quatre"],["Quanto é o quilo?","Combien coûte le kilo ?"],"Demande deux mangues.",["Quantas mangas quer?","Combien de mangues voulez-vous ?"],["Quero duas mangas.","Não tenho mangas.","Onde é a escola?"],["Aqui estão.","Les voici."]],
[60,"Trouver le bon taxi","Tu veux aller au centro de Luanda.",[["Este táxi vai ao centro?","Ce taxi va au centre ?"],["Não, vai para o Benfica.","Non, il va vers Benfica."],["Então espero outro.","Alors j’attends un autre taxi."]],"Pourquoi attendre ?",["Le taxi ne va pas au centre","Le taxi est plein","Le taxi est trop cher"],["Onde fica a paragem?","Où se trouve l’arrêt ?"],"Demande si le taxi va au centre.",["Para onde vai?","Où allez-vous ?"],["Este táxi vai ao centro?","Vou comprar mangas.","Tenho duas irmãs."],["Sim, pode entrar.","Oui, vous pouvez monter."]],
[67,"L’emploi du temps","Tu parles à un camarade.",[["A aula de português é hoje?","Le cours de portugais est aujourd’hui ?"],["É amanhã, às nove.","C’est demain, à neuf heures."],["Então venho amanhã.","Alors je viens demain."]],"À quelle heure est le cours ?",["Neuf heures","Huit heures","Dix heures"],["Tenho aulas de manhã.","J’ai cours le matin."],"Dis que tu viens demain.",["A aula é amanhã.","Le cours est demain."],["Então venho amanhã.","O táxi está cheio.","Não gosto de pão."],["Até amanhã!","À demain !"]],
[78,"À l’accueil","Tu attends ta collègue dans un bureau.",[["Bom dia, a senhora Ana está?","Bonjour, madame Ana est là ?"],["Está numa reunião.","Elle est en réunion."],["Posso esperar aqui?","Puis-je attendre ici ?"]],"Que fait Ana ?",["Elle est en réunion","Elle est en vacances","Elle est au marché"],["Preciso de falar com a Ana.","J’ai besoin de parler à Ana."],"Demande si tu peux attendre.",["Ela está ocupada agora.","Elle est occupée maintenant."],["Posso esperar aqui?","A conta, por favor.","Quero duas mangas."],["Sim, sente-se.","Oui, asseyez-vous."]],
[86,"Préparer la muamba","Tu cuisines avec un ami.",[["Já compraste o frango?","As-tu déjà acheté le poulet ?"],["Sim, mas falta o óleo de palma.","Oui, mais il manque l’huile de palme."],["Vou buscá-lo ao mercado.","Je vais en chercher au marché."]],"Quel ingrédient manque ?",["L’huile de palme","Le poulet","Le sel"],["Vamos preparar a muamba.","Nous allons préparer la muamba."],"Propose d’aller chercher l’huile.",["Ainda não temos óleo de palma.","Nous n’avons pas encore d’huile de palme."],["Vou buscá-lo ao mercado.","Já comemos tudo.","Não sei conduzir."],["Boa ideia, eu preparo o frango.","Bonne idée, je prépare le poulet."]],
[97,"Un retard à Lobito","Tu attends un départ.",[["O autocarro devia sair às oito.","Le bus devait partir à huit heures."],["Está atrasado meia hora.","Il a une demi-heure de retard."],["Aviso a minha família.","Je préviens ma famille."]],"De combien est le retard ?",["Trente minutes","Deux heures","Dix minutes"],["O autocarro ainda não chegou.","Le bus n’est pas encore arrivé."],"Dis que tu préviendras ta famille.",["Vamos sair mais tarde.","Nous allons partir plus tard."],["Vou avisar a minha família.","Já chegámos ontem.","Não tenho aulas de manhã."],["Assim ficam descansados.","Ainsi ils seront rassurés."]],
[107,"Changement de salle","Tu es à la faculté.",[["A aula mudou de sala?","Le cours a changé de salle ?"],["Sim, agora é na sala do segundo piso.","Oui, maintenant c’est dans la salle du deuxième étage."],["Vou avisar os colegas.","Je vais prévenir les camarades."]],"Où se déroule le cours ?",["Au deuxième étage","Au rez-de-chaussée","Dans la bibliothèque"],["A sala fica no segundo piso.","La salle se trouve au deuxième étage."],"Propose de prévenir les autres.",["Alguns colegas ainda não sabem.","Certains camarades ne le savent pas encore."],["Vou avisar os colegas.","Já perdi o autocarro.","Amanhã compro peixe."],["Obrigado pela ajuda.","Merci pour ton aide."]],
[120,"Prévenir d’un retard","Tu appelles ton responsable.",[["Estou preso no trânsito.","Je suis coincé dans les embouteillages."],["Quanto tempo vais demorar?","Combien de temps vas-tu mettre ?"],["Devo chegar dentro de vinte minutos.","Je devrais arriver dans vingt minutes."]],"Dans combien de temps ?",["Vingt minutes","Une heure","Cinq minutes"],["Peço desculpa pelo atraso.","Je m’excuse pour le retard."],"Excuse-toi pour le retard.",["A reunião já começou.","La réunion a déjà commencé."],["Peço desculpa pelo atraso.","Quero mudar de casa.","Não gostei do almoço."],["Obrigado por avisares.","Merci d’avoir prévenu."]],
[129,"Un voisin bruyant","Tu discutes calmement avec ton voisin.",[["Ontem a música estava muito alta.","Hier la musique était très forte."],["Desculpa, não sabia que incomodava.","Désolé, je ne savais pas que cela dérangeait."],["Podíamos baixar o volume depois das dez?","Pourrions-nous baisser le volume après dix heures ?"]],"Quelle solution est proposée ?",["Baisser le volume après dix heures","Interdire toute musique","Changer de quartier"],["Gostava de encontrar uma solução.","J’aimerais trouver une solution."],"Propose un compromis.",["Só consigo ensaiar à noite.","Je ne peux répéter que le soir."],["Podemos combinar um horário.","Nunca gostei de mangas.","Vou apanhar o táxi."],["Está bem, vamos conversar.","D’accord, parlons-en."]],
[141,"Expliquer un détour","Tu voyages avec un ami.",[["A estrada principal está cortada.","La route principale est coupée."],["Se passarmos pelo outro bairro, chegamos mais tarde.","Si nous passons par l’autre quartier, nous arriverons plus tard."],["Prefiro esse caminho a ficar aqui parado.","Je préfère ce chemin à rester bloqué ici."]],"Pourquoi changer de chemin ?",["La route principale est coupée","Le conducteur veut manger","Le trajet est déjà terminé"],["Apesar do desvio, chegaremos hoje.","Malgré le détour, nous arriverons aujourd’hui."],"Accepte le détour et explique pourquoi.",["O desvio demora mais meia hora.","Le détour prend une demi-heure de plus."],["Prefiro seguir do que ficar parado.","Não sei o preço do pão.","A sala fica no segundo piso."],["Então seguimos por ali.","Alors nous passons par là."]],
[155,"Résumer une lecture","Tu prépares une discussion en classe.",[["O texto compara duas formas de estudar.","Le texte compare deux façons d’étudier."],["Qual delas parece mais eficaz?","Laquelle semble plus efficace ?"],["O autor defende a prática regular, mas não descarta o estudo em grupo.","L’auteur défend la pratique régulière, mais n’écarte pas l’étude en groupe."]],"Quelle est la position de l’auteur ?",["Pratique régulière, sans exclure le groupe","Étude en groupe seulement","Aucune méthode de travail"],["O autor apresenta dois argumentos.","L’auteur présente deux arguments."],"Résume la position sans la déformer.",["O autor é contra o estudo em grupo?","L’auteur est-il contre l’étude en groupe ?"],["Não, apenas dá prioridade à prática regular.","Sim, proíbe qualquer estudo.","A aula mudou de sala."],["É uma boa síntese.","C’est une bonne synthèse."]],
[168,"Expliquer une panne","Tu assistes un client.",[["O computador deixou de ligar esta manhã.","L’ordinateur a cessé de s’allumer ce matin."],["Vou verificar primeiro a alimentação.","Je vais d’abord vérifier l’alimentation."],["Se não resolver, faço um diagnóstico mais completo.","Si cela ne résout pas le problème, je fais un diagnostic plus complet."]],"Que fera le technicien en premier ?",["Vérifier l’alimentation","Remplacer immédiatement le disque","Installer une imprimante"],["Ainda não identifiquei a causa da avaria.","Je n’ai pas encore identifié la cause de la panne."],"Réponds sans promettre un diagnostic prématuré.",["Pode garantir que fica pronto hoje?","Pouvez-vous garantir que ce sera prêt aujourd’hui ?"],["Preciso de verificar a causa antes de confirmar.","Sim, sem sequer verificar.","O problema já estava resolvido ontem."],["Compreendo, aguardo a sua avaliação.","Je comprends, j’attends votre évaluation."]],
[179,"Contester une facture","Tu demandes des précisions sur une facture.",[["O valor cobrado não coincide com o orçamento.","Le montant facturé ne correspond pas au devis."],["Houve um serviço adicional, mas não consta da autorização.","Il y a eu un service supplémentaire, mais il ne figure pas dans l’autorisation."],["Nesse caso, peço que revejam o valor antes do pagamento.","Dans ce cas, je demande que vous revoyiez le montant avant le paiement."]],"Quel est le problème principal ?",["Un supplément sans autorisation documentée","Une réduction déjà acceptée","Une facture perdue"],["Gostaria que justificassem a diferença por escrito.","J’aimerais que vous justifiiez la différence par écrit."],"Demande une vérification sans accuser.",["O serviço adicional foi necessário.","Le service supplémentaire était nécessaire."],["Compreendo, mas precisamos de confirmar se foi autorizado.","Nesse caso, a autorização é sempre dispensável.","Não há qualquer diferença, pelo que sei."],["Vamos consultar o orçamento e a autorização.","Nous allons consulter le devis et l’autorisation."]],
[195,"Réagir à une annulation","Ton trajet est annulé.",[["A viagem foi cancelada devido a uma avaria.","Le voyage a été annulé à cause d’une panne."],["Há lugares disponíveis amanhã, mas não garantimos a mesma hora.","Il y a des places demain, mais nous ne garantissons pas la même heure."],["Se não houver uma alternativa hoje, gostaria de saber como pedir o reembolso.","S’il n’y a pas d’alternative aujourd’hui, j’aimerais savoir comment demander un remboursement."]],"Que souhaite le voyageur si aucun trajet n’est possible aujourd’hui ?",["Connaître la procédure de remboursement","Renoncer sans demander d’information","Réserver obligatoirement demain"],["A remarcação dependerá da disponibilidade.","Le changement de réservation dépendra des disponibilités."],"Demande quelles solutions existent avant de décider.",["Podemos remarcar para amanhã.","Nous pouvons reporter à demain."],["Antes de decidir, poderia explicar as restantes opções?","Aceito qualquer horário, mesmo sem informação.","A viagem já terminou, portanto não interessa."],["Podemos verificar outro itinerário.","Nous pouvons vérifier un autre itinéraire."]],
[26,"Interpréter des résultats","Tu présentes un travail universitaire.",[["A amostra revelou uma melhoria na segunda avaliação.","L’échantillon a montré une amélioration lors de la deuxième évaluation."],["Isso demonstra que o método causou a melhoria?","Cela démontre-t-il que la méthode a causé l’amélioration ?"],["Não necessariamente; não controlámos outros factores.","Pas nécessairement ; nous n’avons pas contrôlé d’autres facteurs."]],"Quelle réserve est exprimée ?",["La causalité n’est pas établie","Aucune amélioration n’a été observée","Tous les facteurs ont été contrôlés"],["Os resultados devem ser interpretados com cautela.","Les résultats doivent être interprétés avec prudence."],"Présente une conclusion nuancée.",["Podemos afirmar que a hipótese ficou provada?","Pouvons-nous affirmer que l’hypothèse a été prouvée ?"],["Os dados apoiam a hipótese, mas não permitem uma conclusão definitiva.","Sim, qualquer melhoria comprova a causa.","Os dados não podem ser discutidos."],["Essa distinção é importante.","Cette distinction est importante."]],
[25,"Négocier un délai","Tu négocies avec un responsable.",[["O prazo inicial termina na sexta-feira.","Le délai initial se termine vendredi."],["Surgiram dificuldades que não estavam previstas.","Des difficultés imprévues sont apparues."],["Podemos entregar uma primeira versão na sexta e concluir na segunda?","Pouvons-nous livrer une première version vendredi et terminer lundi ?"]],"Quelle proposition a été faite ?",["Livraison partielle vendredi, finale lundi","Annuler le travail","Livraison finale vendredi sans changement"],["Propomos uma entrega faseada.","Nous proposons une livraison par étapes."],"Propose une solution réaliste en tenant compte du délai.",["A entrega integral na sexta já não é viável.","La livraison complète vendredi n’est plus réalisable."],["Podemos entregar a parte concluída e acordar um novo prazo.","Então, não precisamos de informar ninguém.","Mantemos o prazo sem avaliar as dificuldades."],["Vamos definir as prioridades.","Définissons les priorités."]]
]
const dialogues = dialogueRows.map((r,id)=>({
  id, lesson:r[0], title:r[1], setting:r[2], lines:r[3], question:r[4],
  choices:r[5], dictation:r[6], role:r[7], prompt:r[8], replies:r[9], continuation:r[10],
  level:lessons[r[0]].level, goal:lessons[r[0]].g
}))
// Prioritize related due lesson when available, then the current goal; never change SRS itself.
function dialogueRecommendations(level, logs, goal) {
  const dueKeys = new Set(reviewSchedule(logs).queue.map(x=>x.k))
  return dialogues.filter(x=>x.level===level).map(x=>({x,due:lessons[x.lesson].items.filter(i=>dueKeys.has(i.key)).length}))
    .sort((a,b)=>b.due-a.due || Number(b.x.goal===goal)-Number(a.x.goal===goal) || a.x.id-b.x.id)
}

let dialogueLevel = null, dialogueSession = null, dialogueRate = 0.86, dialogueToken = 0
function dialogueCard() {
  return '<section class="card evaluation-card"><div><h2>💬 Écoute et conversations</h2><p>20 situations angolaises · écoute, dictée et jeu de rôle.</p></div>'+
    button('Explorer les dialogues',"dialogueOpen()",'opt')+'</section>'
}
function dialogueOpen() {
  dialogueLevel = stage
  dialogueSession = null
  go('dialogue')
}
function dialogueStop() {
  dialogueToken++
  window.speechSynthesis?.cancel()
  const status = document.querySelector('#dialogue-status')
  if (status) status.textContent = ''
}
function dialogueVoice() {
  const status = document.querySelector('#dialogue-voice'), play = document.querySelector('#dialogue-play')
  if (!status || !play) return
  let v
  try { v = window.SpeechSynthesisUtterance && localPortugueseVoice() } catch {}
  status.textContent = !v ? 'Aucune voix locale compatible. Tu peux afficher le texte : l’activité devient assistée.'
    : v.lang.replaceAll('_','-').toLowerCase()==='pt-ao' ? 'Voix locale pt-AO · synthèse non validée par un locuteur.'
    : 'Voix locale '+v.lang+' · accent de remplacement, pas un modèle angolais.'
  play.disabled = !v
}
function dialogueHome() {
  dialogueStop()
  dialogueSession = null
  dialogueLevel ||= stage
  const cards = dialogueRecommendations(dialogueLevel,p.logs,p.goal)
  main.innerHTML = '<div class="panel lab-panel dialogue-panel">'+button(icon('back')+' Parcours',"go('home')",'ghost')+
    '<h1>Écoute et conversations</h1><p>Choisis une situation. Trois activités par dialogue, sans XP ni certification.</p>'+
    '<div class="card lab-filters"><label for="dialogue-level">Niveau</label><select id="dialogue-level" onchange="dialogueLevel=this.value;dialogueHome();document.querySelector(\'#dialogue-level\').focus()">'+
    levels.map(l=>'<option'+(l===dialogueLevel?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></div>'+
    '<div class="grid">'+cards.map(({x,due})=>button('<small>'+esc(goals[x.goal])+(due?' · '+due+' expression(s) à revoir':'')+'</small>'+esc(x.title),'dialogueStart('+x.id+')','opt')).join('')+'</div>'+
    '<p class="sub">Les situations liées à des expressions échues passent en premier. La pratique ne modifie pas le calendrier de révision.</p></div>'
  focusPage()
}
function dialogueStart(id) {
  if (!dialogues[id]) return
  dialogueStop()
  dialogueSession = {x:dialogues[id],step:0,shown:false,heard:false,assisted:false,answers:[],locked:false}
  dialogueRender()
}
function dialogueLines(s) {
  return s.step===0 ? s.x.lines : s.step===1 ? [s.x.dictation] : [s.x.prompt]
}
function dialoguePlay() {
  const s=dialogueSession
  if (!s || s.step>2) return
  dialogueStop()
  const token=dialogueToken,status=$('#dialogue-status')
  let i=0
  const lines=dialogueLines(s)
  const valid=()=>token===dialogueToken&&s===dialogueSession&&route==='dialogue'&&document.contains(status)&&!document.hidden
  const fail=()=>{if(valid()) status.textContent='Lecture indisponible. Affiche le texte pour continuer en mode assisté.'}
  function nextLine() {
    if(!valid()) return
    if(i===lines.length){s.heard=true;status.textContent='Écoute terminée.';return}
    try {
      const v=localPortugueseVoice()
      if(!v||!window.SpeechSynthesisUtterance) return fail()
      const u=new SpeechSynthesisUtterance(lines[i++][0])
      u.voice=v;u.lang=v.lang;u.rate=dialogueRate
      u.onend=nextLine
      u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
      status.textContent='Lecture en cours…'
      speechSynthesis.speak(u)
    } catch {fail()}
  }
  nextLine()
}
function dialogueTranscript() {
  const s=dialogueSession
  if(!s || s.step>2 || s.locked) return
  s.shown=true
  if(s.step<2) s.assisted=true
  $('#dialogue-transcript').innerHTML=dialogueBilingual(dialogueLines(s))
  $('#dialogue-transcript').hidden=false
  $('#dialogue-reveal').disabled=true
  const revealed=$('#dialogue-transcript')
  revealed.tabIndex=-1
  revealed.focus()
  if(s.assisted) $('#dialogue-assist').textContent='Activité assistée par le texte.'
}
function dialogueBilingual(lines) {
  return lines.map(([pt,fr],i)=>'<div class="dialogue-line"><small>'+(lines.length>1?(i%2?'B':'A'):'')+'</small><b lang="pt-AO">'+esc(pt)+'</b><p>'+esc(fr)+'</p></div>').join('')
}
function dialogueOptions(s) {
  const opts=s.step===0?s.x.choices:s.x.replies, shift=(s.x.id+s.step)%3
  return [0,1,2].map(i=>({value:opts[(i+shift)%3],index:(i+shift)%3}))
}
function dialogueRender() {
  dialogueStop()
  const s=dialogueSession,x=s.x
  if(s.step===3) return dialogueResults()
  const title=['Compréhension','Dictée','Jeu de rôle'][s.step]
  const instruction=s.step===0?x.question:s.step===1?'Écris exactement la phrase entendue. Les accents et la ponctuation ne bloquent pas la correction.':x.role
  main.innerHTML='<div class="panel lab-panel dialogue-panel">'+button(icon('back')+' Situations','dialogueHome()','ghost')+
    '<h1>'+esc(x.title)+'</h1><p>'+esc(x.setting)+'</p><div class="card lab-exercise"><small>'+title+' · '+(s.step+1)+' / 3</small>'+
    '<progress aria-label="Activité" max="3" value="'+(s.step+1)+'"></progress><h2>'+esc(instruction)+'</h2>'+
    '<p id="dialogue-voice" role="status" class="hint"></p><label for="dialogue-rate">Vitesse</label><select id="dialogue-rate" onchange="dialogueRate=Number(this.value);dialogueStop()">'+
    '<option value="0.65"'+(dialogueRate===0.65?' selected':'')+'>Lente</option><option value="0.86"'+(dialogueRate===0.86?' selected':'')+'>Normale</option></select>'+
    '<div class="row wrap"><button id="dialogue-play" class="primary" onclick="dialoguePlay()">Écouter</button><button class="ghost" onclick="dialogueStop()">Arrêter</button></div>'+
    '<p id="dialogue-status" role="status"></p><button id="dialogue-reveal" class="ghost" onclick="dialogueTranscript()">Afficher le texte et la traduction</button>'+
    '<div id="dialogue-transcript" hidden></div><p id="dialogue-assist" role="status"></p>'+
    (s.step===1?'<form id="dialogue-form" onsubmit="event.preventDefault();dialogueAnswer(document.querySelector(\'#dialogue-dictation\').value)"><label for="dialogue-dictation">Ta dictée</label><input id="dialogue-dictation" lang="pt-AO" autocomplete="off" maxlength="500" spellcheck="false" required><button class="opt" type="submit">Vérifier</button></form>':
    '<div id="dialogue-choices">'+dialogueOptions(s).map(o=>button(esc(o.value),'dialogueAnswer('+o.index+')','opt')).join('')+'</div>')+
    '<button id="dialogue-skip" class="ghost" onclick="dialogueAnswer(null)">Passer</button><div id="dialogue-feedback" role="status"></div></div></div>'
  dialogueVoice()
  focusPage()
}
function dialogueAnswer(value) {
  const s=dialogueSession
  if(!s || s.locked || s.step>2 || (s.step===1&&typeof value==='string'&&!value.trim())) return
  if(s.step!==1&&value!==null&&![0,1,2].includes(value))return
  const x=s.x
  const ok=s.step===1?typeof value==='string'&&norm(value)===norm(x.dictation[0]):value===0
  s.locked=true
  dialogueStop()
  s.answers.push({ok,assisted:s.assisted,heard:s.heard,skipped:value===null})
  document.querySelectorAll('#dialogue-choices button,#dialogue-form input,#dialogue-form button,#dialogue-skip,#dialogue-reveal').forEach(el=>el.disabled=true)
  const explanation=s.step===0?'<p>Réponse : '+esc(x.choices[0])+'</p>'+dialogueBilingual(x.lines)
    :s.step===1?'<p>Phrase attendue :</p>'+dialogueBilingual([x.dictation])
    :'<p>Réponse adaptée : <b lang="pt-AO">'+esc(x.replies[0])+'</b></p>'+dialogueBilingual([x.prompt,x.continuation])+'<p>Répète la réponse à voix haute, puis propose ta propre formulation. La conversation est guidée, pas évaluée librement.</p>'
  $('#dialogue-feedback').innerHTML='<div class="hint"><h3>'+(value===null?'Activité passée':ok?'Muito bem !':'À retravailler')+'</h3>'+explanation+'</div>'+
    button(s.step===2?'Voir mon bilan':'Continuer','dialogueNext()','opt')
  $('#dialogue-feedback button').focus()
}
function dialogueNext() {
  const s=dialogueSession
  if(!s?.locked||s.step>2)return
  s.step++;s.shown=false;s.heard=false;s.assisted=false;s.locked=false
  dialogueRender()
}
function dialogueResults() {
  const s=dialogueSession,x=s.x
  const a=s.answers
  const score=a.filter(r=>r.ok).length
  main.innerHTML='<div class="panel lab-panel dialogue-panel">'+button(icon('back')+' Situations','dialogueHome()','ghost')+
    '<div class="card"><h1>Bilan de la situation</h1><h2>'+score+' / 3 activités réussies</h2>'+
    ['Compréhension','Dictée','Jeu de rôle'].map((label,i)=>'<p>'+esc(label)+' · '+(a[i].skipped?'Passée':a[i].ok?'Réussie':'À retravailler')+(a[i].assisted?' · assistée par le texte':!a[i].heard&&i<2?' · sans écoute complète':'')+'</p>').join('')+
    '<p>Ce bilan est temporaire. Il ne mesure ni un niveau certifié, ni la prononciation.</p></div>'+
    '<div class="card"><h2>Pour continuer</h2>'+button('Revoir la leçon : '+esc(lessons[x.lesson].title),'start('+x.lesson+')','opt')+
    button('Travailler la prononciation','openPronunciation('+x.lesson+')','opt')+
    (due().length?button('Ouvrir les révisions du jour','start(-1)','opt'):'')+
    button('Rejouer la situation','dialogueStart('+x.id+')','opt')+'</div></div>'
  focusPage()
}
window.speechSynthesis?.addEventListener?.('voiceschanged', dialogueVoice)
