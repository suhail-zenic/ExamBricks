// Two pages from the home page's closing banner: #partner-with-us and
// #request-a-demo. They use the same page parts as How It Works and Contact Us,
// and their forms reuse the Contact Us form styles.

const ptExams=['IELTS','PTE','DET','OET','TOEFL']
const ptSizes=['Under 50','50 to 200','200 to 500','500 or more']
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

sitePages['partner-with-us']={
 tab:'Partner with Us',kicker:'Partner with Us',
 title:['Grow Your Academy','with ExamBricks'],
 intro:'Bring AI-powered practice, mock tests and student analytics to every learner. Join as a partner academy, or apply for our Founding Partner Programme.',
 buttons:[['partner-with-us/4','Apply to partner','↓'],['request-a-demo','Request a Demo']]
}
sitePages['request-a-demo']={
 tab:'Request a Demo',kicker:'Request a Demo',
 title:['See ExamBricks','in Action'],
 intro:'Book a personal walkthrough built around your exams and batches. See student practice, AI scoring and your academy dashboard in one session.',
 buttons:[['request-a-demo/1','Book your demo','↓'],['free-tests','Try a free test']]
}
// Register the pages with the site data, so routing and search find them.
{
 const line=text=>[0,0,String(text).replace(/<[^>]+>/g,'')]
 const hero=id=>[0,[line(sitePages[id].title.join(' ')),line(sitePages[id].intro)]]
 sections['partner-with-us']=[hero('partner-with-us'),
  [0,ptPartners.flatMap(([,name,text])=>[line(name),line(text)])],
  [0,ptBenefits.flatMap(([,name,text])=>[line(name),line(text)])],
  [0,[line('Founding Partner Programme'),...ptFounding.map(([,name,text])=>line(name+' '+text))]],
  [0,[line('Partner application'),...ptSteps.map(([,name,text])=>line(name+' '+text))]],
  [0,[line('Want to see it first?')]]]
 sections['request-a-demo']=[hero('request-a-demo'),
  [0,[line('Book your demo'),...dmAgenda.map(([,name,text])=>line(name+' '+text))]],
  [0,dmFaqs.flatMap(([q,a])=>[line(q),line(a)])],
  [0,[line('Ready to partner?')]]]
}

