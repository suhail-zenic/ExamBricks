// The home page. Its copy is in js/content/home.js.
heroes.home={
 art:()=>flightArt,
 image:'student.webp',
 badge:()=>'<div class="exam-label">AI-powered exam prep</div>',
 intro:'Give your academy one place for IELTS, PTE, OET and Duolingo practice. Students can take mock tests, get instant feedback and track their progress.',
 buttons:[['tests','Get Started'],...(siteFeatures.homeFreeTestButton?[['free-tests','Take a free test']]:[])],
 extra:()=>`<button type="button" class="explore">Scroll to explore</button> ${siteFeatures.homeListeningTest?listeningCard():''}`
}

// The free-test card over the hero. It cycles through the three listening tests.
const listeningCard=()=>`<a class="listen-demo" href="#test/ielts/listening" data-exam="ielts" aria-label="Take the free IELTS Listening test">
  <span class="ld-play" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#ff5814"/><path d="M16 12v16l12-8z" fill="white"/></svg></span>
  <div class="ld-text">
   <span class="ld-kicker"><i class="ld-dot" aria-hidden="true"></i>Free listening test</span>
   <span class="ld-swap"><b class="ld-title">IELTS Listening</b><small class="ld-meta">${ftMinutes(ftTests['ielts/listening'])} min · Instant band score</small></span>
   <div class="sound-bars" aria-hidden="true">${[4,8,6,12,16,9,5,12,20,14,7,4,8,13,7,5,9,16,12,6,9,5,12,8,4,6].map(h=>'<i style="height:'+h*5+'%"></i>').join('')}</div>
  </div>
  <span class="ld-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
  </a>`
if(siteFeatures.homeListeningTest){
 const demos=Object.keys(ftExams).map(exam=>({exam,label:`${ftExams[exam].code} Listening`,
  meta:`${ftMinutes(ftTests[ftKey(exam,'listening')])} min · Instant ${exam==='ielts'?'band ':''}score`}))
 let at=0
 setInterval(()=>{
  const card=document.querySelector('.listen-demo')
  if(!card||document.hidden||calm()||card.matches(':hover,:focus-visible'))return
  at=(at+1)%demos.length
  const d=demos[at],swap=card.querySelector('.ld-swap')
  if(!swap)return
  swap.classList.add('ld-out')
  setTimeout(()=>{
   card.href='#test/'+d.exam+'/listening';card.dataset.exam=d.exam
   card.setAttribute('aria-label',`Take the free ${d.label} test`)
   swap.querySelector('.ld-title').textContent=d.label
   swap.querySelector('.ld-meta').textContent=d.meta
   swap.classList.remove('ld-out')
  },260)
 },4200)
}

sectionTemplates.home1=t=>`<a class="preview" href="#preview" aria-label="Discover the ExamBricks experience"><h2>${t[0]}</h2><img decoding="async" loading="lazy" width="2720" height="1530" src="assets/preview.webp" alt=""><i class="shutters" aria-hidden="true"></i></a>`

sectionTemplates.home2=t=>`<div class="pair">${illustration('product',1666,944)}<div><h2>${inkAccent('Our Product')}</h2><h3>A complete exam preparation solution</h3><p>${t[2]}</p>${cta('our-product','Learn More')}</div></div>`

sectionTemplates.home3=t=>`<h2>${t[0]}</h2>${t[1]}<div class="grid">${[5,7,12].map((k,j)=>`<article><img loading="lazy" decoding="async" src="assets/tool${j}.webp" alt=""><h3>${t[k]}</h3>${t[k+1]}<ul>${t.slice(j?k+2:2,j?k+5:5).map(s=>'<li>'+s.replace('mintues','minutes')+'</li>').join('')}</ul></article>`).join('')}</div>`

// Exams with free practice tests open the free tests hub on that exam; the others explain what is coming.
sectionTemplates.home4=t=>`<h2>${t[0]}</h2>${t[1]}<div class="grid">${repeat(5,j=>{const exam={ielts:'ielts',pte:'pte',det:'dte',dte:'dte'}[t[2+j*2].toLowerCase()];return `<a ${cardHref(exam?'free-tests':t[2+j*2].toLowerCase())}${exam?` data-exam="${exam}"`:''}><svg class="tile-edge" aria-hidden="true" width="100%" height="100%"><rect x="0" y="0" width="100%" height="100%" rx="10" pathLength="1"/></svg><h3>${t[2+j*2]}</h3>${t[3+j*2]}</a>`})}</div>`

sectionTemplates.home5=t=>`<div class="pair"><div><h2>Everything Your Institution<br>Needs in One Place</h2><p>${t.slice(1,4).join(' ')}</p><ul>${repeat(3,j=>`<li>${illustration('service'+j,52,51)}${t[j+4]}</li>`)}</ul></div>${illustration('dashboard',4096,3072)}</div>`

sectionTemplates.home6=t=>`<div class="pair">${illustration('practice',705,507)}<div><h2>Experience Real<br>Exam-Style Practice</h2><p>${t[1]}</p>${isClosedRoute('test')?'':`<div class="skills">${['Listening','Writing','Reading','Speaking'].map((name,j)=>`<a href="#test/ielts/${name.toLowerCase()}">${illustration('skill'+j,31,30)}${name}</a>`).join('')}</div>`}</div></div>`

sectionTemplates.home7=t=>`<h2>${t[0]}</h2>${t[1]}<div class="grid">${repeat(6,j=>`<div><img loading="lazy" decoding="async" src="assets/feature${j}.webp" alt=""><div><b>${t[2+j].replace('\n','</b><br>')}</div></div>`)}</div>`

sectionTemplates.home8=t=>`<div class="pair"><div><h2>Experience<br>${inkAccent('ExamBricks')} for free.</h2><p>${freeTestsOpen?t[1]:'Explore a smarter way to prepare, and see the difference AI feedback makes.'}</p>${freeTestsOpen?cta('tests','Get your free test'):''}</div>${illustration('free-test',559,420)}</div>`

sectionTemplates.home9=t=>`<h2>${t[1]}</h2>${t[0]}<div class="step-flight" aria-hidden="true"><i><svg viewBox="0 0 40 32"><path fill="#ff6114" d="M0 5 40 0 22 32 14 18Z"/><path fill="#a83509" d="M14 18 40 0 18 23 11 28Z"/><path fill="#ffb55e" d="M0 5 40 0 14 18Z"/></svg></i></div><div class="grid">${repeat(5,j=>`<div><img loading="lazy" decoding="async" src="assets/step${j}.webp" alt="">${t[j+2]}</div>`)}</div>`

sectionTemplates.home10=t=>`<div class="banner"><div><h2>${t[0]}</h2><p>${t[1]}</p></div><div class="partner-actions">${cta('partner-with-us','Partner with Us')}${cta('request-a-demo','Request a Demo')}</div>${illustration('cap',223,160)}<div class="celebration" aria-hidden="true">${repeat(12,j=>`<i style="--angle:${j*30}deg;--distance:${[54,74,62,85][j%4]}px;--wait:${(j%3)*55}ms"></i>`)}</div></div>`
