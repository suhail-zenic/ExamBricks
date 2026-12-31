// Solutions pages: an overview and one page for each institution type. The
// copy is in js/content/solutions.js and the drawings in solutions-art.js.

function solutionHero(id){
 const page=solutionPages[id],overview=id==='solutions'
 return sceneHero({id,attr:'data-sol',scene:heroScenes[id]('h'+id),title:page.title,intro:page.intro,
  kicker:overview?kickerDot+'Solutions':`<a href="#solutions">Solutions</a><i aria-hidden="true">/</i>${page.name}`,
  buttons:overview
   ?[['solutions/1','Find Your Solution','↓'],['request-a-demo','Request a Demo']]
   :[['request-a-demo','Request a Demo'],['partner-with-us','Partner with Us']]})
}

function solutionsOverview(){
 const perks=[['spark','AI writing & speaking evaluation'],['paper','Computer-based mock tests'],['bars','Progress by student & batch'],['people','Per-student pricing']]
 return `${sectionIntro('Choose your institution','Find the Right Fit for Your Institution','One AI-powered platform, shaped around four kinds of institution. Pick yours to see the challenges we solve and what changes for your learners.')}
 <div class="sol-grid">${solutionOrder.map((key,j)=>{
  const page=solutionPages[key]
  return `<a class="sol-card" href="#${solutionUrl(key)}" style="--i:${j}">
   <span class="sol-num" aria-hidden="true">0${j+1}</span>${badgeArt(key,'b'+key)}
   <h3>${page.name}</h3><p>${page.card}</p>
   <span class="sol-go">Explore solution <span aria-hidden="true">→</span></span>
  </a>`}).join('')}</div>
 <div class="sol-included"><p>Included in every solution</p><ul class="sol-perks">${perks.map(([icon,label])=>`<li>${iconSvg(icon)}${label}</li>`).join('')}</ul></div>
 <div class="sol-cta-row">${arrowLink('request-a-demo','Find Your Solution – Request a Demo',{cls:'cta sol-demo'})}</div>`
}

function solutionSection(id,i){
 const page=solutionPages[id]
 if(i===0)return solutionHero(id)
 let body=''
 if(id==='solutions')body=solutionsOverview()
 else if(i===1)body=`<div class="sol-block sol-pains-block">
  <div class="sol-art">${spotArt[id].pains('p'+id)}</div>
  <div><p class="sol-eyebrow">Sound familiar?</p><h2>The Challenges You Face</h2>
  <ol class="sol-list sol-pains">${page.challenges.map((text,j)=>`<li><b aria-hidden="true">${twoDigits(j+1)}</b><span>${text}</span></li>`).join('')}</ol></div>
 </div>`
 else if(i===2)body=`<div class="sol-bridge" aria-hidden="true"><i></i><span>${planeMark}With ExamBricks</span><i></i></div>
 <div class="sol-block sol-helps-block">
  <div><p class="sol-eyebrow">What changes</p><h2>How ExamBricks Helps</h2>
  <ul class="sol-list sol-fixes">${page.helps.map(([icon,text])=>`<li><i>${iconSvg(icon)}</i><span>${text}</span></li>`).join('')}</ul></div>
  <div class="sol-art">${spotArt[id].helps('f'+id)}</div>
 </div>`
 else if(i===3)body=`<div class="sol-result">
  <div><p class="sol-eyebrow">The outcome</p><h2>The Result</h2><p>${page.result}</p>
  ${cta('request-a-demo','Book Your Free Demo')}</div>
  <div class="sol-flight">${resultArt('r'+id)}</div>
 </div>`
 else if(i===4)body=`<div class="sol-more-head"><div><p class="sol-eyebrow">Keep exploring</p><h2>Explore Other Solutions</h2></div>
  ${arrowLink('solutions','All solutions',{cls:'sol-all'})}</div>
 <div class="sol-more">${solutionOrder.filter(key=>key!==id).map(key=>`<a href="#${solutionUrl(key)}">${badgeArt(key,'m'+id+key)}
  <span><b>${solutionPages[key].name}</b><small>${solutionPages[key].card}</small></span></a>`).join('')}</div>`
 return screenSection(id,i,'sol-sec',body)
}
