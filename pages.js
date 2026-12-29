// Stand-alone How It Works, Contact Us and FAQs pages. They reuse the drawing
// kit (svg, backdrop, chip, pill...) and section styles from solutions.js and
// solutions.css; app.js renders each section through sitePageSection().

// Fill these in to show them on the Contact page. With an email address set,
// the contact form opens the visitor's email app with the message ready to send.
const contactDetails={email:'',phone:'',address:''}

Object.assign(solIcons,{
 phone:'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
 pin:'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
 question:'M9.2 9a2.9 2.9 0 1 1 4.3 2.5c-1 .6-1.5 1.2-1.5 2.4M12 17.2v.1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
 search:'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M16 16l5 5',
 teacher:'M3 4h18v12H3zM8 20h8M12 16v4M7.5 9.5l2.5 2.5 5-5',
 student:'M7 7.5 12 5l5 2.5-5 2.5zM17 7.5V11M8.5 9.2V11a3.5 3.5 0 0 0 7 0V9.2M5 21a7 7 0 0 1 14 0',
 send:'M3 11.5 21 3l-8.5 18-2.2-7.3zM10.3 13.7 21 3',
 chat:'M4 5h16v11H9l-5 4z',
 play:'M10 8.5v7l6-3.5zM12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19'
})
const escapeHtml=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))

/* ---------- Content ---------- */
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
const contactInterests=['Request a demo','Partner with us','Founding Partner Programme','Pricing','Something else']
const institutionTypes=['IELTS & PTE coaching institute','Study-abroad consultancy','Nursing & healthcare academy','College or university','Other']

// The IELTS answers come from the IELTS page, so the two never disagree.
const ieltsFaqs=(()=>{
 const t=(sections.ielts?.[5]?.[1]||[]).map(line=>line[2])
 return Array.from({length:4},(_,j)=>[t[1+2*j],t[2+2*j]]).filter(([q,a])=>q&&a)
  .map(([q,a])=>[q,/[.!?]$/.test(a.trim())?a.trim():a.trim()+'.'])
})()
const faqGroups=[
 {key:'start',label:'Getting started',icon:'rocket',items:[
  ['What is ExamBricks?','ExamBricks is a complete, AI-powered practice and mock-test platform for exam-prep academies. It brings practice, mock tests, AI scoring and student analytics into one platform, so trainers spend less time marking and students get instant feedback.'],
  ['Who is ExamBricks for?','IELTS and PTE coaching institutes, study-abroad consultancies, nursing and healthcare academies, and colleges and universities. <a href="#solutions">See the solution for your institution →</a>'],
  ['How do we get started?','Register your institution, purchase course credits, enrol and assign your students, and they can start practising straight away, with AI scoring tracking their results. <a href="#how-it-works">See how it works →</a>'],
  ['Do students or trainers need to install anything?','No. ExamBricks is web-based and works on any laptop or desktop browser, with no installation.'],
  ['Who can log in?','There are secure logins for admins, trainers and students. ExamBricks runs under the ExamBricks brand, with your academy managing its own students.'],
  ['Can we try ExamBricks first?','Yes. Take a <a href="#free-tests">free practice test</a>, or ask us for a demo and we will walk you through the platform.']
 ]},
 {key:'exams',label:'Exams & practice',icon:'paper',items:[
  ['Which exams does ExamBricks support?','IELTS, PTE, the Duolingo English Test (DET), OET and TOEFL.'],
  ['Do the tests feel like the real computer-based exam?','Yes. Computer-based tests mirror the real exam layout, timers and question types, so test day feels familiar.'],
  ['Can students take full-length mock tests?','Yes. Complete timed mock tests come with section and overall scores, so students and trainers know exactly how ready they are.'],
  ['What practice tools do students get?','A Study Planner with daily goals based on exam date and target score, a Test Generator for custom quizzes by skill, topic and difficulty, and the Challenger Zone with harder, timed question sets.']
 ]},
 {key:'ai',label:'AI scoring',icon:'spark',items:[
  ['How does AI writing evaluation work?','Students submit essays and reports and receive an estimated band or score within seconds, with feedback on task response, coherence, vocabulary and grammar, plus suggested improvements.'],
  ['How does AI speaking assessment work?','Students record answers and get AI insights on pronunciation, fluency, coherence and vocabulary range, so they can practise speaking every day, not only when a trainer is free.'],
  ['Are AI scores official exam scores?','No. They are estimates designed to guide practice. Official scores are issued only by each exam’s official test providers.'],
  ['What do trainers see?','AI handles first-pass writing and speaking evaluation. Trainers see the most common mistakes across a class, plan lessons around them, and assign tests to individual students or whole batches.']
 ]},
 {key:'pricing',label:'Pricing & credits',icon:'coupon',items:[
  ['How does pricing work?','You pay per student, so your cost scales with your admissions. There is no software to build and no expensive licence to buy.'],
  ['What are course credits?','Credits are student access you buy in bulk. Assign them in one click and track available, assigned and expiring credits from your dashboard.'],
  ['What is the Founding Partner Programme?','We are onboarding a limited number of founding academies at introductory pricing. Founding partners get early access, priority support and a direct say in the roadmap.']
 ]},
 ...(ieltsFaqs.length?[{key:'ielts',label:'IELTS',icon:'headphones',items:ieltsFaqs}]:[])
]
solIcons.rocket='M12 3c4 2 6 6 5 11l-3 3h-4l-3-3C6 9 8 5 12 3zM12 10.5v.1M9 17l-2 4 3-1M15 17l2 4-3-1'

