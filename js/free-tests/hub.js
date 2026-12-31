// The free tests hub page (#free-tests).

const freeTestsScene=p=>{
 const cx=420,cy=262
 const rows=[['L',.86],['R',.72],['W',.64],['S',.78]]
 return svg(p,HERO,`${backdrop(p,cx,cy+18,196)}
  ${shade(p,cx,470,210,18)}
  <g class="sa-float"><g filter="url(#${p}f)"><rect x="${cx-128}" y="96" width="256" height="330" rx="30" fill="#fff"/></g>
   <rect x="${cx-104}" y="120" width="92" height="12" rx="6" fill="#ffd2ad"/><rect x="${cx+40}" y="118" width="64" height="16" rx="8" fill="${u(p,'o')}"/>
   <circle cx="${cx}" cy="226" r="62" fill="none" stroke="#ffe3cc" stroke-width="16"/>
   <path class="sa-draw" pathLength="1" d="${arc(cx,226,62,-90,198)}" fill="none" stroke="${u(p,'o')}" stroke-width="16" stroke-linecap="round"/>
   <text x="${cx}" y="236" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="40" fill="#1d140f">7.5</text>
   <text x="${cx}" y="258" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#b34500">BAND</text>
   ${rows.map(([k,v],j)=>`<text x="${cx-102}" y="${325+j*25}" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="13" fill="#3b2a20">${k}</text>
    <rect x="${cx-82}" y="${315+j*25}" width="180" height="12" rx="6" fill="#fbe9da"/>
    <rect class="sa-bar" style="--d:${f1(.4+j*.12)}s" x="${cx-82}" y="${315+j*25}" width="${f1(180*v)}" height="12" rx="6" fill="${j%2?'#ff9a52':u(p,'o')}"/>`).join('')}
  </g>
  ${chip(p,232,144,62,'headphones','d2')}
  ${chip(p,612,160,62,'book','d3')}
  ${chip(p,226,392,62,'pen')}
  ${chip(p,618,380,62,'mic','d2')}
  ${pill(p,38,252,'Instant score','check','d3')}
  ${pill(p,520,454,'Timed tests','clock')}
  <g class="sa-float d3">${plane(560,40,.72,6)}</g>
  <path class="sa-trail" d="M452 98C500 70 520 66 552 66" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
  ${sparkle(300,84,.8,'#ff6a1a','sa-twinkle')}${sparkle(660,292,.6,'#ffad46','sa-twinkle d2')}`)
}

function ftCardsHtml(exam){
 const saved=ftSaved()
 return Object.entries(ftSkills).map(([skill,info],i)=>{
  const test=ftTests[ftKey(exam,skill)],last=saved[ftKey(exam,skill)]
  const units=ftIsProductive(skill)?`${ftTaskCount(test)} tasks`:`${ftUnits(test)} questions`
  return `<a class="ft-card" href="#test/${exam}/${skill}" style="--i:${i}">
   <span class="ft-cico">${iconSvg(info.icon)}</span>
   ${last?`<span class="ft-last">Last ${ftExams[exam].unit.toLowerCase()} <b>${last.score}</b></span>`:''}
   <h3>${info.label}</h3>
   <p class="ft-meta"><span>${iconSvg('clock')}${ftMinutes(test)} min</span><span>${iconSvg('list')}${units}</span></p>
   <span class="ft-chips">${[...new Set(test.parts.map(p=>p.type))].map(t=>`<small>${t}</small>`).join('')}</span>
   <span class="ft-go">Start test ${iconSvg('arrow')}</span>
  </a>`
 }).join('')
}
function ftPickerHtml(){
 const exam=ftPrefExam()
 return `${sectionIntro('Choose your test','Pick an Exam, Then a Skill','Every test is timed, follows the real task types and ends with an instant score and a full answer review.')}
  <div class="ft-pick">
   <p class="ft-step"><b>1</b>Choose your exam</p>
   <div class="ft-exams" role="group" aria-label="Exam">${Object.entries(ftExams).map(([k,e])=>`<button type="button" class="ft-exam" data-exam="${k}" aria-pressed="${k===exam}">
    <span class="ft-elogo">${e.code}</span><span><b>${e.name}</b><small>${e.scale}</small></span></button>`).join('')}</div>
   <p class="ft-step"><b>2</b>Pick a skill and start</p>
   <p class="ft-eblurb">${ftExams[exam].blurb}</p>
   <div class="ft-cards">${ftCardsHtml(exam)}</div>
  </div>`
}

registerSitePage('free-tests',{
 tab:'Free Tests',kicker:'Free practice tests',
 title:['Free IELTS, PTE & DTE','Practice Tests'],
 intro:'Timed, exam-style listening, reading, writing and speaking tests with an instant score and a full answer review. No sign-up needed.',
 buttons:[['free-tests/1','Choose a test','↓'],['test/ielts/listening','Start IELTS Listening']],
 scene:freeTestsScene,
 search:[
  Object.values(ftExams).map(e=>e.name+' '+e.blurb).concat(Object.entries(ftTests).flatMap(([k,t])=>t.parts.map(p=>k+' '+p.type))),
  ['Timed like the real exam. Real task types. Instant score. Full answer review.'],
  ['Give every student unlimited practice']
 ],
 bodies:[
 ftPickerHtml,
 ()=>`${sectionIntro('Built like test day','More Than a Quiz')}
  <div class="ft-feats">${[
   ['clock','Timed like the real exam','A countdown on every test, with automatic submission when time runs out.'],
   ['layers','Real task types','Form completion, True/False/Not Given, Write from Dictation, Read Aloud, Read and Select and more.'],
   ['target','Score on the exam’s scale','An IELTS band, a PTE score out of 90 or a DTE score out of 160 the moment you finish.'],
   ['report','Full answer review','Every answer marked, with the correct answers, explanations, transcripts and model answers.']
  ].map(([icon,title,text],i)=>`<article class="ft-feat" style="--i:${i}">${iconBadge(icon)}<h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
  <p class="ft-note">${iconSvg('spark')}Writing and speaking get an instant indicative score from text and speech analysis. All scores are practice estimates, not official results.</p>`,
 ()=>darkBanner('rft','For academies','Give Every Student Unlimited Practice','Full-length mock tests, AI scoring for writing and speaking, and progress dashboards for every batch.',
  cta('request-a-demo','Request a Demo')+ghostCta('solutions','Explore solutions'))
]
})

// Switch the exam on the hub, and remember the exam a link asks for.
document.addEventListener('click',e=>{
 const pick=e.target.closest?.('.ft-exam')
 if(pick){
  const exam=pick.dataset.exam
  ftSetExam(exam)
  for(const b of pick.parentElement.children)b.setAttribute('aria-pressed',String(b===pick))
  const wrap=pick.closest('.ft-pick')
  wrap.querySelector('.ft-eblurb').textContent=ftExams[exam].blurb
  const cards=wrap.querySelector('.ft-cards')
  cards.innerHTML=ftCardsHtml(exam)
  cards.classList.remove('ft-swap');void cards.offsetWidth;cards.classList.add('ft-swap')
  return
 }
 const link=e.target.closest?.('a[data-exam]')
 if(link)ftSetExam(link.dataset.exam)
})
