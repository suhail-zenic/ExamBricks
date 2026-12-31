// Building blocks the pages share: heroes, section headings, banners, cards.

const vectorArt=new Set(['instructions','cap','idea'])
function illustration(name,w,h){
 const ext=vectorArt.has(name)?'svg':name==='strengths'?'jpg':'webp'
 const src=name==='office'?'office-hd.webp':name==='free-test'?'report.webp':name+'.'+ext
 return `<div class="illustration" data-art="${name}" style="aspect-ratio:${w}/${h}"><img loading="lazy" alt="" decoding="async" width="${w}" height="${h}" src="assets/${src}"></div>`
}
// Decorative ink follows the width of the highlighted phrase.
function inkAccent(label){
 return `<span class="ink-accent">${label}<svg aria-hidden="true" viewBox="0 0 200 18" preserveAspectRatio="none">
  <path pathLength="1" d="M3 12 Q78 -2 196 6 Q123 6 91 14" fill="none" stroke="#ff913c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
 </svg></span>`
}

// A two-line hero heading. Each word of the first line animates in by itself.
const heroTitle=([first,second])=>`<h1>${first.split(' ').map((word,i)=>`<b style="--word:${i}">${word}</b>`).join(' ')}<br><span>${second}</span></h1>`
const kickerDot='<span class="sol-dot" aria-hidden="true"></span>'
// The hero of every illustrated page. attr marks the page for its styles.
function sceneHero({id,attr,scene,kicker,title,intro,buttons}){
 return `<section id="${id}0" class="hero sol-hero" ${attr}="${id}">
  <figure class="hero-art sol-scene" aria-hidden="true">${scene}</figure>
  <div><p class="sol-kicker">${kicker}</p>${heroTitle(title)}
  <p>${intro}</p>
  ${heroActions(buttons)}</div>
 </section>`
}

const screenSection=(id,i,cls,body)=>`<div class="screen"><section id="${id}${i}"${cls?` class="${cls}"`:''}>${body}</section></div>`
const sectionIntro=(eyebrow,heading,text='')=>`<div class="sol-intro"><p class="sol-eyebrow">${eyebrow}</p><h2>${heading}</h2>${text?`
  <p>${text}</p>`:''}</div>`
const darkBanner=(p,eyebrow,heading,text,actions)=>`<div class="sol-result">
 <div><p class="sol-eyebrow">${eyebrow}</p><h2>${heading}</h2><p>${text}</p><div class="pg-actions">${actions}</div></div>
 <div class="sol-flight">${resultArt(p)}</div>
</div>`
const iconBadge=name=>`<span class="hiw-ico">${iconSvg(name)}</span>`
// Cards that link to other pages: [[icon, title, text, url], ...].
const linkCards=(cards,cls='')=>`<div class="pg-links${cls?' '+cls:''}">${cards.filter(card=>!isClosedRoute(card[3])).map(([icon,title,text,url])=>
 `<a href="#${url}">${iconBadge(icon)}<b>${title}</b><small>${text}</small></a>`).join('')}</div>`
// A bullet list whose bullets are tick icons.
const checkList=points=>`<ul>${points.map(point=>`<li>${iconSvg('check')}${point}</li>`).join('')}</ul>`
