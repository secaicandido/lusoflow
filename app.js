const profileKey = 'luso-v1'
// The course must still start if the optional help script could not load.
const tutorHelp = typeof lessonTutor === 'undefined' ? null : lessonTutor
const $ = (s) => document.querySelector(s),
  main = $('main'),
  dialog = $('dialog'),
  header = $('header')
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
    .replaceAll('>', '&gt;')
const fresh = () => ({
  name: '',
  avatar: 0,
  lang: 'Français',
  level: 'Pré-A1',
  goal: 0,
  time: 10,
  logs: [],
  ready: false,
})
let recordingEpoch = 0, activeRecording = null
let storageConflict = false
// Keep the last serialised value so a suspended tab can spot a missed storage
// event before a destructive operation, even with a legacy or unreadable file.
let storedProfile = null
function writeProfile(data) {
  const raw = JSON.stringify(data)
  localStorage.setItem(profileKey, raw)
  storedProfile = raw
}
function reportProfileConflict() {
  storageConflict = true
  warning = 'Le profil a changé dans un autre onglet. Exporte tes changements si nécessaire, puis recharge cette page.'
  $('#storage').hidden = false
  $('#storage').textContent = warning
  const alert = $('dialog[open] #profile-warning')
  if (alert) alert.textContent = warning
}
let warning = '',
  editing = null
let unreadableProfile = false
function loadProfile() {
  try {
    const raw = localStorage.getItem(profileKey)
    storedProfile = raw
    if (raw === null) return fresh()
    const data = JSON.parse(raw)
    if (valid(data)) return sanitizeProfile(data)
    throw Error()
  } catch {
    unreadableProfile = true
    warning =
      'Profil illisible ou stockage indisponible. Importe une sauvegarde ou crée un nouveau profil.'
    return fresh()
  }
}
let p = loadProfile(),
  step = 0,
  sound = p.sound !== false,
  stage = p.level,
  route = 'home',
  quiz = null
function save() {
  p.sound = sound
  try {
    if (savedProfileChanged()) return
    if (unreadableProfile && storedProfile !== null &&
        !confirm('Un profil illisible existe sur cet appareil. Le remplacer définitivement par ta progression actuelle ?')) {
      warning = 'Ancien profil conservé. Exporte ta progression actuelle avant de quitter.'
      $('#storage').hidden = false
      $('#storage').textContent = warning
      return
    }
    if (unreadableProfile && savedProfileChanged()) return
    writeProfile(p)
    unreadableProfile = false
    warning = ''
  } catch {
    warning =
      'Enregistrement local impossible. Exporte ton profil avant de quitter.'
  }
  const notice = document.querySelector('#storage')
  notice.hidden = !warning
  notice.textContent = warning
  return !warning
}
window.addEventListener('storage', e => {
  if (e.key !== profileKey && e.key !== null) return
  try {
    if (e.storageArea && e.storageArea !== localStorage) return
    if (localStorage.getItem(profileKey) === storedProfile) return
  } catch {} // If storage became inaccessible, keep the conservative warning.
  reportProfileConflict()
})
function soundLabel() {
  return 'Sons · ' + (sound ? 'activés' : 'désactivés')
}
function toggleSound(control) {
  sound = !sound
  if (!sound) { dialogueStop(); labStopSpeech() }
  if (p.ready) save()
  if (control) {
    control.textContent = soundLabel()
    control.setAttribute('aria-pressed', sound)
    control.focus()
  } else {
    topbar()
    header.querySelector('[aria-label="Effets sonores"]')?.focus()
  }
  chime(true)
}
function chooseLevel(level) {
  stage = p.level = level
  save()
  go('home')
}
function setChoice(key, value, choice) {
  if (value === 'unknown') return assess()
  // Preserve the current controls, scroll position and Kiala animation.
  p[key] = value
  const previous = $('.intro .stack .selected')
  if (previous !== choice) {
    previous?.classList.remove('selected')
    previous?.setAttribute('aria-pressed', 'false')
    previous?.querySelector('svg')?.remove()
    choice.classList.add('selected')
    choice.setAttribute('aria-pressed', 'true')
    choice.insertAdjacentHTML('beforeend', icon('check'))
  }
  choice.focus()
}
function previousStep() {
  step--
  intro()
  focusPage()
}
function editProfile() {
  editing = structuredClone(p)
  dialog.close()
  p.ready = false
  step = 0
  intro()
  focusPage()
}
function cancelEdit() {
  p = editing
  editing = null
  go('home')
}

const button = (text, click, c = '') =>
  `<button type="button" class="${c}" onclick="${click}">${text}</button>`
const next = (t, f) => button(t + icon('next'), f, 'primary')
const audioButton = (fn) =>
  button(icon('sound'), fn, 'round').replace(
    '<button',
    '<button aria-label="Écouter"',
  )
