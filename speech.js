// One player for the whole app. Only static course material goes into the packs.
const audioFolder = 'audio/pt-pt-1/'
const audioCache = 'lusoflow-audio-pt-pt-1'
let currentSpeech = null

function localPortugueseVoice() {
  try {
    const voices = window.speechSynthesis?.getVoices() || []
    for (const lang of ['pt-ao', 'pt-pt', 'pt-br', 'pt']) {
      const voice = voices.find(v => v.localService === true &&
        v.lang?.replaceAll('_', '-').toLowerCase() === lang)
      if (voice) return voice
    }
  } catch {}
  return null
}

// Ask the browser to start loading its voice list before the first click.
localPortugueseVoice()

function voiceLabel(voice) {
  if (!voice) return 'Voix de secours pt-PT · synthèse du Portugal, chargée à la première écoute.'
  return voice.lang.replaceAll('_','-').toLowerCase() === 'pt-ao'
    ? 'Voix locale pt-AO · synthèse non validée par un locuteur.'
    : 'Voix locale ' + voice.lang + ' · accent de remplacement, pas un modèle angolais.'
}

function updateVoiceLabel(selector) {
  const el = document.querySelector(selector)
  if (el) el.textContent = voiceLabel(window.SpeechSynthesisUtterance && localPortugueseVoice())
}

// A pack holds up to 25 independently decodable MP3s. Its UTF-8 table pairs the
// exact text with each length, so a stale file cannot read the wrong phrase.
function extractClip(buffer, text) {
  const start = 4 + new DataView(buffer).getUint32(0, true)
  const table = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, start - 4)))
  let offset = start, clip
  for (const [phrase, length] of table) {
    if (!Number.isSafeInteger(length) || length < 1 || offset + length > buffer.byteLength)
      throw Error('Invalid clip')
    if (text === phrase) clip = new Blob([new Uint8Array(buffer, offset, length)], {type:'audio/mpeg'})
    offset += length
  }
  if (!clip || offset !== buffer.byteLength) throw Error('Missing phrase')
  return clip
}

async function loadClip(item, signal) {
  const pack = item.dialogue === undefined ? 'c' + Math.floor(item.key / 25) : 'd' + Math.floor(item.dialogue / 5)
  const path = audioFolder + pack + '.bin'
  let cache
  try {
    cache = await caches.open(audioCache)
    const hit = await cache.match(path)
    if (hit) return extractClip(await hit.arrayBuffer(), item.pt)
  } catch {} // Private browsing, full storage or unreadable pack: try the original.
  const response = await fetch(path, {signal, credentials:'omit', redirect:'error'})
  if (!response.ok) throw Error('Audio unavailable')
  const bytes = await response.arrayBuffer()
  const clip = extractClip(bytes, item.pt)
  if (cache && !signal.aborted) {
    try { await cache.put(path, new Response(bytes)) } catch {}
  }
  return clip
}

function stopPortuguese() {
  currentSpeech?.abort()
  currentSpeech = null
  document.querySelector('.voice-note')?.remove()
}

// The same button stops an automatic prompt or a manual replay without
// revealing the transcript. Keep the element in place for keyboard users.
function offerSpeechStop(button, signal) {
  const play = button.onclick
  button.onclick = stopPortuguese
  button.setAttribute('aria-label', 'Arrêter la lecture')
  button.innerHTML = icon('stop')
  signal.addEventListener('abort', () => {
    button.onclick = play
    button.setAttribute('aria-label', 'Écouter')
    button.innerHTML = icon('sound')
  }, {once:true})
}
function playPortuguese(item, {rate = 0.86, button, status, done, failed} = {}) {
  stopPortuguese()
  if (activeRecording || document.querySelector('#mic[aria-disabled=true]') || document.hidden) return
  document.querySelector('#listen')?.pause()
  if (!status && button) {
    status = document.createElement('p')
    status.className = 'voice-note'
    status.setAttribute('role', 'status')
    button.closest('.row').after(status)
  }
  const controller = new AbortController()
  currentSpeech = controller
  const {signal} = controller
  if (button) offerSpeechStop(button, signal)
  const synth = window.speechSynthesis
  let timer, utterance, audio, url
  const report = message => { if (status && !signal.aborted) status.textContent = message }
  function releaseVoice() {
    if (!utterance) return
    utterance.onend = utterance.onerror = utterance.onstart = null
    utterance = null
    try { synth.cancel() } catch {}
  }
  function clearLookup() {
    clearTimeout(timer)
    synth?.removeEventListener?.('voiceschanged', chooseVoice)
  }
  signal.addEventListener('abort', () => {
    clearLookup()
    releaseVoice()
    if (audio) {
      audio.onplaying = audio.onended = audio.onerror = null
      audio.remove()
      audio.pause()
      audio.removeAttribute('src')
    }
    if (url) URL.revokeObjectURL(url)
  }, {once:true})
  function finish(ok) {
    if (signal.aborted) return
    if (!ok) report('Audio indisponible. Lis le texte ou réessaie avec une connexion.')
    else if (status && !button) report(audio ? 'Écoute terminée · voix de secours pt-PT.' : 'Écoute terminée.')
    currentSpeech = null
    controller.abort()
    if (ok) done?.()
    else failed?.()
  }
  async function useClip() {
    if (signal.aborted) return
    clearLookup()
    releaseVoice()
    if (!window.Audio) return finish(false)
    report('Chargement de la voix de secours pt-PT…')
    timer = setTimeout(() => finish(false), 12000)
    try {
      const clip = await loadClip(item, signal)
      if (signal.aborted) return
      url = URL.createObjectURL(clip)
      audio = new Audio(url)
      audio.playbackRate = rate < 0.86 ? 0.76 : 1
      audio.onended = () => finish(true)
      audio.onerror = () => finish(false)
      audio.onplaying = () => {
        clearTimeout(timer)
        report('Voix de secours pt-PT · synthèse du Portugal.')
      }
      await audio.play()
    } catch (error) {
      if (signal.aborted) return
      // Autoplay restrictions are not a failed listening exercise. Give the
      // learner a direct play gesture without revealing an assessment answer.
      if (audio && status && error.name === 'NotAllowedError') {
        clearTimeout(timer)
        report('Utilise le lecteur pour écouter la voix de secours pt-PT.')
        audio.controls = true
        audio.setAttribute('aria-label', 'Lecture en portugais du Portugal')
        audio.className = 'voice-player'
        status.after(audio)
      } else finish(false)
    }
  }
  function chooseVoice() {
    const voice = window.SpeechSynthesisUtterance && localPortugueseVoice()
    if (!voice || signal.aborted) return false
    clearLookup()
    try {
      utterance = new SpeechSynthesisUtterance(item.pt)
      utterance.voice = voice
      utterance.lang = voice.lang
      utterance.rate = rate
      utterance.onend = () => { utterance = null; finish(true) }
      utterance.onerror = event => {
        if (signal.aborted) return
        if (['canceled','interrupted'].includes(event.error)) stopPortuguese()
        else useClip()
      }
      // Some Linux speech backends advertise a voice but never start.
      timer = setTimeout(useClip, 3000)
      utterance.onstart = () => clearTimeout(timer)
      report(voiceLabel(voice))
      synth.speak(utterance)
    } catch { useClip() }
    return true
  }
  if (chooseVoice()) return
  if (!synth || !window.SpeechSynthesisUtterance || !window.Audio) return useClip()
  report('Recherche d’une voix portugaise…')
  synth.addEventListener?.('voiceschanged', chooseVoice)
  timer = setTimeout(() => { if (!chooseVoice()) useClip() }, 450)
}
