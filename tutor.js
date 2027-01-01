// Only reviewed application code may register an adapter. Nothing is installed by default.
const lessonTutor = (() => {
  let provider = null
  let panel = null
  let pending = null

  function cancel(message = '') {
    const request = pending
    if (!request) return
    pending = null
    clearTimeout(request.timer)
    request.controller.abort()
    request.status.textContent = message
    request.trigger.textContent = request.label
  }

  function clear() {
    cancel()
    panel?.remove()
    panel = null
  }

  function installTutor(adapter) {
    // Treat legacy functions as potentially remote. Never assume local execution.
    if (typeof adapter === 'function') {
      adapter = {name:'Module externe du site', mode:'remote', explain:adapter}
    }
    const {name, mode, explain} = adapter || {}
    if (typeof name !== 'string' || !name.trim() || name.length > 64 ||
        !['local','remote'].includes(mode) || typeof explain !== 'function') {
      throw new TypeError('Invalid tutor adapter')
    }
    const registered = {name:name.trim(), mode, explain}
    setProvider(registered)
    return () => { if (provider === registered) setProvider(null) }
  }

  function setProvider(next) {
    cancel()
    provider = next
    // Do not let a click meant for one adapter authorise its replacement.
    const old = panel?.querySelector('.tutor-option')
    if (old) {
      const focused = old.contains(document.activeElement)
      old.remove()
      if (focused) panel.querySelector('summary').focus()
    }
    if (panel) panel.open = false
  }

  function requestHelp(adapter, item, trigger, status) {
    if (!panel?.open || !trigger.isConnected || provider !== adapter || document.hidden) return
    if (pending) return cancel('Demande annulée. Les conseils du cours restent disponibles.')
    if (adapter.mode === 'remote' && !navigator.onLine) {
      status.textContent = 'Hors ligne. Utilise les conseils du cours ci-dessus.'
      return
    }
    const controller = new AbortController()
    const request = {controller, trigger, status, label:trigger.textContent}
    pending = request
    trigger.textContent = 'Annuler la demande'
    status.textContent = 'Préparation de l’explication…'
    request.timer = setTimeout(() => {
      if (pending === request) cancel('Délai dépassé. Les conseils du cours restent disponibles.')
    }, 10000)
    const finish = text => {
      if (pending !== request) return
      clearTimeout(request.timer)
      pending = null
      trigger.textContent = request.label
      if (!panel?.open || !status.isConnected || document.hidden) return
      status.textContent = typeof text === 'string' && text.length <= 800 && text.trim()
        ? text.trim()
        : 'Explication indisponible. Les conseils du cours restent disponibles.'
    }
    // Both arguments are allowlists. Never forward an answer, profile, audio or DOM event.
    const input = Object.freeze({pt:item.pt, fr:item.fr})
    const options = Object.freeze({version:1, signal:controller.signal})
    try {
      Promise.resolve(adapter.explain(input, options)).then(finish, () => finish(null))
    } catch {
      finish(null)
    }
  }

  function add(parent, tag, text, className) {
    const el = document.createElement(tag)
    el.textContent = text
    if (className) el.className = className
    parent.append(el)
    return el
  }

  function showOption(item) {
    const adapter = provider
    if (!adapter || !panel?.open || panel.querySelector('.tutor-option')) return
    const remote = adapter.mode === 'remote'
    const option = add(panel,'div','','tutor-option')
    add(option,'h4','Aide IA facultative · '+adapter.name)
    add(option,'p',remote
      ? 'Ce service en ligne recevra les deux phrases ci-dessous. Une connexion peut révéler ton adresse IP.'
      : 'Ce module sur ton appareil recevra les deux phrases ci-dessous.')
    add(option,'p',item.pt,'tutor-example').lang='pt-AO'
    add(option,'p',item.fr,'tutor-example')
    add(option,'p','Ta réponse et ton profil ne sont pas inclus. L’IA peut se tromper. Tu peux continuer sans l’utiliser.','sub')
    const trigger = add(option,'button',remote?'Envoyer ces phrases une fois':'Expliquer sur cet appareil une fois','opt')
    trigger.type='button'
    const status = add(option,'p','','tutor-result')
    status.setAttribute('role','status')
    status.setAttribute('aria-atomic','true')
    trigger.addEventListener('click',()=>requestHelp(adapter,item,trigger,status))
  }

  // Build from fixed labels and public curriculum metadata only. The learner
  // chooses whether to copy the selection. No clipboard permission or request.
  function correctionReference(box, key, reason) {
    const version = document.querySelector('meta[name="application-version"]').content
    const mode = document.querySelector('#reply') ? 'écriture' :
      document.querySelector('#tokens') ? 'ordre' :
      document.querySelector('#heard') ? 'écoute' : 'choix'
    const category = {negation:'négation', contrast:'accent'}[reason] || 'à vérifier'
    const reference = ['LusoFlow '+version, 'expression '+key, mode, category].join(' · ')
    const trigger = add(box,'button','Sélectionner la référence de cet exercice','opt')
    trigger.type = 'button'
    trigger.onclick = () => {
      let field = box.querySelector('.exercise-reference')
      if (!field) {
        const label = add(box,'label','Référence à copier si tu le souhaites. Aucun envoi automatique.')
        field = add(label,'textarea','','exercise-reference long-translation')
        field.readOnly = true
        field.rows = 4
        field.value = reference
      }
      field.focus()
      field.select()
    }
  }

  function mount(container, key, correct, reason) {
    clear()
    const item = corpus[key]
    const lesson = lessons[item.id]
    const box = panel = document.createElement('details')
    box.className='tutor-help'
    add(box,'summary','Mieux comprendre')
    add(box,'h3','Conseils du cours · hors ligne')
    // An incorrect answer already shows its tip in the correction.
    if (correct && tips[key] !== lesson.note) add(box,'p',tips[key])
    add(box,'p',lesson.note)
    const variants = alternatives[key]
    if (variants?.length) {
      add(box,'h4',variants.length===1?'Autre formulation acceptée':'Autres formulations acceptées')
      const list = add(box,'ul','')
      list.lang='pt-AO'
      for (const variant of variants) add(list,'li',variant)
    }
    add(box,'h4','À toi de jouer')
    add(box,'p',practiceTask(lesson))
    if (!correct) correctionReference(box,key,reason)
    box.addEventListener('toggle',()=>{
      if (panel !== box) return
      if (box.open) showOption(item)
      else {
        cancel()
        box.querySelector('.tutor-option')?.remove()
      }
    })
    container.after(box)
  }

  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) cancel('Demande interrompue.')
  })
  window.addEventListener('pagehide',()=>cancel())
  window.addEventListener('offline',()=>{
    if (provider?.mode==='remote') cancel('Hors ligne. Les conseils du cours restent disponibles.')
  })
  window.LusoFlow = Object.freeze({installTutor, removeTutor:()=>setProvider(null)})
  return {mount, clear}
})()
