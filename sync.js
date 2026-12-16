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
function applyProfile(data) {
  cleanDrafts(data)
  data.logs.sort((a, b) => a.date.localeCompare(b.date))
  localStorage.setItem('luso-v1', JSON.stringify(data))
  p = data
  stage = p.level
  sound = p.sound !== false
  warning = ''
  dialog.close()
  go('home')
}
async function restore(file) {
  if (!file) return
  try {
    let data = JSON.parse(await file.text())
    if (!valid(data)) throw Error()
    if (!p.ready || confirm('Remplacer le profil sur cet appareil ?'))
      applyProfile(data)
  } catch {
    $('#notice').textContent = 'Sauvegarde invalide ou espace insuffisant.'
  }
}
async function connect(e) {
  e.preventDefault()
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
    if (remote && !valid(remote)) throw Error()
    if (!p.ready && !remote) {
      notice.textContent =
        'Compte prêt. Termine ton profil, puis reconnecte-toi pour le sauvegarder.'
      return
    }
    const local = p.ready ? p : fresh()
    if (
      (local.logs.length || local.assessments?.length || local.assessmentDraft) &&
      !confirm('Envoyer tes séances locales vers ce compte ?')
    ) {
      notice.textContent = 'Synchronisation annulée.'
      return
    }
    const logs = [
      ...new Map(
        [...(remote?.logs || []), ...local.logs].map((l) => [
          l.uid || JSON.stringify(l),
          l,
        ]),
      ).values(),
    ].sort((a, b) => a.date.localeCompare(b.date))
    const data = mergeAssessments(remote, local, { ...(remote || local), logs })
    if (!valid(data)) throw Error()
    res = await fetch(url, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ user_id: auth.user.id, data }),
    })
    if (!res.ok) throw Error()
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
