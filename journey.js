// Home is derived from the existing lesson order, saved drafts and completed sessions.
function courseHero(list, lesson, today) {
  const following = levels[levels.indexOf(stage)+1]
  const draft = lesson && p.drafts?.[lesson.id]
  const action = lesson
    ? next(draft ? 'Reprendre' : 'Commencer', `start(${lesson.id})`)
    : following ? next('Passer au niveau '+following, `chooseLevel('${following}')`)
      : next('Voir mes progrès', "go('stats')")
  const status = lesson ? 'Prochaine leçon · '+(list.indexOf(lesson)+1)+' / '+list.length : 'Niveau terminé'
  return `<div class="hero card">
    <div class="vista">${savanna(true)}${kiala(lesson?'hello':'cheer')}</div>
    <div class="hero-copy">
      <small><span>${stage}</span> ${status}</small>
      <h2>${lesson ? esc(lesson.title) : 'Parabéns !'}</h2>
      <p>${icon('clock',17)} Objectif du jour <b id="daily-summary">${Math.floor(today.sec/60)} / ${p.time} min</b></p>
      <progress id="daily-progress" aria-label="Objectif quotidien" max="${p.time*60}" value="${today.sec}"></progress>
      ${action}
    </div>
  </div>`
}

function pathRow(lesson, index, passed, current) {
  const draft = p.drafts?.[lesson.id]
  const state = draft ? 'Reprendre · '+draft.answers.length+'/'+draft.keys.length
    : passed ? 'Acquise' : current ? 'À suivre' : goals[lesson.g]
  const style = draft ? 'paused' : passed ? 'passed' : current ? 'up-next' : ''
  const symbol = draft || current ? icon('play',20) : passed ? icon('check') : index+1
  return `<li><button type="button" class="path-stop ${style}" onclick="start(${lesson.id})"${current?' aria-current="step"':''}>
    <span class="waypoint" aria-hidden="true">${symbol}</span>
    <span class="stop-info"><small><span class="sr-only">Leçon ${index+1} · </span>${state}</small> ${esc(lesson.title)}</span>${icon('chevron',18)}</button></li>`
}

function coursePath(list, lesson, done) {
  const acquired = list.filter(l=>done.has(l.id)).length
  const current = list.indexOf(lesson)
  let groups = ''
  for (let i=0;i<list.length;i+=5) {
    const rows = list.slice(i,i+5)
    const hit = rows.filter(l=>done.has(l.id)).length
    const active = current>=i && current<i+rows.length
    const expand = active || (current<0 && !i) || rows.some(l=>p.drafts?.[l.id])
    groups += `<details class="unit"${expand?' open':''}>
      <summary><strong>Leçons ${i+1} à ${i+rows.length}</strong>
        <span class="unit-tally">${hit} / ${rows.length}<span class="sr-only"> acquises</span></span>
        ${icon('down',18)}</summary>
      <ol start="${i+1}">${rows.map((x,j)=>pathRow(x,i+j,done.has(x.id),x===lesson)).join('')}</ol>
    </details>`
  }
  return `<div class="course-path">
    <div class="path-heading row spread wrap"><h2 id="path-title" tabindex="-1">Mon parcours</h2>
      <span class="acquired">${icon('check',18)} ${acquired} / ${list.length} acquises</span></div>
    <div class="levels" role="group" aria-label="Niveau de portugais">${levels.map(level=>
      `<button type="button" onclick="selectStage('${level}')" aria-pressed="${stage===level}">${level}</button>`).join('')}</div>
    ${current>=5 ? button('Aller à la leçon '+(current+1)+icon('down',17),'jumpToCurrent()','jump-current') : ''}
    <div class="grid trail">${groups}</div>
    <p class="sub">4 bonnes réponses sur 5 pour valider une leçon.</p></div>`
}

function selectStage(level) {
  if (stage!==level) chooseLevel(level)
  const selected = $('.levels [aria-pressed=true]')
  selected.focus({preventScroll:true})
  $('#path-title').scrollIntoView({block:'start'})
}

