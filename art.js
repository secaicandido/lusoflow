const icon=(name,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${{
chevron:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
stop:'M5 5h14v14H5z',play:'M7 4l12 8-12 8z',mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3m-3 0h6',
chat:'M9 4h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1v4l-5-4h-3M3 9h11v8H8l-5 4z',
edit:'M14 5l5 5m-15 5 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1z',
type:'M3 17l5-13 5 13M5 13h6M21 10v7m0-4a3.5 3.5 0 1 0 0 1',
review:'M4 5v5h5M4 10a8 8 0 1 1 1 7M12 8v5l3 1',
target:'M20 11a8 8 0 1 1-7-7M16 11a4 4 0 1 1-3-3M12 12l9-9m-4 1v3h3',
trophy:'M6 4h12v5a6 6 0 0 1-12 0zM6 6H2q0 7 6 7m10-7h4q0 7-6 7M12 15v5m-4 0h8',
path:'M4 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4M6 5h10a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h12m-3-3 3 3-3 3',
star:'M12 2l3 6.4 7 .9-5.1 5 1.3 7-6.2-3.4-6.2 3.4 1.3-7-5.1-5 7-.9z',
fire:'M13 2c2 6-6 7-4 12-2-1-3-3-3-5-5 6-1 13 6 13s12-8 5-15c1 3-1 4-1 4s1-6-3-9z',
next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',sound:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 5q6 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',check:'M4 12l5 5L20 6',user:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',close:'M6 6l12 12M18 6 6 18',stats:'M5 20v-7m7 7V4m7 16V9',home:'M3 11l9-8 9 8v9h-6v-6H9v6H3z',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
}[name]}"/></svg>`
const mirror=x=>x+'<g transform="translate(400) scale(-1 1)">'+x+'</g>'
function kiala(mood='hello', portrait=false) {
  const happy = mood==='cheer'
  const gentle = mood==='encourage'
  return `<svg viewBox="${portrait?'5 0 390 337':'0 0 400 470'}" class="animal ${mood}" ${portrait?'aria-hidden="true"':'role="img" aria-label="Kiala, l’hippotrague noir d’Angola"'}>
<g class="kiala-pose">
<ellipse cx="200" cy="446" rx="115" ry="14" fill="#99371b" opacity=".25"/>
<path class="tail" d="M150 375Q92 387 91 340q-32-20-8-45 28 9 17 42 4 32 50 22" fill="#252333"/>
${mirror('<path d="M146 382l7 51q-14 19 10 18h19q11 0 6-18l6-51" fill="#29263b"/><path d="M152 426h37v10h-37" fill="#fff1d3"/>')}
<path d="M157 290Q105 381 158 404Q200 420 242 404Q296 380 243 290" fill="#343146"/>
<ellipse cx="200" cy="364" rx="37" ry="39" fill="#fff2db"/>
<path d="M150 306Q88 373 126 387Q153 391 169 323" fill="#262437"/>
<g class="wave"><path d="M238 308Q292 331 306 270" stroke="#312e42" stroke-width="37" stroke-linecap="round" fill="none"/><path d="M286 273q3-32 16-22l5 11 7-12q20-1 9 32" fill="#19182a"/><path d="M286 276l36 10-4 10-35-10" fill="#fff1dc"/></g>
<path d="M240 312q35 3 42 49l-31-9-8 16-21-46" fill="#e9421c"/>
<path d="M130 282Q200 302 270 282L259 317Q200 349 141 317Z" fill="#ff6026"/><path d="M147 311l15-8 10 15 17-11 11 17 13-17 15 11 10-15 15 8" stroke="#ffcb4a" stroke-width="6" fill="none"/>
<g class="head">
${mirror(`<path d="M134 161Q123 63 37 14Q141 26 171 150" fill="#272539"/><path d="M128 129l30-12m-37-12 27-12m-37-9 22-12M99 66l18-11M84 49l11-7" stroke="#4c4657" stroke-width="6"/>
<path d="M125 166Q69 115 24 148Q46 226 121 206" fill="#2b293d"/><path d="M103 184Q80 151 44 157Q67 194 103 193" fill="#e98e70"/>`)}
<path d="M100 207Q100 146 171 133l-9-16 32 7 31-22-4 23 23-5-8 15Q300 145 300 207Q320 307 200 308Q80 307 100 207" fill="#302d41"/>
${mirror(`<path d="M187 248Q152 234 151 166Q89 191 113 252Q125 277 166 283" fill="#fff2da"/>${happy ? '<path d="M132 221Q150 188 168 221" stroke="#171627" fill="none" stroke-width="10" stroke-linecap="round"/>' :
`<g class="eye"><ellipse cx="150" cy="213" rx="25" ry="31" fill="white"/><ellipse cx="154" cy="215" rx="18" ry="25" fill="#171627"/><circle cx="160" cy="205" r="7" fill="white"/><circle cx="147" cy="224" r="3" fill="white"/></g>`}<ellipse cx="130" cy="248" rx="14" ry="7" fill="#ffa87d"/><path d="${gentle?"M133 176q18-2 28-16":"M133 173q12-14 28-10"}" fill="none" stroke="#171628" stroke-width="8" stroke-linecap="round"/>`)}
<ellipse cx="200" cy="268" rx="58" ry="42" fill="#fff3dc"/><path d="M177 253Q200 247 223 253Q218 267 200 267Q182 266 177 253 " fill="#211e30"/>
${gentle ? '<path d="M182 278q18 14 36 0" fill="none" stroke="#211e30" stroke-linecap="round" stroke-width="5"/>' :
'<path d="M176 274Q200 283 224 274Q200 317 176 274" fill="#211e30"/><path d="M188 289q12-8 24 0-13 10-24 0" fill="#fa7067"/>'}
</g></g></svg>`
}

const avatars=['Kiala','Lion','Éléphant','Renard','Panda']
function face(i){
let color=['#40384a','#ffbd41','#8095df','#ff712e','#faf8f6'][i],ear=['#282338','#99452a','#7386cd','#d75424','#2e2b43'][i]
return `<svg aria-hidden="true" viewBox="0 0 80 80" style="background:${['#ffda86','#ffcf9f','#d8d6ff','#ade8da','#ffcddc'][i]};border-radius:50%" width="60">
${i==1?'<circle cx="40" cy="45" r="33" fill="#b54a22"/>':''}
${[0,3].includes(i)?mirror80('<path d="M26 46Q10 42 7 19L34 31" fill="'+ear+'"/>'):mirror80('<circle cx="20" cy="32" r="'+(i==2?16:10)+'" fill="'+ear+'"/>')}
${i==0?mirror80('<path d="M26 32Q24 18 15 8Q31 12 35 30" fill="#282338"/>'):''}
<rect x="16" y="22" width="48" height="45" rx="21" fill="${color}"/>
${i==0||i==4?mirror80('<ellipse cx="28" cy="44" rx="8" ry="12" transform="rotate(16 28 44)" fill="'+(i?'#333143':'#fff3db')+'"/>'):''}
${mirror80('<ellipse cx="29" cy="44" rx="4" ry="5.5" fill="#1e1929"/><circle cx="30" cy="42" r="1.5" fill="white"/><ellipse cx="23" cy="51" rx="4" ry="2" fill="#ff9c86"/>')}
${i==2?'<path d="M40 50v12q0 13 12 4" stroke="#697cbe" stroke-width="10" fill="none" stroke-linecap="round"/>':'<ellipse cx="40" cy="57" rx="14" ry="10" fill="#fff2dc"/><path d="M34 52Q40 49 46 52Q40 60 34 52M35 58q5 3 10 0-5 9-10 0" fill="#242033"/>'}</svg>`
}
function mirror80(x){return x+'<g transform="translate(80) scale(-1 1)">'+x+'</g>'}

// Layered savanna at two aspect ratios. The sky and foreground move independently of Kiala.
const acacia = `<path d="M95 200l7-72-66-68 42 33-9-30 19 39 14 12 3-56 7 51 35-49-25 51 60-43-69 60 12 72Z"/>
<path d="M0 69q2-17 25-15 0-13 24-12 1-16 30-15 17-24 49-12 25-2 29 16 22-3 29 11 30-2 30 11 16-1 22 12l-50 4-11 5-66-5-24 4-19-4-27 5z"/>`
const brush = `<path fill="#0c4144" d="M0 185V3q44 28 50 94 4-29 31-57 2 45-11 71 32-38 73-37-11 28-47 55 79-23 118 56Z"/>
<path fill="#12605b" d="M0 185V58q25 8 41 59 1-31 24-58 6 46-9 78 49-46 108-27-23 29-64 35 62-5 79 40Z"/>
<path fill="#299078" d="M0 185v-62q14 5 23 33 2-36 37-56-1 32-14 55 11-15 44-22-6 17-25 32 43-11 65 20Z"/>
<path fill="none" stroke="#ffa745" stroke-width="3" d="M41 185q29-35 67-58m-37 58q27-22 59-20M21 156 4 86"/>
<path fill="#ffcd68" d="M59 164q-8-30 4-30 8 2 2 24m9-11q-1-25 9-24 7 1-2 21m9-6q8-26 23-17 3 5-23 17m-14 9q30-9 29-1 1 8-29 1M8 104q-8-26 0-32 16 5 0 32"/>`
function savanna(wide=false) {
  const hill = wide? 236 : 326
  return `<svg class="land" viewBox="0 0 540 ${wide?360:650}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#ffbe63"/><stop offset=".64" stop-color="#ffe196"/><stop offset="1" stop-color="#ff9a45"/></linearGradient></defs>
    <rect width="540" height="650" fill="url(#dawn)"/>
    <g transform="translate(0 ${hill})">
      <circle cx="270" cy="-29" r="172" fill="#ffe9a3" opacity=".52"/>
      <circle cx="270" cy="-29" r="149" fill="#fff2bc"/>
      <g fill="#fff4cf" opacity=".9" class="clouds">
        <path d="M-20-134q31-25 52-16 23-49 63-7 33-4 48 18l46 5Zm353 9q14-13 51-12 17-35 43-27 31-45 78 2 41-3 59 37Z"/>
        <path d="M34-85q21-7 35-7 13-21 31 0l33 7zm342 10 41-5q17-27 42-5l25 10Z"/>
      </g>
      <path fill="none" stroke="#9e472c" stroke-width="4" stroke-linecap="round" d="M404-187q11-3 18 8 6-15 19-14m-7 28q8-2 13 5 4-9 12-11M94-56q9-2 15 6 4-12 14-12"/>
      <path fill="#ffad56" d="M0-26 54-2 97 1 149 32 294 12 392-29 439-26 481-59 540-68V348H0Z"/>
      <path fill="#f18840" d="M0 41 86 5 105 12 171 13 227 57 388 26 435 4 467 5 540-30V348H0Z"/>
      <path fill="#dd6436" d="M0 38q102 47 248 21t292-8v295H0Z"/>
      <g fill="#b0432c" transform="translate(399 -76) scale(.76)">${acacia}</g>
      <g fill="#b0432c" transform="translate(-22 -32) scale(.54)">${acacia}</g>
      <g fill="#ba482f" transform="translate(122 32) scale(.2)">${acacia}</g>
      <path fill="#c64e2b" d="M0 73q65-17 194 6t346-21v270H0Z"/>
      <path fill="#fa8438" d="M0 106q252-67 540-13v267H0Z"/>
      <path fill="#ffab4e" d="M0 184q215-41 540-78v234H0Z"/>
      <g fill="#ffcf6a"><ellipse cx="208" cy="237" rx="42" ry="3"/><ellipse cx="167" cy="246" rx="11" ry="2"/><ellipse cx="349" cy="197" rx="27" ry="3"/></g>
    </g>
    <g transform="translate(0 ${wide?270:465}) scale(${wide ? .52 : 1})">${brush}</g>
    <g transform="translate(540 ${wide?225:448}) scale(${wide?'-.79 .79':'-1.1 1.1'})">${brush}</g>
  </svg>`
}
function welcomeScene(step) {
  return `<aside class="welcome">
    <div class="tall-sky">${savanna()}</div>
    <b class="bubble" lang="pt-AO">${rippleText(['Olá!', 'Oi!', 'Vamos!', 'Boa!', 'Força!'][step])}</b>
    ${kiala(step===4?'cheer':'hello')}
  </aside>`
}
function celebrate(){
  const colors=['#e45129','#11836b','#ffb321','#8267c9']
  return `<div class="confetti" aria-hidden="true">${Array.from({length:16},(_,i)=>
    `<i style="--x:${(i%2?-1:1)*(55+i*4)}px;--y:${(i*51)%119-66}px;--delay:${(i*57)%260}ms;background:${colors[(i+Math.floor(i/4))%4]}"></i>`).join('')}</div>`
}

// Keep each short Portuguese phrase intact for reading and copying. Only the
// decorative layer is split into letters. No learner input is interpolated.
function rippleText(text) {
  let index = 0
  const words = text.split(' ').map(word => '<span>' + Array.from(word, c =>
    `<i style="--i:${index++}" data-letter="${esc(c)}"></i>`).join('') + '</span>')
  return `<span class="sr-only">${esc(text)}</span><span aria-hidden="true" class="ripple">${words.join(' ')}</span>`
}
