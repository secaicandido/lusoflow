// No profile writes, external service, speech recognition or pronunciation score.
// The curriculum's permanent IDs provide the source text for every practice item.
let labLesson = null, labIndex = 0, labRate = 0.86, labSpeech = 0
function pronunciationCard() {
  return '<section class="card evaluation-card"><div><h2>🎙️ Laboratoire de prononciation</h2><p>Écoute, répète et compare ta voix. Sans note ni envoi audio.</p></div>'+
    button('Pratiquer à l’oral', "openPronunciation()", 'opt')+'</section>'
}
function openPronunciation(id) {
  labLesson = lessons[id] || byLevel.get(stage)[0]
  labIndex = 0
  go('pronunciation')
}
function labChangeLevel(level) {
  if (!byLevel.has(level)) return
  labChangeLesson(byLevel.get(level)[0].id)
}
function labChangeLesson(id) {
  if (!lessons[id]) return
  labLesson = lessons[id]
  labIndex = 0
  pronunciationHome()
  $('#lab-lesson').focus()
}
function labMove(delta) {
  const i = labIndex + delta
  if (i < 0 || i >= labLesson.items.length) return
  labIndex = i
  pronunciationHome()
  $('#lab-phrase').focus()
}
function labVoiceStatus() {
  const el = document.querySelector('#lab-voice'), play = document.querySelector('#lab-play')
  if (!el || !play) return
  let selected
  try { selected = window.SpeechSynthesisUtterance && localPortugueseVoice() } catch {}
  const lang = selected?.lang?.replaceAll('_','-').toLowerCase()
  el.textContent = !selected ? 'Pas de voix locale compatible. Lis le texte et répète à voix haute.'
    : lang === 'pt-ao' ? 'Voix locale pt-AO (Angola) · synthèse, non validée par un locuteur.'
    : 'Voix locale '+selected.lang+' · accent de remplacement, pas un modèle angolais.'
  play.disabled = !selected
}
function labStopSpeech() {
  labSpeech++
  window.speechSynthesis?.cancel()
  if ($('#lab-play-status')) $('#lab-play-status').textContent = ''
}
function labSpeak() {
  // Avoid accidentally recording the synthetic model.
  if (activeRecording || $('#mic')?.disabled) return
  $('#listen')?.pause()
  labStopSpeech()
  const token = labSpeech, status = $('#lab-play-status')
  try {
    const selected = localPortugueseVoice()
    if (!selected || !window.SpeechSynthesisUtterance) return labVoiceStatus()
    const u = new SpeechSynthesisUtterance(labLesson.items[labIndex].pt)
    u.voice = selected
    u.lang = selected.lang
    u.rate = labRate
    const update = msg => { if (token === labSpeech && document.contains(status)) status.textContent = msg }
    u.onend = () => update('Écoute terminée.')
    u.onerror = e => update(['canceled','interrupted'].includes(e.error) ? '' : 'Lecture indisponible. Répète en lisant le texte.')
    update('Lecture du modèle…')
    speechSynthesis.speak(u)
  } catch { status.textContent = 'Lecture indisponible. Répète en lisant le texte.' }
}
function pronunciationHome() {
  stopRecording()
  labStopSpeech()
  labLesson ||= byLevel.get(stage)[0]
  labLesson = lessons[labLesson.id]
  const x = labLesson.items[labIndex]
  main.innerHTML = '<div class="panel lab-panel">'+button(icon('back')+' Parcours',"go('home')",'ghost')+
    '<h1>Laboratoire de prononciation</h1><p>Portugais d’Angola · Écoute, répète, réécoute.</p>'+
    '<div class="card lab-filters"><label for="lab-level">Niveau</label><select id="lab-level" onchange="labChangeLevel(this.value)">'+
    levels.map(l=>'<option'+(l===labLesson.level?' selected':'')+'>'+esc(l)+'</option>').join('')+
    '</select><label for="lab-lesson">Leçon</label><select id="lab-lesson" onchange="labChangeLesson(Number(this.value))">'+
    byLevel.get(labLesson.level).map(l=>'<option value="'+l.id+'"'+(l.id===labLesson.id?' selected':'')+'>'+esc(l.title)+'</option>').join('')+
    '</select></div><div class="card lab-exercise"><small>Expression '+(labIndex+1)+' / '+labLesson.items.length+'</small>'+
    '<progress aria-label="Expression dans la leçon" max="'+labLesson.items.length+'" value="'+(labIndex+1)+'"></progress>'+
    '<h2 id="lab-phrase" tabindex="-1" lang="pt-AO">'+esc(x.pt)+'</h2><p>'+esc(x.fr)+'</p>'+
    '<p id="lab-voice" role="status" class="hint"></p><label for="lab-rate">Vitesse du modèle</label>'+
    '<select id="lab-rate" onchange="labRate=Number(this.value)"><option value="0.65"'+(labRate===0.65?' selected':'')+'>Lente</option><option value="0.86"'+(labRate===0.86?' selected':'')+'>Naturelle</option></select>'+
    '<div class="row wrap"><button id="lab-play" class="primary" onclick="labSpeak()">Écouter le modèle</button>'+
    '<button class="ghost" onclick="labStopSpeech()">Arrêter la lecture</button></div><p id="lab-play-status" role="status"></p>'+
    '<hr><h3>Ta voix</h3><p>Micro facultatif · 12 secondes maximum. Rien n’est envoyé, sauvegardé dans le profil ou noté.</p>'+
    '<button id="mic" class="opt" onclick="labStopSpeech();recordPhrase()">Enregistrer ma voix</button>'+
    '<p id="lab-record-status" role="status">Aucun enregistrement conservé.</p>'+
    '<audio id="listen" hidden controls aria-label="Réécouter ma voix" onplay="labStopSpeech()"></audio>'+
    '<button id="lab-delete" class="ghost" onclick="stopRecording()" disabled>Effacer mon enregistrement</button>'+
    '<div class="hint"><h3>Auto-évaluation</h3><p>Le sens est-il clair ? Les syllabes sont-elles reconnaissables ? Compare le rythme et les pauses, sans chercher à copier un accent de remplacement.</p></div>'+
    '<div class="row wrap spread"><button class="opt" onclick="labMove(-1)"'+(labIndex===0?' disabled':'')+'>Précédente</button>'+
    '<button class="opt" onclick="labMove(1)"'+(labIndex===labLesson.items.length-1?' disabled':'')+'>Suivante</button></div></div>'+
    '<p class="sub">Les accents varient en Angola. La synthèse dépend de ton appareil et ne mesure pas ta prononciation.</p></div>'
  labVoiceStatus()
}
window.speechSynthesis?.addEventListener?.('voiceschanged', labVoiceStatus)
