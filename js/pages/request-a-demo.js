// The Request a Demo page (#request-a-demo), with the booking form.

const dmTopics=['Student practice','Mock tests','AI writing & speaking scoring','Trainer insights','Dashboard & credits','Pricing']
const dmAgenda=[
 ['book','Student practice and mock tests','Exam-style practice and full timed mock tests, as your students see them.'],
 ['spark','AI writing and speaking scoring','Estimated bands and scores in seconds, with criteria-based feedback.'],
 ['people','Trainer and batch insights','Common mistakes across a class, and how to assign tests to a batch.'],
 ['chart','Your academy dashboard','Students, batches, credits and performance reports in one place.'],
 ['chat','Your questions','Pricing, onboarding and how ExamBricks fits the way you teach.']
]
const dmFaqs=[
 ['Who should join the demo?','Anyone who will use or decide on the platform: academy owners and directors, head trainers and counsellors.'],
 ['Do we need to install anything?','No. ExamBricks is web-based and works on any laptop or desktop browser.'],
 ['Can we focus on the exams we teach?','Yes. Tell us which exams you teach, such as IELTS, PTE, DET, OET or TOEFL, and we will build the walkthrough around them.'],
 ['What happens after the demo?','When you are ready, you register your institution, purchase student credits and enrol your first students.']
]

// Today's date in the visitor's time zone, so a demo cannot be booked in the past.
const todayIso=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}

const demoScene=p=>{
 const days=Array.from({length:14},(_,k)=>k)
 return svg(p,HERO,`${backdrop(p,410,276,198)}
  ${shade(p,390,470,250,18)}
  <g class="sa-float">
   <g filter="url(#${p}f)"><rect x="150" y="122" width="330" height="236" rx="20" fill="#21160f"/></g>
   <rect x="166" y="138" width="298" height="176" rx="12" fill="#fff"/>
   <rect x="166" y="138" width="298" height="30" rx="12" fill="#fff3e8"/>
   ${[0,1,2].map(k=>`<circle cx="${184+k*14}" cy="153" r="4.5" fill="${['#ff5f57','#febc2e','#28c840'][k]}"/>`).join('')}
   <rect x="186" y="186" width="120" height="10" rx="5" fill="#2a1d15"/>
   <rect x="186" y="204" width="84" height="8" rx="4" fill="#eadbd0"/>
   ${[.7,.9,.55,.8].map((v,k)=>`<rect x="${190+k*26}" y="${f1(296-70*v)}" width="16" height="${f1(70*v)}" rx="5" class="sa-bar" style="--d:${f1(.4+k*.1)}s" fill="${k%2?'#ff9a52':u(p,'o')}"/>`).join('')}
   <circle cx="400" cy="240" r="34" fill="${u(p,'o')}"/><path d="M392 226v28l22-14z" fill="#fff"/>
   <circle cx="180" cy="336" r="9" fill="#ff5f57"/><rect x="196" y="331" width="70" height="10" rx="5" fill="#ffffff40"/>
  </g>
  <g class="sa-float d2">
   <g filter="url(#${p}f)"><rect x="470" y="246" width="172" height="164" rx="18" fill="#fff"/></g>
   <rect x="470" y="246" width="172" height="34" rx="18" fill="${u(p,'o')}"/><rect x="470" y="264" width="172" height="16" fill="#e8480a"/>
   <text x="556" y="269" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="#fff">BOOK A DEMO</text>
   ${days.map(k=>{const x=488+(k%7)*21,y=300+Math.floor(k/7)*30,on=k===9;return `${on?`<circle cx="${x+5}" cy="${y-4}" r="11" fill="${u(p,'o')}"/>`:''}<text x="${x+5}" y="${y}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" fill="${on?'#fff':'#7a6457'}">${k+8}</text>`}).join('')}
   <rect x="488" y="372" width="136" height="22" rx="11" fill="#fff0e3"/>
   <text x="556" y="387" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" fill="#b23900">10:30 AM</text>
  </g>
  <path class="sa-trail" d="M470 110C520 84 560 70 600 62" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
  <g class="sa-float d3">${plane(590,26,.72,4)}</g>
  ${chip(p,112,150,58,'clock','d2')}
  ${chip(p,104,350,56,'chat','d3')}
  ${chip(p,664,170,56,'spark')}
  ${pill(p,40,250,'Live walkthrough','play','d3')}
  ${pill(p,268,432,'Demo requested','check')}
  ${sparkle(330,92,.75,'#ff6a1a','sa-twinkle')}${sparkle(676,300,.6,'#ffad46','sa-twinkle d2')}`)
}

