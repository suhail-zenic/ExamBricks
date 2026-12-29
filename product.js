// The Our Product page at #our-product: a product tour with live-looking
// screens, the four modules, the three views of the platform and the results
// academies see. It uses the same page parts as How It Works and FAQs.

const opTour=[
 {key:'practice',icon:'book',tab:'Practice',
  title:'Real Exam-Style Practice',
  text:'Computer-based practice that mirrors the real exam layout, timers and question types, so test day feels familiar.',
  points:['Every key question type for each exam','Instant marking with answer explanations','Students practise every day, not only in class']},
 {key:'mock',icon:'clock',tab:'Mock Tests',
  title:'Full-Length Mock Tests',
  text:'Complete timed mock tests with section and overall scores, so students and trainers know exactly how ready they are.',
  points:['All four modules in one timed sitting','Section and overall estimated scores','Assign to a student or a whole batch']},
 {key:'ai',icon:'spark',tab:'AI Scoring',
  title:'AI Writing & Speaking Evaluation',
  text:'Essays, reports and recorded answers are scored in seconds, with feedback students can act on straight away.',
  points:['Estimated band or score within seconds','Criteria-based feedback and suggested improvements','Pronunciation, fluency and vocabulary insights']},
 {key:'analytics',icon:'chart',tab:'Analytics',
  title:'Performance Analytics',
  text:'Module-wise and overall reports by student, batch and exam, so you can see who is ready for exam day.',
  points:['Live dashboard for every batch','The weakest criteria across a class, at a glance','Progress reports to share with students and parents']}
]
const opModules=[
 ['headphones','Listening','Section-wise audio tasks with all key question types, auto-marking and answer explanations.','Auto-marked'],
 ['book','Reading','Academic and General Training style passages with timed practice, instant scoring and a review mode.','Auto-marked'],
 ['pen','Writing','Essays and reports scored by AI in seconds, with feedback on task response, coherence, vocabulary and grammar.','AI scored'],
 ['mic','Speaking','Recorded answers with AI insights on pronunciation, fluency, coherence and vocabulary range.','AI scored']
]
const opViews=[
 {icon:'student',who:'Students',line:'Practise more and improve faster',
  points:['Real exam-style practice and mock tests','Study Planner with daily goals','Test Generator for custom quizzes','Challenger Zone for top scorers']},
 {icon:'teacher',who:'Trainers',line:'Less marking, more teaching',
  points:['AI handles first-pass writing and speaking marking','Batch insights on the most common mistakes','Assign practice sets and mock tests in a click']},
 {icon:'hall',who:'Academy owners',line:'Run and grow your institute',
  points:['Institution dashboard at a glance','Student and batch management','Credit (coupon) purchase and tracking','Results to share and market']}
]
const opWins=[
 ['Seconds','Writing feedback','instead of 2–5 days of trainer marking'],
 ['Unlimited','Speaking practice','any time, not only during class'],
 ['Auto-scored','Mock tests','computer-based, with no manual marking'],
 ['Live','Progress tracking','one dashboard instead of spreadsheets']
]

sitePages['our-product']={
 tab:'Our Product',kicker:'Our Product',
 title:['A Complete Exam','Preparation Solution'],
 intro:'ExamBricks brings practice, mock tests, AI scoring and student analytics into one platform. Trainers spend less time marking, students get instant feedback and you see exactly who is ready for exam day.',
 buttons:[['our-product/1','Take the product tour','↓'],['request-a-demo','Request a Demo']]
}
// Register the page with the site data, so routing and search find it.
{
 const line=text=>[0,0,String(text).replace(/<[^>]+>/g,'')]
 const page=sitePages['our-product']
 sections['our-product']=[[0,[line(page.title.join(' ')),line(page.intro)]],
  [0,opTour.flatMap(t=>[line(t.title),line(t.text),...t.points.map(line)])],
  [0,opModules.flatMap(([,name,text])=>[line(name),line(text)])],
  [0,opViews.flatMap(v=>[line(v.who),...v.points.map(line)])],
  [0,opWins.map(([a,b,c])=>line(`${a} ${b} ${c}`))],
  [0,[line('See ExamBricks in Action')]]]
}

