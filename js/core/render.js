// Turns a page id and section number into markup.

// The hero of a classic page. heroes[page] describes what is special about it.
function hero(page,copy){
 const {badge,art,image=page+'-hd.webp',intro=copy[1],buttons=[],extra}=heroes[page]
 const lines=copy[0].split('\n').map(line=>line.trim())
 // The badge may take the first line, so it is built before the heading.
 const label=badge?badge(lines):''
 return `<section id="${page}0" class="hero">
  <figure class="hero-art" aria-hidden="true">${art?art():''}
   <img fetchpriority="high" src="assets/${image}" alt="">
  </figure>
  <div>${label}${heroTitle(lines)}
  <p>${intro}</p>${heroActions(buttons)}</div>
  ${extra?extra():''}</section>`
}
function classicSection(page,i,copy){
 return i===0?hero(page,copy):screenSection(page,i,'',sectionTemplates[page+i](copy))
}
function sitePageSection(id,i){
 const page=sitePages[id]
 if(i)return screenSection(id,i,'sol-sec pg-sec',page.bodies[i-1]())
 return sceneHero({id,attr:'data-page',scene:page.scene('h'+id.replace(/-/g,'')),kicker:kickerDot+page.kicker,title:page.title,intro:page.intro,buttons:page.buttons})
}
function section(page,i,copy){
 if(Object.hasOwn(solutionPages,page))return solutionSection(page,i)
 if(Object.hasOwn(sitePages,page))return sitePageSection(page,i)
 return classicSection(page,i,copy)
}
const renderPage=id=>sections[id].map((copy,i)=>section(id,i,copy)).join('')