const sitePages={
 'how-it-works':{
  tab:'How It Works',kicker:'How It Works',
  title:['Launch Your AI-Powered','Exam Preparation in Minutes'],
  intro:'Five simple steps take your academy from registration to AI-scored mock tests, with every student’s progress in one place.',
  buttons:[['how-it-works/1','See the five steps','↓'],['request-a-demo','Request a Demo']]
 },
 'contact-us':{
  tab:'Contact Us',kicker:'Contact Us',
  title:['Let’s Build Better Results','for Your Institution'],
  intro:'Book a demo, ask about pricing or join our Founding Partner Programme. Tell us about your institution and how you teach.',
  buttons:[['contact-us/1','Send a message','↓'],['solutions','Explore solutions']]
 },
 faqs:{
  tab:'FAQs',kicker:'FAQs',
  title:['Frequently Asked','Questions'],
  intro:'Answers about ExamBricks, the exams we support, AI scoring, pricing and how academies get started.',
  buttons:[['faqs/1','Browse questions','↓'],['contact-us','Ask us directly']]
 }
}
// Register the pages with the site data, so routing and search find them.
{
 const line=text=>[0,0,String(text).replace(/<[^>]+>/g,'')]
 const hero=id=>[0,[line(sitePages[id].title.join('\n')),line(sitePages[id].intro)]]
 sections['how-it-works']=[hero('how-it-works'),
  [0,hiwSteps.flatMap(s=>[line(s.title),line(s.text),...s.points.map(line)])],
  [0,hiwRoles.flatMap(r=>[line(r.who),...r.points.map(line)])],
  [0,[line('Ready to launch your academy?')]]]
 sections['contact-us']=[hero('contact-us'),[0,[line('Send us a message'),...contactInterests.map(line)]],[0,[line('Other ways we can help')]]]
 sections.faqs=[hero('faqs'),[0,faqGroups.flatMap(g=>g.items.flatMap(([q,a])=>[line(q),line(a)]))],[0,[line('Still have questions?')]]]
}

