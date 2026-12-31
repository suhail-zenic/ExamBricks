// The Products & Features page. Its copy is in js/content/features.js.
heroes.features={buttons:[['request-a-demo','Request a Demo'],['free-tests','Try a free test']]}

sectionTemplates.features1=t=>{
 const cards=[['target','tests'],['headphones-wide','test/ielts/listening'],['book','test/ielts/reading'],['pencil','test/ielts/writing'],['mic-stand','test/ielts/speaking'],
  ['paper','tests'],['books','home/3'],['checklist','home/3'],['trophy','home/3']]
 return `<h2 class="feature-title"><span>${iconSvg('student','feature-icon')}</span>${t[0]}</h2><div class="grid">${cards.map(([icon,url],j)=>
  `<a class="feature" ${cardHref(url)}><i>${iconSvg(icon,'feature-icon')}</i><h3>${t[1+2*j].replace(' - ',' &ndash; ')}</h3><p>${t[2+2*j]}</p>${isClosedRoute(url)?'':'<b aria-hidden="true">→</b>'}</a>`).join('')}</div>`
}

sectionTemplates.features2=t=>`<div class="teach"><div><b class="tag">${iconSvg('teacher','feature-icon')}${t[0]}</b><h2>${t[1].replace('\n','<br><span>')}</span></h2><p>${t[2]}</p></div>
  <div class="grid">${['paper','bars','checklist'].map((icon,j)=>`<article>${iconSvg(icon,'feature-icon')}<h3>${t[3+2*j]}</h3><p>${t[4+2*j]}</p></article>`).join('')}</div>
  ${illustration('teacher',982,727)}</div>`

sectionTemplates.features3=t=>`<div class="suite"><div><b class="tag">${iconSvg('academy','feature-icon')}${t[0]}</b><h2>${t[1].replace('\n','<br><span>')}</span></h2><p>${t[2]}</p></div>
  <div class="grid">${['dashboard','people','coupon','growth'].map((icon,j)=>`<article>${iconSvg(icon,'feature-icon')}<h3>${t[3+2*j]}</h3><p>${t[4+2*j]}</p></article>`).join('')}</div></div>`

sectionTemplates.features4=t=>`<h2>Why Academies Choose <span>ExamBricks</span></h2><table class="compare">
   <thead><tr><th scope="col">${t[1]}</th><td></td><th scope="col">${t[2]}</th></tr></thead>
   <tbody>${['pencil','mic-stand','paper','growth','rupee'].map((icon,j)=>`<tr><td><span>${t[4+3*j]}</span></td><th scope="row"><i>${iconSvg(icon,'feature-icon')}</i><span>${t[3+3*j]}</span></th><td><span>${t[5+3*j]}</span></td></tr>`).join('')}</tbody>
  </table>`

sectionTemplates.features5=t=>`<div class="platform"><div><h2>${t[0]}</h2><ul>${t.slice(1).map(line=>`<li>${line}</li>`).join('')}</ul>${cta('request-a-demo','Request a Demo')}${cta('partner-with-us','Partner with Us')}</div>${illustration('platform',900,656)}</div>`
