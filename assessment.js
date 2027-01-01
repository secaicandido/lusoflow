// End-of-level practice assessment. Independent of lesson XP and placement.
const assessmentModes = ['Compréhension écrite', 'Vocabulaire en contexte', 'Écoute assistée', 'Ordre des mots', 'Traduction écrite']
const assessmentSize = 20
const assessmentVersion = 1
function assessmentPlan(level) {
  if (!levels.includes(level)) throw Error('Niveau inconnu')
  const used = new Set(), plan = []
  for (let g = 0; g < goals.length; g++) {
    const pool = shuffle(byLevel.get(level).filter(l => l.g === g).flatMap(l => l.items))
    // Select the constrained word-order task first.
    for (const mode of [3, 0, 1, 2, 4]) {
      const x = pool.find(x => !used.has(x.key) && (mode !== 3 || new Set(x.pt.split(' ')).size > 1))
      if (!x) throw Error('Banque insuffisante')
      used.add(x.key)
      plan.push({ k: x.key, mode })
    }
  }
  return shuffle(plan)
}
function validAssessment(a, complete) {
  if (!a || a.version !== assessmentVersion || !levels.includes(a.level) ||
      typeof a.uid !== 'string' || !/^[a-zA-Z0-9-]{1,80}$/.test(a.uid) ||
      !Array.isArray(a.plan) || a.plan.length !== assessmentSize ||
      !Array.isArray(a.answers) || (complete ? a.answers.length !== assessmentSize : a.answers.length >= assessmentSize) ||
      !Number.isSafeInteger(a.created) || a.created < 0 || a.created > 8640000000000000) return false
  const keys = new Set(), pairs = new Set()
  for (const q of a.plan) {
    if (!q || !Number.isInteger(q.k) || !corpus[q.k] || !Number.isInteger(q.mode) || !assessmentModes[q.mode] ||
        lessons[corpus[q.k].id].level !== a.level || keys.has(q.k) ||
        (q.mode === 3 && new Set(corpus[q.k].pt.split(' ')).size < 2)) return false
    const pair = lessons[corpus[q.k].id].g + ':' + q.mode
    if (pairs.has(pair)) return false
    pairs.add(pair); keys.add(q.k)
  }
  if (!complete && a.revealed !== undefined && (a.revealed !== true || a.plan[a.answers.length].mode !== 2)) return false
  if (complete && (!Number.isSafeInteger(a.finished) || a.finished < a.created || a.finished > 8640000000000000)) return false
  return a.answers.every((x,i) => x && typeof x.ok === 'boolean' && typeof x.assisted === 'boolean' &&
    (!x.assisted || a.plan[i].mode === 2))
}
function cleanAssessments(data) {
  const attempts = Array.isArray(data.assessments) ? data.assessments : []
  data.assessments = [...new Map(attempts.filter(a => validAssessment(a,true)).map(a => [a.uid,a])).values()]
    .sort((a,b) => a.finished-b.finished)
  if (!validAssessment(data.assessmentDraft,false) || data.assessments.some(a => a.uid === data.assessmentDraft.uid))
    delete data.assessmentDraft
  return data
}
// Only combine identical attempts or an exact continuation. Never silently
// replace the single draft slot with a different assessment on another device.
function mergeAssessments(remote, local, data) {
  const attempts = new Map()
  for (const profile of [remote, local]) {
    const {assessments, assessmentDraft} = cleanAssessments(structuredClone(profile || {}))
    for (const a of [...assessments, ...(assessmentDraft ? [assessmentDraft] : [])]) {
      const other = attempts.get(a.uid)
      if (!other) { attempts.set(a.uid, a); continue }
      const [first, last] = a.answers.length < other.answers.length ? [a, other] : [other, a]
      if (first.level !== last.level || first.created !== last.created ||
          first.plan.some(({k, mode}, i) => k !== last.plan[i].k || mode !== last.plan[i].mode) ||
          first.answers.some(({ok, assisted}, i) =>
            ok !== last.answers[i].ok || assisted !== last.answers[i].assisted)) return null
      if (first.revealed) {
        if (first.answers.length === last.answers.length) last.revealed = true
        else if (!last.answers[first.answers.length].assisted) return null
      }
      attempts.set(a.uid, last)
    }
  }
  data.assessments = []
  delete data.assessmentDraft
  for (const a of attempts.values()) {
    if (a.answers.length === assessmentSize) data.assessments.push(a)
    else if (data.assessmentDraft) return null
    else data.assessmentDraft = a
  }
  return cleanAssessments(data)
}
function assessmentSummary(a) {
  const skills = assessmentModes.map((name,mode) => {
    const results = a.answers.filter((_,i)=>a.plan[i].mode===mode)
    return {name, ok: results.filter(x=>x.ok).length, n:results.length, assisted:results.filter(x=>x.assisted).length}
  })
  const topics = goals.map((name,g) => {
    const results = a.answers.filter((_,i)=>lessons[corpus[a.plan[i].k].id].g===g)
    return {name, ok:results.filter(x=>x.ok).length, n:results.length}
  })
  const ok = a.answers.filter(x=>x.ok).length
  return {ok, score:ok*5, skills, topics, passed:ok>=16 && skills.every(x=>x.ok>=2)}
}
function assessmentCard() {
  const last = (p.assessments || []).filter(a=>a.level===stage).at(-1)
  return '<section class="card evaluation-card"><div><h2>Évaluation de fin de niveau</h2><p>' +
    (last ? stage+' · Dernier résultat : '+assessmentSummary(last).score+' %' : '20 questions pour faire le point sur tes acquis.') +
    '</p></div>'+button(p.assessmentDraft?'Reprendre ou consulter':'Évaluations', "go('assessment')", 'opt')+'</section>'
}
function assessmentHome() {
  const d = p.assessmentDraft, attempts=p.assessments || []
  main.innerHTML = '<div class="panel assessment-panel"><h1>Mes évaluations</h1><p>Un bilan de pratique, distinct du test de placement. Les questions sont tirées des leçons du niveau. Il ne s’agit pas d’un examen officiel du CECRL.</p>'+
    (d ? '<section class="card"><h2>Évaluation en cours · '+d.level+'</h2><p>'+d.answers.length+' / 20 réponses enregistrées</p>'+next('Reprendre l’évaluation','assessmentQuestion()')+button('Abandonner','assessmentDiscard()','ghost')+'</section>' : '')+
    '<section class="card"><h2>Choisir un niveau</h2><p>20 questions · 5 types de tâches · sans chronomètre ni XP. Objectif : 80 % au total et au moins 2/4 dans chaque type.</p><div class="stack">'+
    levels.map((l,i)=>button(l+' · '+(attempts.filter(a=>a.level===l).length?'Repasser':'Commencer'), 'assessmentStart('+i+')','opt spread')).join('')+
    '</div></section><h2>Historique</h2>'+
    (attempts.length ? attempts.slice().reverse().map(a=>'<section class="card row wrap spread"><div><b>'+a.level+' · '+assessmentSummary(a).score+' %</b><p class="sub">'+new Date(a.finished).toLocaleDateString('fr')+' · '+(assessmentSummary(a).passed?'Objectif atteint':'À consolider')+'</p></div>'+button('Voir le bilan','assessmentResult(\''+a.uid+'\')','opt')+'</section>').join('') : '<p>Aucune évaluation terminée.</p>')+
    '</div>'
}
function assessmentStart(i) {
  if (!levels[i] || !p.ready) return
  if (p.assessmentDraft && !confirm('Remplacer l’évaluation en cours ?')) return
  p.assessmentDraft={version:assessmentVersion,uid:crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2),level:levels[i],created:Date.now(),plan:assessmentPlan(levels[i]),answers:[]}
  save(); assessmentQuestion()
}
function assessmentDiscard() {
  if (!p.assessmentDraft || !confirm('Abandonner cette évaluation ? Les séances terminées restent enregistrées.')) return
  delete p.assessmentDraft; save(); go('assessment')
}
let assessmentView=null
function assessmentQuestion() {
  const d=p.assessmentDraft
  if (!d) return go('assessment')
  stopPortuguese()
  const n=d.answers.length, q=d.plan[n], x=corpus[q.k]
  route='assessment'; quiz=null; topbar()
  const v=assessmentView={uid:d.uid,n,mode:q.mode,assisted:d.revealed===true,order:[],words:[]}
  const prompts=['Que signifie cette expression ?', 'Choisis l’expression correspondante en portugais.', 'Écoute puis choisis le sens.', 'Remets les mots dans l’ordre.', 'Traduis en portugais.']
  let prompt=q.mode===0?'<span lang="pt-AO">'+esc(x.pt)+'</span>':esc(x.fr), body=''
  if (q.mode===2) prompt=audioButton('assessmentAudio()')+button('Afficher la transcription','assessmentReveal()','ghost')+'<p id="evaluation-transcript" lang="pt-AO" aria-live="polite" hidden></p>'
  if ([0,1,2].includes(q.mode)) {
    const prop=q.mode===1?'pt':'fr'
    const options=shuffle([x,...shuffle(lessons[x.id].items.filter(y=>y.key!==x.key)).slice(0,3)])
    body=options.map(a=>button(prop==='pt'?'<span lang="pt-AO">'+esc(a[prop])+'</span>':esc(a[prop]),'assessmentChoice('+a.key+','+n+')','opt')).join('')
  } else if (q.mode===3) {
    v.words=shuffle(x.pt.split(' '))
    if(v.words.join(' ')===x.pt) v.words.push(v.words.shift())
    body='<p class="sr-only">Choisis les mots dans l’ordre. Sélectionne un mot ajouté pour le retirer.</p><div id="evaluation-tokens" role="group" aria-label="Construction de la phrase"></div><p id="evaluation-token-status" class="sr-only" role="status"></p>'+button('Valider','assessmentSubmit('+n+')','primary')
  } else body='<form onsubmit="event.preventDefault();assessmentSubmit('+n+')"><label for="evaluation-reply">Ta réponse</label>'+translationField('evaluation-reply',x)+'<p class="sub">Tu peux omettre les accents. Un accent différent peut changer le sens. Les variantes enregistrées sont acceptées.</p><button class="primary">Valider</button></form>'
  main.innerHTML='<div class="panel assessment-panel"><div class="row wrap spread">'+button('Quitter et garder','go(\'assessment\')','ghost')+'<b>'+d.level+' · '+(n+1)+'/20</b></div><progress aria-label="Progression de l’évaluation" max="20" value="'+n+'"></progress><section class="card"><small>'+assessmentModes[q.mode]+'</small><h2>'+prompts[q.mode]+'</h2><div class="row wrap big">'+prompt+'</div><div class="stack" id="evaluation-answers">'+body+'</div><p class="sub">Les corrections seront affichées à la fin.</p>'+button('Passer cette question','assessmentAnswer(false,'+n+')','ghost')+'</section></div>'
  if(q.mode===3) assessmentTokens()
  if(q.mode===2 && v.assisted) assessmentReveal()
  else if(q.mode===2 && sound) assessmentAudio()
  focusPage()
}
function currentAssessment(n) {
  const d=p.assessmentDraft,v=assessmentView
  return route==='assessment' && $('#evaluation-answers') && d && v && v.uid===d.uid && n===v.n && n===d.answers.length
}
function assessmentAudio() {
  const v=assessmentView
  if(!v || !currentAssessment(v.n) || v.mode!==2) return
  playPortuguese(corpus[p.assessmentDraft.plan[v.n].k], {
    button: $('.big .round'),
    failed() {
      if (assessmentView === v && currentAssessment(v.n)) assessmentReveal()
    },
  })
}
function assessmentReveal() {
  const v=assessmentView
  if(!v || !currentAssessment(v.n) || v.mode!==2) return
  v.assisted=true
  p.assessmentDraft.revealed=true; save()
  const el=$('#evaluation-transcript')
  el.hidden=false; el.textContent=corpus[p.assessmentDraft.plan[v.n].k].pt
}
function assessmentTokens(focusIndex, removed=false) {
  const v=assessmentView
  $('#evaluation-tokens').innerHTML='<div class="words row wrap">'+v.order.map((i,j)=>button('<span lang="pt-AO">'+esc(v.words[i])+'</span>','assessmentToken('+j+',true)','selected').replace('<button','<button aria-label="Retirer '+esc(v.words[i])+'"')).join('')+'</div><div class="row wrap">'+v.words.map((w,i)=>v.order.includes(i)?'':button('<span lang="pt-AO">'+esc(w)+'</span>','assessmentToken('+i+',false)').replace('<button','<button aria-label="Ajouter '+esc(w)+'"')).join('')+'</div>'
  $('#evaluation-answers .primary').disabled=v.order.length!==v.words.length
  if(focusIndex!==undefined) {
    $('#evaluation-token-status').textContent=v.order.map(i=>v.words[i]).join(' ')||'Phrase vide'
    const buttons=[...$('#evaluation-tokens').querySelectorAll('button')]
    const preferred=removed?'assessmentToken('+focusIndex+',false)':null
    const target=buttons.find(b=>b.getAttribute('onclick')===preferred)
      || buttons.find(b=>b.getAttribute('onclick')?.endsWith(',false)'))
      || $('#evaluation-answers .primary')
    target?.focus()
  }
}
function assessmentToken(i,remove) {
  const v=assessmentView
  if(!v || !currentAssessment(v.n) || v.mode!==3) return
  const index=remove?v.order[i]:i
  if(remove) v.order.splice(i,1)
  else if(!v.order.includes(i) && i>=0 && i<v.words.length) v.order.push(i)
  assessmentTokens(index,remove)
}
function assessmentChoice(k,n) {
  if(!currentAssessment(n) || ![0,1,2].includes(assessmentView.mode)) return
  assessmentAnswer(k===p.assessmentDraft.plan[n].k,n)
}
function assessmentSubmit(n) {
  if(!currentAssessment(n)) return
  const v=assessmentView,x=corpus[p.assessmentDraft.plan[n].k]
  if(v.mode===3 && v.order.length===v.words.length) assessmentAnswer(accepts(x,v.order.map(i=>v.words[i]).join(' ')),n)
  if(v.mode===4 && norm($('#evaluation-reply').value)) assessmentAnswer(accepts(x,$('#evaluation-reply').value),n)
}
function assessmentAnswer(ok,n) {
  if(!currentAssessment(n) || typeof ok!=='boolean') return
  const d=p.assessmentDraft
  d.answers.push({ok,assisted:assessmentView.assisted})
  delete d.revealed
  if(d.answers.length===assessmentSize) {
    d.finished=Math.max(Date.now(),d.created)
    p.assessments ??= []; p.assessments.push(d); delete p.assessmentDraft
    save(); assessmentResult(d.uid)
  } else {save(); assessmentQuestion()}
}
function assessmentResult(uid) {
  const a=(p.assessments||[]).find(x=>x.uid===uid)
  if(!a) return go('assessment')
  stopPortuguese()
  route='assessment'; topbar()
  const s=assessmentSummary(a), wrong=a.plan.filter((_,i)=>!a.answers[i].ok), assisted=s.skills[2].assisted
  const bar=x=>'<div class="eval-meter"><div class="row spread"><b>'+esc(x.name)+'</b><span>'+x.ok+'/'+x.n+'</span></div><progress aria-label="'+esc(x.name)+'" max="'+x.n+'" value="'+x.ok+'"></progress></div>'
  main.innerHTML='<div class="panel assessment-panel">'+button('Toutes les évaluations',"go('assessment')",'ghost')+
    '<section class="card center evaluation-result"><small>'+a.level+' · Bilan de pratique</small><h1>'+s.score+' %</h1><p class="'+(s.passed?'good':'hint')+'">'+(s.passed?'Objectif atteint · Parabéns !':'À consolider · Continua !')+'</p><p>'+s.ok+'/20 bonnes réponses. Aucun XP ajouté.</p><p>Seuil : 16/20 et au moins 2/4 dans chaque type de tâche.</p></section>'+
    '<section class="card"><h2>Par type de tâche</h2>'+s.skills.map(bar).join('')+'<p class="sub">'+assisted+'/4 questions d’écoute avec transcription. L’écoute est assistée : ce résultat ne mesure pas la compréhension orale indépendante.</p></section>'+
    '<section class="card"><h2>Par situation</h2>'+s.topics.map(bar).join('')+'</section>'+
    '<section class="card"><h2>Révision conseillée</h2>'+(wrong.length?wrong.map(q=>{const x=corpus[q.k],l=lessons[x.id];return '<div class="eval-correction"><b lang="pt">'+esc(x.pt)+'</b><p>'+esc(x.fr)+'</p><p class="hint">'+esc(tips[x.key]||l.note)+'</p>'+button('Revoir · '+esc(l.title),'start('+l.id+')','opt')+'</div>'}).join(''):'<p>Aucune erreur sur cet échantillon. Continue à pratiquer dans des situations nouvelles.</p>')+'</section>'+
    '<p class="sub">Ce bilan ne certifie pas un niveau. La production orale et écrite libre nécessite un retour humain.</p>'+button('Repasser cette évaluation','assessmentStart('+levels.indexOf(a.level)+')','primary')+'</div>'
  focusPage()
}
