// Calendar missions are rebuilt from completed sessions, including old backups.
// No reward ledger, profile migration, new XP or dependency on a network clock.
const missions = (() => {
  const targets = {week:[10, 12, 15, 20, 25, 30], month:[5, 6, 8, 10, 12, 15]}
  const kinds = ['week', 'month']
  const names = {week:'Semaine', month:'Mois'}
  const format = date => date.split('-').reverse().join('/')

  function period(kind, date) {
    const n = reviewOrdinal(date)
    if (kind==='week') {
      // 1970-01-01 was a Thursday. Modulo also works before the epoch.
      const monday = n - ((n+3)%7+7)%7
      return {from:reviewDate(monday), to:reviewDate(monday+6), serial:Math.floor(monday/7)}
    }
    const from = date.slice(0,8)+'01'
    const next = reviewDate(reviewOrdinal(from)+31).slice(0,8)+'01'
    return {from, to:reviewDate(reviewOrdinal(next)-1),
      serial:Number(from.slice(0,4))*12+Number(from.slice(5,7))-1}
  }

  function create(kind, dates, level) {
    const goal = targets[kind][levels.indexOf(level)]
    return {kind, ...dates, level, goal, steps:[Math.ceil(goal/3), Math.ceil(2*goal/3), goal],
      keys:new Set(), won:null}
  }

  // A period's first session anchors its target, even if the profile changes.
  // Mixed reviews use the highest level exercised in that session.
  function anchor(log) {
    if (log.id>=0) return lessons[log.id].level
    return levels[Math.max(...log.answers.map(a=>levels.indexOf(lessons[corpus[a.k].id].level)))]
  }

  function credit(mission, log) {
    if (mission.won) return
    if (mission.kind==='week') {
      for (const {k,ok} of log.answers) if (ok) mission.keys.add(k)
    } else if (log.id>=0 && log.answers.filter(a=>a.ok).length>=4) {
      mission.keys.add(log.id)
    }
    if (mission.keys.size>=mission.goal) mission.won = log
  }

  function report(groups, today=day(), level=stage, history=false) {
    const current = {week:period('week',today), month:period('month',today)}
    const first = current.week.from<current.month.from ? current.week.from : current.month.from
    const buckets = {week:new Map(), month:new Map()}
    const dates = [...groups.keys()].filter(d=>d<=today && (history || d>=first)).sort()
    for (const date of dates) {
      for (const kind of kinds) {
        if (!history && date<current[kind].from) continue
        const range = period(kind,date)
        const map = buckets[kind]
        for (const log of groups.get(date)) {
          if (!map.has(range.from)) map.set(range.from,create(kind,range,anchor(log)))
          credit(map.get(range.from),log)
        }
      }
    }
    const result = {}
    for (const kind of kinds) {
      const range = current[kind]
      result[kind] = buckets[kind].get(range.from) || create(kind,range,level)
    }
    if (history) result.album = kinds.flatMap(kind=>[...buckets[kind].values()])
      .filter(m=>m.won).sort((a,b)=>b.won.date.localeCompare(a.won.date))
    return result
  }

  // A repeated lesson can still help this week if it contains a new expression.
  function suggest(m) {
    const useful = l=>m.kind==='month' ? !m.keys.has(l.id) : l.items.some(x=>!m.keys.has(x.key))
    const list = orderedLessons(stage).filter(useful)
    const passed = new Set(p.logs.filter(l=>l.id>=0 && l.date<=day() && total([l]).ok>=4).map(l=>l.id))
    const lesson = list.find(l=>p.drafts?.[l.id]) || list.find(l=>!passed.has(l.id)) || list[0]
    return lesson.id
  }

  // Original vector postcards. The serial selects a recurring destination;
  // the calendar period, not the artwork, identifies an individual stamp.
  const places = {
    week:[
      ['Baía de Luanda','#ffb675','#ffdc94',
        `<path fill="#964064" d="M0 75V58H14V39H26V54H33V27H44V56H53V42H62V61H74V45H89V31H98V49H110V38H121V54H140V80Z"/>
         <path d="M0 68Q38 60 74 69T140 68V100H0Z" fill="#17677b"/>
         <path d="M25 84H58L51 90H32Z" fill="#17294e"/><path d="M42 82H25L42 55ZM45 82V64L55 82Z" fill="#fff7da"/>
         <path d="M79 75H115M91 81H128M9 75H23" stroke="#ffddaf" stroke-width="3"/>`],
      ['Cabo Ledo','#75d8d5','#fff9b4',
        `<path d="M0 63L42 39L86 60L140 44V92H0Z" fill="#155c58"/>
         <path d="M0 62H140V100H0Z" fill="#038898"/>
         <path d="M0 83Q38 61 78 81T140 83V100H0Z" fill="#fff1b4"/>
         <path d="M25 87Q35 52 22 24" fill="none" stroke="#33264b" stroke-width="6"/>
         <path d="M23 28Q9 13 0 39Q11 28 21 33Q5 34 7 55Q16 37 25 35Q43 41 44 54Q49 32 29 29Q44 25 58 35Q45 12 26 25Q24 10 10 6Z" fill="#123f4b"/>
         <path d="M70 68h25m11 6h18" stroke="#caffe9" stroke-width="3"/>`],
      ['Lobito','#df94a7','#ffdb91',
        `<path d="M0 59L42 51L80 57L140 44V85H0Z" fill="#784f80"/>
         <path d="M0 62H140V100H0Z" fill="#304c79"/>
         <path d="M0 77L54 71L107 79L140 74V100H0Z" fill="#208598"/>
         <path d="M0 43H62M6 44V85M27 44V78M48 44V72M27 44L49 65M6 44L26 68" fill="none" stroke="#382745" stroke-width="5"/>
         <path fill="#fff4ce" d="M85 67H120L112 74H91ZM99 64V39L117 64Z"/>
         <path d="M63 86h57" stroke="#fad28c" stroke-width="3"/>`],
    ],
    month:[
      ['Serra da Leba','#8180c4','#fff1af',
        `<path fill="#584681" d="M0 34L34 26L73 63L112 32L140 27V100H0Z"/>
         <path fill="#302d64" d="M0 49L47 39L96 69L140 44V100H0Z"/>
         <path d="M0 72L30 58L80 66L118 50L140 56V100H0Z" fill="#16726a"/>
         <path d="M115 53Q16 57 74 67T62 82T24 100" fill="none" stroke="#ffcf8f" stroke-width="6"/>`],
      ['Tundavala','#f3945e','#fff1ab',
        `<path d="M0 66L86 34L140 58V100H0Z" fill="#c85e4b"/>
         <path d="M0 41L65 30L57 56L40 62L33 97H0ZM140 44L103 47L96 75L84 82L84 100H140Z" fill="#6b3055"/>
         <path d="M0 48L56 38M0 60L41 52M140 55L107 59M137 66L102 72" stroke="#faad68" stroke-width="4"/>
         <path d="M0 98L21 77L47 70L68 100L118 80L140 86V100H0Z" fill="#30264c"/>`],
      ['Maiombe','#64c6aa','#eeffac',
        `<path fill="#2c8c70" d="M0 61Q25 27 63 50T140 32V100H0Z"/>
         <path fill="#135453" d="M0 57Q46 78 76 63T140 55V100H0Z"/>
         <path d="M21 90L29 34H38L42 96ZM111 100L115 53H122L130 100Z" fill="#253b42"/>
         <path d="M0 42Q-6 23 17 25Q34 0 55 23Q87 24 67 45L38 42L17 52ZM91 59Q84 37 105 42Q121 22 140 38V57L122 52Z" fill="#164542"/>
         <path d="M0 88L32 75L88 86L140 63V100H0Z" fill="#112e42"/>
         <path d="M80 52L88 56L94 48" fill="none" stroke="#fffca5" stroke-width="3"/>`],
    ]
  }
  function place(m) {
    const list = places[m.kind]
    return list[(m.serial%list.length+list.length)%list.length]
  }
  function stamp(m) {
    const [,sky,sun,scene] = place(m)
    return `<svg class="mission-stamp" aria-hidden="true" viewBox="0 0 156 116">
      <rect x="4" y="4" width="148" height="108" fill="#fffdf3" rx="4"/>
      <rect x="4" y="4" width="148" height="108" fill="none" stroke="#fffdf3" stroke-width="7" stroke-dasharray="6 4"/>
      <svg x="9" y="9" width="138" height="98" viewBox="0 0 140 100" overflow="hidden">
        <rect width="140" height="100" fill="${sky}"/><circle cx="89" cy="30" r="20" fill="${sun}"/>
        ${scene}
        <path d="M8 12H31M8 17H21" stroke="#fff9cc" stroke-width="3"/>
      </svg>
      ${m.won ? `<circle cx="132" cy="91" r="16" fill="#105847" stroke="white" stroke-width="3"/>
        <path d="M124 91l6 6 10-13" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>` : ''}
    </svg>`
  }

  function section() {
    return `<section class="card missions" aria-labelledby="missions-title">
      <div class="mission-header"><h2 id="missions-title">Mes missions</h2>${icon('target',24)}</div>
      <div class="mission-switch" role="group" aria-label="Durée de la mission">
        ${kinds.map(k=>`<button type="button" data-kind="${k}" aria-pressed="false">${names[k]}</button>`).join('')}
      </div>
      <div class="mission-body"></div>
      <p class="sr-only" role="status" aria-atomic="true"></p>
      <details class="mission-album"><summary>Mon album de timbres</summary><div></div></details>
      <details class="mission-rules"><summary>Comment ça marche ?</summary>
        <p>La semaine va du lundi au dimanche. Le mois suit le calendrier. Chaque séance terminée compte à sa date locale de fin.</p>
        <p>Ton niveau donne une estimation. La première séance fixe la cible pour toute la période. En révision, le niveau le plus élevé des expressions de cette séance sert de repère. Tu peux ensuite pratiquer à tous les niveaux.</p>
        <p>Chaque mission terminée ajoute un timbre daté à ton album, sans XP supplémentaire. Les destinations reviennent, tes timbres restent dans ton historique.</p>
      </details>
    </section>`
  }

  function render(m) {
    const n = Math.min(m.goal,m.keys.size)
    const step = m.steps.findIndex(t=>t>n)
    const rule = m.kind==='week' ?
      `Réussis ${m.goal} expressions différentes en leçon ou en révision.` :
      `Valide ${m.goal} leçons différentes avec au moins 4 bonnes réponses sur 5.`
    const action = m.won ? 'Voir mon timbre' : p.drafts?.[suggest(m)] ? 'Reprendre la leçon' : 'Continuer la mission'
    return `<div class="mission-art" data-period="${m.kind}">${stamp(m)}
        <div><span>${m.won?'Timbre obtenu':'Timbre à gagner'}</span><strong>${place(m)[0]}</strong></div>
      </div>
      <p class="mission-dates">${format(m.from)} – ${format(m.to)} · ${m.level}</p>
      <p class="mission-rule">${rule}</p>
      <div class="mission-tally"><b>${m.won?'Mission réussie !':'Étape '+(step+1)+' sur 3'}</b>
        <strong>${n} / ${m.goal}</strong></div>
      <ol class="mission-track" aria-label="Objectifs intermédiaires">
        ${m.steps.map((t,i)=>{
          const low = m.steps[i-1] || 0
          const ratio = Math.max(0,Math.min(100,100*(n-low)/(t-low)))
          return `<li><span aria-hidden="true"><i style="width:${ratio}%"></i></span>
            ${t<=n?'✓ ':''}${t}<span class="sr-only">${t<=n?' atteint':' à atteindre'}</span></li>`
        }).join('')}
      </ol>
      <button class="mission-go" type="button">${action}${icon('next',18)}</button>`
  }

  function mount(groups, last, preferred) {
    const root = $('.missions')
    if (!root) return
    const today = day()
    root.dataset.today = today
    const result = report(groups,today)
    const buttons = root.querySelectorAll('[data-kind]')
    const body = root.querySelector('.mission-body')
    const status = root.querySelector('[role=status]')
    const album = root.querySelector('.mission-album')
    const list = album.querySelector('div')
    let entries, shown = 0
    function more() {
      entries ||= report(groups,today,stage,true).album
      if (!entries.length) {
        list.innerHTML = '<p>Termine une mission pour recevoir ton premier timbre.</p>'
        return
      }
      const batch = entries.slice(shown,shown+6)
      const previous = list.querySelector('button')
      if (previous) previous.remove()
      for (const m of batch) {
        list.insertAdjacentHTML('beforeend', `<div class="mission-earned" tabindex="-1">
          ${stamp(m)}<div><b>${place(m)[0]}</b><span>${names[m.kind]} · ${m.level}</span>
          <span>Obtenu le ${format(m.won.date)}</span></div></div>`)
      }
      const added = list.children[shown]
      shown += batch.length
      if (shown<entries.length) {
        list.insertAdjacentHTML('beforeend','<button type="button" class="ghost">Voir plus de timbres</button>')
        list.querySelector('button').onclick = more
      }
      if (previous) added.focus()
    }
    album.ontoggle = ()=>{ if (album.open && !list.childElementCount) more() }
    function select(kind, announce) {
      root.dataset.selected = kind
      buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.kind===kind)))
      const m = result[kind]
      body.innerHTML = render(m)
      if (announce) status.textContent = names[kind]+' · '+body.querySelector('.mission-rule').textContent+
        ' '+Math.min(m.keys.size,m.goal)+' sur '+m.goal+'.'
      body.querySelector('button').onclick = ()=>{
        if (day()!==today) { refresh(); return }
        if (!m.won) return start(suggest(m))
        album.open = true
        if (!list.childElementCount) more()
        const index = entries.findIndex(e=>e.kind===kind && e.from===m.from)
        while (shown<=index) more()
        list.children[index]?.focus()
      }
    }
    buttons.forEach(btn=>btn.onclick=()=>select(btn.dataset.kind,true))
    select(preferred || (result.week.won && !result.month.won ? 'month' : 'week'))
    const receipt = $('#mission-receipt')
    if (last && receipt) {
      receipt.innerHTML = kinds.filter(k=>result[k].won===last).map(k=>
        `<div class="mission-prize">${stamp(result[k])}<div>${names[k]} · Nouveau timbre<b>${place(result[k])[0]}</b></div></div>`
      ).join('')
    }
  }

  function refresh() {
    const root = $('.missions')
    if (!root || root.dataset.today===day()) return
    const kind = root.dataset.selected
    const open = [...root.querySelectorAll('details')].map(el=>el.open)
    const focused = root.contains(document.activeElement)
    root.outerHTML = section()
    mount(groupHistory(p.logs),null,kind)
    const next = $('.missions')
    next.querySelectorAll('details').forEach((el,i)=>{el.open=open[i]})
    if (focused) next.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  return {period, report, section, mount, refresh}
})()