// Reference the visible Portuguese text only in study lists. A listening
// question must never disclose the answer through its accessible name.
function phraseRow(x) {
  const id = 'phrase-' + x.key
  return `<div class="row spread">
    <div><b id="${id}" lang="pt-AO">${esc(x.pt)}</b><p>${esc(x.fr)}</p></div>
    <button type="button" class="round" onclick="say(corpus[${x.key}],this)"
      aria-label="Écouter" id="play-${x.key}" aria-labelledby="play-${x.key} ${id}">${icon('sound')}</button>
  </div>`
}
function say(item, control) {
  const heard = $('#heard')
  playPortuguese(item, {
    button: control || $('.big .round'),
    failed() {
      if (heard?.isConnected && quiz?.x === item) {
        heard.lang = 'pt-AO'
        heard.textContent = item.pt
      }
    },
  })
}
// Keep personal details, searches, answers and scores out of tab titles.
function pageTitle() {
  if (!p.ready) return 'Premiers pas · ' + (step + 1) + '/5'
  if (quiz) {
    const name = quiz.id < 0 ? 'Révision' : 'Quiz'
    return quiz.x
      ? name + ' · ' + (quiz.answers.length + 1) + '/' + quiz.items.length
      : 'Découverte · ' + lessons[quiz.id].title
  }
  if (route === 'assessment' && $('#evaluation-answers') && p.assessmentDraft)
    return 'Évaluation · ' + (p.assessmentDraft.answers.length + 1) + '/' + assessmentSize
  if (route === 'stats' && main.querySelector('.recap')) return 'Bilan de la séance'
  return {
    home:'Mon parcours', book:'Mon lexique', stats:'Mes progrès',
    assessment:'Mes évaluations', pronunciation:'Prononciation',
    dialogue:'Conversations', grammar:'Grammaire', literacy:'Lecture et écriture',
  }[route] || 'Portugais d’Angola'
}
function updateTitle() {
  const value = pageTitle() + ' · LusoFlow'
  if (document.title !== value) document.title = value
}
function focusPage(scope = main) {
  if (scope === main) updateTitle()
  const heading = scope.querySelector('h1, h2') || scope
  heading.tabIndex = -1
  if (scope === main && !dialog.open) window.scrollTo(0, 0)
  if (scope === dialog) dialog.scrollTop = 0
  heading.focus({ preventScroll: true })
  // A short landscape viewport may not reach a title below the artwork.
  const rect = heading.getBoundingClientRect()
  if (rect.bottom > innerHeight - 12 || rect.top < 0) {
    heading.scrollIntoView({ block: 'start' })
  }
}
function chime(ok) {
  if (!sound || !window.AudioContext) return
  let a
  try {
    a = window.music ||= new AudioContext()
  } catch {
    return
  }
  ;(ok ? [530, 790] : [320, 260]).forEach((f, i) => {
    let o = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime + i * 0.11
    o.frequency.value = f
    o.connect(g).connect(a.destination)
    g.gain.setValueAtTime(0.075, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26)
    o.start(t)
    o.stop(t + 0.27)
  })
}
// Re-rendering the header or the placement step can remove the native
// return target. Resolve it at close time, unless navigation took focus.
let dialogReturn = null
dialog.addEventListener('close', () => {
  if (dialog.open) return
  const target = dialogReturn && $(dialogReturn)
  dialogReturn = null
  const active = document.activeElement
  if (target && (active === document.body || dialog.contains(active))) target.focus()
})
function modal(content, returnSelector) {
  if (!dialog.open || returnSelector) dialogReturn = returnSelector || null
  dialog.innerHTML =
    '<div class="row spread"><b>LusoFlow</b>' +
    button('Fermer ' + icon('close', 16), 'dialog.close()', 'ghost') +
    '</div>' +
    content
  dialog.setAttribute('aria-label', dialog.querySelector('h1,h2')?.textContent || 'LusoFlow · dialogue')
  if (!dialog.open) dialog.showModal()
  focusPage(dialog)
}
function topbar() {
  $('#storage').hidden = !warning
  $('#storage').textContent = warning
  header.classList.toggle('course-nav', p.ready && !quiz)
  header.innerHTML =
    '<div class="brand"><img src="icon.svg" alt="">Luso<span>Flow</span></div><nav aria-label="Navigation principale">' +
    (p.ready && !quiz
      ? ['home', 'book', 'stats']
          .map((n, i) =>
            button(
              icon(n) +
                '<span>' +
                ['Parcours', 'Lexique', 'Progrès'][i] +
                '</span>',
              "go('" + n + "')",
              'ghost ' + (n === route || (n === 'home' && ['literacy','grammar','dialogue','pronunciation','assessment'].includes(route)) ? 'active' : ''),
            ).replace(
              '<button',
              '<button aria-current="' + (n === route ? 'page' : n === 'home' && ['literacy','grammar','dialogue','pronunciation','assessment'].includes(route) ? 'location' : 'false') + '" aria-label="' +
                ['Parcours', 'Lexique', 'Progrès'][i] +
                '"',
            ),
          )
          .join('') +
        button(face(p.avatar), 'profile()', 'profile').replace(
          '<button',
          '<button aria-label="Profil"',
        )
      : button(
          icon(sound ? 'sound' : 'mute'),
          'toggleSound()',
          'round',
        ).replace(
          '<button',
          '<button aria-label="Effets sonores" aria-pressed="' + sound + '"',
        ) +
        (!p.ready
          ? editing
            ? button('Annuler', 'cancelEdit()', 'login')
            : button(
                endpoint && publicKey ? 'Se connecter' : 'Importer',
                'account()',
                'login',
              )
          : '')) +
    '</nav>'
}
const avatarList = () =>
  '<div class="choices">' +
  avatars
    .map((a, i) =>
      button(
        face(i),
        'pick(' + i + ')',
        'avatar ' + (p.avatar === i ? 'chosen' : ''),
      ).replace(
        '<button',
        '<button aria-label="' +
          a +
          '" aria-pressed="' +
          (p.avatar === i) +
          '"',
      ),
    )
    .join('') +
  '</div>'