/* ---------- Hero scenes (720 x 540) ---------- */
const pageScenes={
 'how-it-works'(p){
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
 },
 'contact-us'(p){
  const dots=[0,1,2].map(k=>`<circle class="sa-typing" style="--d:${k*.18}s" cx="${48+k*27}" cy="31" r="7" fill="#ff8a3d"/>`).join('')
  return svg(p,HERO,`${backdrop(p,420,290,196)}
   ${shade(p,420,462,220,18)}
   <path d="M292 268h256v136a16 16 0 0 1-16 16H308a16 16 0 0 1-16-16z" fill="#b84406"/>
   <path d="M292 268 420 176 548 268z" fill="#ff9a52"/>
   <g class="sa-float d2"><g filter="url(#${p}f)"><rect x="318" y="148" width="204" height="196" rx="12" fill="#fff"/></g>
    <text x="342" y="194" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="22" fill="#1d140f">Hello!</text>
    <rect x="342" y="212" width="150" height="9" rx="4.5" fill="#eadbd0"/>
    <rect x="342" y="232" width="120" height="9" rx="4.5" fill="#f2e5db"/>
    <rect x="342" y="252" width="136" height="9" rx="4.5" fill="#f2e5db"/>
   </g>
   <g filter="url(#${p}f)"><path d="M292 286 420 362 548 286v118a16 16 0 0 1-16 16H308a16 16 0 0 1-16-16z" fill="${u(p,'o')}"/></g>
   <path d="M296 412 398 344M544 412 442 344" stroke="#ffffff50" stroke-width="3" stroke-linecap="round"/>
   <path class="sa-trail" d="M526 196C584 178 592 122 622 98" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
   <g class="sa-float d3">${plane(606,44,.7,4)}</g>
   <g class="sa-float d3"><g transform="translate(92 146)">
    <rect width="150" height="62" rx="24" fill="#fff" filter="url(#${p}f)"/><path d="M26 58l-10 22 32-22z" fill="#fff"/>${dots}
   </g></g>
   <g class="sa-float"><g transform="translate(132 250)">
    <rect width="128" height="54" rx="22" fill="${u(p,'o')}" filter="url(#${p}f)"/><path d="M104 50l12 20-30-20z" fill="#f05a0b"/>
    <circle cx="28" cy="27" r="13" fill="#fff"/><path d="M22 27l4.5 4.5 8-9" fill="none" stroke="#f05a0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="50" y="20" width="58" height="6" rx="3" fill="#ffffffcc"/><rect x="50" y="31" width="40" height="6" rx="3" fill="#ffffff88"/>
   </g></g>
   ${chip(p,668,330,54,'phone','d2')}
   ${chip(p,214,418,50,'pin','d3')}
   ${sparkle(560,112,.75,'#ffad46','sa-twinkle')}${sparkle(268,100,.6,'#ff6a1a','sa-twinkle d2')}`)
 },
 faqs(p){
  return svg(p,HERO,`${backdrop(p,420,280,196)}
   ${shade(p,430,462,230,18)}
   <g class="sa-float"><g filter="url(#${p}f)"><rect x="290" y="110" width="236" height="186" rx="44" fill="${u(p,'o')}"/><path d="M344 290l-30 52 72-50z" fill="#e85a0c"/></g>
    <text x="408" y="262" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="150" fill="#fff">?</text></g>
   <g class="sa-float d2"><g filter="url(#${p}f)"><rect x="452" y="292" width="214" height="118" rx="30" fill="#fff"/><path d="M620 404l34 38-4-46z" fill="#fff"/></g>
    <circle cx="494" cy="336" r="18" fill="${u(p,'o')}"/><path d="M486 336l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="524" y="326" width="112" height="10" rx="5" fill="#eadbd0"/><rect x="524" y="346" width="80" height="10" rx="5" fill="#f2e5db"/>
    <rect x="476" y="378" width="160" height="10" rx="5" fill="#f2e5db"/></g>
   <path d="M246 412l42 42" stroke="#1e1410" stroke-width="20" stroke-linecap="round"/>
   <circle cx="206" cy="372" r="54" fill="#fff" fill-opacity=".6" stroke="${u(p,'d')}" stroke-width="14"/>
   <path d="M176 352a36 36 0 0 1 28-16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
   <rect x="180" y="368" width="52" height="8" rx="4" fill="#f5c8a3"/><rect x="180" y="384" width="36" height="8" rx="4" fill="#f5c8a3"/>
   ${chip(p,620,150,54,'spark','d2')}
   ${chip(p,176,188,52,'chat','d3')}
   ${sparkle(560,84,.8,'#ff6a1a','sa-twinkle')}${sparkle(256,262,.6,'#ffad46','sa-twinkle d2')}`)
 }
}

