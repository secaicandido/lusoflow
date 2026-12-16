const icon=(name,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${{
next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',sound:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 5q6 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',check:'M4 12l5 5L20 6',user:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',close:'M6 6l12 12M18 6 6 18',stats:'M5 20v-7m7 7V4m7 16V9',home:'M3 11l9-8 9 8v9h-6v-6H9v6H3z',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
}[name]}"/></svg>`
const mirror=x=>x+'<g transform="translate(400) scale(-1 1)">'+x+'</g>'
const animal=`<svg viewBox="0 0 400 470" class="animal" role="img" aria-label="Kiala, l’hippotrague noir d’Angola">
<ellipse cx="200" cy="446" rx="115" ry="14" fill="#99371b" opacity=".25"/>
<path d="M150 375Q92 387 91 340q-32-20-8-45 28 9 17 42 4 32 50 22" fill="#252333"/>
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
${mirror(`<path d="M187 248Q152 234 151 166Q89 191 113 252Q125 277 166 283" fill="#fff2da"/><ellipse cx="150" cy="213" rx="25" ry="31" fill="white"/><ellipse cx="154" cy="215" rx="18" ry="25" fill="#171627"/><circle cx="160" cy="205" r="7" fill="white"/><circle cx="147" cy="224" r="3" fill="white"/><ellipse cx="130" cy="248" rx="14" ry="7" fill="#ffa87d"/><path d="M133 173q12-14 28-10" fill="none" stroke="#171628" stroke-width="8" stroke-linecap="round"/>`)}
<ellipse cx="200" cy="268" rx="58" ry="42" fill="#fff3dc"/><path d="M177 253Q200 247 223 253Q218 267 200 267Q182 266 177 253M176 274Q200 283 224 274Q200 317 176 274" fill="#211e30"/><path d="M188 289q12-8 24 0-13 10-24 0" fill="#fa7067"/></g></svg>`
const tree=`<path d="M99 213l-3-72-48-60 43 39-13-58 24 65 41-75-27 74 55-47-61 68 6 66M0 82q2-26 39-27Q27 31 65 31Q76 4 131 17q36-2 39 23 53 3 45 42z"/>`
const scene=`<aside><svg class="land" aria-hidden="true" viewBox="0 0 500 620" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ffe1a4"/><stop offset="1" stop-color="#ffae5b"/></linearGradient></defs><rect width="500" height="620" fill="url(#sky)"/><circle cx="246" cy="306" r="177" fill="#fff2b6"/>
<path fill="#fff3cd" d="M-10 153q13-19 44-18 31-60 77-4 34 0 43 22M364 217q8-18 39-19 27-53 65-7 33-3 45 26"/>
<path d="M361 91q12-2 18 10 3-13 15-15m1 38q10-3 15 6 3-9 12-12M80 223q8-2 14 6 1-9 11-10" fill="none" stroke="#b86332" stroke-width="4" stroke-linecap="round"/>
<path fill="#fba257" d="M0 311L131 382 360 356 500 284V620H0"/><path fill="#f58242" d="M0 422Q200 299 500 405V620H0"/>
<g fill="#be5730" transform="translate(361 277) scale(.83)">${tree}</g><g fill="#d26431" transform="translate(-20 332) scale(.63)">${tree}</g>
<path fill="#e55e31" d="M0 408Q300 500 500 387V620H0"/><path fill="#ff9142" d="M0 523Q200 408 500 523V620H0"/>
${[0,1].map(i=>`<g transform="translate(${i*500}) scale(${i?-1:1} 1)"><path fill="#175550" d="M0 620V430q43 31 53 99-4-52 40-85 5 64-16 96 35-47 69-44-8 34-45 65 85-37 114 59"/><path fill="#26857a" d="M0 620V511q35 19 48 61 1-30 47-58-3 48-24 74 59-48 104 32"/><path fill="#ffc343" d="M0 620v-53q18 8 30 45 2-33 33-48l-17 56"/></g>`).join('')}</svg><b class="bubble">Olá!</b>${animal}</aside>`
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
