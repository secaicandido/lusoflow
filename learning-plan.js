// All recommendations are recalculated locally. No duplicate progress history.
const studyLabs = [
  ['Lire un document','literacyOpen()'],
  ['Pratiquer le vocabulaire à voix haute','openPronunciation()'],
  ['Écouter un dialogue','dialogueOpen()'],
  ['Construire des phrases','grammarOpen()'],
  ['Écrire un texte','literacyOpen()']
]

function skillSuggestion(profile, level, today) {
  const current = reviewOrdinal(today)
  const last = (profile.assessments||[]).filter(a=>{
    const age=current-reviewOrdinal(day(new Date(a.finished)))
    return a.level===level && age>=0 && age<30
  }).at(-1)
  if (!last) return null
  const skill=assessmentSummary(last).skills
    .map((s,i)=>({...s,i}))
    .filter(s=>s.ok<3 && s.assisted===0)
    .sort((a,b)=>a.ok-b.ok || a.i-b.i)[0]
  if (!skill) return null
  const [title,action]=studyLabs[skill.i]
  return {kind:'skill',title,action,
    reason:skill.name+' · '+skill.ok+'/'+skill.n+' à ta dernière évaluation '+level+'.'}
}

function buildStudyPlan(profile, level, today=day(), schedule=reviewSchedule(profile.logs,today)) {
  const logs=profile.logs.filter(l=>l.date<=today)
  const remaining=Math.max(0,Math.ceil((profile.time*60-total(logs.filter(l=>l.date===today)).sec)/60))
  const steps=[]
  const add=step=>{
    if (step && !steps.some(s=>s.action===step.action)) steps.push(step)
  }
  const draft=Object.values(profile.drafts||{}).find(d=>d.id===-1 || lessons[d.id].level===level)
  if (draft) add({kind:'resume',title:draft.id===-1?'Reprendre la révision':'Reprendre · '+lessons[draft.id].title,
    action:'start('+draft.id+')',reason:draft.answers.length+'/'+draft.keys.length+' réponses déjà enregistrées.'})
  if (profile.assessmentDraft?.level===level)
    add({kind:'assessment',title:'Poursuivre mon évaluation',action:'assessmentQuestion()',
      reason:'Évaluation '+level+' en cours · '+profile.assessmentDraft.answers.length+'/20 réponses.'})
  if (schedule.queue.length) add({kind:'review',title:'Réviser les expressions dues',action:'start(-1)',
    reason:schedule.queue.length+' à revoir, tous niveaux confondus. Jusqu’à cinq par séance.'})
  add(skillSuggestion(profile,level,today))

  const passed=new Set(logs.filter(l=>l.id>=0 && total([l]).ok>=4).map(l=>l.id))
  const list=orderedLessons(level,profile.goal)
  const recent=logs.filter(l=>l.id>=0 && lessons[l.id].level===level)
    .sort((a,b)=>a.date.localeCompare(b.date)).slice(-3)
  const performance=total(recent)
  const struggling=recent.length>=2 && performance.ok/performance.n<0.6
  const recentMiss=recent.slice().reverse().find(l=>total([l]).ok<4 && !passed.has(l.id))
  if (struggling && recentMiss) add({kind:'support',title:'Réécouter · '+lessons[recentMiss.id].title,
    action:'openPronunciation('+recentMiss.id+')',
    reason:'Moins de 60 % de bonnes réponses sur tes '+recent.length+' dernières séances de leçon. Écoute ou lis avant de réessayer.'})
  const nextLesson=list.find(l=>!passed.has(l.id))
  if (nextLesson) add({kind:'lesson',title:nextLesson.title,action:'start('+nextLesson.id+')',
    reason:level===levels[0]?'Les bases dans l’ordre du parcours.':
      nextLesson.g===profile.goal?'Ton objectif · '+goals[profile.goal]+'.':'Prochaine leçon à valider en '+level+'.'})
  else add({kind:'level',title:'Faire le point en '+level,action:"go('assessment')",
    reason:'Toutes les leçons de ce niveau sont validées. Ton niveau ne change pas automatiquement.'})
  const [title,action]=studyLabs[[2,1,0,4][profile.goal]]
  add({kind:'goal',title,action,reason:'Entraînement libre pour ton objectif · '+goals[profile.goal]+'.'})
  if (steps.length<3) add({kind:'variety',title:'Explorer une règle',action:'grammarOpen()',
    reason:'Varie les activités après ta séance.'})
  // A short budget calls for one suggestion. These are choices, not timed tasks.
  const limit=remaining===0?0:remaining<=5?1:remaining<=10?2:3
  return {remaining, steps:steps.slice(0,limit)}
}

function planCard(schedule) {
  const enabled=p.studyPlan===true
  const toggle=button(enabled?'Désactiver mes suggestions':'Activer mes suggestions',
    'toggleStudyPlan()', 'ghost').replace('<button','<button id="plan-toggle"')
  const heading='<section id="study-plan" class="card learning" aria-label="Suggestions personnalisées">'+
    '<h2 id="plan-title" tabindex="-1">Mon plan du jour</h2>'
  if (!enabled) return heading+'<p>Des idées selon ton objectif, ton temps et tes résultats. Calcul sur cet appareil, sans IA.</p>'+toggle+'</section>'
  const plan=buildStudyPlan(p,stage,day(),schedule)
  const options=plan.steps.map(s=>'<li data-kind="'+s.kind+'">'+
    button(esc(s.title),s.action,'opt')+'<p class="sub">'+esc(s.reason)+'</p></li>').join('')
  return heading+'<p class="plan-budget">'+stage+' · '+esc(goals[p.goal])+' · '+(plan.remaining?
    plan.remaining+' min restantes sur '+p.time:'Objectif du jour atteint !')+'</p>'+
    (plan.remaining?'<p>Choisis une activité. Les leçons et les révisions terminées alimentent ton compteur.</p><ol>'+options+'</ol>':
      '<p>Tu peux faire une pause ou continuer librement dans le parcours.</p>')+
    button('Choisir une autre activité', 'togglePlanChoices(this)', 'ghost')
      .replace('<button','<button aria-controls="plan-choices" aria-expanded="false"')+
    '<div id="plan-choices" hidden><p class="sub">Pour cette fois seulement. Ton objectif et tes séances en cours sont conservés.</p>'+
    button('Écouter un dialogue','dialogueOpen()','opt')+
    button('Lire un document','literacyOpen()','opt')+
    button('Pratiquer dans le lexique', "go('book')",'opt')+
    '</div>'+
    '<details><summary>Comment sont choisies les activités ?</summary><p>Priorité aux séances en cours, puis aux révisions et aux difficultés récentes. Une évaluation des 30 derniers jours peut orienter ton entraînement. Tu gardes le choix du niveau.</p>'+
    '<p>Le calcul reste local. Seul ton choix d’activer ces suggestions est ajouté à ton profil.</p>'+toggle+'</details></section>'
}

function toggleStudyPlan() {
  if (p.studyPlan===true) delete p.studyPlan
  else p.studyPlan=true
  save()
  $('#study-plan').outerHTML=planCard()
  $('#plan-title').focus()
}

function togglePlanChoices(control) {
  const choices = $('#plan-choices')
  choices.hidden = !choices.hidden
  control.setAttribute('aria-expanded', String(!choices.hidden))
}