function pick(i) {
  p.avatar = i
  $('.choices').outerHTML = avatarList()
  $('.choices .chosen')?.focus()
  chime(true)
  if (p.ready) {
    save()
    $('header .profile').innerHTML = face(i)
  }
}
function intro() {
  updateTitle()
  tutorHelp?.clear()
  literacyLeave()
  dialogueStop()
  stopRecording()
  topbar()
  let titles = [
    'Comment tu t’appelles ?',
    'Ta langue maternelle ?',
    'Ton niveau de portugais ?',
    'Pourquoi le portugais ?',
    'Ton objectif quotidien ?',
  ]
  let notes = [
    'Moi, c’est Kiala ! Je vais t’accompagner dans ton apprentissage du portugais d’Angola.',
    'Les explications et les consignes sont en français.',
    'Tu connais seulement quelques salutations ? Choisis « Je pars de zéro ».',
    'On placera ces leçons en priorité dans ton parcours.',
    'Un peu de pratique chaque jour fait la différence.',
  ]
  let key = ['', 'lang', 'level', 'goal', 'time'][step]
  let choices = [
    [],
    ['Français', 'Français et une autre langue', 'Autre langue'],
    [...levels, 'unknown'],
    goals.map((_, i) => i),
    [5, 10, 15, 20, 30],
  ][step]
  let labels = [
    [],
    choices,
    [
      'Je pars de zéro · Pré-A1',
      'A1 · Je connais quelques phrases',
      'A2 · Je me débrouille au quotidien',
      'B1 · Je peux discuter',
      'B2 · Je veux me perfectionner',
      'C1 · Je veux saisir les nuances et adapter mon registre',
      'Je ne sais pas · Faire le test (2 à 15 questions)',
    ],
    goals,
    choices.map((v) => v + ' minutes par jour'),
  ][step]
  main.innerHTML = `<div class="intro">${welcomeScene(step)}<section><form onsubmit="advance(event)">
 <div class="steps" aria-label="Étape ${step+1} sur 5" role="group">${Array.from({ length: 5 }, (_, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('')}<b>${step + 1} / 5</b></div>
 <small>${['Bienvenue', 'Langue', 'Niveau', 'Motivation', 'Rythme'][step]}</small><h1>${titles[step].split(' ').map((word,i)=>
   `<span class="intro-word" style="--i:${i}">${word}</span>`).join(' ')}</h1><p>${notes[step]}</p>
 ${
   step
     ? '<div class="stack">' +
       choices
         .map((v, i) =>
           button(
             labels[i] + (p[key] === v ? icon('check') : ''),
             "setChoice('" +
               key +
               "'," +
               (typeof v == 'string' ? "'" + v + "'" : v) +
               ',this)',
             'opt spread ' + (p[key] === v ? 'selected' : ''),
           ).replace('<button', '<button aria-pressed="'+(p[key] === v)+'"'),
         )
         .join('') +
       '</div>'
     : '<label for="name">Ton prénom ou pseudo</label><input id="name" placeholder="Ex. Camille" autocomplete="given-name" maxlength="28" required value="' +
       esc(p.name) +
       '" oninput="this.setCustomValidity(\'\')"><div class="label">Choisis ton avatar</div>' +
       avatarList()
 }
 
 <div class="row">${step ? button(icon('back'), 'previousStep()').replace('<button', '<button aria-label="Retour"') : ''}<button class="primary">${step === 4 ? 'Commencer' : 'Continuer'} ${icon('next')}</button></div>
 ${!step ? '<div class="row sub">' + icon('lock', 15) + ' Gratuit et sans compte obligatoire</div>' : ''}</form></section></div>`
}
function advance(e) {
  e.preventDefault()
  if (!step) {
    p.name = $('#name').value.trim()
    if (!p.name) {
      $('#name').setCustomValidity('Indique ton prénom ou ton pseudo.')
      return $('#name').reportValidity()
    }
  }
  if (step < 4) {
    step++
    intro()
  } else {
    editing = null
    p.ready = true
    stage = p.level
    save()
    go('home')
  }
  chime(true)
  focusPage()
}
function day(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
function total(logs) {
  let n = 0, ok = 0, sec = 0
  const words = new Set()
  for (const log of logs) {
    sec += log.sec
    for (const answer of log.answers) {
      n++
      if (answer.ok) { ok++; words.add(answer.k) }
    }
  }
  return {sec, xp:ok*10, n, ok, rate:n ? Math.round(ok/n*100)+' %' : '—', words:words.size}
}
// Group once so daily history does not rescan the entire log for every date.
function groupHistory(logs) {
  const groups = new Map()
  for (const log of logs) {
    if (!groups.has(log.date)) groups.set(log.date, [])
    groups.get(log.date).push(log)
  }
  return groups
}
const historyPageSize = 30
function historyPage(dates, groups, page = 0) {
  const pages = Math.ceil(dates.length/historyPageSize)
  page = Math.max(0, Math.min(page, pages-1))
  const controls = pages > 1 ? '<div class="row wrap spread">'+
    (page ? button('Précédent','showHistoryPage('+(page-1)+')','ghost') : '')+
    '<span role="status">Page '+(page+1)+' / '+pages+'</span>'+
    (page+1<pages ? button('Suivant','showHistoryPage('+(page+1)+')','ghost') : '')+'</div>' : ''
  return controls+(dates.slice(page*historyPageSize,(page+1)*historyPageSize).map(d=>
    '<div class="card"><h3>'+d.split('-').reverse().join('/')+'</h3>'+metrics(total(groups.get(d)))+'</div>'
  ).join('') || '<p>Ta première séance apparaîtra ici.</p>')
}
function showHistoryPage(page) {
  const target = $('#daily-history')
  if (!target) return
  const groups = groupHistory(p.logs), dates = [...groups.keys()].sort().reverse()
  target.innerHTML = historyPage(dates, groups, page)
  $('#history-title').focus()
}
const duration = (s) => Math.floor(s / 60) + ' min ' + (s % 60) + ' s'
function longest(logs=p.logs) {
  let previous = '',
    best = 0,
    count = 0
  for (const d of [...new Set(logs.map((l) => l.date))].sort()) {
    const yesterday = new Date(d + 'T12:00:00')
    yesterday.setDate(yesterday.getDate() - 1)
    count = day(yesterday) === previous ? count + 1 : 1
    previous = d
    best = Math.max(best, count)
  }
  return best
}
function streak() {
  let d = new Date(),
    n = 0,
    set = new Set(p.logs.map((l) => l.date))
  if (!set.has(day(d))) d.setDate(d.getDate() - 1)
  while (set.has(day(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
function due() {
  return reviewSchedule(p.logs).queue.map(x => corpus[x.k])
}
function reviewCard(showAction = true, r=reviewSchedule(p.logs)) {
  return '<section class="card review-summary"><h2 id="review-title">Mes révisions</h2><div class="row wrap">'+
    '<div class="metric"><b>'+r.queue.length+'</b>À revoir</div>'+
    '<div class="metric"><b>'+r.scheduled+'</b>Programmées</div>'+
    '<div class="metric"><b>'+r.stable+'</b>Intervalles ≥ 14 j</div></div>'+
    '<p class="sub">'+r.difficult+' expressions à consolider'+
    (r.next?' · Prochaine échéance : '+r.next.split('-').reverse().join('/'):'')+'</p>'+
    (r.queue.length && showAction
      ? button('Révision du jour · '+r.queue.length+' expression'+(r.queue.length===1?'':'s')+' '+icon('next'),'start(-1)','opt spread')
      : '<p class="sub">'+(r.queue.length?'Reviens au parcours pour réviser.':'Aucune révision en attente. Les prochaines sont programmées automatiquement.')+'</p>')+
    '</section>'
}
function orderedLessons(level, goal=p.goal) {
  const list = byLevel.get(level)
  return level === levels[0] ? list : [...list].sort((a,b)=>(b.g===goal)-(a.g===goal))
}
function go(where) {
  tutorHelp?.clear()
  literacyLeave()
  dialogueStop()
  stopRecording()
  labStopSpeech()
  quiz = null
  route = where
  topbar()
  if (where === 'stats') { stats(); return focusPage() }
  if (where === 'book') { book(); return focusPage() }
  if (where === 'literacy') { literacyHome(); return focusPage() }
  if (where === 'grammar') { grammarHome(); return focusPage() }
  if (where === 'dialogue') { dialogueHome(); return focusPage() }
  if (where === 'pronunciation') { pronunciationHome(); return focusPage() }
  if (where === 'assessment') { assessmentHome(); return focusPage() }
  const schedule = reviewSchedule(p.logs)
  let done = new Set(
      p.logs.filter((l) => l.id >= 0 && total([l]).ok >= 4).map((l) => l.id),
    ),
    list = orderedLessons(stage),
    l = list.find((x) => !done.has(x.id)),
    t = total(p.logs.filter((x) => x.date === day()))
  const groups = groupHistory(p.logs)
  main.innerHTML = dashboard(list, l, done, t, schedule, groups)
  if (typeof missions!=='undefined') missions.mount(groups)
  focusPage()
}
function book() {
  main.innerHTML =
    '<div class="panel"><h1>Mon lexique</h1><p>' +
    corpus.length +
    ` expressions · Voix locale ou synthèse de secours pt-PT, selon ton appareil.</p>
    <label for="lexicon-search">Rechercher</label>
    <div class="row lexicon-query">
      <input id="lexicon-search" placeholder="Français ou portugais" aria-controls="results"
        autocapitalize="none" spellcheck="false" oninput="search(this.value)">
      <button type="button" hidden onclick="resetSearch()" aria-label="Effacer la recherche">${icon('close', 20)}</button>
    </div>
    <label for="review-filter">Mes expressions</label>
    <select id="review-filter" aria-controls="results" onchange="search(document.getElementById('lexicon-search').value)">
      <option value="all">Toutes</option>
      <option value="due">À revoir aujourd’hui</option>
      <option value="miss">Dernière réponse incorrecte</option>
      <option value="hard">À consolider</option>
    </select>
    <p class="sub" id="filter-reason"></p>
    <button type="button" class="opt" id="free-start" onclick="freeRecall()">Pratiquer sans points</button>
    <div id="free-recall" hidden></div>
    <div id="results"><p id="search-status" role="status" aria-atomic="true"></p><div id="lexicon-list"></div></div></div>`
  search('')
}
const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
// Index once. The lexicon only renders ten matching lessons at a time.
let lexicon = null
function buildLexicon() { return levels.flatMap(level => byLevel.get(level)).map(lesson => ({
  lesson,
  rows: lesson.items.map(item => ({
    item, query: norm(item.pt + ' ' + item.fr)
  }))
})) }
let matches = []
function returnToSearch() {
  const input = $('#lexicon-search')
  input.focus()
  input.scrollIntoView({block:'center'})
}
function resetSearch() {
  $('#lexicon-search').value = ''
  search('')
  returnToSearch()
}
function search(s) {
  $('.lexicon-query button').hidden = !s
  lexicon ||= buildLexicon()
  const query = norm(s)
  const filter = $('#review-filter').value
  const today = day()
  const states = filter === 'all' ? null : reviewSchedule(p.logs, today).states
  const now = reviewOrdinal(today)
  const reasons = {
    all: '',
    due: 'La date de révision est arrivée ou dépassée.',
    miss: 'Ta dernière réponse en séance terminée était incorrecte.',
    hard: 'Dernière réponse incorrecte ou difficulté encore élevée après plusieurs erreurs.'
  }
  $('#filter-reason').textContent = reasons[filter]
  function include(row) {
    if (!row.query.includes(query)) return false
    if (!states) return true
    const state = states.get(row.item.key)
    if (!state) return false
    if (filter === 'due') return state.due <= now
    if (filter === 'miss') return state.failed
    return state.failed || state.difficulty >= 2
  }
  matches = lexicon.map(({ lesson, rows }) => ({
    lesson, rows: rows.filter(include)
  })).filter(group => group.rows.length)
  endRecall(false)
  showPage(0, false)
}
function endRecall(focus = true) {
  const drill = $('#free-recall')
  drill.replaceChildren()
  drill.hidden = true
  $('#results').hidden = false
  $('#free-start').hidden = !matches.length
  if (focus) $('#free-start').focus()
}
function freeRecall() {
  const items = matches.flatMap(group => group.rows.map(row => row.item))
  if (!items.length) return endRecall()
  $('#free-start').hidden = true
  $('#results').hidden = true
  renderRecall($('#free-recall'), items, 'Retour aux résultats', () => endRecall())
}
function renderRecall(drill, items, exitLabel, exit, index = 0) {
  stopPortuguese()
  const item = items[index]
  drill.hidden = false
  drill.innerHTML = '<h2 tabindex="-1">Entraînement libre · '+(index+1)+' / '+items.length+'</h2>'+
    '<p class="sub">Sans points. Tes dates de révision restent les mêmes.</p>'+
    practiceForm(item) +
    (index+1 < items.length ? '<button type="button" class="opt recall-next">Expression suivante</button>' : '') +
    '<button type="button" class="ghost">'+esc(exitLabel)+'</button>'
  bindPractice(drill,item)
  const advance = drill.querySelector('.recall-next')
  if (advance) advance.onclick = () => renderRecall(drill, items, exitLabel, exit, index+1)
  drill.querySelector('.ghost').onclick = exit
  drill.querySelector('h2').focus()
}
function sessionRecall(last) {
  const items = last.answers.filter(a => !a.ok).map(a => corpus[a.k])
  if (!items.length) return
  const trigger = document.createElement('button')
  trigger.type = 'button'
  trigger.className = 'opt'
  trigger.id = 'retry-session'
  trigger.textContent = 'Reprendre mes erreurs sans points ('+items.length+')'
  const actions = $('.recap-actions')
  actions.prepend(trigger)
  const drill = document.createElement('div')
  drill.id = 'free-recall'
  drill.hidden = true
  actions.after(drill)
  trigger.onclick = () => {
    $('#session-answers').hidden = true
    actions.hidden = true
    renderRecall(drill, items, 'Retour au bilan', () => {
      drill.replaceChildren()
      drill.hidden = true
      $('#session-answers').hidden = false
      actions.hidden = false
      trigger.focus()
    })
  }
}
function showPage(page, moveFocus = true) {
  stopPortuguese()
  const size = 10
  const pages = Math.ceil(matches.length / size)
  const controls = (bottom) => {
    if (pages <= 1) return ''
    const previous = bottom ? 'Page précédente' : 'Précédent'
    const nextPage = bottom ? 'Page suivante' : 'Suivant'
    return `<div class="lexicon-pages" role="group" aria-label="Page ${page + 1} sur ${pages}">
      ${page ? button(previous, 'showPage(' + (page - 1) + ')') : ''}
      ${page + 1 < pages ? button(nextPage, 'showPage(' + (page + 1) + ')') : ''}
    </div>`
  }
  const cards = matches.slice(page * size, (page + 1) * size)
      .map(({ lesson: l, rows: results }) => {
        const rows = results.map(row => phraseRow(row.item)).join('')
        return '<div class="card"><small>' +
              l.level +
              '</small><h2>' +
              l.title +
              '</h2><p>' +
              l.note +
              '</p><hr>' +
              rows +
              '</div>'
      })
      .join('')
  const status = $('#search-status')
  const count = matches.reduce((sum, group) => sum + group.rows.length, 0)
  status.textContent = count
    ? `${count} expression${count === 1 ? '' : 's'} · Page ${page + 1} / ${pages}`
    : 'Aucune expression trouvée.'
  const back = button('Retour à la recherche', 'returnToSearch()', 'ghost lexicon-back')
  $('#lexicon-list').innerHTML = controls(false) + cards + controls(true) + (count ? back : '')
  if (moveFocus) {
    const heading = $('#results h2')
    if (heading) { heading.tabIndex = -1; heading.focus() }
  }
}
function metrics(t) {
  return `<div class="row"><div class="metric"><b>${t.ok}/${t.n}</b>Réussites</div><div class="metric"><b>${t.rate}</b>Précision</div><div class="metric"><b>${t.xp}</b>XP</div></div><div class="sub">${duration(t.sec)} · ${t.words} expression${t.words === 1 ? ' réussie' : 's réussies'}</div>`
}
function dailyGoalText(seconds) {
  const remaining = Math.ceil((p.time * 60 - seconds) / 60)
  return `Objectif de ${p.time} min ${remaining <= 0 ? 'atteint !' : '· ' + remaining + ' min restantes'}`
}
function stats(last) {
  const groups = groupHistory(p.logs)
  let dates = [...groups.keys()].sort().reverse(),
    today = total(groups.get(day()) || []),
    all = total(p.logs),
    badges = achievements(p.logs,all.xp)
  main.innerHTML = `<div class="panel">${
    last
      ? sessionBanner(last,badges) + '<div class="card">' +
        metrics(total([last])) +
        '<div class="recap-actions">' + next('Retour au parcours', "go('home')") +
        (typeof mountWeek==='function' ? button(icon('stats',19)+'Voir ma semaine', "go('stats')") : '') +
        '</div><div id="session-answers">' +
        last.answers
          .filter((a) => !a.ok)
          .map(
            (a) =>
              '<div class="bad">' +
              corpus[a.k].pt +
              ' · ' +
              corpus[a.k].fr +
              '</div>',
          )
          .join('') +
        '</div></div><div id="medal-shelf"></div><div id="mission-receipt"></div>'
      : '<h1>Mes progrès</h1><div id="week-story"></div><div id="medal-shelf"></div><div id="study-insights"></div>'
  }
 <div class="card"><h2>Aujourd’hui</h2>${metrics(today)}<progress id="daily-progress" aria-label="Objectif quotidien" max="${p.time * 60}" value="${today.sec}"></progress><p id="daily-summary">${dailyGoalText(today.sec)}</p></div>
 <div class="card"><h2>Depuis le début</h2>${metrics(all)}<hr>🔥 ${streak()} j de suite · ${dates.length} j de pratique · ${p.logs.length} sessions
 ${badges.map(title=>'<div class="good badge">'+icon('trophy',20)+title+'</div>')
   .join('')}</div>
 ${challengeCard(groups)}
 ${typeof missions!=='undefined' ? missions.section() : ''}
 ${reviewCard(false)}
 ${assessmentCard()}
 ${pronunciationCard()}
 ${dialogueCard()}
 ${grammarCard()}
 ${literacyCard()}
 <h2 id="history-title" tabindex="-1">Historique quotidien</h2><div id="daily-history">${historyPage(dates,groups)}</div></div>`
  if (last) sessionRecall(last)
  if (typeof missions!=='undefined') missions.mount(groups,last)
  if (typeof medals!=='undefined') medals.mount($('#medal-shelf'),groups,last)
  if (!last) {
    if (typeof mountWeek==='function') mountWeek($('#week-story'), groups)
    if (typeof mountInsights==='function') mountInsights($('#study-insights'), groups)
  }
}
function shuffle(items) {
  let a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
function resumeCards() {
  return Object.values(p.drafts || {}).map(d => {
    const title = d.id < 0 ? 'Révision' : lessons[d.id].title
    return '<div class="row wrap card">' +
      button('Reprendre · ' + title + ' · ' + d.answers.length + '/' + d.keys.length,
        'start(' + d.id + ')', 'primary') +
      button('Recommencer', 'restart(' + d.id + ')', 'ghost') + '</div>'
  }).join('')
}
function restart(id) {
  if (!confirm('Effacer les réponses de cette séance et recommencer ?')) return
  delete p.drafts[id]
  save()
  start(id)
}
function elapsed(q) {
  return q.ms + (q.since === null ? 0 : Math.max(0, Date.now() - q.since))
}
function checkpoint(q) {
  p.drafts ??= {}
  p.drafts[q.id] = {
    id: q.id, keys: q.items.map(x => x.key),
    answers: q.answers.slice(), ms: elapsed(q)
  }
  save()
}
// Optional productive practice: instructions in French, no automatic score.
const practiceTasks = [
  ['Dis une salutation et une demande très courte.', 'Demande une direction ou un trajet avec quelques mots.', 'Dis ton prénom et nomme un objet de classe.', 'Salue un collègue et formule une demande très courte.'],
  ['Imagine un échange au marché ou à la maison : dis deux phrases.', 'Demande une information et remercie ton interlocuteur.', 'Pose une question sur le cours et donne une réponse simple.', 'Présente-toi à un collègue et demande une information.'],
  ['Décris une situation vécue en trois phrases et précise quand elle a eu lieu.', 'Explique un changement de trajet et propose une autre solution.', 'Explique une difficulté de cours et propose une action.', 'Décris un imprévu de travail et propose une solution simple.'],
  ['Raconte une situation, explique sa cause et exprime ton avis.', 'Raconte un imprévu de voyage et justifie ta décision.', 'Résume une idée de cours et donne un exemple personnel.', 'Explique un problème professionnel, sa cause et une solution.'],
  ['Présente ton avis, défends-le avec deux arguments et nuance une objection.', 'Explique un désaccord de voyage, négocie une solution et justifie-la.', 'Présente un raisonnement, illustre-le et indique une limite.', 'Formule une proposition professionnelle, réponds à une objection et conclus.'],
]
function practiceTask(l) {
  return l.task || practiceTasks[levels.indexOf(l.level)][l.g]
}
// Each example stays hidden until the learner chooses to compare.
function productionPractice(lesson) {
  const intro = '<h3>Défi libre (facultatif)</h3><p>' + esc(practiceTask(lesson)) +
    ' Utilise les expressions de cette leçon ou adapte-les à ta situation.</p>'
  if (!lesson.model) return '<div class="hint">' + intro +
    '<p>À l’oral ou à l’écrit, vérifie : ai-je transmis mon idée, utilisé une expression de la leçon et adapté le registre ? Ce défi n’est pas noté.</p></div>'
  const [example, reflection] = lesson.model
  return `<section class="hint production">
    ${intro}
    <p>Essaie d’abord à l’oral ou sur papier. Ce défi n’est pas noté.</p>
    <details class="production-model">
      <summary>Comparer avec un exemple</summary>
      <p lang="pt-AO">${esc(example)}</p>
      <p><strong>À toi de vérifier</strong></p>
      <p>${esc(reflection)}</p>
    </details>
  </section>`
}
// Optional inference practice. No new answers in the five-question log.
function nuancePractice(lesson) {
  if (!lesson.nuance) return ''
  const [quote, question, choices] = lesson.nuance
  return `<details class="nuance">
    <summary>Lire entre les lignes · C1</summary>
    <p lang="pt-AO">« ${esc(quote)} »</p>
    <form onchange="this.querySelector('[role=status]').textContent=''" onsubmit="event.preventDefault();checkNuance(this,${lesson.id})">
      <fieldset><legend>${esc(question)}</legend>
      ${shuffle([0,1,2]).map(i=>`<label>
        <input type="radio" name="meaning" value="${i}" required>${esc(choices[i])}
      </label>`).join('')}</fieldset>
      <button type="submit">Vérifier mon interprétation</button>
      <p role="status" aria-atomic="true"></p>
    </form>
  </details>`
}
function checkNuance(form, id) {
  const [,,choices,why] = lessons[id].nuance
  const answer = form.elements.meaning.value
  if (!answer) return
  const result = form.querySelector('[role=status]')
  const solution = /[.!?…]$/.test(choices[0]) ? choices[0] : choices[0] + '.'
  result.textContent = (answer === '0' ? 'Bien vu ! ' : 'À retenir · ' + solution + ' ') + why
}
function start(id) {
  tutorHelp?.clear()
  literacyLeave()
  dialogueStop()
  stopRecording()
  route = 'home'
  const d = p.drafts?.[id]
  if (d) {
    quiz = { id, items: d.keys.map(k => corpus[k]), answers: d.answers.slice(),
      ms: d.ms, since: Date.now() }
    topbar()
    return ask()
  }
  let l = lessons[id],
    items = id < 0 ? due().slice(0, 5) : shuffle(l.items)
  if (!items.length) return go('home')
  if (id >= 0 && !items[3].pt.includes(' ')) {
    let j = items.findIndex((x) => x.pt.includes(' '))
    if (j >= 0) [items[j], items[3]] = [items[3], items[j]]
  }
  quiz = { id, items, answers: [], ms: 0, since: Date.now() }
  topbar()
  if (id < 0) return ask()
  main.innerHTML =
    '<div class="panel discovery">' +
    button(icon('back') + ' Parcours', "go('home')", 'ghost') +
    '<div class="card"><small>' +
    l.level +
    ' · Découverte</small><h1>' +
    l.title +
    '</h1><div class="hint">' +
    l.note +
    '</div>' +
    l.items.map(phraseRow).join('') +
    lessonAudioControl(l) +
    nuancePractice(l) +
    '<hr><h3>À toi de parler</h3><p>Répète une phrase et compare ta voix au modèle. Enregistrement local de 12 secondes maximum, sans envoi.</p>' +
    recordingControls() +
    button('Travailler la prononciation de cette leçon', 'openPronunciation('+l.id+')', 'opt') +
    productionPractice(l) + '</div>' +
    next('Passer au quiz', 'ask()') +
    '</div>'
  focusPage()
}
// Keep longer C1 translations visible while typing on a small screen.
function translationField(id, x) {
  const attrs = `id="${id}" lang="pt-AO" autocomplete="off" required`
  return lessons[x.id].level === 'C1'
    ? `<textarea ${attrs} class="long-translation" rows="4"></textarea>`
    : `<input ${attrs} placeholder="Ta réponse" aria-label="Ta réponse">`
}
function ask() {
  tutorHelp?.clear()
  stopRecording()
  stopPortuguese()
  let q = quiz,
    i = q.answers.length,
    x = q.items[i]
  if (!x) return finish()
  q.x = x
  q.lock = false
  let type = q.id < 0 ? reviewMode(x,i,reviewSchedule(p.logs).states.get(x.key)) : [0, 1, 2, 3, 4][i]
  if (lessons[x.id].level === levels[0]) type = [0, 1, 2, 0, 1][i]
  if (type === 3 && !x.pt.includes(' ')) type = 1
  let prop = type === 1 ? 'pt' : 'fr'
  let options = shuffle([
    x,
    ...shuffle(lessons[x.id].items.filter((y) => y !== x)).slice(
      0,
      lessons[x.id].level === levels[0] ? 2 : 3,
    ),
  ])
  let title = [
    'Que signifie cette phrase ?',
    'Comment le dire en portugais ?',
    'Écoute et choisis la traduction',
    'Remets les mots dans l’ordre',
    'Écris en portugais',
  ][type]
  let prompt =
    type === 2
      ? audioButton('say(quiz.x,this)') +
        button(
          'Afficher la phrase',
          "this.lang='pt-AO';this.textContent=quiz.x.pt",
          'ghost',
        ).replace('<button', '<button id="heard" aria-live="polite"')
      : type === 0
        ? '<span lang="pt-AO">' + esc(x.pt) + '</span>' + audioButton('say(quiz.x,this)')
        : x.fr
  let body = options
    .map((a) =>
      button(prop === 'pt' ? '<span lang="pt-AO">'+esc(a[prop])+'</span>' : esc(a[prop]), 'answer(' + a.key + '===quiz.x.key,this)', 'opt'),
    )
    .join('')
  if (type === 3) {
    q.words = shuffle(x.pt.split(' '))
    if (q.words.join(' ') === x.pt) q.words.push(q.words.shift())
    q.order = []
    body =
      '<p class="sr-only">Choisis les mots dans l’ordre. Sélectionne un mot ajouté pour le retirer.</p><div id="tokens" role="group" aria-label="Construction de la phrase"></div><p id="token-status" class="sr-only" role="status"></p>' +
      next(
        'Vérifier',
        "answer(accepts(quiz.x,quiz.order.map(i=>quiz.words[i]).join(' ')))",
      )
  }
  if (type === 4)
    body =
      `<form onsubmit="event.preventDefault();if(norm($('#reply').value))answer(accepts(quiz.x,$('#reply').value))"><label for="reply">Ta réponse</label>${translationField('reply',x)}<p class="sub">Traduis la phrase. Certaines variantes sont acceptées. Tu peux omettre les accents. Un accent différent peut changer le sens.</p><button class="primary">Vérifier</button></form>` +
      button('Un indice', "this.lang='pt-AO';this.textContent=quiz.x.pt.slice(0,3)+'…'", 'ghost')
  main.innerHTML = `<div class="panel practice"><div class="row">${button('Quitter', "go('home')", 'ghost')}<progress aria-label="Progression du quiz" value="${i}" max="${q.items.length}"></progress><b>${i + 1}/${q.items.length}</b></div><div class="card"><small>${lessons[x.id].title}</small><h2>${title}</h2><div class="row big wrap">${prompt}</div><div class="stack" id="answers">${body}</div><div id="feedback" aria-live="polite"></div></div></div>`
  if (type === 3) tokens()
  if (type === 2 && sound) say(x)
  focusPage()
}
function tokens(focusIndex, removed = false) {
  let q = quiz
  $('#answers .primary').disabled = q.order.length !== q.words.length
  $('#tokens').innerHTML =
    '<div class="words row wrap">' +
    q.order
      .map((i, j) =>
        button(
          '<span lang="pt-AO">'+esc(q.words[i])+'</span>',
          'quiz.order.splice(' + j + ',1);tokens(' + i + ',true)',
          'selected',
        ).replace('<button', '<button aria-label="Retirer '+esc(q.words[i])+'"'),
      )
      .join('') +
    '</div><div class="row wrap">' +
    q.words
      .map((w, i) =>
        q.order.includes(i)
          ? ''
          : button('<span lang="pt-AO">'+esc(w)+'</span>', 'quiz.order.push(' + i + ');tokens(' + i + ')' ).replace('<button', '<button aria-label="Ajouter '+esc(w)+'"'),
      )
      .join('') +
    '</div>'
  if (focusIndex !== undefined) {
    const status = $('#token-status')
    if (status) status.textContent = q.order.map(i => q.words[i]).join(' ') || 'Phrase vide'
    const buttons = [...$('#tokens').querySelectorAll('button')]
    const preferred = removed ? 'quiz.order.push('+focusIndex+');tokens('+focusIndex+')' : null
    const target = buttons.find(b => b.getAttribute('onclick')===preferred)
      || buttons.find(b => b.getAttribute('onclick')?.startsWith('quiz.order.push('))
      || (q.order.length === q.words.length ? $('#answers .primary') : buttons[0])
    target?.focus()
  }
}
function writtenFeedback(result) {
  switch (result.reason) {
    case 'variant': return 'Ta formulation est acceptée. Voici une autre possibilité.'
    case 'spelling': return 'Réponse acceptée. Observe les accents du modèle.'
    case 'negation': return 'Formulation non reconnue. Il manque la négation « não ». Elle change le sens de la phrase.'
    case 'contrast': return 'Formulation non reconnue. Cet accent change le sens ou la forme du mot. Compare avec le modèle.'
    case 'unknown': return 'Formulation non reconnue. Compare ta réponse avec cet exemple.'
    default: return ''
  }
}

// A local exercise, separate from answer(), checkpoints and assessment scoring.
function practiceForm(item) {
  return '<form><label for="retry-text">' + esc(item.fr) + ' · Écris en portugais</label>' +
    translationField('retry-text', item) +
    '<button class="opt">Vérifier mon essai</button></form>' +
    '<p role="status" aria-atomic="true"></p>'
}
function bindPractice(panel,item) {
  const field = panel.querySelector('#retry-text')
  field.removeAttribute('aria-label')
  const status = panel.querySelector('[role=status]')
  panel.querySelector('form').onsubmit = event => {
    event.preventDefault()
    if (!norm(field.value)) {
      status.textContent = 'Écris une réponse avant de vérifier.'
      return
    }
    const result = classifyAnswer(item, field.value)
    status.textContent = result.ok ? 'Boa ! Essai réussi, sans points.' : writtenFeedback(result)
    const model = document.createElement('span')
    model.lang = 'pt-AO'
    model.textContent = item.pt
    status.append(' ', model)
  }
  field.oninput = () => { status.textContent = '' }
  return {field,status}
}
function offerRetry(feedback, item) {
  const panel = document.createElement('details')
  panel.className = 'retry-practice'
  panel.innerHTML = '<summary>Réessayer sans points</summary>' +
    '<p>La première réponse reste dans ton bilan. Cet essai ne sera pas enregistré.</p>' +
    practiceForm(item) + '<button type="button" class="ghost">Retour à la correction</button>'
  const {field,status} = bindPractice(panel,item)
  panel.ontoggle = () => {
    if (!panel.open) {
      field.value = ''
      status.textContent = ''
    }
  }
  panel.querySelector('.ghost').onclick = () => {
    panel.open = false
    feedback.querySelector('.primary').focus()
  }
  const anchor = feedback.parentElement.querySelector('.tutor-help') || feedback
  anchor.after(panel)
}

function answer(ok, b) {
  let q = quiz
  if (q.lock) return
  stopPortuguese()
  q.lock = true
  q.answers.push({ k: q.x.key, ok })
  const progress = $('.panel progress')
  if (progress) progress.value = q.answers.length
  if (q.answers.length === q.items.length) commitSession(q)
  else checkpoint(q)
  chime(ok)
  document
    .querySelectorAll('#answers button,#answers input,#answers textarea')
    .forEach((el) => (el.disabled = true))
  if (b) b.classList.add('selected', ok ? 'right-choice' : 'retry-choice')
  const written = $('#answers #reply')
  const verdict = written && classifyAnswer(q.x, written.value)
  const writtenNote = verdict ? writtenFeedback(verdict) : ''
  $('#feedback').innerHTML =
    '<div class="' +
    (ok ? 'good' : 'bad') +
    '"><div class="reaction">' +
    kiala(ok?'cheer':'encourage',true) + '<b>' +
    (ok ? 'Boa ! +10 XP' : written ? 'À revoir' : 'À revoir · La phrase attendue') +
    '</b></div>' +
    (writtenNote ? '<p class="written-note">' + writtenNote + '</p>' : '') +
    '<div class="row spread">' +
    '<span lang="pt-AO">'+esc(q.x.pt)+'</span>' +
    audioButton('say(quiz.x,this)') +
    '</div>' +
    esc(q.x.fr) +
    (q.id < 0 ? '<p class="sub">'+reviewLabel(reviewSchedule(q.log ? p.logs : [...p.logs,{date:day(),answers:q.answers}]).states.get(q.x.key))+(q.log?'':' · à la fin de la séance')+'</p>' : '') +
    (ok ? '' : '<p class="hint"><strong>À retenir · </strong>' + (tips[q.x.key] || lessons[q.x.id].note) + '</p>') +
    '</div>' +
    next(
      q.answers.length === q.items.length ? 'Voir mon bilan' : 'Continuer',
      'ask()',
    )
  tutorHelp?.mount($('#feedback'), q.x.key, ok, verdict?.reason)
  const feedback = $('#feedback')
  if (!ok) offerRetry(feedback, q.x)
  const proceed = feedback.querySelector('.primary')
  // In a short viewport Firefox can leave the focused action below the
  // correction after tabbing out of a long answer. Check after native scroll.
  proceed.addEventListener('focus', () => requestAnimationFrame(() => {
    if (document.activeElement !== proceed) return
    const rect = proceed.getBoundingClientRect()
    if (rect.top < 0 || rect.bottom > innerHeight)
      proceed.scrollIntoView({block:'nearest', behavior:'instant'})
  }))
  // Keep the correction and action together when possible. If the text
  // alone fills the window, begin reading at the result, not below it.
  const top = feedback.getBoundingClientRect().top
  if (proceed.getBoundingClientRect().bottom - top > innerHeight - 16) {
    const result = feedback.querySelector('.reaction b')
    result.tabIndex = -1
    result.focus({preventScroll:true})
    feedback.scrollIntoView({block:'start'})
  } else {
    feedback.scrollIntoView({block:'nearest'})
    proceed.focus({preventScroll:true})
    proceed.scrollIntoView({block:'nearest'})
  }
}
window.addEventListener('pagehide', () => { literacyLeave(); dialogueStop(); stopRecording() })
window.addEventListener('pageshow', e => {
  if (!e.persisted) return
  // A suspended page may miss storage events. Warn before the next edit.
  try { savedProfileChanged() } catch { reportProfileConflict() }
  if (route === 'literacy') literacyHome()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { dialogueStop(); stopRecording(); labStopSpeech() }
  if (!quiz) return
  if (document.hidden) {
    quiz.ms = elapsed(quiz)
    quiz.since = null
  } else quiz.since = Date.now()
})
function commitSession(q) {
  const log = {
    uid: crypto.randomUUID?.() || String(Date.now()),
    id: q.id,
    answers: q.answers,
    date: day(),
    sec: Math.max(1, Math.round(elapsed(q) / 1000)),
  }
  q.log = log
  if (p.drafts) delete p.drafts[q.id]
  p.logs.push(log)
  q.persisted = save() === true
}
function finish() {
  const log = quiz.log
  const saved = quiz.persisted && !storageConflict && !warning
  quiz = null
  route = 'stats'
  topbar()
  stats(log)
  const receipt = document.createElement('div')
  receipt.id = 'session-save'
  receipt.className = saved ? 'sub' : 'hint'
  receipt.textContent = saved ? 'Séance enregistrée sur cet appareil.' :
    'Sauvegarde non confirmée. Exporte ta progression avant de quitter.'
  if (!saved) {
    const copy = document.createElement('button')
    copy.type = 'button'
    copy.className = 'opt'
    copy.textContent = 'Exporter une copie de ma progression'
    copy.onclick = backup
    receipt.append(copy)
  }
  main.querySelector('.recap-actions').before(receipt)
  focusPage()
}
function changeDailyGoal(minutes) {
  p.time = minutes
  save()
  // Leave open units, recaps and unsaved answers in place.
  const progress = $('#daily-progress')
  if (!progress) return
  const seconds = total(p.logs.filter(log => log.date === day())).sec
  progress.max = minutes * 60
  progress.value = seconds
  $('#daily-summary').textContent = route === 'stats'
    ? dailyGoalText(seconds) : `${Math.floor(seconds / 60)} / ${minutes} min`
  const plan = $('#study-plan')
  if (plan && p.studyPlan) {
    const expanded = plan.querySelector('details')?.open
    plan.outerHTML = planCard()
    if (expanded) $('#study-plan details').open = true
  }
}
function profile() {
  dialogueStop()
  stopRecording()
  labStopSpeech()
  modal(
    '<h2>' +
      esc(p.name) +
      '</h2>' +
      avatarList() +
      (typeof medals!=='undefined' ? medals.profileShelf() : '') +
      '<label>Objectif quotidien<select onchange="changeDailyGoal(+this.value)">' +
      [5, 10, 15, 20, 30]
        .map(
          (t) =>
            '<option ' +
            (p.time === t ? 'selected' : '') +
            ' value="' +
            t +
            '">' +
            t +
            ' min</option>',
        )
        .join('') +
      '</select></label>' +
      button('Modifier mon parcours', 'editProfile()', 'opt') +
      button(soundLabel(), 'toggleSound(this)', 'opt').replace(
        '<button', '<button aria-pressed="' + sound + '"',
      ) +
      button('Compte et sauvegarde', 'account()', 'opt') +
      '<p id="profile-warning" role="alert">' + (storageConflict ? esc(warning) : '') + '</p>' +
      button('Effacer mes données locales', 'eraseLocalProfile()', 'opt') +
      '<p>Le profil est enregistré dans ce navigateur. Exporte-le avant d’effacer tes données.</p>' +
      '<p class="sub" id="profile-version">LusoFlow · Version ' +
      esc($('meta[name="application-version"]').content) + '</p>',
    'header .profile',
  )
}
p.ready ? go('home') : intro()
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  // The browser checks the worker on navigation. Each release versions its shell.
  const updateNotice = $('#new-release')
  function announceUpdate() {
    updateNotice.hidden = false
    updateNotice.textContent = 'Mise à jour prête. Termine ton activité puis recharge la page pour en profiter.'
  }
  // Never force a reload while a learner is writing or recording.
  let activeWorker = navigator.serviceWorker.controller
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (activeWorker) announceUpdate()
    activeWorker = navigator.serviceWorker.controller
  })
  navigator.serviceWorker.register('./sw.js').catch(() => {
    if (!navigator.serviceWorker.controller) {
      updateNotice.hidden = false
      updateNotice.textContent = 'Mode hors ligne indisponible. Réessaie en ligne pour installer les ressources.'
    }
  })
}
const placement = [
  ['Que signifie « Até amanhã » ?', ['À bientôt', 'À demain', 'À ce soir'], 1],
  ['Complète « Eu ___ de Luanda. »', ['sou', 'é', 'somos'], 0],
  [
    'Comment dire « Hier je suis allé à Lobito » ?',
    ['Amanhã vou ao Lobito.', 'Hoje estou no Lobito.', 'Ontem fui ao Lobito.'],
    2,
  ],
  [
    '« Estamos a estudar » signifie…',
    [
      'Nous allons étudier.',
      'Nous sommes en train d’étudier.',
      'Nous avons étudié.',
    ],
    1,
  ],
  [
    'Completa « Quando eu ___ tempo, vou ligar. »',
    ['tiver', 'tenho', 'tinha'],
    0,
  ],
  ['Completa « Sugiro que tu ___ com ela. »', ['falas', 'falar', 'fales'], 2],
  ['Completa « Embora ___ tarde, ficámos. »', ['está', 'fosse', 'será'], 1],
  [
    'Completa « Se tivesse sabido, ___ mais cedo. »',
    ['teria vindo', 'venho', 'viesse'],
    0,
  ],
  ['« Não é que discorde, mas faltam garantias. » Quelle est la position exprimée ?',
    ['Un accord sans condition', 'Un refus définitif', 'Une réserve sans rejet de principe'], 2],
  ['Quelle formulation reconnaît une limite sans invalider les résultats ?',
    ['A limitação, por si só, não invalida os resultados.', 'A limitação torna os resultados inúteis.', 'Os resultados dispensam qualquer ressalva.'], 0],
]
const tieBreakers = [
  ['Complète « Nós ___ em Luanda. »', ['mora', 'moramos', 'moras'], 1],
  ['« Vou sair daqui a dez minutos. » Quand ?', ['Il y a dix minutes', 'Depuis dix minutes', 'Dans dix minutes'], 2],
  ['« Quando cheguei, o táxi já tinha partido. » Que s’est-il passé en premier ?', ['Le départ du taxi', 'Mon arrivée', 'Les deux en même temps'], 0],
  ['« A medida teria sido aprovada. » Quelle nuance apporte le conditionnel dans ce titre ?', ['Une obligation', 'Une information à confirmer', 'Un ordre'], 1],
  ['« Tivesse o aviso chegado a tempo, teríamos reagido. » Que comprend-on ?',
    ['Le délai reste à fixer', 'L’avis est arrivé trop tard ou n’est pas parvenu', 'On a réagi à temps'], 1],
]
let band, attempts, hits, asked, current
function assess(choice) {
  if (choice === undefined) {
    band = attempts = hits = asked = 0
  } else {
    hits += Number(choice === current[2])
    attempts++
    if (hits === 2) {
      band++
      attempts = hits = 0
    }
    if (band === levels.length - 1 || attempts - hits === 2) {
      p.level = levels[band]
      intro()
      return modal('<h2>Point de départ conseillé · ' + p.level +
        '</h2><p>' + asked + ' questions. Ce test indicatif ne certifie pas ton niveau. Tu peux modifier la sélection.</p>' +
        button('Compris', 'dialog.close()', 'primary'), '.intro .stack .selected')
    }
  }
  current = attempts === 2 ? tieBreakers[band] : placement[band * 2 + attempts]
  asked++
  const [question, answers] = current
  modal('<small>Test adaptatif · Question ' + asked + '</small><h2>' + question + '</h2>' +
    answers.map((v,j) => button(v, 'assess(' + j + ')', 'opt')).join('') +
    button('Je ne sais pas', 'assess(-1)', 'ghost'), '.intro .stack button:last-child')
}
// Audio is ephemeral; invalidate pending permission and onstop callbacks on exit.
function recordingControls() {
  return `<button type="button" id="mic" class="opt" onclick="recordPhrase()">Enregistrer ma voix</button>
    <p id="lab-record-status" role="status" aria-atomic="true">Aucun enregistrement conservé.</p>
    <audio id="listen" hidden controls aria-label="Réécouter ma voix" onplay="labStopSpeech()"></audio>
    <button type="button" id="lab-delete" class="ghost" onclick="discardRecording()" disabled>Effacer mon enregistrement</button>`
}
// Only an explicit discard moves focus. Background and navigation cleanup must not.
function discardRecording() {
  stopRecording()
  $('#mic')?.focus()
}
function recordingAction(label) {
  const discard = $('#lab-delete')
  if (!discard) return
  discard.disabled = !label
  discard.textContent = label || 'Effacer mon enregistrement'
}
function clearRecordingAudio() {
  const audio = $('#listen')
  if (audio) {
    audio.pause()
    if (audio.getAttribute('src')) {
      URL.revokeObjectURL(audio.src)
      audio.removeAttribute('src')
      audio.load()
    }
    audio.hidden = true
  }
  recordingAction()
}
function resetRecordingButton() {
  const control = $('#mic')
  if (control) {
    control.removeAttribute('aria-disabled')
    control.textContent = 'Enregistrer ma voix'
    control.onclick = recordPhrase
  }
}
function finishRecording() {
  const active = activeRecording
  if (!active) return
  activeRecording = null
  clearTimeout(active.timer)
  try {
    if (active.recorder.state !== 'inactive') active.recorder.stop()
  } finally { active.stream.getTracks().forEach(t => t.stop()) }
}
function stopRecording() {
  recordingEpoch++
  finishRecording()
  clearRecordingAudio()
  resetRecordingButton()
  if ($('#lab-record-status')) $('#lab-record-status').textContent = 'Aucun enregistrement conservé.'
}
async function recordPhrase() {
  const status = $('#mic')
  // Keep keyboard focus while the browser requests permission, without
  // launching a second request when Enter is pressed again.
  if (!status || document.hidden || status.hasAttribute('aria-disabled')) return
  stopRecording()
  labStopSpeech()
  const epoch = recordingEpoch
  const report = msg => { if ($('#lab-record-status')) $('#lab-record-status').textContent = msg }
  status.setAttribute('aria-disabled', 'true')
  status.textContent = 'Autorisation du micro…'
  recordingAction('Annuler la demande')
  report('En attente de l’autorisation du micro. Tu peux continuer sans enregistrer.')
  let stream
  try {
    if (!window.MediaRecorder || !navigator.mediaDevices?.getUserMedia) throw Error()
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (epoch !== recordingEpoch || !document.contains(status) || document.hidden) {
      stream.getTracks().forEach(t => t.stop())
      return
    }
    const recorder = new MediaRecorder(stream), parts = []
    recorder.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
    recorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop())
      if (activeRecording?.recorder === recorder) {
        clearTimeout(activeRecording.timer)
        activeRecording = null
      }
      if (epoch !== recordingEpoch || !document.contains(status) || document.hidden) return
      const a = $('#listen')
      if (!a) return
      resetRecordingButton()
      clearRecordingAudio()
      if (!parts.length) { report('Aucun son enregistré. Réessaie.'); return }
      a.src = URL.createObjectURL(new Blob(parts, {type: recorder.mimeType}))
      a.hidden = false
      status.textContent = 'Réessayer'
      recordingAction('Effacer mon enregistrement')
      report('Enregistrement disponible uniquement sur cette page.')
    }
    recorder.onerror = () => {
      if (epoch !== recordingEpoch) return
      stopRecording()
      report('Enregistrement interrompu. Réessaie ou répète à voix haute.')
    }
    recorder.start()
    activeRecording = {recorder, stream, timer: setTimeout(finishRecording, 12000)}
    status.removeAttribute('aria-disabled')
    status.textContent = 'Arrêter et réécouter'
    status.onclick = finishRecording
    recordingAction('Annuler et effacer')
    report('Enregistrement en cours · 12 secondes maximum.')
  } catch {
    stream?.getTracks().forEach(t => t.stop())
    if (epoch !== recordingEpoch || !document.contains(status)) return
    resetRecordingButton()
    recordingAction()
    status.textContent = 'Réessayer le micro'
    report('Micro indisponible ou refusé. Tu peux répéter à voix haute.')
  }
}
