// Renseigner uniquement les paramètres publics du projet Supabase.
const endpoint = '',
  publicKey = ''
function account() {
  modal(
    '<h2>Mon compte</h2>' +
      (endpoint && publicKey
        ? `<form onsubmit="connect(event)"><label>Adresse e-mail<input id="email" type="email" autocomplete="email" required></label><label>Mot de passe<input id="pass" type="password" minlength="8" autocomplete="current-password" required></label><button class="primary" value="login">Se connecter et synchroniser</button><button value="signup">Créer mon compte</button></form><p>La synchronisation fusionne les séances des deux appareils. Le profil enregistré en ligne est prioritaire. Pour synchroniser à nouveau, reconnecte-toi.</p>`
        : '<p>Les comptes en ligne ne sont pas encore activés. Tu peux transférer ta progression avec un fichier.</p>') +
      '<hr><h3>Sauvegarde locale</h3>' +
      (p.ready ? button('Exporter mon profil', 'backup()', 'opt') : '') +
      '<label>Importer une sauvegarde<input type="file" accept=".json" onchange="restore(this.files[0])"></label><p id="notice" role="status"></p>',
  )
}
function backup() {
  let a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(p)], { type: 'application/json' }),
  )
  a.download = 'LusoFlow-' + day() + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
function valid(v) {
  if (
    !v ||
    v.ready !== true ||
    typeof v.name !== 'string' ||
    !v.name.trim() ||
    v.name.length > 28 ||
    !Number.isInteger(v.avatar) ||
    !avatars[v.avatar] ||
    !levels.includes(v.level) ||
    typeof v.lang !== 'string' ||
    !Number.isInteger(v.goal) ||
    !goals[v.goal] ||
    ![5, 10, 15, 20, 30].includes(v.time) ||
    !Array.isArray(v.logs)
  )
    return false
  let seen = new Set()
  return v.logs.every((l) => {
    if (
      !l ||
      !Number.isInteger(l.id) ||
      (l.id !== -1 && !lessons[l.id]) ||
      !Number.isSafeInteger(l.sec) ||
      l.sec < 0 ||
      typeof l.date !== 'string' ||
      !/^\d{4}-\d\d-\d\d$/.test(l.date) ||
      day(new Date(l.date + 'T12:00:00')) !== l.date ||
      !Array.isArray(l.answers) ||
      !l.answers.length ||
      l.answers.length > 5 ||
      (l.id >= 0 && l.answers.length !== 5)
    )
      return false
    if (l.uid !== undefined) {
      if (typeof l.uid !== 'string' || !l.uid || seen.has(l.uid)) return false
      seen.add(l.uid)
    }
    const keys = new Set()
    return l.answers.every((a) => {
      if (
        !a ||
        !Number.isInteger(a.k) ||
        !corpus[a.k] ||
        keys.has(a.k) ||
        typeof a.ok !== 'boolean'
      )
        return false
      keys.add(a.k)
      return l.id === -1 || corpus[a.k].id === l.id
    })
  })
}
// A damaged checkpoint must never invalidate completed sessions.
function cleanDrafts(data) {
  const drafts = {}
  for (const [key, d] of Object.entries(data.drafts || {})) {
    if (!d || !Number.isInteger(d.id) || String(d.id) !== key ||
      (d.id !== -1 && !lessons[d.id]) ||
      !Number.isSafeInteger(d.ms) || d.ms < 0 ||
      !Array.isArray(d.keys) || d.keys.length > 5 ||
      (d.id >= 0 && d.keys.length !== 5) ||
      new Set(d.keys).size !== d.keys.length ||
      !d.keys.every(k => Number.isInteger(k) && corpus[k] &&
        (d.id === -1 || corpus[k].id === d.id)) ||
      !Array.isArray(d.answers) || !d.answers.length ||
      d.answers.length >= d.keys.length ||
      !d.answers.every((a,i) => a && a.k === d.keys[i] && typeof a.ok === 'boolean')) continue
    drafts[key] = d
  }
  data.drafts = drafts
  return cleanAssessments(data)
}
// Copy only the fields LusoFlow actually uses; never upload extra imported metadata.
function sanitizeProfile(data) {
  const source = cleanDrafts(structuredClone(data))
  const {name, avatar, lang, level, goal, time, ready} = source
  const pickAnswers = answers => answers.map(({k,ok})=>({k,ok}))
  const copyAttempt = ({version,uid,level,created,finished,revealed,plan,answers}) => ({
    version,uid,level,created,...(finished!==undefined?{finished}:{}),...(revealed===true?{revealed}:{}),
    plan:plan.map(({k,mode})=>({k,mode})),answers:answers.map(({ok,assisted})=>({ok,assisted}))
  })
  const result = {name,avatar,lang,level,goal,time,ready,sound:source.sound!==false,
    logs:source.logs.map(({id,uid,date,sec,answers})=>({id,...(uid!==undefined?{uid}:{}),date,sec,answers:pickAnswers(answers)})),
    drafts:Object.fromEntries(Object.entries(source.drafts).map(([key,{id,keys,answers,ms}])=>[key,{id,keys,answers:pickAnswers(answers),ms}])),
    assessments:source.assessments.map(copyAttempt)}
  if (typeof medals!=='undefined') {
    const favorites = medals.cleanFavorites(source)
    if (favorites.length) result.favoriteMedals = favorites
  }
  if(source.studyPlan===true) result.studyPlan=true
  if(source.assessmentDraft) result.assessmentDraft=copyAttempt(source.assessmentDraft)
  return result
}
function savedProfileChanged() {
  if (!storageConflict && localStorage.getItem(profileKey) === storedProfile) return false
  reportProfileConflict()
  return true
}
function eraseLocalProfile() {
  try {
    if (savedProfileChanged()) return
    if (!confirm('Effacer définitivement le profil, les séances et les évaluations de ce navigateur ? Les sauvegardes exportées et les comptes en ligne ne sont pas effacés.')) return
    // A second tab can change the profile while the confirmation is visible.
    if (savedProfileChanged()) return
    localStorage.removeItem(profileKey)
    storedProfile = null
  } catch {
    return modal('<p>Impossible d’effacer le profil. Vérifie les paramètres de stockage du navigateur.</p>')
  }
  try { localStorage.removeItem('luso-refresh') } catch {}
  stopRecording()
  stopPortuguese()
  unreadableProfile=false; storageConflict=false; p=fresh(); editing=null; step=0; sound=true; stage=p.level; quiz=null; route='home'; warning=''
  dialog.close(); intro(); focusPage()
}
function applyProfile(data) {
  data=sanitizeProfile(data)
  data.logs.sort((a, b) => a.date.localeCompare(b.date))
  writeProfile(data)
  unreadableProfile = false
  p = data
  storageConflict = false
  stage = p.level
  sound = p.sound !== false
  warning = ''
  dialog.close()
  go('home')
}
let importSequence = 0
async function restore(file) {
  const sequence = ++importSequence
  const notice = $('#notice')
  if (!file || !notice) return
  if (file.size > 10 * 1024 * 1024) { notice.textContent='Fichier trop volumineux (10 Mo maximum).'; return }
  try {
    const before = localStorage.getItem(profileKey)
    const text = await file.text()
    if (sequence !== importSequence || !dialog.open || notice !== $('#notice')) return
    if (savedProfileChanged() || before !== storedProfile) {
      notice.textContent='Profil modifié. Recharge la page avant de réessayer.'
      return
    }
    const data = JSON.parse(text)
    if (!valid(data)) throw Error()
    if ((p.ready || before !== null) && !confirm('Remplacer le profil sur cet appareil ?')) return
    if (savedProfileChanged() || before !== storedProfile) {
      notice.textContent='Profil modifié. Recharge la page avant de réessayer.'
      return
    }
    applyProfile(data)
  } catch {
    if (sequence === importSequence) notice.textContent = 'Sauvegarde invalide ou espace insuffisant.'
  }
}
// Work on sanitised copies. A null result keeps both original profiles intact.
function mergeProgress(remote, local) {
  const account = remote && sanitizeProfile(remote)
  const device = sanitizeProfile(local)
  const sessions = new Map()
  for (const log of [...(account?.logs || []), ...device.logs]) {
    const key = log.uid || JSON.stringify(log)
    if (sessions.has(key) && JSON.stringify(sessions.get(key)) !== JSON.stringify(log)) return null
    sessions.set(key, log)
  }
  const logs = [...sessions.values()].sort((a, b) => a.date.localeCompare(b.date))
  const drafts = { ...account?.drafts }
  for (const [key, draft] of Object.entries(device.drafts)) {
    const other = drafts[key]
    if (!other) { drafts[key] = draft; continue }
    const [first, last] = draft.answers.length < other.answers.length ? [draft, other] : [other, draft]
    if (JSON.stringify(first.keys) !== JSON.stringify(last.keys) ||
        first.answers.some(({ok}, i) => ok !== last.answers[i].ok)) return null
    drafts[key] = { ...last, ms: Math.max(first.ms, last.ms) }
  }
  return mergeAssessments(account, device, { ...(account || device), logs, drafts })
}
async function connect(e) {
  e.preventDefault()
  if(storageConflict) { $('#notice').textContent='Recharge la page avant de synchroniser.'; return }
  const signup = e.submitter.value === 'signup',
    notice = $('#notice'),
    form = e.target,
    headers = { apikey: publicKey, 'Content-Type': 'application/json' }
  const credentials = { email: $('#email').value, password: $('#pass').value }
  form.querySelectorAll('button').forEach((b) => (b.disabled = true))
  notice.textContent = 'Connexion…'
  try {
    let res = await fetch(
      endpoint +
        '/auth/v1/' +
        (signup ? 'signup' : 'token?grant_type=password'),
      { method: 'POST', headers, body: JSON.stringify(credentials) },
    )
    if (!res.ok) throw Error()
    const auth = await res.json()
    if (!auth.access_token) {
      notice.textContent = 'Vérifie ta boîte mail puis connecte-toi.'
      return
    }
    headers.Authorization = 'Bearer ' + auth.access_token
    const url = endpoint + '/rest/v1/progress'
    res = await fetch(url + '?select=data&user_id=eq.' + auth.user.id, {
      headers,
    })
    if (!res.ok) throw Error()
    const remote = (await res.json())[0]?.data
    if (!dialog.open || !form.isConnected || savedProfileChanged()) {
      notice.textContent='Profil modifié. Recharge la page avant de synchroniser.'
      return
    }
    if (remote && !valid(remote)) throw Error()
    if (!p.ready && !remote) {
      notice.textContent =
        'Compte prêt. Termine ton profil, puis reconnecte-toi pour le sauvegarder.'
      return
    }
    const data = mergeProgress(remote, p.ready ? p : fresh())
    if (!data) {
      notice.textContent = 'Deux progressions incompatibles. Aucun envoi. Exporte ta sauvegarde avant de terminer les activités en cours sur chaque appareil.'
      return
    }
    if (!valid(data)) throw Error()
    if (p.ready && !confirm(remote
      ? 'Envoyer tes séances, tes leçons en cours et tes évaluations à ce compte ? Les préférences du compte remplaceront celles de cet appareil.'
      : 'Envoyer ton profil, tes préférences, tes séances et tes activités en cours à ce compte ?')) {
      notice.textContent = 'Synchronisation annulée.'
      return
    }
    if (!dialog.open || !form.isConnected || savedProfileChanged()) {
      notice.textContent='Profil modifié. Recharge la page avant de synchroniser.'
      return
    }
    const snapshot = JSON.stringify(p)
    res = await fetch(url, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ user_id: auth.user.id, data }),
    })
    if (!res.ok) throw Error()
    if (!dialog.open || !form.isConnected || savedProfileChanged() || JSON.stringify(p) !== snapshot) {
      notice.textContent='Envoi terminé. Le profil local a changé et reste intact.'
      return
    }
    applyProfile(data)
    modal(
      '<p>Progression synchronisée. Les prochaines séances seront sauvegardées localement.</p>',
    )
  } catch {
    notice.textContent =
      'Connexion impossible. Vérifie le réseau, ton adresse et ton mot de passe.'
  } finally {
    form.querySelectorAll('button').forEach((b) => (b.disabled = false))
  }
}
