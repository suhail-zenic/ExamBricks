// The FAQs page, with its topic filter and search.

// The IELTS answers come from the IELTS page, so the two never disagree.
const ieltsFaqs=(()=>{
 const t=sections.ielts?.[5]||[]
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
  ['Can we try ExamBricks first?',freeTestsOpen?'Yes. Take a <a href="#free-tests">free practice test</a>, or ask us for a demo and we will walk you through the platform.'
   :'Yes. <a href="#request-a-demo">Ask us for a demo</a> and we will walk you through the platform.']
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

// Hero scene: question and answer bubbles with a magnifying glass.
function faqsScene(p){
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
registerSitePage('faqs',{
 tab:'FAQs',kicker:'FAQs',
 title:['Frequently Asked','Questions'],
 intro:'Answers about ExamBricks, the exams we support, AI scoring, pricing and how academies get started.',
 buttons:[['faqs/1','Browse questions','↓'],['contact-us','Ask us directly']],
 scene:faqsScene,
 search:[
  faqGroups.flatMap(g=>g.items.flat()),
  ['Still have questions?']
 ],
 bodies:[
  ()=>`<div class="faq-wrap">
   <div class="faq-tools">
    <label class="faq-search">${iconSvg('search')}<input type="search" placeholder="Search questions, e.g. credits or speaking" aria-label="Search the FAQs" autocomplete="off"></label>
    <div class="faq-tabs" aria-label="FAQ topics">${[{key:'all',label:'All',icon:'question'},...faqGroups].map(g=>`<button type="button" data-cat="${g.key}" aria-pressed="${g.key==='all'}">${iconSvg(g.icon)}${g.label}</button>`).join('')}</div>
   </div>
   <p class="faq-status" role="status"></p>
   <div class="faq-list">${faqGroups.map(g=>`<section class="faq-group" data-cat="${g.key}" aria-label="${g.label}">
    <h3>${iconBadge(g.icon)}${g.label}</h3>
    ${g.items.map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><div class="faq-a"><p>${a}</p></div></details>`).join('')}
   </section>`).join('')}</div>
   <p class="faq-empty" hidden>No questions match your search. <a href="#contact-us">Ask us directly →</a></p>
  </div>`,
  ()=>darkBanner('rfaq','Still curious?','Still Have Questions?','Tell us about your institution and we will show you how ExamBricks fits the way you teach.',
   cta('contact-us','Contact Us')+ghostCta('request-a-demo','Request a Demo'))
 ]
})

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