/* Hero scene: a laptop showing the ExamBricks dashboard, with the four skills around it. */
pageScenes['our-product']=p=>{
 const sx=214,sy=118,sw=292,sh=196
 const bars=[.62,.8,.54,.9,.72]
 return svg(p,HERO,`${backdrop(p,400,270,200)}
  ${shade(p,360,470,250,18)}
  <g class="sa-float">
   <g filter="url(#${p}f)"><rect x="${sx-14}" y="${sy-14}" width="${sw+28}" height="${sh+28}" rx="18" fill="#21160f"/></g>
   <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="8" fill="#fff"/>
   <rect x="${sx}" y="${sy}" width="62" height="${sh}" rx="8" fill="#fff3e8"/>
   <rect x="${sx+14}" y="${sy+16}" width="34" height="8" rx="4" fill="${u(p,'o')}"/>
   ${[0,1,2,3].map(k=>`<rect x="${sx+14}" y="${sy+44+k*22}" width="${k?28:34}" height="7" rx="3.5" fill="${k?'#f3d9c4':'#ffb47e'}"/>`).join('')}
   <rect x="${sx+80}" y="${sy+18}" width="96" height="9" rx="4.5" fill="#2a1d15"/>
   <rect x="${sx+80}" y="${sy+34}" width="64" height="7" rx="3.5" fill="#eadbd0"/>
   <circle cx="${sx+246}" cy="${sy+52}" r="28" fill="none" stroke="#ffe3cc" stroke-width="9"/>
   <path class="sa-draw" pathLength="1" d="${arc(sx+246,sy+52,28,-90,190)}" fill="none" stroke="${u(p,'o')}" stroke-width="9" stroke-linecap="round"/>
   <text x="${sx+246}" y="${sy+58}" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="17" fill="#1d140f">7.5</text>
   ${bars.map((v,k)=>{const h=f1(78*v),x=sx+84+k*26;return `<rect x="${x}" y="${sy+176-78}" width="16" height="78" rx="5" fill="#fbe9da"/>
    <rect class="sa-bar" style="--d:${f1(.35+k*.1)}s" x="${x}" y="${f1(sy+176-h)}" width="16" height="${h}" rx="5" fill="${k%2?'#ff9a52':u(p,'o')}"/>`}).join('')}
   <rect x="${sx+222}" y="${sy+104}" width="56" height="9" rx="4.5" fill="#eadbd0"/>
   <rect x="${sx+222}" y="${sy+122}" width="44" height="9" rx="4.5" fill="#f3e5da"/>
   <rect x="${sx+222}" y="${sy+140}" width="50" height="9" rx="4.5" fill="#f3e5da"/>
   <path d="M${sx-46} ${sy+sh+14}h${sw+92}l-22 26H${sx-24}z" fill="#3a271c"/>
   <rect x="${sx+sw/2-36}" y="${sy+sh+14}" width="72" height="7" rx="3.5" fill="#5a4036"/>
  </g>
  <path class="sa-trail" d="M520 120C566 92 586 70 616 58" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
  <g class="sa-float d3">${plane(606,22,.72,4)}</g>
  ${chip(p,118,134,58,'headphones','d2')}
  ${chip(p,612,176,58,'pen','d3')}
  ${chip(p,96,330,58,'book')}
  ${chip(p,624,356,58,'mic','d2')}
  ${pill(p,40,232,'AI scored','spark','d3')}
  ${pill(p,452,440,'Ready for exam day','check')}
  ${sparkle(330,70,.8,'#ff6a1a','sa-twinkle')}${sparkle(560,290,.6,'#ffad46','sa-twinkle d2')}`)
}

