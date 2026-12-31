// The Partner with Us page (#partner-with-us), with the partner application.

const ptPartners=[
 ['people','IELTS & PTE coaching institutes','Unlimited practice and mock tests for every batch, with AI marking that frees your trainers.','coaching'],
 ['globe','Study-abroad consultancies','Add test preparation to your services and keep students with you from first test to visa.','consultancy'],
 ['heart','Nursing & healthcare academies','OET and IELTS practice for nurses and healthcare professionals working towards registration abroad.','nursing'],
 ['hall','Colleges & universities','English proficiency practice and progress reports for your students, across every department.','colleges']
]
const ptBenefits=[
 ['layers','The complete platform','Practice, full mock tests, AI writing and speaking scoring and analytics, all in one place.'],
 ['wallet','Pay per student','Buy student credits in bulk and assign them in one click. No software to build or license.'],
 ['people','Your academy, your students','Your academy manages its own students, batches and trainers, all on the ExamBricks platform.'],
 ['chart','Live dashboards','See tests taken, credit use and readiness by student, batch and exam at a glance.'],
 ['teacher','Less marking for trainers','AI handles first-pass writing and speaking evaluation, so trainers can focus on teaching.'],
 ['globe','Web-based, no installation','Works on any laptop or desktop browser, with secure logins for admins, trainers and students.']
]
const ptFounding=[
 ['coupon','Introductory pricing','Founding academies join at introductory rates.'],
 ['spark','Early access','Try new features before anyone else.'],
 ['heart','Priority support','A direct line to our team when you need help.'],
 ['chat','A say in the roadmap','Help shape the platform around real classroom needs.']
]
const ptSteps=[
 ['send','Apply','Tell us about your institution, the exams you teach and your batch sizes.'],
 ['play','Meet the team','We walk you through the platform with a demo built around your exams.'],
 ['coupon','Set up','Register your institution and purchase student credits.'],
 ['growth','Go live','Enrol students, assign tests and track results from day one.']
]

const partnerScene=p=>svg(p,HERO,`${backdrop(p,400,276,198)}
 ${shade(p,390,470,250,18)}
 <g class="sa-float">
  <g filter="url(#${p}f)"><rect x="150" y="200" width="200" height="200" rx="22" fill="#fff"/></g>
  <path d="M184 270h132l-66-40z" fill="${u(p,'o')}"/>
  ${[0,1,2,3].map(k=>`<rect x="${196+k*30}" y="282" width="16" height="70" rx="5" fill="${k%2?'#ffb47e':'#ffd2ad'}"/>`).join('')}
  <rect x="180" y="352" width="140" height="12" rx="6" fill="#2a1d15"/>
  <rect x="190" y="374" width="66" height="8" rx="4" fill="#eadbd0"/>
 </g>
 <g class="sa-float d2">
  <g filter="url(#${p}f)"><rect x="450" y="150" width="200" height="200" rx="22" fill="#21160f"/></g>
  <circle cx="550" cy="226" r="44" fill="${u(p,'o')}"/>
  <path d="M528 226l15 15 30-32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="490" y="290" width="120" height="10" rx="5" fill="#ffffff"/>
  <rect x="508" y="310" width="84" height="8" rx="4" fill="#ffffff55"/>
 </g>
 <path class="sa-trail" d="M352 290C396 300 410 250 448 252" fill="none" stroke="#ff7a24" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.5 9"/>
 <g class="sa-float d3"><circle cx="400" cy="272" r="26" fill="#fff" filter="url(#${p}f)"/>
  <path d="M388 272h24M400 260v24" stroke="${u(p,'o')}" stroke-width="6" stroke-linecap="round"/></g>
 <path class="sa-trail" d="M560 140C590 104 610 86 640 74" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
 <g class="sa-float d3">${plane(630,40,.72,4)}</g>
 ${chip(p,120,120,58,'people','d2')}
 ${chip(p,350,104,56,'growth','d3')}
 ${chip(p,640,400,58,'star')}
 ${pill(p,40,430,'Founding partner','star','d3')}
 ${pill(p,452,428,'Introductory pricing','coupon')}
 ${sparkle(296,166,.7,'#ff6a1a','sa-twinkle')}${sparkle(680,250,.6,'#ffad46','sa-twinkle d2')}`)