/* ---------- Sections ---------- */
function sitePageHero(id){
 const page=sitePages[id]
 const words=page.title[0].split(' ').map((word,i)=>`<b style="--word:${i}">${word}</b>`).join(' ')
 return `<section id="${id}0" class="hero sol-hero" data-page="${id}">
  <figure class="hero-art sol-scene" aria-hidden="true">${pageScenes[id]('h'+id.replace(/-/g,''))}</figure>
  <div><p class="sol-kicker"><span class="sol-dot" aria-hidden="true"></span>${page.kicker}</p>
  <h1>${words}<br><span>${page.title[1]}</span></h1><p>${page.intro}</p>
  <div class="actions">${page.buttons.map(([url,label,arrow='→'])=>`<a href="#${url}">${label} <span aria-hidden="true">${arrow}</span></a>`).join('')}</div></div>
 </section>`
}
const ghostCta=(url,label)=>`<a class="cta pg-ghost" href="#${url}">${label} <span aria-hidden="true">→</span></a>`
const darkBanner=(p,eyebrow,heading,text,actions)=>`<div class="sol-result">
 <div><p class="sol-eyebrow">${eyebrow}</p><h2>${heading}</h2><p>${text}</p><div class="pg-actions">${actions}</div></div>
 <div class="sol-flight">${resultArt(p)}</div>
</div>`
const planeMark=`<svg viewBox="0 0 80 64" aria-hidden="true"><g transform="translate(2 2)">${planeShape()}</g></svg>`