/* The mock screens shown in the product tour. */
const opScreens={
 practice:()=>`<div class="op-sbar"><b>IELTS Reading · Practice set 3</b><span>Q 6 of 13</span></div>
  <div class="op-prog"><i style="--v:.46"></i></div>
  <p class="op-q">Which statement best matches the writer’s view in paragraph C?</p>
  <div class="op-opts">
   <span>A<em>Cities should limit new parks.</em></span>
   <span class="op-ok">B<em>Green spaces improve public health.</em><i>${solIcon('check')}</i></span>
   <span>C<em>Parks are too costly to maintain.</em></span>
  </div>
  <p class="op-fb">${solIcon('spark')}<span><b>Correct.</b> Paragraph C links parks to lower stress and better air.</span></p>`,
 mock:()=>`<div class="op-sbar"><b>IELTS Academic · Full mock test</b><span class="op-timer">${solIcon('clock')}01:42:10</span></div>
  <div class="op-mods">${[['headphones','Listening','Done','7.5'],['book','Reading','Done','7.0'],['pen','Writing','In progress',''],['mic','Speaking','Up next','']].map(([icon,name,state,score],k)=>
   `<span class="op-mod op-m${k}">${solIcon(icon)}<b>${name}</b><small>${state}</small>${score?`<em>${score}</em>`:''}</span>`).join('')}</div>
  <div class="op-est"><span>Estimated overall band</span><b>7.0</b></div>`,
 ai:()=>`<div class="op-sbar"><b>Writing Task 2 · AI evaluation</b><span class="op-band">Band 6.5</span></div>
  <p class="op-essay">Some people believe technology has made our lives <mark>more easier</mark>. In my opinion, the benefits clearly outweigh the drawbacks, <mark class="op-good">although</mark> we must use it responsibly…</p>
  <div class="op-crit">${[['Task response',.72,'7.0'],['Coherence & cohesion',.66,'6.5'],['Lexical resource',.6,'6.0'],['Grammar',.64,'6.5']].map(([label,v,band],k)=>
   `<span style="--v:${v};--k:${k}"><small>${label}</small><i></i><b>${band}</b></span>`).join('')}</div>
  <p class="op-fb">${solIcon('spark')}<span><b>Suggestion:</b> write “easier”, not “more easier”.</span></p>`,
 analytics:()=>`<div class="op-sbar"><b>Batch · IELTS Morning</b><span>24 students</span></div>
  <div class="op-chart">${[['L',.78],['R',.7],['W',.52],['S',.64]].map(([k,v],j)=>`<span style="--v:${v};--k:${j}"><i></i><small>${k}</small></span>`).join('')}
   <p><b>Writing</b> is this batch’s weakest module.</p></div>
  <ul class="op-people">${[['AK','Student A','Ready','ok'],['MR','Student B','Almost there','mid'],['SP','Student C','Needs practice','low']].map(([i,n,s,c])=>
   `<li><span class="op-av">${i}</span>${n}<em class="op-${c}">${s}</em></li>`).join('')}</ul>`
}
function opTourHtml(){
 return `<div class="sol-intro"><p class="sol-eyebrow">Product tour</p><h2>One Platform for Every Step of Exam Prep</h2>
  <p>Practice, mock tests, AI scoring and analytics work together, so every test a student takes feeds the reports you rely on.</p></div>
  <div class="op-tour">
   <div class="op-tabs" role="tablist" aria-label="Product tour">${opTour.map((t,i)=>`<button type="button" role="tab" id="op-tab-${t.key}" aria-controls="op-panel" aria-selected="${!i}" tabindex="${i?-1:0}" data-key="${t.key}">
    <span class="op-tico">${solIcon(t.icon)}</span><span>${t.tab}</span></button>`).join('')}</div>
   <div class="op-panel" id="op-panel" role="tabpanel" aria-labelledby="op-tab-${opTour[0].key}">${opPanelHtml(opTour[0])}</div>
  </div>`
}
function opPanelHtml(t){
 return `<div class="op-copy"><span class="hiw-ico">${solIcon(t.icon)}</span><h3>${t.title}</h3><p>${t.text}</p>
   <ul>${t.points.map(p=>`<li>${solIcon('check')}${p}</li>`).join('')}</ul></div>
  <div class="op-screen op-s-${t.key}" aria-hidden="true">
   <div class="op-chrome"><i></i><i></i><i></i><span>app.exambricks</span></div>
   <div class="op-body">${opScreens[t.key]()}</div>
  </div>`
}
sitePageBodies['our-product']=[
 opTourHtml,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Four skills</p><h2>Every Module, Exam-Style</h2>
  <p>Listening, reading, writing and speaking, built around the real task types of each exam.</p></div>
  <div class="op-mods-grid">${opModules.map(([icon,name,text,tag],i)=>`<article class="op-card" style="--i:${i}">
   <span class="op-cico">${solIcon(icon)}</span><span class="op-tag${tag==='AI scored'?' op-ai':''}">${tag==='AI scored'?solIcon('spark'):solIcon('check')}${tag}</span>
   <h3>${name}</h3><p>${text}</p></article>`).join('')}</div>
  <div class="op-exams"><span>Supported examinations</span>${['IELTS','PTE','DET','OET','TOEFL'].map(code=>`<b>${code}</b>`).join('')}</div>`,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Built for your whole academy</p><h2>One Platform, Three Views</h2></div>
  <div class="op-views">${opViews.map((v,i)=>`<article class="op-view${i===1?' op-dark':''}" style="--i:${i}">
   <span class="op-vico">${solIcon(v.icon)}</span><h3>${v.who}</h3><p class="op-line">${v.line}</p>
   <ul>${v.points.map(p=>`<li>${solIcon('check')}${p}</li>`).join('')}</ul></article>`).join('')}</div>`,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">The difference</p><h2>Why Academies Choose ExamBricks</h2></div>
  <div class="op-wins">${opWins.map(([big,what,how],i)=>`<div class="op-win" style="--i:${i}"><b>${big}</b><span>${what}</span><small>${how}</small></div>`).join('')}</div>
  <p class="op-plat">${['Web-based, no installation','Works in any laptop or desktop browser','Secure logins for admins, trainers and students'].map(t=>`<span>${solIcon('check')}${t}</span>`).join('')}</p>`,
 ()=>darkBanner('rop','See it for yourself','See ExamBricks in Action','Book a walkthrough of the platform with your own exams and batches, or try a free test as a student first.',
  cta('request-a-demo','Request a Demo')+ghostCta('free-tests','Take a free test'))
]

/* The product tour tabs: click or use the arrow keys. */
function opShow(btn){
 const tabs=[...btn.parentElement.children],t=opTour.find(x=>x.key===btn.dataset.key)
 for(const b of tabs){const on=b===btn;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1}
 const panel=btn.closest('.op-tour').querySelector('.op-panel')
 panel.setAttribute('aria-labelledby',btn.id)
 panel.innerHTML=opPanelHtml(t)
 panel.classList.remove('op-swap');void panel.offsetWidth;panel.classList.add('op-swap')
}
document.addEventListener('click',e=>{
 const btn=e.target.closest?.('.op-tabs [role=tab]')
 if(btn)opShow(btn)
})
document.addEventListener('keydown',e=>{
 const btn=e.target.closest?.('.op-tabs [role=tab]')
 if(!btn||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 e.preventDefault()
 const tabs=[...btn.parentElement.children],i=tabs.indexOf(btn)
 const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs.at(-1):tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length]
 next.focus();opShow(next)
})
