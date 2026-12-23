// Completed lessons and reviews share the same answer keys. A review may
// contain several levels, so attribute each answer to its original lesson.
function studyReport(groups, span, today = day()) {
  const end = reviewOrdinal(today)
  const dates = [...groups.keys()].filter(date => date <= today).sort()
  const first = span ? end - span + 1 : reviewOrdinal(dates[0] || today)
  const step = span === 7 ? 1 : span === 30 ? 5 : Math.ceil((end - first + 1) / 7)
  const count = () => ({ok:0, n:0})
  const bins = []
  for (let i = first; i <= end; i += step) {
    bins.push({...count(), from:reviewDate(i), to:reviewDate(Math.min(i + step - 1, end))})
  }
  const byStage = new Map(levels.map(level => [level, count()]))
  const byGoal = goals.map(count)
  const current = count(), previous = count(), latest = new Map(), missed = new Set()
  let active = 0, sessions = 0, seconds = 0
  for (const date of dates) {
    const ordinal = reviewOrdinal(date)
    if (ordinal < first - span) continue
    const inPeriod = ordinal >= first
    if (inPeriod) active++
    for (const log of groups.get(date)) {
      if (inPeriod) {
        sessions++
        seconds += log.sec
      }
      for (const {k, ok} of log.answers) {
        if (!inPeriod) {
          previous.n++
          if (ok) previous.ok++
          continue
        }
        const lesson = lessons[corpus[k].id]
        const bin = bins[Math.floor((ordinal - first) / step)]
        for (const row of [current, bin, byStage.get(lesson.level), byGoal[lesson.g]]) {
          row.n++
          if (ok) row.ok++
        }
        if (!ok) missed.add(k)
        latest.set(k, ok)
      }
    }
  }
  // Count distinct unresolved expressions, not the number of failed attempts.
  const pending = new Map()
  let recovered = 0
  for (const key of missed) {
    if (latest.get(key)) recovered++
    else {
      const id = corpus[key].id
      pending.set(id, (pending.get(id) || 0) + 1)
    }
  }
  const target = [...pending].sort(([a,x],[b,y]) => y-x || a-b)[0]
  return {current, previous, bins, byStage, byGoal, active, sessions, seconds,
    from:reviewDate(first), to:today, seen:latest.size, missed:missed.size, recovered, target}
}

