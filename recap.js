function weekTiles(week) {
  return '<div class="week-tiles">' + week.map(({date,played}, i) => {
    const weekday = new Date(date+'T12:00:00').toLocaleDateString('fr',{weekday:'short'})
    return `<div style="--i:${i}" class="${played?'studied':''}">
      <span>${weekday.replace('.','')}</span>
      <b>${played?icon('check',22):'–'}</b>
    </div>`
  }).join('') + '</div>'
}

function weekMedal() {
  return `<div class="medal">${[0,1,2].map(i =>
    `<span style="--i:${i}">${icon('star',52)}</span>`).join('')}</div>`
}

function weekRing(percent) {
  return `<div class="week-ring">${kiala('hello',true)}
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="white" stroke-width="10"/>
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="10"
        pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-percent}"/>
    </svg></div>`
}

// One rolling seven-day window shared with the challenges. Reviews count as
// sessions. Use total() once across the week so repeated expressions count once.
function mountWeek(root, groups) {
  const {week,active} = challengeSummary(groups)
  if (!active) {
    root.innerHTML = `<div class="week-empty">${icon('path',30)}<div><b>Mes 7 derniers jours</b>
      <p>Termine une leçon ou une révision pour découvrir ton bilan de la semaine.</p></div></div>`
    return
  }
  const sessions = week.flatMap(d => groups.get(d.date) || [])
  const {xp,ok,n,words} = total(sessions)
  const precision = Math.round(ok / n * 100)
  const days = week.filter(d=>d.played).map(d=>d.date.slice(5).split('-').reverse().join('/'))
  const scenes = [
    {name:'Rythme', symbol:'path', value:active, unit:active===1?'jour de pratique':'jours de pratique',
      detail:sessions.length===1?'1 séance terminée':sessions.length+' séances terminées',
      art:weekTiles(week), extra:'Dates de pratique, '+days.join(', ')},
    {name:'XP', symbol:'star', value:xp, unit:xp===0?'XP':'XP gagnés',
      detail:!xp?'Chaque bonne réponse vaut 10 XP':words===1?'1 expression réussie':words+' expressions réussies',
      art:weekMedal()},
    {name:'Précision', symbol:'target', value:precision, suffix:' %', unit:'de réussite',
      detail:ok+(ok===1?' bonne réponse sur ':' bonnes réponses sur ')+n, art:weekRing(precision)},
  ]
  root.innerHTML = `<section class="week" aria-labelledby="week-title">
    <div class="row spread"><h2 id="week-title">Mes 7 derniers jours</h2>
      <button type="button" class="week-replay" aria-label="Rejouer l’animation" title="Rejouer l’animation">${icon('review')}</button>
    </div>
    <div class="week-stage" aria-hidden="true">${scenes.map(s=>
      `<div class="week-scene">
        <div class="week-copy"><b class="${s.value>=10000?'large-total':''}" data-final="${s.value}${s.suffix||''}"><span><span class="week-number">${s.value}</span>${s.suffix||''}</span></b>
          <strong>${s.unit}</strong><p>${s.detail}</p></div>
        <div class="week-art">${s.art}</div>
      </div>`).join('')}</div>
    <div class="sr-only" role="status" aria-atomic="true"></div>
    <div class="week-picks" role="group" aria-label="Choisir un bilan">${scenes.map(s=>
      `<button type="button">${icon(s.symbol,19)}${s.name}</button>`).join('')}</div>
  </section>`
  const card = root.firstElementChild
  const choices = card.querySelectorAll('.week-picks button')
  const pages = card.querySelectorAll('.week-scene')
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  let frame, current
  function show(index) {
    cancelAnimationFrame(frame)
    const scene = scenes[index]
    const page = pages[index]
    if (current === index) {
      // Restart the finite entrance animations without replacing focused buttons.
      page.classList.remove('show')
      void page.offsetWidth
    } else {
      pages[current]?.classList.remove('show')
      current = index
      card.dataset.scene = index
      choices.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
      card.querySelector('[role=status]').textContent =
        `${scene.value}${scene.suffix||''} ${scene.unit}. ${scene.detail}. ${scene.extra||''}`
    }
    page.classList.add('show')
    const number = page.querySelector('.week-number')
    const start = performance.now()
    function tick(now) {
      if (!root.isConnected) return
      const t = motion.matches ? Math.min(1, Math.max(0, now-start)/760) : 1
      const value = Math.round(scene.value*(1-(1-t)**3))
      if (number.textContent !== String(value)) number.textContent = value
      if (value < scene.value) frame = requestAnimationFrame(tick)
    }
    tick(start)
  }
  choices.forEach((button,i)=>button.onclick=()=>show(i))
  card.querySelector('.week-replay').onclick = ()=>show(current)
  show(0)
}
