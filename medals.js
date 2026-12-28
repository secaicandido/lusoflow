// A collection is a projection of completed sessions, including imported ones.
// No counters to synchronise, reset or reconcile with the XP and review queues.
const medals = (() => {
  const ranks = [
    ['Bronze', 'Commune', '#ffe2a0', '#ac491d'],
    ['Argent', 'Rare', '#f5ffff', '#6279a0'],
    ['Or', 'Épique', '#fffbbb', '#d38a03'],
    ['Diamant', 'Légendaire', '#bafff6', '#7d42cd'],
  ]
  const families = [
    ['kiala', 'Kiala', 'La palanca negra', 'Valide des leçons différentes avec au moins 4 bonnes réponses sur 5.', 'Leçons validées', [1, 10, 50, 150]],
    ['imbondeiro', 'Imbondeiro', 'Le baobab', 'Termine une leçon ou une révision à des dates différentes. Les jours peuvent être espacés.', 'Jours de pratique', [3, 10, 30, 90]],
    ['kalandula', 'Kalandula', 'Les chutes de Kalandula', 'Réussis les cinq questions de leçons différentes sans erreur.', 'Leçons sans faute', [1, 5, 25, 100]],
    ['lua', 'Lua', 'Le Miradouro da Lua', 'Réponds juste pour des expressions différentes, en leçon ou en révision.', 'Expressions réussies', [10, 100, 500, 1000]],
    ['semba', 'Semba', 'Le rythme du semba', 'Réussis des expressions que tu avais manquées. Chaque expression compte une seule fois.', 'Erreurs corrigées', [1, 5, 20, 50]],
    ['farol', 'Farol', 'Le phare de Luanda', 'En révision, donne la bonne réponse pour des expressions différentes.', 'Expressions réussies en révision', [1, 10, 30, 100]],
  ]

  function collect(groups, today = day()) {
    const rows = families.map(([key, name, subtitle, rule, label, steps], index) =>
      ({index, key, name, subtitle, rule, label, steps, dates:[], value:0}))
    const [kiala, tree, falls, moon, rhythm, light] = rows
    const seen = rows.map(() => new Set())
    const missed = new Set()
    function credit(row, key, date) {
      const keys = seen[row.index]
      if (keys.has(key)) return
      keys.add(key)
      row.value++
      if (row.value === row.steps[row.dates.length]) row.dates.push(date)
    }
    // Keep the recorded order of sessions within each local day.
    for (const date of [...groups.keys()].filter(d=>d<=today).sort()) {
      for (const log of groups.get(date)) {
        credit(tree, date, date)
        let correct = 0
        for (const {k, ok} of log.answers) {
          if (!ok) { missed.add(k); continue }
          correct++
          credit(moon, k, date)
          if (missed.has(k)) credit(rhythm, k, date)
          if (log.id === -1) credit(light, k, date)
        }
        if (log.id >= 0 && correct >= 4) credit(kiala, log.id, date)
        if (log.id >= 0 && correct === 5) credit(falls, log.id, date)
      }
    }
    return rows
  }

  // Six original circular scenes. All geometry is local to the 100-unit disc.
  const scenes = [
    `<circle cx="50" cy="50" r="42" fill="#ff8651"/>
    <circle cx="50" cy="55" r="32" fill="#ffce69"/>
    <g fill="#23253e">
    <path d="M39 43Q37 24 23 19Q39 18 46 43M61 43Q63 24 77 19Q61 18 54 43"/>
    <path d="M37 46Q21 33 14 43Q20 57 33 56M63 46Q79 33 86 43Q80 57 67 56"/>
    <path d="M28 57Q25 38 45 39L42 34L51 37L58 32L57 39Q75 40 72 57Q78 79 50 82Q22 79 28 57"/>
    </g>
    <path fill="#fff4d9" d="M38 45Q27 52 32 66L42 71ZM62 45Q73 52 68 66L58 71Z"/>
    <path d="M36 58q4-8 9 0M55 58q5-8 9 0" stroke="#110f26" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="70" rx="14" ry="10" fill="#fff8dd"/>
    <path d="M44 64h12q-6 11-12 0M43 72h14q-7 11-14 0" fill="#311d31"/>
    <path d="M33 79q17 7 34 0l-4 7H37Z" fill="#c93122"/>`,
    `<circle cx="50" cy="50" r="42" fill="#ffe58b"/>
    <circle cx="69" cy="56" r="16" fill="#ff884a"/>
    <path fill="#db582a" d="M14 66Q35 52 86 66L67 87H35Z"/>
    <path fill="#562836" d="M20 75Q50 66 80 75L62 90H38Z"/>
    <path d="M30 77Q45 73 43 53L25 37L31 38L42 46L37 31L44 33L49 44L54 26L58 31L56 45L69 34L74 35L56 54Q54 73 70 77Q51 74 49 81L45 75Z" fill="#49273c"/>
    <path d="M18 39Q16 30 29 29Q26 22 42 23Q50 13 61 23Q76 21 75 30Q87 31 82 41Q73 45 61 38L66 32Q47 38 37 32L39 37Q31 44 18 39" fill="#126057"/>
    <path d="M24 32Q23 26 36 27Q42 18 52 23Q66 17 72 28Q58 25 51 31Q39 26 24 32" fill="#4a9b52"/>`,
    `<circle cx="50" cy="50" r="42" fill="#83e5ee"/>
    <circle cx="53" cy="29" r="10" fill="#fff7b5"/>
    <path fill="#18756e" d="M11 42L23 30L33 34L44 27L65 38L76 24L91 45L84 63H14Z"/>
    <path fill="#214454" d="M10 42Q28 35 50 38T90 38L84 69L68 82H28L16 66Z"/>
    <path fill="#dffff8" d="M27 39Q44 35 72 40L77 74H20Q31 61 27 39"/>
    <path fill="#55c9dc" d="M30 39L28 69L35 60L38 38L41 69L48 38L54 72L57 39L61 67L64 40L70 65L70 40Z"/>
    <path fill="#1488a6" d="M17 67Q34 74 49 68Q67 63 83 68L68 86H32Z"/>
    <path fill="white" d="M16 66L24 57L29 65Q35 58 41 67Q55 57 62 65Q70 56 77 66L84 64Q73 77 48 71Q30 75 16 66"/>
    <path d="M37 78h17m2-3h10" stroke="#affff6" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="50" cy="50" r="42" fill="#383575"/>
    <path fill="#fff9bf" d="M52 18A15 15 0 1 0 69 37Q50 41 52 18"/>
    <path fill="#d5ccff" d="M29 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM74 33l1 3 4 1-4 2-1 3-2-3-3-2 3-1Z"/>
    <path fill="#fb9f63" d="M10 50L36 44L47 55L56 49L67 54L88 45L85 67L66 86L36 88L16 67Z"/>
    <path fill="#b64c50" d="M15 58L26 50L31 65L37 46L44 68L54 52L63 64L74 52L85 63L66 87H34Z"/>
    <path fill="#662e60" d="M15 66L29 60L33 74L40 62L49 75L61 57L64 70L79 59L82 69L63 89L36 88Z"/>`,
    `<circle cx="50" cy="50" r="42" fill="#ae3761"/>
    <circle cx="48" cy="46" r="31" fill="#f57079"/>
    <g transform="rotate(12 50 54)">
      <path d="M27 42H73L61 79Q50 84 39 79Z" fill="#76293d" stroke="#52213d" stroke-width="3"/>
      <path d="M29 44L41 72L43 46L53 76L57 45L63 68L71 43" stroke="#ffcc5b" stroke-width="4" fill="none"/>
      <ellipse cx="50" cy="42" rx="24" ry="10" fill="#ffd569" stroke="#402339" stroke-width="3"/>
      <ellipse cx="50" cy="39" rx="20" ry="7" fill="#fff6d6"/>
    </g>
    <path d="M38 20l3 7m10-8-1 7m12-4-4 6M20 54l4 7m52-4 4-8" stroke="#fff9cb" stroke-linecap="round" stroke-width="4"/>`,
    `<circle cx="50" cy="50" r="42" fill="#174a81"/>
    <path fill="#fff29b" d="M47 34L20 22L12 40L47 38ZM53 34L81 22L90 40L53 38Z"/>
    <path d="M12 57Q29 50 46 57T88 56L80 76L60 89H40L20 74Z" fill="#24b7c7"/>
    <path fill="#fff7df" d="M44 39H56L63 74H37ZM44 32H56V39H44Z"/>
    <path fill="#f34e36" d="M39 32L50 22L61 32ZM43 43H57L59 51H41ZM40 59H60L62 67H38Z"/>
    <path fill="#28294a" d="M38 38H62V42H38ZM45 74V68A5 5 0 0 1 55 68V74ZM20 74L29 69L39 73H64L71 69L81 73L65 87H35Z"/>
    <path d="M17 63h11m41 1h10M33 80h14" stroke="#ccffff" stroke-linecap="round" stroke-width="3"/>`,
  ]

  function disc(row, prefix) {
    const earned = row.dates.length
    const id = prefix + row.index
    const [, , bright, dark] = ranks[earned-1] || ['', '', '#fff9ec', '#aca094']
    return `<svg class="medal-art" aria-hidden="true" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="rim-${id}" x2=".55" y2="1">
          <stop stop-color="${bright}"/><stop offset=".36" stop-color="${dark}"/>
          <stop offset=".57" stop-color="white"/><stop offset=".82" stop-color="${bright}"/>
          <stop offset="1" stop-color="${dark}"/>
        </linearGradient>
        <clipPath id="sky-${id}"><circle cx="50" cy="50" r="40"/></clipPath>
      </defs>
      <circle cx="50" cy="51" r="47" fill="${dark}"/>
      <circle cx="50" cy="49" r="47" fill="url(#rim-${id})" stroke="${dark}"/>
      <g clip-path="url(#sky-${id})">${scenes[row.index]}</g>
      <circle cx="50" cy="50" r="41" fill="none" stroke="${dark}" stroke-width="2"/>
      <circle cx="50" cy="50" r="39.5" fill="none" stroke="#fff" opacity=".48"/>
      ${earned ? '<path d="M20 9L23 17L31 20L23 23L20 31L17 23L9 20L17 17Z" fill="#fff"/>' : ''}
    </svg>`
  }

  function tileInfo(row, active) {
    const level = row.dates.length
    const rank = level ? ranks[level-1][0] : 'À obtenir'
    const progress = row.steps[level] ? row.value+' / '+row.steps[level] : 'Maximum'
    const label = `${row.name}${active?' · Favorite':''}, ${rank}, ${row.label} · ${progress}. Voir les rangs`
    return {rank,progress,label}
  }

  function tile(row, prefix) {
    const level = row.dates.length
    const active = p.favoriteMedals?.includes(row.key) && level>0
    const {rank,progress,label} = tileInfo(row,active)
    return `<button type="button" aria-haspopup="dialog" aria-label="${label}"
      class="medal-tile${active?' is-favorite':''}" id="${prefix}${row.index}" data-tier="${level}">
      <span class="medal-disc">${disc(row,prefix)}
        ${level ? `<span class="medal-count">×${level}</span>` : ''}
      </span>
      <strong>${row.name}</strong><span class="medal-rank">${rank}</span>
      <span class="medal-step">${progress}</span>
    </button>`
  }

  const limit = 3
  // Only stable family IDs belong in a backup. Artwork, ranks and dates come
  // from the local catalogue and session history, never from imported markup.
  function selected(rows, ids) {
    if (!Array.isArray(ids)) return []
    const result = []
    for (const id of ids) {
      const row = rows.find(r=>r.key===id && r.dates.length)
      if (row && !result.includes(row)) result.push(row)
      if (result.length===limit) break
    }
    return result
  }

  function cleanFavorites(data) {
    if (!Array.isArray(data.favoriteMedals) || !data.favoriteMedals.length) return []
    return selected(collect(groupHistory(data.logs)), data.favoriteMedals).map(r=>r.key)
  }

  function home() {
    if (!p.favoriteMedals?.length) return ''
    const pins = selected(collect(groupHistory(p.logs)), p.favoriteMedals)
    if (!pins.length) return ''
    return `<ul class="favorite-home" aria-label="Mes médailles favorites">
      ${pins.map(r=>{
        const label = r.name+' · '+ranks[r.dates.length-1][0]
        return `<li title="${label}">${disc(r,'home')}<span class="sr-only">${label}</span></li>`
      }).join('')}
    </ul>`
  }

  function persist(rows, ids) {
    const keys = selected(rows, ids).map(r=>r.key)
    const previous = p.favoriteMedals
    if (keys.length) p.favoriteMedals = keys
    else delete p.favoriteMedals
    if (!save()) {
      if (previous) p.favoriteMedals = previous
      else delete p.favoriteMedals
      return false
    }
    const host = $('#favorite-home')
    if (host) host.innerHTML = home()
    for (const row of rows) {
      const tile = $('#medal-'+row.index) || $('#award-'+row.index)
      if (tile) mark(tile, row, keys.includes(row.key))
    }
    return true
  }

  function mark(tile, row, active) {
    tile.classList.toggle('is-favorite', active)
    tile.setAttribute('aria-label',tileInfo(row,active).label)
  }

  function profileShelf() {
    const rows = collect(groupHistory(p.logs))
    const pins = selected(rows, p.favoriteMedals)
    const unlocked = rows.some(row=>row.dates.length)
    return `<section class="favorite-shelf" aria-labelledby="favorites-title">
      <div class="favorite-heading"><h3 id="favorites-title">Mes médailles favorites</h3>
        <span>${pins.length} / ${limit}</span></div>
      ${pins.length ? `<ol>${pins.map(row=>`<li>${disc(row,'profile')}
        <b>${row.name}</b><span>${ranks[row.dates.length-1][0]}</span></li>`).join('')}</ol>`
        : `<p>${unlocked?'Mets en avant tes réussites sur ton profil et dans ton parcours.':
          'Valide une leçon avec au moins 4 bonnes réponses sur 5 pour obtenir Kiala.'}</p>`}
      ${unlocked ? button(icon('star',18)+(pins.length?'Modifier mes favorites':'Choisir mes favorites'),
        'medals.edit()', 'favorite-open') : ''}
    </section>`
  }

  function edit() {
    const rows = collect(groupHistory(p.logs))
    const ids = selected(rows,p.favoriteMedals).map(r=>r.key)
    modal(`<div class="favorite-edit">
      <h2>Mes médailles favorites</h2>
      <p>Choisis jusqu’à trois médailles dans l’ordre d’affichage. Pour en déplacer une à la fin, retire-la puis sélectionne-la à nouveau.</p>
      <div class="favorite-grid">${rows.map(row=>`<button type="button"
        aria-pressed="false" ${row.dates.length?'':'disabled'}>
        ${disc(row,'pick')}<b>${row.name}</b>
        <span>${row.dates.length?ranks[row.dates.length-1][0]:'À obtenir'}</span>
        <span class="favorite-order"></span>
      </button>`).join('')}</div>
      <p role="status" aria-atomic="true"></p>
      <div class="favorite-actions">
        <button type="button" class="ghost">Annuler</button>
        <button type="button" class="primary">Enregistrer</button>
      </div>
    </div>`)
    const buttons = dialog.querySelectorAll('.favorite-grid button')
    const status = dialog.querySelector('[role=status]')
    const confirm = dialog.querySelector('.favorite-actions .primary')
    function refresh() {
      buttons.forEach((btn,i)=>{
        const pos = ids.indexOf(rows[i].key)
        btn.setAttribute('aria-pressed',String(pos>=0))
        btn.querySelector('.favorite-order').textContent = pos<0?'':pos+1
        btn.setAttribute('aria-disabled',String(btn.disabled || (pos<0 && ids.length===limit)))
      })
      confirm.disabled = ids.join() === (p.favoriteMedals||[]).join()
      status.textContent = ids.length+' / '+limit+' · '+(ids.length===limit
        ? 'Retire une favorite pour en choisir une autre.'
        : ids.length ? selected(rows,ids).map(r=>r.name).join(' → ') : 'Aucune médaille en avant.')
    }
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      const key = rows[i].key
      const index = ids.indexOf(key)
      if (index>=0) ids.splice(index,1)
      else if (!btn.disabled && ids.length<limit) ids.push(key)
      refresh()
    })
    function back() {
      profile()
      dialog.querySelector('.favorite-open')?.focus()
    }
    dialog.querySelector('.favorite-actions .ghost').onclick = back
    confirm.onclick = ()=>{
      if (persist(rows,ids)) back()
      else status.textContent = warning
    }
    refresh()
  }

  function bindPin(row, rows) {
    const btn = dialog.querySelector('.favorite-pin')
    const status = dialog.querySelector('[role=status]')
    const ids = selected(rows,p.favoriteMedals).map(r=>r.key)
    const pinned = ids.includes(row.key)
    const full = !pinned && ids.length===limit
    btn.textContent = pinned ? 'Retirer de mes favorites' : 'Ajouter à mes favorites'
    btn.disabled = full
    if (full) status.textContent = 'Tes trois places sont prises. Modifie tes favorites dans ton profil.'
    btn.onclick = ()=>{
      const next = pinned ? ids.filter(id=>id!==row.key) : [...ids,row.key]
      if (!persist(rows,next)) { status.textContent = warning; return }
      status.textContent = pinned ? 'Médaille retirée du profil.' : 'Médaille ajoutée au profil.'
      bindPin(row,rows)
    }
  }

  function details(row, source, rows) {
    const count = row.dates.length
    const date = val => val.split('-').reverse().join('/')
    const next = row.steps[count]
    modal(`<div class="medal-detail">
      <div class="medal-hero">${disc(row,'detail')}
        <div><h2>${row.name}</h2><p>${row.subtitle}</p></div>
      </div>
      <p>${row.rule}</p>
      <div class="medal-goal">
        <b>${row.label} · ${row.value}</b>
        ${next ? `<progress aria-label="${row.label} · ${ranks[count][0]}" value="${row.value}" max="${next}"></progress>
          Encore ${next-row.value} pour atteindre le rang ${ranks[count][0]}.` : 'Les quatre rangs sont à toi !'}
      </div>
      ${count ? `<button type="button" class="favorite-pin"></button><p role="status"></p>` : ''}
      <ol>${ranks.map(([name, rarity],i)=>`<li class="${i<count?'medal-won':''}">
        <span><b>${name}</b> · ${rarity} · ${row.steps[i]}</span>
        <span>${i<count ? 'Obtenu le '+date(row.dates[i]) : 'À obtenir'}</span>
      </li>`).join('')}</ol>
    </div>`, '#'+source.id)
    if (count) bindPin(row,rows)
  }

  function mount(root, groups, last) {
    const rows = collect(groups)
    const prefix = last ? 'award-' : 'medal-'
    let shown = rows
    if (last) {
      // Compare ranks, not dates. Several sessions can finish on the same day.
      const before = collect(groupHistory(p.logs.filter(log=>log!==last)))
      shown = rows.filter(row=>row.dates.length > before[row.index].dates.length)
      if (!shown.length) return
    }
    const total = rows.reduce((n,row)=>n+row.dates.length,0)
    const title = last ? (shown.length===1?'Nouvelle médaille !':'Nouvelles médailles !') : 'Mes médailles'
    root.innerHTML = `<section class="medal-case card${last?' medal-win':''}" aria-labelledby="medal-title">
      <div class="medal-head"><h2 id="medal-title">${title}</h2>
        <span>${icon('trophy',18)} ${total} / ${rows.length*ranks.length}</span></div>
      <p>${last?'Sélectionne une médaille pour voir tes rangs.':'Choisis une médaille pour voir les objectifs et les dates de tes réussites.'}</p>
      <div class="medal-grid">${shown.map(row=>tile(row,prefix)).join('')}</div>
    </section>`
    root.querySelectorAll('button').forEach((button,i)=>{
      button.onclick = () => details(shown[i],button,rows)
    })
  }
  return {collect, mount, cleanFavorites, profileShelf, edit, home}
})()
