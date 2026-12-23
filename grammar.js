// Original contrastive explanations. [related lesson, topic, rule, bilingual example,
// question + 3 options (first correct), cloze prompt + accepted answer(s),
// sentence-order target + French translation, optional conjugation table].
const grammarRows = [
[35,"Le genre et les articles","Comme en français, le nom a un genre, mais les genres ne coïncident pas toujours : a viagem (le voyage), o pão (le pain). Apprends le nom avec son article.",["A água está aqui.","L’eau est ici."],["Quel article précède pão ?",["o","a","as"]],["___ casa (la maison)",["a"]],["A casa é bonita.","La maison est jolie."]],
[34,"Compter et accorder","Um/uma et dois/duas s’accordent en genre. Três ne change pas. En français, deux ne varie pas.",["Duas mangas, por favor.","Deux mangues, s’il vous plaît."],["Deux maisons ?",["Duas casas","Dois casas","Duas casa"]],["___ livros (deux livres)",["dois"]],["Quero duas mangas.","Je veux deux mangues."]],
[37,"Être : ser et estar","Le français emploie être pour l’identité et l’état. En portugais, ser sert notamment à identifier ; estar décrit notamment l’état ou la localisation.",["Sou a Ana. Estou bem.","Je suis Ana. Je vais bien."],["Comment dire « Je vais bien » ?",["Estou bem.","Sou bem.","Tenho bem."]],["Eu ___ de Angola. (ser)",["sou"]],["Eu estou bem.","Je vais bien."],["ser / estar",["eu","sou / estou"],["tu","és / estás"],["ele/ela","é / está"],["nós","somos / estamos"],["eles/elas","são / estão"]]],
[36,"Dire non","Não se place avant le verbe. Contrairement à ne… pas, un seul mot suffit dans cette phrase.",["Não quero água.","Je ne veux pas d’eau."],["Quelle négation est correcte ?",["Não quero pão.","Quero não pão.","Ne quero pas pão."]],["Eu ___ quero sair. (ne… pas)",["não"]],["Não tenho dinheiro.","Je n’ai pas d’argent."]],
[50,"Les mots interrogatifs","Onde ? = où ? Quem ? = qui ? O quê ? = quoi ? Dans une question simple, le sujet et le verbe ne nécessitent pas l’inversion française.",["Onde fica a escola?","Où se trouve l’école ?"],["Pour demander un lieu, quel mot ?",["Onde","Quem","Quando"]],["___ está o livro? (où)",["onde"]],["Onde fica a sala?","Où se trouve la salle ?"]],
[1,"Présent des verbes en -ar","Pour falar, enlève -ar puis ajoute -o, -as, -a, -amos, -am pour les personnes indiquées. Le portugais peut omettre le sujet lorsque la forme suffit.",["Falo português em Luanda.","Je parle portugais à Luanda."],["Nous parlons ?",["Falamos","Falam","Falo"]],["Tu ___ francês. (falar)",["falas"]],["Eu falo português.","Je parle portugais."],["falar · présent",["eu","falo"],["tu","falas"],["ele/ela/você","fala"],["nós","falamos"],["eles/elas/vocês","falam"]]],
[53,"Le pluriel et la concordance","Le pluriel régulier ajoute -s aux mots terminés par une voyelle. L’adjectif s’accorde aussi avec le nom. Certaines terminaisons exigent d’autres formes.",["As casas são grandes.","Les maisons sont grandes."],["Le groupe correctement accordé ?",["As ruas largas","As rua larga","Os ruas largos"]],["Dois livros ___. (nouveaux)",["novos"]],["As casas são bonitas.","Les maisons sont jolies."]],
[3,"Prépositions et contractions","Em + o = no, em + a = na ; de + o = do, de + a = da ; a + o = ao, a + a = à. Ne les confonds pas avec les contractions françaises.",["Estou na escola.","Je suis à l’école."],["Em + a donne…",["na","no","da"]],["Vou ___ mercado. (a + o)",["ao"]],["Vou a casa a pé.","Je vais à la maison à pied."]],
[7,"Possessifs","Meu/minha et meus/minhas s’accordent avec le nom possédé, pas avec le possesseur. Seu/sua peut désigner plusieurs personnes selon le contexte.",["A minha irmã estuda.","Ma sœur étudie."],["Ma mère ?",["A minha mãe","O meu mãe","A meu mãe"]],["O ___ pai trabalha. (mon)",["meu"]],["A minha mãe mora aqui.","Ma mère habite ici."]],
[75,"Avoir : ter","Pour l’âge, on emploie ter comme avoir en français : tenho vinte anos. Ter est irrégulier au présent.",["Tenho vinte anos.","J’ai vingt ans."],["Nous avons ?",["Temos","Têm","Tenho"]],["Ela ___ dois irmãos. (ter)",["tem"]],["Eu tenho um irmão.","J’ai un frère."],["ter · présent",["eu","tenho"],["tu","tens"],["ele/ela/você","tem"],["nós","temos"],["eles/elas/vocês","têm"]]],
[84,"Passé simple portugais (pretérito perfeito)","Pour un fait terminé, le pretérito perfeito simple correspond souvent au passé composé français : ontem falei = hier j’ai parlé. Il ne faut pas traduire automatiquement avec ter.",["Ontem falei com a Ana.","Hier, j’ai parlé avec Ana."],["Hier nous avons parlé ?",["Ontem falámos.","Ontem falamos amanhã.","Ontem falarei."]],["Ontem eu ___ em casa. (trabalhar, perfeito)",["trabalhei"]],["Ontem comprei pão no mercado.","Hier j’ai acheté du pain au marché."],["falar · pretérito perfeito",["eu","falei"],["tu","falaste"],["ele/ela/você","falou"],["nós","falámos / falamos"],["eles/elas/vocês","falaram"]]],
[85,"Imparfait : habitudes","Le pretérito imperfeito décrit une habitude ou un arrière-plan passé, comme l’imparfait français. Compare trabalhava (je travaillais) et trabalhei (j’ai travaillé).",["Antes, trabalhava no mercado.","Avant, je travaillais au marché."],["Quand j’étais petit, je jouais…",["Quando era pequeno, brincava…","Quando era pequeno, brincarei…","Quando era pequeno, brinco…"]],["Antes, nós ___ cedo. (acordar, imperfeito)",["acordávamos"]],["Eu morava em Viana.","J’habitais à Viana."]],
[87,"Comparer","Mais… do que = plus… que ; menos… do que = moins… que ; tão… como = aussi… que. Melhor et pior sont des comparatifs irréguliers.",["Este táxi é mais barato do que aquele.","Ce taxi est moins cher que celui-là."],["Quel est le comparatif de bom ?",["melhor","mais bom","bommente"]],["O pão é ___ caro do que o peixe. (moins)",["menos"]],["Este livro é mais barato.","Ce livre est moins cher."]],
[98,"Pronoms objets (affirmatif et négation)","Dans de nombreux usages soignés du portugais en Angola, un pronom objet atone suit le verbe affirmatif (ajuda-me) et précède le verbe après não (não me ajuda). Les pratiques orales varient.",["Ele ajuda-me. Ele não me ajuda.","Il m’aide. Il ne m’aide pas."],["Dans la négation, quelle forme ?",["Não me ajuda.","Não ajuda-me.","Não eu ajuda."]],["Não ___ viste? (me)",["me"]],["Ela não me conhece.","Elle ne me connaît pas."]],
[119,"Futur proche : ir + infinitif","Vou trabalhar = je vais travailler. Seul ir est conjugué ; l’autre verbe reste à l’infinitif.",["Vamos sair amanhã.","Nous allons sortir demain."],["Ils vont étudier ?",["Vão estudar.","Vão estudam.","Vais estudar."]],["Eu ___ trabalhar amanhã. (ir)",["vou"]],["Nós vamos estudar amanhã.","Nous allons étudier demain."],["ir · présent",["eu","vou"],["tu","vais"],["ele/ela/você","vai"],["nós","vamos"],["eles/elas/vocês","vão"]]],
[16,"Raconter : parfait et imparfait","Le perfeito fait avancer le récit avec un événement achevé ; l’imperfeito installe le décor, l’habitude ou une action en cours. Le contexte détermine le choix.",["Chovia quando cheguei ao bairro.","Il pleuvait quand je suis arrivé dans le quartier."],["Quel temps décrit le décor ?",["Chovia","Choveu amanhã","Choverá"]],["Quando cheguei, ela ___. (dormir, imperfeito)",["dormia"]],["Chovia quando cheguei a casa.","Il pleuvait quand je suis arrivé à la maison."]],
[19,"Conseiller avec le subjonctif","Après aconselho que, é importante que ou espero que dans ces contextes, on emploie le conjuntivo. Attention aux irréguliers : ser → seja ; fazer → faça.",["Espero que tenhas tempo.","J’espère que tu auras le temps."],["Il est important qu’il étudie ?",["É importante que ele estude.","É importante que ele estuda.","É importante que ele estudar."]],["Espero que tu ___ bem. (estar, conjuntivo)",["estejas"]],["É importante que chegues cedo.","Il est important que tu arrives tôt."],["falar · conjuntivo présent",["eu","fale"],["tu","fales"],["ele/ela/você","fale"],["nós","falemos"],["eles/elas/vocês","falem"]]],
[152,"Faux amis : esquisito et pretender","Esquisito signifie souvent étrange, non exquis. Pretendo estudar signifie « j’ai l’intention d’étudier », non « je prétends étudier ». Assistir a uma aula signifie assister à un cours ; ajudar um colega signifie aider un camarade.",["Assisti à aula de português.","J’ai assisté au cours de portugais."],["Comment comprendre « Pretendo estudar » ?",["J’ai l’intention d’étudier.","Je prétends avoir étudié.","Je trouve les études étranges."]],["Ela assiste ___ aula. (a + a)",["à"]],["Quero ajudar o meu colega.","Je veux aider mon collègue."]],
[167,"Infinitif personnel","Après para, l’infinitif personnel peut exprimer un sujet explicite : para nós fazermos. Le français reformule souvent avec pour que nous…",["Trouxe o manual para nós estudarmos.","J’ai apporté le manuel pour que nous étudiions."],["Pour que nous fassions ?",["Para nós fazermos","Para nós fazerem","Para nós fazes"]],["É melhor eles ___. (sair, infinitif personnel)",["saírem"]],["Trouxe material para nós estudarmos.","J’ai apporté du matériel pour que nous étudiions."],["fazer · infinitif personnel",["eu","fazer"],["tu","fazeres"],["ele/ela","fazer"],["nós","fazermos"],["eles/elas","fazerem"]]],
[169,"Conditionnel de politesse et hypothèse","Poderia et gostaria atténuent une demande. Avec une hypothèse irréelle, le conditionnel peut répondre à se + imperfeito do conjuntivo.",["Poderia enviar o documento?","Pourriez-vous envoyer le document ?"],["Quelle demande est au conditionnel ?",["Gostaria de falar consigo.","Gosto de falar consigo.","Gostarei de falar consigo."]],["Se tivesse tempo, eu ___. (viajar, conditionnel)",["viajaria"]],["Gostaria de falar consigo amanhã.","J’aimerais parler avec vous demain."]],
[24,"Concession : embora et mesmo que","Embora et mesmo que introduisent généralement le conjuntivo, contrairement à apesar de + nom ou infinitif. En français, bien que appelle aussi le subjonctif.",["Embora seja difícil, vou tentar.","Bien que ce soit difficile, je vais essayer."],["Choisis la concession correcte.",["Embora seja caro, vale a pena.","Embora é caro, vale a pena.","Embora ser caro, vale a pena."]],["Mesmo que ___, vamos sair. (chover, conjuntivo)",["chova"]],["Embora seja difícil, vamos tentar.","Bien que ce soit difficile, nous allons essayer."]],
[195,"Futur du subjonctif","Pour une condition future après se ou quando, le portugais emploie souvent le futuro do conjuntivo. Le français utilise plutôt le présent après si et le futur après quand.",["Se tiver tempo, vou contigo.","Si j’ai le temps, je viens avec toi."],["Quand nous arriverons ?",["Quando chegarmos","Quando chegaramos","Quando chegaremos"]],["Se eles ___ cedo, saímos. (vir, futur du conjuntivo)",["vierem"]],["Quando tiver tempo, ligo.","Quand j’aurai le temps, j’appellerai."],["ter · futuro do conjuntivo",["eu","tiver"],["tu","tiveres"],["ele/ela/você","tiver"],["nós","tivermos"],["eles/elas/vocês","tiverem"]]],
[26,"Voix passive et accord","Avec ser + participe passé, le participe s’accorde avec le sujet passif. Avec ter dans un temps composé, le participe est normalement invariable.",["As amostras foram analisadas.","Les échantillons ont été analysés."],["Les conclusions ont été présentées ?",["As conclusões foram apresentadas.","As conclusões foram apresentado.","As conclusões têm apresentadas."]],["Os dados foram ___. (verificar)",["verificados"]],["Os resultados foram publicados ontem.","Les résultats ont été publiés hier."]],
[220,"Discours rapporté","Le discours indirect adapte souvent les personnes et les repères temporels ; après dit au passé, l’imparfait peut rapporter un présent. Si l’information est encore vraie, le présent est parfois possible.",["Ela disse que estava cansada naquele dia.","Elle a dit qu’elle était fatiguée ce jour-là."],["Rapport au passé de « Estou cansado » ?",["Ele disse que estava cansado.","Ele disse que estou cansado.","Ele disse que estaremos cansados."]],["Ela disse que ___ no dia seguinte. (vir, conditionnel dans un récit passé)",["viria"]],["Ele disse que chegaria tarde.","Il a dit qu’il arriverait tard."]],
[25,"Hypothèse irréelle : si… alors","Se + imperfeito do conjuntivo peut introduire une hypothèse irréelle ; le conditionnel présente sa conséquence. Compare se tivéssemos (si nous avions) et teríamos (nous aurions).",["Se tivéssemos mais tempo, terminaríamos hoje.","Si nous avions plus de temps, nous terminerions aujourd’hui."],["Quelle hypothèse irréelle ?",["Se pudesse, ajudaria.","Se poderia, ajudasse.","Se posso, ajudaria ontem."]],["Se nós ___ tempo, viajaríamos. (ter, imperfeito do conjuntivo)",["tivéssemos"]],["Se tivesse tempo, faria isso.","Si j’avais le temps, je ferais cela."],["ter · imperfeito do conjuntivo",["eu","tivesse"],["tu","tivesses"],["ele/ela/você","tivesse"],["nós","tivéssemos"],["eles/elas/vocês","tivessem"]]],
// C1
[252,"Le futur composé de conjecture","Pour suggérer un fait passé dont on n’a pas la preuve, le portugais peut employer le futur de ter et un participe. Le français utilise souvent le conditionnel passé. Le contexte distingue la conjecture d’une action future déjà achevée.",["A reunião terá terminado tarde.","La réunion se serait terminée tard."],["Quelle phrase exprime une hypothèse sur le départ d’hier ?",["Terão partido ontem.","Partiram ontem.","Tinham de partir ontem."]],["A encomenda ___ chegado ontem. (ter, futur simple)",["terá"]],["O aviso terá chegado tarde.","L’avis serait arrivé tard."]],
[264,"Le futur composé du subjonctif","Après quando ou assim que, pour présenter une action comme achevée avant une autre action future, emploie le futur du subjonctif de ter suivi du participe. Le français peut exprimer la même antériorité au futur antérieur de l’indicatif.",["Assim que tivermos chegado, ligamos.","Dès que nous serons arrivés, nous appellerons."],["Comment marquer l’achèvement futur après quando nós ?",["tivermos terminado","teremos terminado","tínhamos terminado"]],["Quando eles ___ lido o aviso, poderão decidir. (ter)",["tiverem"]],["Assim que tiveres pago, avisa.","Dès que tu auras payé, préviens-moi."]],
[274,"L’hypothèse sans se","Dans un registre soutenu, le verbe à l’imparfait du subjonctif peut précéder son sujet et introduire une hypothèse sans se. Pour une hypothèse passée, conjugue « ter » à l’imparfait du subjonctif et ajoute le participe, par exemple « tivessem chegado » au pluriel. En français, restitue généralement si.",["Tivesse eu sabido, teria telefonado.","Si j’avais su, j’aurais téléphoné."],["Que signifie « Fosse eu o autor, mudaria o título » ?",["Si j’étais l’auteur, je changerais le titre.","Puisque je suis l’auteur, je change le titre.","Même si je change le titre, je reste l’auteur."]],["___ os dados fiáveis, aceitaríamos a conclusão. (ser)",["fossem"]],["Tivesse eu previsto o atraso, teria avisado.","Si j’avais prévu le retard, j’aurais prévenu."]],
[283,"La proposition participiale","Une proposition détachée peut exprimer une action antérieure sans verbe conjugué. Le participe s’accorde avec son propre sujet. Le français peut recourir à une proposition introduite par une fois que.",["Concluída a análise, passámos à votação.","Une fois l’analyse terminée, nous sommes passés au vote."],["Quel début convient devant « as propostas, iniciou-se o debate » ?",["Apresentadas","Apresentado","Apresentando-se ontem"]],["___ os custos, escolheremos a proposta. (comparar, participe)",["comparados"]],["Ouvidas as partes, o conselho deliberou.","Les parties entendues, le conseil a statué."]],
[258,"La mésoclise dans le registre soutenu","À l’écrit soutenu, au futur et au conditionnel, un pronom complément peut s’insérer dans le verbe. Un mot négatif attire le pronom devant le verbe. À l’oral, une reformulation est souvent plus naturelle.",["Dir-lhe-ei a verdade.","Je lui dirai la vérité."],["Quelle forme négative correspond à « Dir-lhe-ei » ?",["Não lhe direi.","Não dir-lhe-ei.","Não direi-lhe."]],["Dar-___-ia razão. (à lui, pronom complément)",["lhe"]],["Enviar-lhe-emos o relatório amanhã.","Nous lui enverrons le rapport demain."]]
]
const grammarTopics=grammarRows.map((r,id)=>({
  id,lesson:r[0],level:lessons[r[0]].level,title:r[1],rule:r[2],example:r[3],
  question:r[4],cloze:r[5],order:r[6],table:r[7]||null
}))
// Orthographic practice: unlike vocabulary practice, accents distinguish forms.
function grammarNorm(value) {
  return String(value).normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ')
}
function grammarRecommendations(level,logs) {
  const dueKeys=new Set(reviewSchedule(logs).queue.map(x=>x.k))
  return grammarTopics.filter(x=>x.level===level).map(x=>({x,due:lessons[x.lesson].items.filter(i=>dueKeys.has(i.key)).length}))
    .sort((a,b)=>b.due-a.due||a.x.id-b.x.id)
}

