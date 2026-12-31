// Popups opened by an address instead of a button's own code.

function showVideoPopup(){
 show(pop({
  kind:'preview',icon:'play',kicker:'ExamBricks Experience',title:'Coming soon',
  body:`<p>Our video tour of the ExamBricks platform is coming soon. In the meantime, see the platform live with a guided demo${freeTestsOpen?', or try a free test with an instant score':''}.</p>
   <div class="pop-chips">${[['play','Video tour'],['clock','Launching soon'],...(freeTestsOpen?[['check','Free tests ready now']]:[])].map(([icon,label])=>`<small>${iconSvg(icon)}${label}</small>`).join('')}</div>`,
  actions:cta('request-a-demo','Request a Demo')+ghost('free-tests','Try a free test')
 }))
}

// Shown for every free test address while freeTestsOpen is false in js/config.js.
function showFreeTestsClosedPopup(){
 show(pop({
  kind:'module',icon:'clock',kicker:'Free tests',title:'Temporarily closed',
  body:'<p>Our free practice tests are closed for now. Please check back soon.</p>',
  actions:cta('request-a-demo','Request a Demo')
 }))
}

function showExamsPopup(){
 show(pop({
  kind:'exams',icon:'grid',kicker:'Mock tests',title:'Examinations',
  body:`<p>Choose an exam to explore its practice modules.</p><div class="pop-exams">${[
   ['IELTS','International English Language Testing System','ielts'],['PTE','Pearson Test of English','pte'],
   ['DTE','Duolingo English Test','dte'],['OET','Occupational English Test','oet'],['TOEFL','Test of English as a Foreign Language','toefl']
  ].map(([code,name,url],i)=>`<a href="#${url}" style="--i:${i}"><b>${code}</b><small>${name}</small></a>`).join('')}</div>`
 }))
}

// Exams and skills without a page of their own.
function showModulePopup(id){
 const label={pte:'PTE',dte:'DTE',det:'DTE',oet:'OET',toefl:'TOEFL',writing:'Writing',reading:'Reading',speaking:'Speaking'}[id]||'Practice'
 // Point each module at the matching free practice tests.
 const exam={pte:'pte',dte:'dte',det:'dte'}[id],skill=Object.hasOwn(ftSkills,id)?id:''
 show(pop({
  kind:'module',icon:'layers',kicker:label,title:id==='oet'||id==='toefl'?'Coming soon':'Practice modules',
  body:!freeTestsOpen?`<p>${label==='Practice'?'This module is':label+' practice is'} not available online yet. Request a demo to see the platform in action.</p>`
   :id==='oet'||id==='toefl'?`<p>Free ${label} practice tests are coming soon. In the meantime, try the free IELTS, PTE and DTE tests in listening, reading, writing and speaking, each with an instant score.</p>`
   :exam?`<p>Try the free ${label} practice tests now: listening, reading, writing and speaking, each with an instant score.</p>`
   :skill?`<p>Try a free ${label.toLowerCase()} practice test now, in IELTS, PTE or DTE format, with an instant score.</p>`
   :'<p>This module is unavailable in the preview. Free IELTS, PTE and DTE practice tests are ready to try now.</p>',
  actions:!freeTestsOpen?cta('request-a-demo','Request a Demo')
   :exam?cta('free-tests',`Free ${label} tests`).replace('href=',`data-exam="${exam}" href=`)
   :skill?cta('test/ielts/'+skill,`Try IELTS ${label}`)+ghost('free-tests','All free tests')
   :cta('free-tests','See free tests')
 }))
}
