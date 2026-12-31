// The IELTS page. Its copy is in js/content/ielts.js.
heroes.ielts={
 badge:lines=>'<a class="badge" href="#tests">'+lines.shift()+'</a>',
 buttons:[['ielts/2','Get Started'],['free-tests','Take a free IELTS test']]
}
// Two module cards side by side, each with its picture from assets/.
const moduleCards=(t,art)=>repeat(2,j=>`<a class="module" ${cardHref(t[2*j].toLowerCase(),!freeTestsOpen)}><img loading="lazy" decoding="async" src="assets/${art[j]}" alt=""><div><h2>${t[2*j]}</h2>${t[2*j+1]}</div></a>`)
sectionTemplates.ielts2=t=>moduleCards(t,['module0.svg','module1.svg'])
sectionTemplates.ielts3=t=>moduleCards(t,['module2.svg','module3.webp'])

sectionTemplates.ielts1=t=>`<div class="status">${illustration('academic',60,60)}<b>IELTS Academic</b><b>4 Modules</b><b>✓ Available</b></div>`

sectionTemplates.ielts4=t=>`<div class="pair"><div><h2>How ExamBricks Helps<br>Your IELTS Students</h2><ul>${t.slice(1).map(line=>`<li>${line}</li>`).join('')}</ul></div>
 <svg class="practice-quote" viewBox="0 0 454 285" role="img" aria-label="Practice today, perform better tomorrow.">
  <defs>
   <linearGradient id="peach" x2="1" y2=".35">
    <stop stop-color="#ffdab3"/><stop offset="1" stop-color="#fff1e4"/>
   </linearGradient>
   <linearGradient id="accent" x2="0" y2="1">
    <stop stop-color="#ffdb9f"/><stop offset="1" stop-color="#ff9d53"/>
   </linearGradient>
  </defs>
  <path fill="url(#peach)" d="M0 285V248C0 104 108 0 242 0H454V285Z"/>
  <path fill="url(#accent)" d="M388 285C420 246 422 200 454 155V285Z"/>
  <g fill="#fa9239">
   <path id="quote-mark" d="M116 55Q104 64 106 84C107 96 120 94 119 82Q119 73 112 74Q112 67 118 58Z"/>
   <use href="#quote-mark" x="18"/>
   <path d="M180 239Q275 196 360 209Q368 210 368 215Q282 206 180 239Z"/>
  </g>
  <g text-anchor="middle" transform="translate(250 143) rotate(-3) skewX(-8)">
   <text y="-14" textLength="162" lengthAdjust="spacingAndGlyphs">Practice today,</text>
   <text y="34" textLength="278" lengthAdjust="spacingAndGlyphs">perform better tomorrow.</text>
  </g>
 </svg></div>`

sectionTemplates.ielts5=t=>'<h2>'+t[0]+'</h2>'+repeat(4,j=>`<details><summary>${t[1+2*j]}</summary>${t[2+2*j]}</details>`)

sectionTemplates.ielts6=t=>`<div class="banner">${illustration('idea',175,140)}<div><h2>${t[0]}</h2><p>${t[1]}</p></div>${cta('free-tests','Take a free IELTS test')}</div>`
