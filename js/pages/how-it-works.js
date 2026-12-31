// The How It Works page: five steps, three roles and the scrolling timeline.

const hiwSteps=[
 {icon:'hall',title:'Register Your Institution',
  text:'Create your academy’s ExamBricks account. It is web-based, so it works on any laptop or desktop browser with nothing to install.',
  points:['Secure logins for admins, trainers and students','Your academy manages its own students']},
 {icon:'coupon',title:'Purchase Course Credits',
  text:'Buy student access in bulk. You pay per student, so your cost scales with your admissions, with no software to build or expensive licence to buy.',
  points:['Credits bought in bulk','Track available, assigned and expiring credits']},
 {icon:'people',title:'Enroll & Assign',
  text:'Enrol students, group them into batches and assign credits in one click. Push practice sets and mock tests to individual students or whole batches.',
  points:['Batches for every class','Tests assigned in a click']},
 {icon:'paper',title:'Access Practice & Mock Tests',
  text:'Students practise listening, reading, writing and speaking in computer-based tests that mirror the real exam layout, timers and question types.',
  points:['Full-length, timed mock tests','Study Planner, Test Generator and Challenger Zone']},
 {icon:'bars',title:'AI Scoring & Track Results',
  text:'Writing and speaking get AI evaluation within seconds, and dashboards show progress by student, batch and exam.',
  points:['Estimated band scores by module and overall','Reports that show parents and students real progress']}
]
const hiwRoles=[
 {icon:'hall',who:'Academy owners',points:['Total learners, active students, tests taken and credit usage at a glance','Credits bought in bulk and assigned in one click','Module-wise and overall reports to market your results']},
 {icon:'teacher',who:'Trainers',points:['AI handles first-pass writing and speaking evaluation','The most common mistakes across a class, at a glance','Practice sets and mock tests pushed to students or batches']},
 {icon:'student',who:'Students',points:['Real exam-style, computer-based practice','Instant AI feedback on writing and speaking','A personalised study plan based on exam date and target score']}
]

// Hero scene: five rising steps with a plane leaving the top one.
function howItWorksScene(p){
 const base=452
 const step=i=>{
  const x=148+i*94,w=82,h=58+i*48,dark=i%2===1
  return `<g class="sa-bar" style="--d:${f1(.15+i*.12)}s">
   <rect x="${x}" y="${base-h}" width="${w}" height="${h}" rx="6" fill="${dark?u(p,'d'):u(p,'o')}"/>
   <path d="M${x} ${base-h}l14-10h${w}l-14 10z" fill="${dark?'#5a4036':'#ffb46a'}"/>
   <path d="M${x+w} ${base-h}l14-10v${h}l-14 10z" fill="${dark?'#0c0705':'#c94100'}"/>
   <text x="${x+w/2}" y="${base-h+42}" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="30" fill="#fff">${i+1}</text>
  </g>`
 }
 return svg(p,HERO,`${backdrop(p,420,280,196)}
  ${shade(p,400,462,260,18)}
  <path class="sa-trail" d="M196 380C232 268 340 160 468 84" fill="none" stroke="#ff7a24" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2.5 9"/>
  ${[0,1,2,3,4].map(step).join('')}
  ${cap(p,574,157,.52,-6)}
  <g class="sa-float">${plane(466,34,.8,-4)}</g>
  ${pill(p,64,140,'Mock test scored','check')}
  ${chip(p,668,262,54,'bars','d2')}
  ${chip(p,92,300,50,'people','d3')}
  ${sparkle(640,120,.8,'#ff6a1a','sa-twinkle')}${sparkle(300,236,.55,'#ffad46','sa-twinkle d2')}`)
}
registerSitePage('how-it-works',{
 tab:'How It Works',kicker:'How It Works',
 title:['Launch Your AI-Powered','Exam Preparation in Minutes'],
 intro:'Five simple steps take your academy from registration to AI-scored mock tests, with every student’s progress in one place.',
 buttons:[['how-it-works/1','See the five steps','↓'],['request-a-demo','Request a Demo']],
 scene:howItWorksScene,
 search:[
  hiwSteps.flatMap(s=>[s.title,s.text,...s.points]),
  hiwRoles.flatMap(r=>[r.who,...r.points]),
  ['Ready to launch your academy?']
 ],
 bodies:[
  ()=>`${sectionIntro('Five steps','From Sign-Up to AI-Scored Results','Everything happens in one web-based platform. Here is the path your academy, trainers and students follow.')}
   <div class="hiw-line" style="--p:0">
    <div class="hiw-track" aria-hidden="true"><i></i><span>${planeMark}</span></div>
    <ol>${hiwSteps.map((step,j)=>`<li class="hiw-step">
     <span class="hiw-dot" aria-hidden="true">${twoDigits(j+1)}</span>
     <article>${iconBadge(step.icon)}<p class="hiw-k">Step ${j+1}</p><h3>${step.title}</h3><p>${step.text}</p>
     <ul>${step.points.map(point=>`<li>${point}</li>`).join('')}</ul></article>
    </li>`).join('')}</ol>
   </div>`,
  ()=>`${sectionIntro('One platform, three views','Who Does What')}
   <div class="hiw-roles">${hiwRoles.map(role=>`<article class="hiw-role">${iconBadge(role.icon)}<h3>${role.who}</h3>
    <ul>${role.points.map(point=>`<li>${point}</li>`).join('')}</ul></article>`).join('')}</div>`,
  ()=>darkBanner('rhiw','Ready when you are','Ready to Launch Your Academy?','Partner with ExamBricks today and empower your learners.',
   cta('request-a-demo','Request a Demo')+ghostCta('free-tests','Take a free test'))
 ]
})

// How It Works: the dashed line fills and the plane flies down it as the reader scrolls.
let hiwQueued=false
function hiwProgress(){
 hiwQueued=false
 const line=document.querySelector('#main .hiw-line')
 if(!line)return
 // Read every size first, then write, so no frame forces an extra layout.
 const mark=innerHeight*.62,r=line.getBoundingClientRect(),p=Math.min(1,Math.max(0,(mark-r.top)/r.height))
 const trackHeight=line.querySelector('.hiw-track').offsetHeight
 const steps=[...line.querySelectorAll('.hiw-step')].map(step=>[step,step.querySelector('.hiw-dot').getBoundingClientRect().top<mark])
 // Move the plane and fill the line with transforms, so the GPU handles them
 // without relayout, even while the page is still loading.
 line.style.setProperty('--p',p.toFixed(4))
 line.style.setProperty('--py',(p*trackHeight).toFixed(1)+'px')
 for(const [step,reached] of steps)step.classList.toggle('reached',reached)
}
const queueHiw=()=>{if(!hiwQueued){hiwQueued=true;requestAnimationFrame(hiwProgress)}}
addEventListener('scroll',queueHiw,{passive:true})
addEventListener('resize',queueHiw,{passive:true})
new MutationObserver(queueHiw).observe(document.getElementById('main'),{childList:true})
document.fonts?.ready.then(queueHiw)
addEventListener('load',queueHiw)