registerSitePage('partner-with-us',{
 tab:'Partner with Us',kicker:'Partner with Us',
 title:['Grow Your Academy','with ExamBricks'],
 intro:'Bring AI-powered practice, mock tests and student analytics to every learner. Join as a partner academy, or apply for our Founding Partner Programme.',
 buttons:[['partner-with-us/4','Apply to partner','↓'],['request-a-demo','Request a Demo']],
 scene:partnerScene,
 search:[
  ptPartners.flatMap(([,name,text])=>[name,text]),
  ptBenefits.flatMap(([,name,text])=>[name,text]),
  ['Founding Partner Programme',...ptFounding.map(([,name,text])=>name+' '+text)],
  ['Partner application',...ptSteps.map(([,name,text])=>name+' '+text)],
  ['Want to see it first?']
 ],
 bodies:[
 ()=>`${sectionIntro('Who we partner with','Built for Every Kind of Institution','Whether you run one coaching centre or a network of campuses, ExamBricks fits the way you teach.')}
  <div class="pt-who">${ptPartners.map(([icon,name,text,url],i)=>`<a class="pt-whocard" href="#${url}" style="--i:${i}">
   <span class="pt-wico">${iconSvg(icon)}</span><h3>${name}</h3><p>${text}</p><span class="pt-more">See the solution ${iconSvg('arrow')}</span></a>`).join('')}</div>`,
 ()=>`${sectionIntro('What partners get','Everything You Need to Deliver Higher Scores')}
  <div class="pt-benefits">${ptBenefits.map(([icon,name,text],i)=>`<article class="pt-benefit" style="--i:${i}">
   ${iconBadge(icon)}<div><h3>${name}</h3><p>${text}</p></div></article>`).join('')}</div>`,
 ()=>`<div class="pt-founding">
   <div class="pt-fcopy">
    <span class="pt-badge">${iconSvg('star')}Limited places</span>
    <p class="sol-eyebrow">Founding Partner Programme</p>
    <h2>Join Our Founding Partners</h2>
    <p>We are a UK-led brand launching first in South India, and we are onboarding a limited number of founding academies to shape the platform with us.</p>
    <div class="pg-actions">${cta('partner-with-us/4','Apply as a founding partner')}</div>
   </div>
   <ul class="pt-perks">${ptFounding.map(([icon,name,text],i)=>`<li style="--i:${i}"><span class="pt-pico">${iconSvg(icon)}</span><div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ul>
  </div>`,
 ()=>`${sectionIntro('Become a partner','Four Steps to Going Live')}
  <ol class="pt-steps">${ptSteps.map(([icon,name,text],i)=>`<li style="--i:${i}"><span class="pt-snum">${twoDigits(i+1)}</span>${iconBadge(icon)}<h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
  <div class="ct-grid pt-grid">
   <form class="ct-form pt-form" data-kind="partner" novalidate>
    <p class="sol-eyebrow">Partner application</p><h2>Apply to Partner with ExamBricks</h2>
    ${formStep(1,'About you')}
    ${formRow(nameField(),formField('role','Your role','autocomplete="organization-title" placeholder="Owner, director, head trainer…"',false))}
    ${formRow(emailField(),phoneField())}
    ${formStep(2,'Your institution')}
    ${formRow(institutionField(),formField('city','City','autocomplete="address-level2" placeholder="Where you are based"',false))}
    ${formRow(formSelect('type','Institution type',institutionTypes),formSelect('size','Students per year',studentCounts))}
    ${formChips('exams','Exams you teach',examNames,'checkbox',0)}
    ${formStep(3,'Your partnership')}
    ${formChips('plan','I’m interested in',['Founding Partner Programme','Standard partnership','Not sure yet'],'radio',0)}
    ${formMessage('Anything else?',4,'Your goals, batch sizes, when you would like to start…')}
    ${formSubmit('Send application')}
   </form>
   <aside class="ct-side">
    ${nextSteps([
     ['We review your application','We read about your institution, exams and goals.'],
     ['We set up a call','A demo of the platform built around your exams.'],
     ['You go live','Register, buy credits and enrol your first students.']
    ])}
    <div class="ct-cards">${[['play','Prefer to see it first?','Request a demo','request-a-demo'],['question','Have a question?','Read the FAQs','faqs']].map(([icon,title,label,url])=>
     `<a class="ct-card pt-link" href="#${url}">${iconBadge(icon)}<div><b>${title}</b><span>${label} →</span></div></a>`).join('')}</div>
   </aside>
  </div>`,
 ()=>darkBanner('rpt','Not ready to apply yet?','See ExamBricks in Action First','Book a walkthrough of the platform with your own exams and batches'+(freeTestsOpen?', or try a free test as a student.':'.'),
  cta('request-a-demo','Request a Demo')+ghostCta('free-tests','Take a free test'))
]
})

enquiryForms.partner={
 kicker:'Partner with us',subject:'partner application',
 rows:[['Name','name'],['Role','role'],['Email','email'],['Phone','phone'],['Institution','institution'],['City','city'],['Institution type','type'],['Students per year','size'],['Exams','exams'],['Interested in','plan']],
 opened:'Your email app should now open with your details ready. Press send there to reach us.',
 openedActions:cta('free-tests','Take a free test'),
 unsent:'Online sending is not switched on in this preview yet, so your application has not been sent. In the meantime you can '+(freeTestsOpen?'try a free practice test or ':'')+'take the product tour.',
 unsentActions:cta('free-tests','Take a free test')+ghost('our-product','Product tour')
}
