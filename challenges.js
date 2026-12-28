// Badges are derived from completed sessions. No separate rewards ledger.
const dailyThemes = [
  {title:'Un pas à Luanda', label:'expressions réussies', goal:3, count:s=>s.correct.size},
  {title:'Cap sur Benguela', label:'expressions travaillées', goal:5, count:s=>s.seen.size},
  {title:'Les voix de Huambo', label:'bonnes réponses', goal:4, count:s=>s.right},
  {title:'Escale à Cabinda', label:'séances terminées', goal:2, shortReview:true, count:s=>s.sessions}
]

function challengeDay(date, rows) {
  const theme = dailyThemes.at(reviewOrdinal(date) % dailyThemes.length)
  const score = {sessions:rows.length, right:0, correct:new Set(), seen:new Set()}
  for (const row of rows) {
    for (const {k,ok} of row.answers) {
      score.seen.add(k)
      if (ok) {score.right++; score.correct.add(k)}
    }
  }
  const count = theme.count(score)
  return {date, theme, count, complete:count>=theme.goal, played:rows.length>0}
}

function challengeSummary(groups, today=day()) {
  const end = reviewOrdinal(today)
  const week = Array.from({length:7}, (_,i)=>{
    const date = reviewDate(end-6+i)
    return challengeDay(date, groups.get(date)||[])
  })
  const wins = week.filter(d=>d.complete).length
  const active = week.filter(d=>d.played).length
  return {week, wins, active, current:week[6]}
}

function challengeCard(groups, home=false) {
  const {current,week,wins,active} = challengeSummary(groups)
  const {theme,count,complete} = current
  const days = week.map(({date,complete,played})=>{
    const label = complete ? 'Défi réussi' : played ? 'Séance effectuée' : 'Sans séance'
    const weekday = new Date(date+'T12:00:00').toLocaleDateString('fr',{weekday:'short'})
    return '<li class="'+(complete?'won':played?'played':'')+'"><span aria-hidden="true">'+
      weekday+'<b>'+(complete?'★':played?'●':'–')+'</b></span><span class="sr-only">'+
      date.split('-').reverse().join('/')+' · '+label+'</span></li>'
  }).join('')
  const badges = [
    [wins>=1, 'Première étoile'],
    [active>=3, 'Trois jours actifs'],
    [wins>=5, 'Cinq défis réussis']
  ].map(([earned,name])=>'<li class="'+(earned?'earned':'')+'">'+
    (earned?'✓ ':'')+name+'<span class="sr-only">'+(earned?' · obtenu':' · à découvrir')+'</span></li>').join('')
  return '<section class="card challenge" data-today="'+current.date+'" aria-label="Défi du jour">'+
    '<div class="row wrap spread"><small class="trophy">'+icon('trophy',20)+' Défi du jour</small><b class="daily-score">'+
    (complete?'★ Défi réussi':Math.min(count,theme.goal)+' / '+theme.goal)+'</b></div>'+
    '<h2 id="daily-title">'+theme.title+'</h2><p>'+theme.goal+' '+theme.label+
    ' dans les leçons ou les révisions.</p>'+
    '<progress aria-label="Défi du jour" max="'+theme.goal+'" value="'+Math.min(count,theme.goal)+'"></progress>'+
    (home&&!complete ? button('Continuer le défi','playChallenge()','opt') : '')+
    '<p class="sub">'+(complete?'Bravo ! Une étoile pour aujourd’hui. ':'Seules les séances terminées comptent. ')+
    'Nouveau défi à minuit, heure locale.</p>'+
    '<details'+(home?'':' open')+'><summary>7 derniers jours · '+wins+' / 7 défis réussis</summary>'+
    '<ol class="week-strip">'+days+'</ol><ul class="weekly-badges">'+badges+'</ul>'+
    '<p class="sub">Badges des sept derniers jours, sans XP supplémentaire. Une journée de pause ne supprime aucun XP.</p></details></section>'
}

function playChallenge() {
  // Recheck after a day change or a return from the background.
  const current = challengeSummary(groupHistory(p.logs)).current
  if (current.complete) return go('home')
  const draft = Object.values(p.drafts||{}).find(d=>d.id===-1 || lessons[d.id].level===stage)
  if (draft) return start(draft.id)
  const queue = due()
  // A one-item review alone cannot satisfy a distinct-expression challenge.
  if (queue.length>=5 || (queue.length && current.theme.shortReview)) return start(-1)
  const passed = new Set(p.logs.filter(l=>l.id>=0 && l.date<=day() && total([l]).ok>=4).map(l=>l.id))
  const list = orderedLessons(stage)
  start((list.find(l=>!passed.has(l.id))||list[reviewOrdinal(day())%list.length]).id)
}

// Refresh just the challenge, leaving the rest of the page and any draft alone.
function refreshChallenge() {
  if (typeof missions!=='undefined') missions.refresh()
  const card = document.querySelector('.challenge')
  if (!card || card.dataset.today===day()) return
  const plan = document.querySelector('#study-plan')
  if (plan && p.studyPlan && !plan.contains(document.activeElement)) {
    const expanded=plan.querySelector('details').open
    plan.outerHTML=planCard()
    document.querySelector('#study-plan details').open=expanded
  }
  const open = card.querySelector('details').open
  const focus = card.contains(document.activeElement) ? document.activeElement.localName : ''
  card.outerHTML = challengeCard(groupHistory(p.logs),route==='home')
  const nextCard = document.querySelector('.challenge')
  nextCard.querySelector('details').open = open
  if (focus) (nextCard.querySelector(focus)||nextCard.querySelector('summary')).focus({preventScroll:true})
}
function scheduleChallenge() {
  const midnight = new Date()
  midnight.setHours(24,0,0,0)
  setTimeout(()=>{refreshChallenge();scheduleChallenge()}, Math.max(1000,midnight-Date.now()))
}
scheduleChallenge()
document.addEventListener('visibilitychange',()=>{if(!document.hidden) refreshChallenge()})