function jumpToCurrent() {
  const stop = $('.path-stop[aria-current=step]')
  if (!stop) return
  stop.closest('details').open = true
  stop.focus({preventScroll:true})
  stop.scrollIntoView({block:'center'})
}

function jumpToArea(selector) {
  const target = $(selector)
  target.tabIndex = -1
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
}

function workshops() {
  const items = [
    ['mic','Prononciation','Pratiquer à l’oral','openPronunciation()'],
    ['chat','Conversations','Explorer les dialogues','dialogueOpen()'],
    ['type','Grammaire','Explorer la grammaire','grammarOpen()'],
    ['edit','Lecture et écriture','Explorer les textes','literacyOpen()'],
  ]
  return `<div class="workshops card"><h2 id="workshop-title">Ateliers</h2>${items.map(([symbol,title,label,action])=>
    button(`<span class="tile">${icon(symbol)}</span><span>${title}<span class="sr-only"> · ${label}</span></span>${icon('chevron',18)}`,action,'workshop')).join('')}</div>`
}

function dashboard(list, lesson, done, today, schedule, groups) {
  return `<div class="welcome-row row spread wrap">
    <h1>Olá, ${esc(p.name)} !</h1>
    <div id="favorite-home">${typeof medals!=='undefined' ? medals.home() : ''}</div>
    <div class="points row"><b>${icon('fire',21)} ${streak()} j<span class="sr-only"> de suite</span></b><b>${icon('star',20)} ${total(p.logs).xp} XP</b></div></div>
    ${resumeCards()}
    <div class="dashboard">
      <div class="journey">
        ${courseHero(list, lesson, today)}
        <div class="shortcuts">
          ${button(icon('trophy',19)+'Défi',`jumpToArea('#daily-title')`)}
          ${button(icon('book',19)+'Ateliers',`jumpToArea('#workshop-title')`)}
          ${button(icon('review',19)+'Révisions',`jumpToArea('#review-title')`)}
          ${button(icon('target',19)+'Mon plan',`jumpToArea('#plan-title')`)}
        </div>
        ${coursePath(list, lesson, done)}
      </div>
      <div class="tools">
        ${challengeCard(groups,true)}
        ${typeof missions!=='undefined' ? missions.section() : ''}
        ${workshops()}
        ${reviewCard(true,schedule)}
        ${planCard(schedule)}
        ${assessmentCard()}
        ${button(icon('path',18)+'Retour aux leçons',`jumpToArea('#path-title')`,'ghost return-path')}
      </div>
    </div>`
}

// Show a newly earned badge only in the recap of the session that earned it.
function achievements(logs, xp=total(logs).xp) {
  return [
    ['Premier pas',logs.some(l=>l.answers.length)],
    ['Sans faute',logs.some(l=>l.answers.length && l.answers.every(a=>a.ok))],
    ['100 XP',xp>=100],
    ['7 jours',longest(logs)>=7],
  ].filter(([,earned])=>earned).map(([title])=>title)
}
function sessionBanner(last, badges) {
  const success = total([last]).ok >= last.answers.length*.8
  const previous = achievements(p.logs.filter(log=>log!==last))
  const earned = badges.filter(title=>!previous.includes(title))
  return `<div class="center recap">
    <div class="ovation">${success || earned.length ? celebrate():''}${kiala(success?'cheer':'encourage')}</div>
    <h1 lang="pt-AO">${rippleText(success?'Muito bem !':'Continua !')}</h1>
    <p>Session terminée · ${last.id<0?'Révision':esc(lessons[last.id].title)}</p>
    ${earned.length?`<div class="new-badges"><b>${earned.length===1?'Nouveau badge':'Nouveaux badges'}</b>
      ${earned.map(title=>`<span>${icon('trophy',18)}${title}</span>`).join('')}</div>`:''}
  </div>`
}