const sitePageBodies={
 'how-it-works':[
  ()=>`<div class="sol-intro"><p class="sol-eyebrow">Five steps</p><h2>From Sign-Up to AI-Scored Results</h2>
   <p>Everything happens in one web-based platform. Here is the path your academy, trainers and students follow.</p></div>
   <div class="hiw-line" style="--p:0">
    <div class="hiw-track" aria-hidden="true"><i></i><span>${planeMark}</span></div>
    <ol>${hiwSteps.map((step,j)=>`<li class="hiw-step">
     <span class="hiw-dot" aria-hidden="true">${String(j+1).padStart(2,'0')}</span>
     <article><span class="hiw-ico">${solIcon(step.icon)}</span><p class="hiw-k">Step ${j+1}</p><h3>${step.title}</h3><p>${step.text}</p>
     <ul>${step.points.map(point=>`<li>${point}</li>`).join('')}</ul></article>
    </li>`).join('')}</ol>
   </div>`,
  ()=>`<div class="sol-intro"><p class="sol-eyebrow">One platform, three views</p><h2>Who Does What</h2></div>
   <div class="hiw-roles">${hiwRoles.map(role=>`<article class="hiw-role"><span class="hiw-ico">${solIcon(role.icon)}</span><h3>${role.who}</h3>
    <ul>${role.points.map(point=>`<li>${point}</li>`).join('')}</ul></article>`).join('')}</div>`,
  ()=>darkBanner('rhiw','Ready when you are','Ready to Launch Your Academy?','Partner with ExamBricks today and empower your learners.',
   cta('request-a-demo','Request a Demo')+ghostCta('free-tests','Take a free test'))
 ],
 'contact-us':[
  ()=>{
   const field=(name,label,attrs,required=true)=>`<label class="ct-field"><span>${label}${required?' <i aria-hidden="true">*</i>':''}</span>
    <input name="${name}" ${attrs} ${required?'required':''}><small class="ct-err" aria-live="polite"></small></label>`
   const cards=[['letter','Email',contactDetails.email,'mailto:'],['phone','Phone',contactDetails.phone,'tel:'],['pin','Address',contactDetails.address,'']]
   return `<div class="ct-grid">
    <form class="ct-form" novalidate>
     <p class="sol-eyebrow">Send us a message</p><h2>Tell Us About Your Institution</h2>
     <div class="ct-row">${field('name','Full name','autocomplete="name" placeholder="Your name"')}${field('institution','Institution','autocomplete="organization" placeholder="Academy or college name"')}</div>
     <div class="ct-row">${field('email','Email','type="email" autocomplete="email" placeholder="you@institution.com"')}${field('phone','Phone','type="tel" autocomplete="tel" placeholder="Optional"',false)}</div>
     <label class="ct-field"><span>Institution type</span><select name="type"><option value="">Choose one</option>${institutionTypes.map(t=>`<option>${t}</option>`).join('')}</select></label>
     <fieldset class="ct-chips"><legend>I’m interested in</legend>${contactInterests.map((label,j)=>`<label><input type="checkbox" name="interest" value="${label}" ${j?'':'checked'}><span>${label}</span></label>`).join('')}</fieldset>
     <label class="ct-field"><span>Message</span><textarea name="message" rows="4" placeholder="Exams you teach, batch sizes, goals…"></textarea></label>
     <button type="submit" class="ct-send">Send message ${solIcon('send')}</button>
    </form>
    <aside class="ct-side">
     <div class="ct-cards">${cards.map(([icon,label,value,scheme])=>`<div class="ct-card"><span class="hiw-ico">${solIcon(icon)}</span><div><b>${label}</b>${
      value?(scheme?`<a href="${scheme}${escapeHtml(value.replace(/\s+/g,scheme==='tel:'?'':' '))}">${escapeHtml(value)}</a>`:`<span>${escapeHtml(value)}</span>`):'<span class="ct-soon">Details coming soon</span>'}</div></div>`).join('')}</div>
     <div class="ct-next"><h3>What happens next</h3><ol>
      <li><b>Tell us about your institution</b><span>The exams you teach, your batch sizes and your goals.</span></li>
      <li><b>See ExamBricks in action</b><span>We walk you through the platform with a demo.</span></li>
      <li><b>Go live</b><span>Register, buy credits and enrol your first students.</span></li>
     </ol></div>
    </aside>
   </div>`
  },
  ()=>`<div class="sol-intro"><p class="sol-eyebrow">Keep exploring</p><h2>Other Ways We Can Help</h2></div>
   <div class="pg-links">${[
    ['layers','Explore solutions','See how ExamBricks fits your type of institution.','solutions'],
    ['question','Read the FAQs','Answers about exams, AI scoring, pricing and credits.','faqs'],
    ['headphones','Take a free test','Free IELTS, PTE and DTE practice tests with an instant score.','free-tests']
   ].map(([icon,title,text,url])=>`<a href="#${url}"><span class="hiw-ico">${solIcon(icon)}</span><b>${title}</b><small>${text}</small></a>`).join('')}</div>`
 ],
 faqs:[
  ()=>`<div class="faq-wrap">
   <div class="faq-tools">
    <label class="faq-search">${solIcon('search')}<input type="search" placeholder="Search questions, e.g. credits or speaking" aria-label="Search the FAQs" autocomplete="off"></label>
    <div class="faq-tabs" aria-label="FAQ topics">${[{key:'all',label:'All',icon:'question'},...faqGroups].map(g=>`<button type="button" data-cat="${g.key}" aria-pressed="${g.key==='all'}">${solIcon(g.icon)}${g.label}</button>`).join('')}</div>
   </div>
   <p class="faq-status" role="status"></p>
   <div class="faq-list">${faqGroups.map(g=>`<section class="faq-group" data-cat="${g.key}" aria-label="${g.label}">
    <h3><span class="hiw-ico">${solIcon(g.icon)}</span>${g.label}</h3>
    ${g.items.map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><div class="faq-a"><p>${a}</p></div></details>`).join('')}
   </section>`).join('')}</div>
   <p class="faq-empty" hidden>No questions match your search. <a href="#contact-us">Ask us directly →</a></p>
  </div>`,
  ()=>darkBanner('rfaq','Still curious?','Still Have Questions?','Tell us about your institution and we will show you how ExamBricks fits the way you teach.',
   cta('contact-us','Contact Us')+ghostCta('request-a-demo','Request a Demo'))
 ]
}

function sitePageSection(id,i){
 if(i===0)return sitePageHero(id)
 return `<div class="screen"><section id="${id}${i}" class="sol-sec pg-sec">${sitePageBodies[id][i-1]()}</section></div>`
}

/* ---------- Behaviour ---------- */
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

// FAQs: filter by topic and by search words; a search opens every match.
function filterFaqs(){
 const wrap=document.querySelector('#main .faq-wrap')
 if(!wrap)return
 const input=wrap.querySelector('.faq-search input')
 const terms=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
 const cat=wrap.querySelector('.faq-tabs [aria-pressed="true"]').dataset.cat
 let shown=0
 for(const group of wrap.querySelectorAll('.faq-group')){
  let inGroup=0
  for(const item of group.querySelectorAll('.faq-item')){
   const text=item.textContent.toLowerCase()
   const match=(cat==='all'||group.dataset.cat===cat)&&terms.every(term=>text.includes(term))
   item.hidden=!match
   if(match){inGroup++;if(terms.length)item.open=true}
  }
  group.hidden=!inGroup
  shown+=inGroup
 }
 wrap.querySelector('.faq-empty').hidden=shown>0
 wrap.querySelector('.faq-status').textContent=terms.length||cat!=='all'?`${shown} question${shown===1?'':'s'} found`:''
}
document.addEventListener('input',e=>{if(e.target.closest?.('.faq-search'))filterFaqs()})
document.addEventListener('click',e=>{
 const tab=e.target.closest?.('.faq-tabs button')
 if(!tab)return
 for(const other of tab.parentElement.children)other.setAttribute('aria-pressed',String(other===tab))
 filterFaqs()
})

// Contact form: check the fields, then hand the message to the visitor's email
// app when an address is set, or explain that sending is not connected yet.
document.addEventListener('submit',e=>{
 const form=e.target.closest?.('.ct-form')
 if(!form)return
 e.preventDefault()
 for(const input of form.querySelectorAll('input[name]:not([type=checkbox])')){
  const error=input.parentElement.querySelector('.ct-err')
  if(error)error.textContent=input.validity.valueMissing?'Please fill this in.':input.validity.typeMismatch?'Please enter a valid email address.':''
 }
 if(!form.checkValidity()){
  form.classList.add('ct-tried')
  form.querySelector(':invalid')?.focus()
  return
 }
 const data=new FormData(form)
 const first=escapeHtml(String(data.get('name')).trim().split(/\s+/)[0])
 if(contactDetails.email){
  const body=[['Name','name'],['Institution','institution'],['Email','email'],['Phone','phone'],['Institution type','type']]
   .map(([label,key])=>`${label}: ${data.get(key)||'-'}`).concat(`Interested in: ${data.getAll('interest').join(', ')||'-'}`,'',String(data.get('message')||'')).join('\n')
  location.href=`mailto:${contactDetails.email}?subject=${encodeURIComponent('ExamBricks enquiry from '+data.get('institution'))}&body=${encodeURIComponent(body)}`
  show(pop({kind:'contact',icon:'check',kicker:'Contact us',title:`Thanks, ${first}`,
   body:'<p>Your email app should now open with your message ready. Press send there to reach us.</p>',
   actions:cta('solutions','Explore solutions')}))
  return
 }
 show(pop({kind:'contact',icon:'check',kicker:'Contact us',title:`Thanks, ${first}`,
  body:'<p>Online sending is not switched on in this preview yet, so your message has not been sent. In the meantime you can try a free practice test or explore our solutions.</p>',
  actions:cta('free-tests','Take a free test')+ghost('solutions','Explore solutions')}))
})