registerSitePage('request-a-demo',{
 tab:'Request a Demo',kicker:'Request a Demo',
 title:['See ExamBricks','in Action'],
 intro:'Book a personal walkthrough built around your exams and batches. See student practice, AI scoring and your academy dashboard in one session.',
 buttons:[['request-a-demo/1','Book your demo','↓'],['free-tests','Try a free test']],
 scene:demoScene,
 search:[
  ['Book your demo',...dmAgenda.map(([,name,text])=>name+' '+text)],
  dmFaqs.flatMap(([q,a])=>[q,a]),
  ['Ready to partner?']
 ],
 bodies:[
 ()=>`<div class="ct-grid pt-grid">
   <form class="ct-form pt-form" data-kind="demo" novalidate>
    <p class="sol-eyebrow">Book your demo</p><h2>Tell Us What You’d Like to See</h2>
    ${formStep(1,'Your details')}
    ${formRow(nameField(),institutionField())}
    ${formRow(emailField(),phoneField())}
    ${formRow(formSelect('type','Institution type',institutionTypes),formSelect('size','Students per year',studentCounts))}
    ${formStep(2,'Your demo')}
    ${formChips('exams','Exams you teach',examNames,'checkbox',0)}
    ${formChips('topics','What would you like to see?',dmTopics,'checkbox',2)}
    <div class="ct-row">
     <label class="ct-field"><span>Preferred date</span><input name="date" type="date" class="pt-date" min="${todayIso()}"><small class="ct-err" aria-live="polite"></small></label>
     ${formChips('time','Preferred time',['Morning','Afternoon','Evening'],'radio',0)}
    </div>
    ${formMessage('Anything else?',3,'Batch sizes, questions about pricing, who will join…')}
    ${formSubmit('Request my demo')}
   </form>
   <aside class="ct-side">
    <div class="pt-agenda"><h3>${iconSvg('play')}Your demo covers</h3><ol>${dmAgenda.map(([icon,name,text])=>`<li><span class="pt-aico">${iconSvg(icon)}</span><div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ol></div>
    ${nextSteps([
     ['We confirm a time','We get in touch to agree a time that suits you.'],
     ['Your walkthrough','A live tour built around your exams and batches.'],
     ['Plan your launch','Credits, onboarding and your first students.']
    ])}
   </aside>
  </div>`,
 ()=>`${sectionIntro('Good to know','Before Your Demo')}
  <div class="pt-faqs">${dmFaqs.map(([q,a],i)=>`<article class="pt-faq" style="--i:${i}"><span class="pt-q">${iconSvg('question')}</span><div><h3>${q}</h3><p>${a}</p></div></article>`).join('')}</div>
  ${linkCards([
   ['headphones','Try a free test','Take a free IELTS, PTE or DTE test as a student, with an instant score.','free-tests'],
   ['layers','Explore our product','Take the product tour: practice, mock tests, AI scoring and analytics.','our-product'],
   ['growth','See how it works','Five simple steps from registration to AI-scored results.','how-it-works']
  ],'pt-try')}`,
 ()=>darkBanner('rdm','Ready when you are','Ready to Partner with ExamBricks?','Join as a partner academy, or apply for our Founding Partner Programme at introductory pricing.',
  cta('partner-with-us','Partner with Us')+ghostCta('contact-us','Contact Us'))
]
})

enquiryForms.demo={
 kicker:'Request a demo',subject:'demo request',
 rows:[['Name','name'],['Institution','institution'],['Email','email'],['Phone','phone'],['Institution type','type'],['Students per year','size'],['Exams','exams'],['Would like to see','topics'],['Preferred date','date'],['Preferred time','time']],
 opened:'Your email app should now open with your details ready. Press send there to reach us.',
 openedActions:cta('free-tests','Take a free test'),
 unsent:'Online sending is not switched on in this preview yet, so your demo request has not been sent. In the meantime you can '+(freeTestsOpen?'try a free practice test or ':'')+'take the product tour.',
 unsentActions:cta('free-tests','Take a free test')+ghost('our-product','Product tour')
}