function mountInsights(root, groups) {
  const label = date => date.split('-').reverse().join('/')
  const percent = row => Math.round(100 * row.ok / row.n)
  const plural = (n, unit) => n + ' ' + unit + (n > 1 ? 's' : '')
  const controls = (name, values) => `<div role="group" aria-label="${name}" class="insight-picks">
    ${values.map((value,i)=>`<button type="button" aria-pressed="${i===0}">${value}</button>`).join('')}
    </div>`
  const ranges = [30, 7, 0]
  let span = 30, view = 0
  let report = studyReport(groups, span)
  if (!report.current.n && ![...groups.keys()].some(date=>date<=report.to)) return

  root.innerHTML = `<section class="insights card" aria-labelledby="insight-title">
    <div class="insight-head"><h2 id="insight-title">Mes tendances</h2>
      ${controls('Période étudiée',['30 jours','7 jours','Tout'])}</div>
    <p class="insight-dates"></p>
    <div class="insight-totals"></div>
    <div class="insight-detail">
      ${controls('Réussite par',['Période','Niveau','Thème'])}
      <div class="insight-plot"></div>
      <div class="insight-next"></div>
    </div>
    <p role="status" aria-atomic="true" class="sr-only"></p>
    <details class="insight-method"><summary>Comment lire ces résultats ?</summary>
      <p>Seuls les quiz de leçons et les révisions terminés jusqu’à aujourd’hui comptent ici. Chaque réponse est rattachée au niveau et au thème de son expression.</p>
      <p>La précision correspond aux bonnes réponses divisées par toutes les tentatives. L’écart en points compare les pourcentages arrondis de deux périodes de même durée. Les types de questions peuvent varier.</p>
      <p>Une expression manquée puis réussie au dernier essai de la période compte comme rattrapée. La leçon suggérée regroupe le plus d’expressions encore manquées. Le calendrier des révisions reste inchangé.</p>
    </details>
  </section>`
  const find = selector => root.querySelector(selector)
  const status = find('[role=status]')
  const row = (name, data) => {
    const rate = data.n ? percent(data) : 0
    return `<li><span>${name}</span>
      <span class="insight-track" aria-hidden="true"><i style="--score:${rate}%"></i></span>
      <span class="insight-count">${data.n ? data.ok+' / '+data.n : 'Aucun essai'}</span>
      <strong>${data.n ? rate+' %' : '—'}</strong></li>`
  }

  function drawPlot() {
    const {bins, byStage, byGoal, from, to} = report
    const short = d => label(d).slice(0, from.slice(0,4) === to.slice(0,4) ? 5 : 10)
    const bars = [
      () => bins.map(b=>row(b.from===b.to ? short(b.from) : short(b.from)+' – '+short(b.to), b)),
      () => levels.filter(level=>byStage.get(level).n).map(level=>row(level,byStage.get(level))),
      () => goals.flatMap((goal,i)=>byGoal[i].n ? [row(goal,byGoal[i])] : []),
    ]
    find('.insight-plot').innerHTML = `<p>Bonnes réponses / tentatives</p>
      <ul aria-label="Précision par ${['période','niveau','thème'][view]}">${bars[view]().join('')}</ul>`
  }

  function drawPeriod() {
    const {current,previous,from,to,active,sessions,seconds,seen,missed,recovered,target} = report
    find('.insight-dates').textContent = 'Du '+label(from)+' au '+label(to)
    find('.insight-detail').hidden = !current.n
    const summary = find('.insight-totals')
    if (!current.n) {
      find('.insight-plot').replaceChildren()
      find('.insight-next').replaceChildren()
      summary.innerHTML='<p>Aucune séance terminée sur cette période. Choisis « Tout » pour retrouver tes résultats.</p>'
      return
    }
    let trend = ''
    if (span && previous.n) {
      const diff = percent(current) - percent(previous)
      const change = diff ? (diff>0?'+':'−') + plural(Math.abs(diff),'point') : 'Précision stable'
      trend = `<p class="insight-trend"><b>${change}</b> · ${span} jours précédents
        (${previous.ok}/${previous.n} · ${percent(previous)} %)</p>`
    } else if (span) trend = `<p>Aucun essai pendant les ${span} jours précédents.</p>`
    summary.innerHTML = `<div class="insight-data">
      <div><strong>${percent(current)} %</strong>Précision <span>(${current.ok}/${current.n})</span></div>
      <div><strong>${active}</strong>${active===1?'Jour actif':'Jours actifs'}</div>
      <div><strong>${seen}</strong>${seen===1?'Expression distincte':'Expressions distinctes'}</div>
      </div>${trend}
      <p>${plural(sessions,'séance')} · ${duration(seconds)} · ${current.ok*10} XP</p>`
    let tip = missed ? `Expressions rattrapées après une erreur · ${recovered} sur ${missed}` :
      'Toutes tes réponses sont correctes sur cette période.'
    if (target) {
      const [id,n] = target, lesson = lessons[id]
      tip += `<button type="button" class="insight-lesson"><span>
        <span>${lesson.level} · ${plural(n,'expression')} à retravailler</span>
        ${p.drafts?.[id]?'Reprendre':'Revoir'} · ${esc(lesson.title)}</span>${icon('next')}</button>`
    }
    find('.insight-next').innerHTML = tip
    if (target) find('.insight-lesson').onclick = () => start(target[0])
    drawPlot()
  }
  // Only replace the data under the controls, so keyboard focus stays put.
  root.querySelectorAll('.insight-picks').forEach((group,g) => {
    const buttons = group.querySelectorAll('button')
    buttons.forEach((button,i) => button.onclick = () => {
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      if (g===0) {
        span = ranges[i]
        report = studyReport(groups, span)
        drawPeriod()
      } else {
        view = i
        drawPlot()
      }
      const {current} = report
      status.textContent = current.n
        ? `${button.textContent}. ${current.ok} ${current.ok>1?'bonnes réponses':'bonne réponse'} sur ${current.n}. ${percent(current)} %. ` +
          find('.insight-plot ul').getAttribute('aria-label') + ' mise à jour.'
        : 'Aucune séance sur cette période.'
    })
  })
  drawPeriod()
}