/* ---------- Hero scenes ---------- */
pageScenes['partner-with-us']=p=>svg(p,HERO,`${backdrop(p,400,276,198)}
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

pageScenes['request-a-demo']=p=>{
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

/* ---------- Form parts ---------- */
const ptField=(name,label,attrs,required=true)=>`<label class="ct-field"><span>${label}${required?' <i aria-hidden="true">*</i>':''}</span>
 <input name="${name}" ${attrs} ${required?'required':''}><small class="ct-err" aria-live="polite"></small></label>`
const ptSelect=(name,label,options)=>`<label class="ct-field"><span>${label}</span><select name="${name}"><option value="">Choose one</option>${options.map(o=>`<option>${o}</option>`).join('')}</select></label>`
const ptChips=(name,legend,options,type='checkbox',checked=-1)=>`<fieldset class="ct-chips"><legend>${legend}</legend>${options.map((o,j)=>
 `<label><input type="${type}" name="${name}" value="${o}"${j===checked?' checked':''}><span>${o}</span></label>`).join('')}</fieldset>`
// Today's date in the visitor's time zone, so a demo cannot be booked in the past.
const ptToday=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
const ptStep=(n,title)=>`<p class="pt-fstep"><b>${n}</b>${title}</p>`

/* ---------- Page bodies ---------- */
sitePageBodies['partner-with-us']=[
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Who we partner with</p><h2>Built for Every Kind of Institution</h2>
  <p>Whether you run one coaching centre or a network of campuses, ExamBricks fits the way you teach.</p></div>
  <div class="pt-who">${ptPartners.map(([icon,name,text,url],i)=>`<a class="pt-whocard" href="#${url}" style="--i:${i}">
   <span class="pt-wico">${solIcon(icon)}</span><h3>${name}</h3><p>${text}</p><span class="pt-more">See the solution ${solIcon('arrow')}</span></a>`).join('')}</div>`,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">What partners get</p><h2>Everything You Need to Deliver Higher Scores</h2></div>
  <div class="pt-benefits">${ptBenefits.map(([icon,name,text],i)=>`<article class="pt-benefit" style="--i:${i}">
   <span class="hiw-ico">${solIcon(icon)}</span><div><h3>${name}</h3><p>${text}</p></div></article>`).join('')}</div>`,
 ()=>`<div class="pt-founding">
   <div class="pt-fcopy">
    <span class="pt-badge">${solIcon('star')}Limited places</span>
    <p class="sol-eyebrow">Founding Partner Programme</p>
    <h2>Join Our Founding Partners</h2>
    <p>We are a UK-led brand launching first in South India, and we are onboarding a limited number of founding academies to shape the platform with us.</p>
    <div class="pg-actions">${cta('partner-with-us/4','Apply as a founding partner')}</div>
   </div>
   <ul class="pt-perks">${ptFounding.map(([icon,name,text],i)=>`<li style="--i:${i}"><span class="pt-pico">${solIcon(icon)}</span><div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ul>
  </div>`,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Become a partner</p><h2>Four Steps to Going Live</h2></div>
  <ol class="pt-steps">${ptSteps.map(([icon,name,text],i)=>`<li style="--i:${i}"><span class="pt-snum">${String(i+1).padStart(2,'0')}</span><span class="hiw-ico">${solIcon(icon)}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
  <div class="ct-grid pt-grid">
   <form class="ct-form pt-form" data-kind="partner" novalidate>
    <p class="sol-eyebrow">Partner application</p><h2>Apply to Partner with ExamBricks</h2>
    ${ptStep(1,'About you')}
    <div class="ct-row">${ptField('name','Full name','autocomplete="name" placeholder="Your name"')}${ptField('role','Your role','autocomplete="organization-title" placeholder="Owner, director, head trainer…"',false)}</div>
    <div class="ct-row">${ptField('email','Email','type="email" autocomplete="email" placeholder="you@institution.com"')}${ptField('phone','Phone','type="tel" autocomplete="tel" placeholder="Optional"',false)}</div>
    ${ptStep(2,'Your institution')}
    <div class="ct-row">${ptField('institution','Institution','autocomplete="organization" placeholder="Academy or college name"')}${ptField('city','City','autocomplete="address-level2" placeholder="Where you are based"',false)}</div>
    <div class="ct-row">${ptSelect('type','Institution type',institutionTypes)}${ptSelect('size','Students per year',ptSizes)}</div>
    ${ptChips('exams','Exams you teach',ptExams,'checkbox',0)}
    ${ptStep(3,'Your partnership')}
    ${ptChips('plan','I’m interested in',['Founding Partner Programme','Standard partnership','Not sure yet'],'radio',0)}
    <label class="ct-field"><span>Anything else?</span><textarea name="message" rows="4" placeholder="Your goals, batch sizes, when you would like to start…"></textarea></label>
    <button type="submit" class="ct-send">Send application ${solIcon('send')}</button>
   </form>
   <aside class="ct-side">
    <div class="ct-next"><h3>What happens next</h3><ol>
     <li><b>We review your application</b><span>We read about your institution, exams and goals.</span></li>
     <li><b>We set up a call</b><span>A demo of the platform built around your exams.</span></li>
     <li><b>You go live</b><span>Register, buy credits and enrol your first students.</span></li>
    </ol></div>
    <div class="ct-cards">${[['play','Prefer to see it first?','Request a demo','request-a-demo'],['question','Have a question?','Read the FAQs','faqs']].map(([icon,title,label,url])=>
     `<a class="ct-card pt-link" href="#${url}"><span class="hiw-ico">${solIcon(icon)}</span><div><b>${title}</b><span>${label} →</span></div></a>`).join('')}</div>
   </aside>
  </div>`,
 ()=>darkBanner('rpt','Not ready to apply yet?','See ExamBricks in Action First','Book a walkthrough of the platform with your own exams and batches, or try a free test as a student.',
  cta('request-a-demo','Request a Demo')+ghostCta('free-tests','Take a free test'))
]

sitePageBodies['request-a-demo']=[
 ()=>`<div class="ct-grid pt-grid">
   <form class="ct-form pt-form" data-kind="demo" novalidate>
    <p class="sol-eyebrow">Book your demo</p><h2>Tell Us What You’d Like to See</h2>
    ${ptStep(1,'Your details')}
    <div class="ct-row">${ptField('name','Full name','autocomplete="name" placeholder="Your name"')}${ptField('institution','Institution','autocomplete="organization" placeholder="Academy or college name"')}</div>
    <div class="ct-row">${ptField('email','Email','type="email" autocomplete="email" placeholder="you@institution.com"')}${ptField('phone','Phone','type="tel" autocomplete="tel" placeholder="Optional"',false)}</div>
    <div class="ct-row">${ptSelect('type','Institution type',institutionTypes)}${ptSelect('size','Students per year',ptSizes)}</div>
    ${ptStep(2,'Your demo')}
    ${ptChips('exams','Exams you teach',ptExams,'checkbox',0)}
    ${ptChips('topics','What would you like to see?',dmTopics,'checkbox',2)}
    <div class="ct-row">
     <label class="ct-field"><span>Preferred date</span><input name="date" type="date" class="pt-date" min="${ptToday()}"><small class="ct-err" aria-live="polite"></small></label>
     ${ptChips('time','Preferred time',['Morning','Afternoon','Evening'],'radio',0)}
    </div>
    <label class="ct-field"><span>Anything else?</span><textarea name="message" rows="3" placeholder="Batch sizes, questions about pricing, who will join…"></textarea></label>
    <button type="submit" class="ct-send">Request my demo ${solIcon('send')}</button>
   </form>
   <aside class="ct-side">
    <div class="pt-agenda"><h3>${solIcon('play')}Your demo covers</h3><ol>${dmAgenda.map(([icon,name,text])=>`<li><span class="pt-aico">${solIcon(icon)}</span><div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ol></div>
    <div class="ct-next"><h3>What happens next</h3><ol>
     <li><b>We confirm a time</b><span>We get in touch to agree a time that suits you.</span></li>
     <li><b>Your walkthrough</b><span>A live tour built around your exams and batches.</span></li>
     <li><b>Plan your launch</b><span>Credits, onboarding and your first students.</span></li>
    </ol></div>
   </aside>
  </div>`,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Good to know</p><h2>Before Your Demo</h2></div>
  <div class="pt-faqs">${dmFaqs.map(([q,a],i)=>`<article class="pt-faq" style="--i:${i}"><span class="pt-q">${solIcon('question')}</span><div><h3>${q}</h3><p>${a}</p></div></article>`).join('')}</div>
  <div class="pg-links pt-try">${[
   ['headphones','Try a free test','Take a free IELTS, PTE or DTE test as a student, with an instant score.','free-tests'],
   ['layers','Explore our product','Take the product tour: practice, mock tests, AI scoring and analytics.','our-product'],
   ['growth','See how it works','Five simple steps from registration to AI-scored results.','how-it-works']
  ].map(([icon,title,text,url])=>`<a href="#${url}"><span class="hiw-ico">${solIcon(icon)}</span><b>${title}</b><small>${text}</small></a>`).join('')}</div>`,
 ()=>darkBanner('rdm','Ready when you are','Ready to Partner with ExamBricks?','Join as a partner academy, or apply for our Founding Partner Programme at introductory pricing.',
  cta('partner-with-us','Partner with Us')+ghostCta('contact-us','Contact Us'))
]

/* ---------- Forms ---------- */
// Check the fields, then hand the request to the visitor's email app when an
// address is set, or explain that sending is not connected yet. This runs
// before the Contact Us handler, which only knows the contact form's fields.
window.addEventListener('submit',e=>{
 const form=e.target.closest?.('.pt-form')
 if(!form)return
 e.preventDefault()
 e.stopImmediatePropagation()
 for(const input of form.querySelectorAll('input[name]:not([type=checkbox]):not([type=radio])')){
  const error=input.parentElement.querySelector('.ct-err')
  if(error)error.textContent=input.validity.valueMissing?'Please fill this in.':input.validity.typeMismatch?'Please enter a valid email address.':input.validity.rangeUnderflow?'Please choose a future date.':''
 }
 if(!form.checkValidity()){
  form.classList.add('ct-tried')
  form.querySelector(':invalid')?.focus()
  return
 }
 const data=new FormData(form),demo=form.dataset.kind==='demo'
 const first=escapeHtml(String(data.get('name')).trim().split(/\s+/)[0])
 const rows=demo
  ?[['Name','name'],['Institution','institution'],['Email','email'],['Phone','phone'],['Institution type','type'],['Students per year','size'],['Exams','exams'],['Would like to see','topics'],['Preferred date','date'],['Preferred time','time']]
  :[['Name','name'],['Role','role'],['Email','email'],['Phone','phone'],['Institution','institution'],['City','city'],['Institution type','type'],['Students per year','size'],['Exams','exams'],['Interested in','plan']]
 const value=key=>data.getAll(key).filter(Boolean).join(', ')||'-'
 const label=demo?'Request a demo':'Partner with us'
 if(contactDetails.email){
  const body=rows.map(([l,k])=>`${l}: ${value(k)}`).concat('',String(data.get('message')||'')).join('\n')
  location.href=`mailto:${contactDetails.email}?subject=${encodeURIComponent(`ExamBricks ${demo?'demo request':'partner application'} from ${data.get('institution')}`)}&body=${encodeURIComponent(body)}`
  show(pop({kind:'contact',icon:'check',kicker:label,title:`Thanks, ${first}`,
   body:'<p>Your email app should now open with your details ready. Press send there to reach us.</p>',
   actions:cta('free-tests','Take a free test')}))
  return
 }
 show(pop({kind:'contact',icon:'check',kicker:label,title:`Thanks, ${first}`,
  body:`<p>Online sending is not switched on in this preview yet, so your ${demo?'demo request':'application'} has not been sent. In the meantime you can try a free practice test or take the product tour.</p>`,
  actions:cta('free-tests','Take a free test')+ghost('our-product','Product tour')}))
},true)
