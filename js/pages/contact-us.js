// The Contact Us page. The address, phone and email come from js/config.js.

const contactInterests=['Request a demo','Partner with us','Founding Partner Programme','Pricing','Something else']

// Hero scene: an open envelope with a letter and chat bubbles.
function contactScene(p){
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
}
registerSitePage('contact-us',{
 tab:'Contact Us',kicker:'Contact Us',
 title:['Let’s Build Better Results','for Your Institution'],
 intro:'Book a demo, ask about pricing or join our Founding Partner Programme. Tell us about your institution and how you teach.',
 buttons:[['contact-us/1','Send a message','↓'],['solutions','Explore solutions']],
 scene:contactScene,
 search:[
  ['Send us a message',...contactInterests],
  ['Other ways we can help']
 ],
 bodies:[
  ()=>{
   const cards=[['letter','Email',contactDetails.email,'mailto:'],['phone','Phone',contactDetails.phone,'tel:'],['pin','Address',contactDetails.address,'']]
   return `<div class="ct-grid">
    <form class="ct-form" novalidate>
     <p class="sol-eyebrow">Send us a message</p><h2>Tell Us About Your Institution</h2>
     ${formRow(nameField(),institutionField())}
     ${formRow(emailField(),phoneField())}
     ${formSelect('type','Institution type',institutionTypes)}
     ${formChips('interest','I’m interested in',contactInterests,'checkbox',0)}
     ${formMessage('Message',4,'Exams you teach, batch sizes, goals…')}
     ${formSubmit('Send message')}
    </form>
    <aside class="ct-side">
     <div class="ct-cards">${cards.map(([icon,label,value,scheme])=>`<div class="ct-card">${iconBadge(icon)}<div><b>${label}</b>${
      value?(scheme?`<a href="${scheme}${escapeHtml(value.replace(/\s+/g,scheme==='tel:'?'':' '))}">${escapeHtml(value)}</a>`:`<span>${escapeHtml(value)}</span>`):'<span class="ct-soon">Details coming soon</span>'}</div></div>`).join('')}</div>
     ${nextSteps([
     ['Tell us about your institution','The exams you teach, your batch sizes and your goals.'],
     ['See ExamBricks in action','We walk you through the platform with a demo.'],
     ['Go live','Register, buy credits and enrol your first students.']
    ])}
    </aside>
   </div>`
  },
  ()=>`${sectionIntro('Keep exploring','Other Ways We Can Help')}
   ${linkCards([
    ['layers','Explore solutions','See how ExamBricks fits your type of institution.','solutions'],
    ['question','Read the FAQs','Answers about exams, AI scoring, pricing and credits.','faqs'],
    ['headphones','Take a free test','Free IELTS, PTE and DTE practice tests with an instant score.','free-tests']
  ])}`
 ]
})

enquiryForms.contact={
 kicker:'Contact us',subject:'enquiry',
 rows:[['Name','name'],['Institution','institution'],['Email','email'],['Phone','phone'],['Institution type','type'],['Interested in','interest']],
 opened:'Your email app should now open with your message ready. Press send there to reach us.',
 openedActions:cta('solutions','Explore solutions'),
 unsent:'Online sending is not switched on in this preview yet, so your message has not been sent. In the meantime you can '+(freeTestsOpen?'try a free practice test or ':'')+'explore our solutions.',
 unsentActions:cta('free-tests','Take a free test')+ghost('solutions','Explore solutions')
}