let grammarLevel=null, grammarSession=null
function grammarCard() {
  return '<section class="card evaluation-card"><div><h2>🧩 Atelier de grammaire</h2><p>30 règles contrastives · conjugaison, accords et phrases.</p></div>'+
    button('Explorer la grammaire',"grammarOpen()",'opt')+'</section>'
}
function grammarOpen() {
  grammarLevel=stage
  go('grammar')
}
function grammarHome() {
  grammarSession=null
  grammarLevel ||= stage
  main.innerHTML='<div class="panel lab-panel grammar-panel">'+button(icon('back')+' Parcours',"go('home')",'ghost')+
    '<h1>Atelier de grammaire</h1><p>Compare le portugais et le français, puis entraîne-toi. Trois activités par sujet.</p>'+
    '<div class="card lab-filters"><label for="grammar-level">Niveau</label><select id="grammar-level" onchange="grammarLevel=this.value;grammarHome();document.querySelector(\'#grammar-level\').focus()">'+
    levels.map(l=>'<option'+(l===grammarLevel?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></div>'+
    '<div class="grid">'+grammarRecommendations(grammarLevel,p.logs).map(({x,due})=>button('<small>'+esc(x.level)+(due?' · '+due+' expression(s) de la leçon à revoir':'')+'</small>'+esc(x.title),'grammarStudy('+x.id+')','opt')).join('')+
    '</div><p class="sub">Les sujets associés aux leçons avec des expressions échues apparaissent en premier.</p></div>'
  focusPage()
}
function grammarRule(x) {
  return '<div class="hint"><h3>À retenir</h3><p>'+esc(x.rule)+'</p><p><b lang="pt-AO">'+esc(x.example[0])+'</b></p><p>'+esc(x.example[1])+'</p></div>'+
    (x.table?'<div class="grammar-table"><h3>'+esc(x.table[0])+'</h3><table><thead><tr><th scope="col">Personne</th><th scope="col">Forme</th></tr></thead><tbody>'+
    x.table.slice(1).map(([pron,form])=>'<tr><th scope="row" lang="pt-AO">'+esc(pron)+'</th><td lang="pt-AO">'+esc(form)+'</td></tr>').join('')+'</tbody></table></div>':'')
}
function grammarStudy(id) {
  const x=grammarTopics[id]
  if(!x)return
  grammarLevel=x.level
  grammarSession={x,step:0,answers:[],mode:'study',locked:false,assisted:false,picked:[]}
  main.innerHTML='<div class="panel lab-panel grammar-panel">'+button(icon('back')+' Sujets','grammarHome()','ghost')+
    '<div class="card lab-exercise"><small>'+esc(x.level)+'</small><h1>'+esc(x.title)+'</h1>'+grammarRule(x)+
    button('Commencer les exercices','grammarPractice()','primary')+'</div></div>'
  focusPage()
}
function grammarPractice() {
  if(grammarSession?.mode!=='study')return
  grammarSession.mode='practice'
  grammarRender()
}
function grammarOptions(x) {
  const shift=x.id%3
  return [0,1,2].map(i=>({index:(i+shift)%3,value:x.question[1][(i+shift)%3]}))
}
// Reverse or rotate a sentence's tokens; token IDs preserve duplicate occurrences.
function grammarTokens(text) {
  const list=text.split(' ').map((word,id)=>({word,id}))
  const rev=list.slice().reverse()
  if(rev.map(x=>x.word).join(' ')!==text)return rev
  return [...list.slice(1),list[0]]
}
function grammarRender() {
  const s=grammarSession,x=s.x
  if(s.step===3)return grammarResults()
  const activity=['Choisir la bonne forme','Compléter la phrase','Construire la phrase'][s.step]
  const prompt=s.step===0?x.question[0]:s.step===1?x.cloze[0]:x.order[1]
  main.innerHTML='<div class="panel lab-panel grammar-panel">'+button(icon('back')+' Sujets','grammarHome()','ghost')+
    '<div class="card lab-exercise"><small>'+esc(x.title)+' · '+(s.step+1)+' / 3</small><progress aria-label="Activité" max="3" value="'+(s.step+1)+'"></progress>'+
    '<h1>'+activity+'</h1><h2>'+esc(prompt)+'</h2>'+
    '<button class="ghost" id="grammar-help" onclick="grammarHelp()">Voir la règle</button><div id="grammar-hint" hidden></div>'+
    (s.step===0?'<div id="grammar-choices">'+grammarOptions(x).map(o=>button(esc(o.value),'grammarAnswer('+o.index+')','opt')).join('')+'</div>':
    s.step===1?'<form id="grammar-form" onsubmit="event.preventDefault();grammarAnswer(document.querySelector(\'#grammar-input\').value)"><label for="grammar-input">Forme portugaise (accents compris)</label><input id="grammar-input" lang="pt-AO" spellcheck="false" autocomplete="off" maxlength="100" required><button type="submit" class="opt">Vérifier</button></form>':
    '<p>Reconstitue l’ordre du modèle avec tous les mots. D’autres ordres peuvent être possibles en portugais.</p><div id="grammar-built" lang="pt-AO" role="status" class="grammar-built"></div>'+
    '<div id="grammar-tokens" class="row wrap"></div><div class="row wrap"><button id="grammar-undo" class="ghost" onclick="grammarUndo()">Annuler le dernier mot</button><button id="grammar-clear" class="ghost" onclick="grammarClear()">Effacer</button></div><button id="grammar-check" class="opt" onclick="grammarAnswer()">Vérifier</button>')+
    '<button id="grammar-skip" class="ghost" onclick="grammarAnswer(null)">Passer</button><div id="grammar-feedback" role="status"></div></div></div>'
  if(s.step===2){s.tokens=grammarTokens(x.order[0]);s.picked=[];grammarDrawTokens()}
  focusPage()
}
function grammarHelp() {
  const s=grammarSession
  if(!s||s.locked)return
  s.assisted=true
  $('#grammar-hint').innerHTML=grammarRule(s.x)
  $('#grammar-hint').hidden=false
  $('#grammar-help').disabled=true
  const revealed=$('#grammar-hint')
  revealed.tabIndex=-1
  revealed.focus()
}
function grammarDrawTokens(focusId) {
  const s=grammarSession
  $('#grammar-built').textContent=s.picked.map(id=>s.tokens.find(t=>t.id===id).word).join(' ')||'…'
  $('#grammar-tokens').innerHTML=s.tokens.map(t=>'<button type="button" class="opt" lang="pt-AO" data-token="'+t.id+'" onclick="grammarPick('+t.id+')"'+(s.picked.includes(t.id)?' disabled':'')+'>'+esc(t.word)+'</button>').join('')
  $('#grammar-check').disabled=s.picked.length!==s.tokens.length
  $('#grammar-undo').disabled=$('#grammar-clear').disabled=!s.picked.length
  if(focusId!==undefined) {
    const el=$('#grammar-tokens [data-token="'+focusId+'"]:not(:disabled)')||$('#grammar-tokens button:not(:disabled)')||$('#grammar-check')
    el.focus()
  }
}
function grammarPick(id) {
  const s=grammarSession
  if(!s||s.step!==2||s.locked||!s.tokens.some(t=>t.id===id)||s.picked.includes(id))return
  s.picked.push(id)
  grammarDrawTokens(id)
}
function grammarUndo() {
  const s=grammarSession
  if(!s||s.step!==2||s.locked||!s.picked.length)return
  grammarDrawTokens(s.picked.pop())
}
function grammarClear() {
  const s=grammarSession
  if(!s||s.step!==2||s.locked)return
  s.picked=[]
  grammarDrawTokens(-1)
}
function grammarAnswer(value) {
  const s=grammarSession
  if(!s||s.mode!=='practice'||s.locked||s.step>2)return
  const x=s.x
  if(value!==null&&s.step===0&&![0,1,2].includes(value))return
  if(value!==null&&s.step===1&&(typeof value!=='string'||!value.trim()))return
  if(value!==null&&s.step===2&&s.picked.length!==s.tokens.length)return
  const expected=s.step===0?[x.question[1][0]]:s.step===1?x.cloze[1]:[x.order[0]]
  const answer=s.step===2?s.picked.map(id=>s.tokens.find(t=>t.id===id).word).join(' '):value
  const ok=value!==null&&(s.step===0?value===0:expected.some(a=>grammarNorm(a)===grammarNorm(answer)))
  s.locked=true
  s.answers.push({ok,assisted:s.assisted,skipped:value===null})
  document.querySelectorAll('#grammar-choices button,#grammar-form input,#grammar-form button,#grammar-tokens button,#grammar-undo,#grammar-clear,#grammar-check,#grammar-skip,#grammar-help').forEach(el=>el.disabled=true)
  $('#grammar-feedback').innerHTML='<div class="hint"><h3>'+(value===null?'Activité passée':ok?'Muito bem !':'À retravailler')+'</h3>'+
    '<p>Modèle attendu : <b>'+expected.map(esc).join(' / ')+'</b></p><p>'+esc(x.rule)+'</p>'+
    (s.step===2?'<p>'+esc(x.order[1])+'</p><p>Ce résultat porte sur l’ordre du modèle proposé.</p>':'')+'</div>'+
    button(s.step===2?'Voir mon bilan':'Continuer','grammarNext()','opt')
  $('#grammar-feedback button').focus()
}
function grammarNext() {
  const s=grammarSession
  if(!s?.locked||s.step>2)return
  s.step++;s.locked=false;s.assisted=false
  grammarRender()
}
function grammarResults() {
  const s=grammarSession,x=s.x
  main.innerHTML='<div class="panel lab-panel grammar-panel">'+button(icon('back')+' Sujets','grammarHome()','ghost')+
    '<div class="card"><h1>Bilan de grammaire</h1><h2>'+s.answers.filter(x=>x.ok).length+' / 3 activités réussies</h2>'+
    ['Choix','Complétion','Construction'].map((label,i)=>'<p>'+label+' · '+(s.answers[i].skipped?'Passée':s.answers[i].ok?'Réussie':'À retravailler')+(s.answers[i].assisted?' · règle consultée':'')+'</p>').join('')+
    '<p>Ce bilan est temporaire et ne modifie ni les XP ni les échéances de révision.</p></div>'+
    '<div class="card"><h2>Pour continuer</h2>'+button('Revoir la leçon : '+esc(lessons[x.lesson].title),'start('+x.lesson+')','opt')+
    (due().length?button('Ouvrir les révisions du jour','start(-1)','opt'):'')+button('Reprendre le sujet','grammarStudy('+x.id+')','opt')+'</div></div>'
  focusPage()
}
