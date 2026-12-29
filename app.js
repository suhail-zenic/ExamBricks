const $ = selector => document.querySelector(selector)
const links = {
 Home:'home','About Us':'about','Products and Features':'features',Solutions:'solutions',
 'How It Works':'how-it-works','Contact Us':'contact-us',FAQs:'faqs'
}
const products={'IELTS Preparation':'ielts','PTE Preparation':'pte','Practice Materials':'home/6','Mock Tests':'tests','Free Tests':'free-tests'}
const anchors = obj => Object.entries(obj).map(([label,url])=>`<a href="#${url}">${label}</a>`).join('')
$('nav').innerHTML=anchors(links)
$('footer').innerHTML=`<div><a href="#home"><img loading="lazy" decoding="async" src="assets/logo.webp" alt="ExamBricks"></a>Empowering institutions.<br>Transforming learning.</div>
<div><b>Quick Links</b>${anchors(links).replace('Products and Features','Products &amp; Features')}</div>
<div><b>Products</b>${anchors(products)}</div><div><b>Contact Us</b>Email :<br>Phone :<br>Address :</div>
<canvas id="footer-curve" aria-hidden="true"></canvas>`
const nav=$('nav'), menu=$('#menu')
const drawer=$('#mobile-drawer')
const navSlot=document.createComment('Main navigation')
nav.before(navSlot)
const menuIcons=[
 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 'M12 8v.1M12 12v5M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 'M9 7l8 5-8 5zM22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 'M2 5h20v14H2zM2 6l10 8L22 6',
 'M9 9a3 3 0 1 1 5 2.2c-1.5 1-2 1.3-2 2.8M12 17v.1M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0'
]
nav.querySelectorAll('a').forEach((link,i)=>{
 link.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="${menuIcons[i]}"/></svg>`)
})
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 if(open){
  drawer.querySelector('.drawer-content').prepend(nav)
  drawer.showModal()
  drawer.scrollTop=0
 }else if(drawer.open){
  drawer.close()
  navSlot.after(nav)
 }
}
menu.onclick=e=>{
 drawer.classList.toggle('pointer-open',e.detail>0 || !!e.pointerType)
 toggleMenu(true)
}
drawer.addEventListener('keydown',()=>drawer.classList.remove('pointer-open'))
function dismissDrawer(){
 const close=()=>{
  if(!drawer.open)return
  toggleMenu(false)
  menu.focus({preventScroll:true})
 }
 if(reduceMotion.matches)return close()
 drawer.animate([{translate:'0 0'},{translate:'100% 0'}],{duration:190,easing:'ease-in'}).onfinish=close
}
drawer.querySelector('button').onclick=dismissDrawer
drawer.oncancel=e=>{e.preventDefault();dismissDrawer()}
drawer.onclick=e=>{
 if(e.target===drawer && e.clientX<drawer.getBoundingClientRect().left)dismissDrawer()
}
const modal=$('dialog')
function show(content){
 // A new popup replaces one that is still animating away.
 modal.getAnimations?.({subtree:true}).forEach(a=>a.cancel())
 modal.classList.remove('closing')
 $('dialog div').innerHTML=content
 const title=$('dialog h2')
 title.id='dialog-title'
 title.tabIndex=-1
 modal.showModal()
 // Start on the search box, or else on the heading rather than the close
 // button, whose auto-focus ring would otherwise appear on every open.
 ;($('dialog input')||title).focus()
}
// Shared popup layout: a branded header (stacked-brick icon, label, title),
// a body and optional pill buttons.
const popIcons={
 lock:'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2',
 grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
 play:'M10 8.5v7l6-3.5zM12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H3zM17 13h4v8h-4z',
 clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
 check:'M5 12.5l4.5 4.5L19 7.5'
}
const popIcon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${popIcons[name]}"/></svg>`
function pop({kind,icon,kicker,title,body,actions=''}){
 return `<section class="pop" data-pop="${kind}">
  <div class="pop-head">
   <span class="pop-badge" aria-hidden="true"><i></i><i></i>${popIcon(icon)}</span>
   <p class="pop-kicker">${kicker}</p><h2>${title}</h2>
  </div>
  <div class="pop-body">${body}</div>
  ${actions?`<div class="pop-actions">${actions}</div>`:''}
 </section>`
}
const ghost=(url,label)=>cta(url,label).replace('class="cta"','class="cta pop-ghost"')
// Animate the popup away for the close button, backdrop clicks and Escape.
function dismissModal(){
 if(!modal.open || modal.classList.contains('closing'))return
 if(reduceMotion.matches || !modal.animate)return modal.close()
 modal.classList.add('closing')
 const opts={duration:200,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}
 const sheet=modal.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px) scale(.96)'}],opts)
 const shade=modal.animate([{opacity:1},{opacity:0}],{...opts,pseudoElement:'::backdrop'})
 sheet.onfinish=()=>{modal.close();sheet.cancel();shade.cancel()}
}
modal.addEventListener('close',()=>modal.classList.remove('closing'))
$('#close').onclick=dismissModal
modal.oncancel=e=>{e.preventDefault();dismissModal()}
$('#login').onclick=()=>show(pop({
 kind:'login',icon:'lock',kicker:'Students &amp; academies',title:'Log In',
 body:'<p>Account access is unavailable in this frontend preview. You can still try a free practice test, or ask us for a walkthrough of the platform.</p>',
 actions:cta('free-tests','Take a free test')+ghost('request-a-demo','Request a demo')
}))
modal.addEventListener('click',e=>{
 if(e.target!==modal)return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dismissModal()
})
const topics=[
 ...Object.entries({...links,...products}),
 ['Our Story','about/1'],['Our Vision and Mission','about/2'],['Our Impact','about/3'],
 ['Founding Partner Programme','about/7'],['Test Instructions','tests/3'],
 ['IELTS Listening and Reading Modules','ielts/2'],['IELTS Writing and Speaking Modules','ielts/3'],['Study Planner and Test Generator','home/3'],
 ['Supported Examinations','home/4'],['Product Features','home/7'],
 ['Tools for Students','features/1'],['Tools for Teachers','features/2'],['Academy Management Suite','features/3'],
 ['Why Academies Choose ExamBricks','features/4'],['Platform Details','features/5'],
 ...solutionOrder.map(id=>['Solutions for '+solutionPages[id].name,solutionUrl(id)]),
 ...Object.keys(ftTests).map(key=>[`${ftExams[key.split('/')[0]].code} ${ftSkills[key.split('/')[1]].label} Free Test`,'test/'+key])
]
$('#search').onclick=()=>{
 show(`<section class="site-search">
  <h2>Search <span>ExamBricks</span></h2>
  <label>
   <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
   <input type="search" aria-label="Search pages and topics" placeholder="Search pages and topics" autocomplete="off">
  </label>
  <p role="status"></p>
  <article aria-label="Search results"></article>
 </section>`)
 const input=$('dialog input'), results=$('dialog article')
 const status=$('.site-search [role="status"]')
 input.oninput=()=>{
  const terms=input.value.trim().toLowerCase().split(/\s+/)
  const matches=topics.filter(([key,url])=>{
   const [id,index]=resolveRoute(url).split('/')
   const page=sections[id]
   // A whole Solutions page is searched by all of its copy.
   const whole=Object.hasOwn(solutionPages,id)||Object.hasOwn(sitePages,id)
   const lines=index!==undefined?page?.[index]?.[1]||[]:whole?page.flatMap(s=>s[1]):[]
   const content=[key,id,...lines.map(l=>l[2])].join(' ').toLowerCase()
   return terms.every(term=>content.includes(term))
  })
  matches.sort(([a],[b])=>Number(b.toLowerCase().includes(terms[0]))-Number(a.toLowerCase().includes(terms[0])))
  status.textContent=input.value.trim() ? `${matches.length} result${matches.length===1?'':'s'}` : 'Browse pages and topics'
  results.innerHTML=anchors(Object.fromEntries(matches))||'<p>No matches. Try “IELTS” or “mock tests”.</p>'
  results.scrollTop=0
 }
 input.onkeydown=e=>{
  if(e.key==='Enter')results.querySelector('a')?.click()
  if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('a')?.focus()}
 }
 results.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  if(e.key==='ArrowUp')(e.target.previousElementSibling||input).focus()
  else e.target.nextElementSibling?.focus()
 }
 input.oninput()
}
const actions={
 home:[['tests','Get Started'],['free-tests','Take a free test']],
 ielts:[['ielts/2','Get Started'],['free-tests','Take a free IELTS test']],
 features:[['request-a-demo','Request a Demo'],['free-tests','Try a free test']]
}
// Line icons for the Products & Features page, drawn in the card's own colour.
const featureIcons={
 student:'M7 7.5 12 5l5 2.5-5 2.5zM17 7.5V11M8.5 9.2V11a3.5 3.5 0 0 0 7 0V9.2M5 21a7 7 0 0 1 14 0',
 target:'M20 12a8 8 0 1 1-8-8M16 12a4 4 0 1 1-4-4M12 12l7-7M16 5h3v3',
 headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H3zM17 13h4v8h-4z',
 book:'M12 6.5C9.5 4.8 6 4.4 3 5v14c3-.6 6.5-.2 9 1.5 2.5-1.7 6-2.1 9-1.5V5c-3-.6-6.5-.2-9 1.5zM12 6.5v14',
 pencil:'M4 20l1.2-4.8L16 4.4 19.6 8 8.8 18.8zM13.8 6.6l3.6 3.6',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6',
 paper:'M6 3h8.5L19 7.5V21H6zM14 3v5h5M9 13h7M9 17h5',
 books:'M3 4h4v16H3zM9 4h4v16H9zM15 5.5l3.4-1 3.6 14.6-3.4 1z',
 checklist:'M5 3h14v18H5zM8 8.5l1.5 1.5L12.5 7M8 15l1.5 1.5 3-3M14.5 8.5H17M14.5 15H17',
 trophy:'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3.5 3.5 0 0 0 3.8 3.6M16 6h3.5a3.5 3.5 0 0 1-3.8 3.6M12 13v4M8 21h8M10 17h4z',
 teacher:'M3 4h18v12H3zM8 20h8M12 16v4M7.5 9.5l2.5 2.5 5-5',
 bars:'M5 20v-6M12 20V5M19 20v-9M3 20h18',
 academy:'M3 9 12 4l9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18',
 dashboard:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
 people:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 13.5a6.5 6.5 0 0 1 3.5 6.5',
 coupon:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14.5 7v2M14.5 11v2M14.5 15v2',
 growth:'M3 21h18M6 17v-3M11 17v-6M16 17v-4M4 11l6-5 4 3 6-5M16.5 4H20v3.5',
 rupee:'M7 4h10M7 8.5h10M7 4h3a4.5 4.5 0 0 1 0 9H7l8 7'
}
const featureIcon=name=>`<svg class="feature-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${featureIcons[name]}"/></svg>`
const vectorArt=new Set(['instructions','cap','idea'])
function illustration(name,w,h){
 const ext=vectorArt.has(name)?'svg':name==='strengths'?'jpg':'webp'
 const src=name==='office'?'office-hd.webp':name==='free-test'?'report.webp':name+'.'+ext
 return `<div class="illustration" data-art="${name}" style="aspect-ratio:${w}/${h}"><img loading="lazy" alt="" decoding="async" width="${w}" height="${h}" src="assets/${src}"></div>`
}
// The home hero's sun and paper-plane scene. It is inline rather than a CSS
// background image: browsers cache an SVG image together with its animation
// clock, so a background image only animated on the very first visit.
const FLIGHT_ROUTE='M608 146C684 159 774 55 714 55C664 55 718 180 836 76'
const flightArt=`<svg class="flight" viewBox="0 0 1440 600" preserveAspectRatio="none">
 <defs>
  <linearGradient id="fl-sun" x2=".8" y2="1"><stop stop-color="#ffac46"/><stop offset=".55" stop-color="#ff6316"/><stop offset="1" stop-color="#f04107"/></linearGradient>
  <pattern id="fl-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#ec702b" opacity=".42"/></pattern>
  <path id="fl-spark" d="M0-18Q2-2 15 0Q2 2 0 18Q-2 2-15 0Q-2-2 0-18"/>
  <mask id="fl-trail" maskUnits="userSpaceOnUse" x="580" y="20" width="300" height="180">
   <path class="flight-trace" pathLength="1" d="${FLIGHT_ROUTE}" fill="none" stroke="white" stroke-width="10" stroke-dasharray="1 1"/>
  </mask>
 </defs>
 <circle class="flight-halo" cx="1040" cy="412" r="325" fill="#ffe3cb"/>
 <circle cx="1040" cy="412" r="291" fill="url(#fl-sun)"/>
 <circle cx="1040" cy="412" r="342" fill="none" stroke="#ff9c5f" stroke-width="1.4"/>
 <g class="flight-orbit" fill="#f55d13">
  <path d="M698 412a342 342 0 0 1 62-196M1302 192a342 342 0 0 1 80 220" fill="none" stroke="#ff883c" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(760 216) rotate(-55)"><rect x="-20" y="-7" width="28" height="14" rx="4"/><rect x="12" y="-7" width="14" height="14" rx="4" fill="#ffb33c"/></g>
  <circle cx="1302" cy="192" r="9" stroke="white" stroke-width="4"/>
 </g>
 <g class="flight-orbit inner" fill="white">
  <path d="M738 412a302 302 0 0 1 302-302" fill="none" stroke="white" stroke-width="3" stroke-dasharray="4 12"/>
  <rect x="751" y="293" width="24" height="12" rx="3" transform="rotate(-68 763 299)"/>
  <circle cx="1342" cy="412" r="7"/>
 </g>
 <path fill="url(#fl-dots)" d="M677 408h116v130H677zM1282 126h112v114h-112z"/>
 <path class="flight-route" mask="url(#fl-trail)" d="${FLIGHT_ROUTE}" fill="none" stroke="#ae491d" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 8"/>
 <circle class="flight-burst" cx="836" cy="76" r="30" fill="none" stroke="#ff7a2a" stroke-width="2.5" opacity="0"/>
 <g class="flight-plane"><g class="flight-idle"><g transform="translate(1 -42) rotate(6)">
  <path fill="#ff6517" d="M0 27 78 0 52 62 29 41Z"/>
  <path fill="#983415" d="M29 41 78 0 36 47 30 60Z"/>
  <path fill="#ffbd78" d="M0 27 78 0 29 41Z"/>
 </g></g></g>
 <g class="flight-glints"><use href="#fl-spark" x="1212" y="66" fill="#ff6719"/><use href="#fl-spark" transform="translate(1240 43) scale(.54)" fill="#ffad46"/></g>
 <use href="#fl-spark" x="790" y="326" fill="white"/>
</svg>`
// Flies the plane along the exact route the trail draws: it loops the loop,
// rolls as it turns, grows as it comes closer and lands with a soft pulse.
function launchPlane(){
 const art=$('#home0 .flight')
 if(!art||art.dataset.flown||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 art.dataset.flown=1
 const route=art.querySelector('.flight-route'),plane=art.querySelector('.flight-plane')
 const total=route.getTotalLength(),steps=96
 const at=l=>route.getPointAtLength(Math.min(total,Math.max(0,l)))
 // Heading in degrees, unwrapped so the loop turns smoothly through 360°.
 const samples=[];let heading=0
 for(let i=0;i<=steps;i++){
  const l=total*i/steps,a=at(l-1.5),b=at(l+1.5),p=at(l)
  let angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
  if(i){angle=heading+((angle-heading+540)%360-180)}
  heading=angle
  samples.push({x:p.x,y:p.y,angle})
 }
 const rest=samples[steps].angle
 // Turn rate drives the roll: the wings narrow while the plane banks.
 const turn=samples.map((s,i)=>Math.abs((samples[Math.min(steps,i+1)].angle-samples[Math.max(0,i-1)].angle)/2))
 const frames=samples.map((s,i)=>{
  const t=i/steps
  const avg=(turn[Math.max(0,i-2)]+turn[Math.max(0,i-1)]+turn[i]+turn[Math.min(steps,i+1)]+turn[Math.min(steps,i+2)])/5
  const roll=1-Math.min(.5,avg*.045)
  const size=.4+.6*(1-Math.pow(1-t,1.6))
  return {offset:t,opacity:Math.min(1,t*9),
   transform:`translate(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px) rotate(${(s.angle-rest).toFixed(2)}deg) scale(${size.toFixed(3)},${(size*roll).toFixed(3)})`}
 })
 const timing={duration:2300,delay:260,easing:'cubic-bezier(.42,0,.2,1)',fill:'backwards'}
 plane.animate(frames,timing)
 art.querySelector('.flight-trace').animate([{strokeDashoffset:'1'},{strokeDashoffset:'0'}],timing)
 art.querySelector('.flight-burst').animate([
  {opacity:.9,transform:'scale(.3)'},{opacity:0,transform:'scale(1.9)'}
 ],{duration:900,delay:timing.delay+timing.duration-120,easing:'cubic-bezier(.2,.8,.2,1)'})
}
const cta=(url,label)=>`<a class="cta" href="#${url}">${label} <span aria-hidden="true">→</span></a>`
function hero(page,copy){
 const lines=copy[0].split('\n').map(line=>line.trim())
 let badge=''
 if(page==='home')badge='<div class="exam-label">AI-powered exam prep</div>'
 if(page==='about')badge='<span class="badge">&#9728; '+lines.shift()+'</span>'
 if(page==='ielts')badge='<a class="badge" href="#tests">'+lines.shift()+'</a>'
 const opening=lines[0].split(' ').map((word,i)=>
  `<b style="--word:${i}">${word}</b>`).join(' ')
 const buttons=(actions[page]||[]).map(([url,label])=>
  `<a href="#${url}">${label} <span aria-hidden="true">&rarr;</span></a>`).join('')
 return `<section id="${page}0" class="hero">
  <figure class="hero-art" aria-hidden="true">${page==='home'?flightArt:''}
   <img fetchpriority="high" src="assets/${page==='home'?'student.webp':page+'-hd.webp'}" alt="">
  </figure>
  <div>${badge}<h1>${opening}<br><span>${lines[1]}</span></h1>
  <p>${page==='home'?'Give your academy one place for IELTS, PTE, OET and Duolingo practice. Students can take mock tests, get instant feedback and track their progress.':copy[1]}</p><div class="actions">${buttons}</div></div>
  ${page==='home'?`<button type="button" class="explore">Scroll to explore</button>
  <a class="listen-demo" href="#test/ielts/listening" data-exam="ielts" aria-label="Take the free IELTS Listening test">
   <span class="ld-play" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#ff5814"/><path d="M16 12v16l12-8z" fill="white"/></svg></span>
   <div class="ld-text">
    <span class="ld-kicker"><i class="ld-dot" aria-hidden="true"></i>Free listening test</span>
    <span class="ld-swap"><b class="ld-title">IELTS Listening</b><small class="ld-meta">${ftMinutes(ftTests['ielts/listening'])} min · Instant band score</small></span>
    <div class="sound-bars" aria-hidden="true">${[4,8,6,12,16,9,5,12,20,14,7,4,8,13,7,5,9,16,12,6,9,5,12,8,4,6].map(h=>'<i style="height:'+h*5+'%"></i>').join('')}</div>
   </div>
   <span class="ld-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
  </a>`:''}</section>`
}
// Decorative ink follows the width of the highlighted phrase.
function inkAccent(label){
 return `<span class="ink-accent">${label}<svg aria-hidden="true" viewBox="0 0 200 18" preserveAspectRatio="none">
  <path pathLength="1" d="M3 12 Q78 -2 196 6 Q123 6 91 14" fill="none" stroke="#ff913c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
 </svg></span>`
}
function section(page,i,[h,lines]){
 if(Object.hasOwn(solutionPages,page))return solutionSection(page,i)
 if(Object.hasOwn(sitePages,page))return sitePageSection(page,i)
 const key=page+i,t=lines.map(l=>l[2]),each=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 if(i===0)return hero(page,t)
 let body
 switch(key){
 case 'tests1':
 body=`<h2>Available Mock Tests</h2>${t[1]}<a class="more" href="#more">View More →</a><div class="grid">${['IELTS','PTE','DTE'].map((name,j)=>`<a class="test" href="#${name.toLowerCase()}"><img loading="lazy" decoding="async" src="assets/test${j}.svg" alt=""><div><strong>${name}</strong><b>Mock Test</b>☷&nbsp;${j?3:4}&nbsp;Modules　◷&nbsp;2hr&nbsp;30&nbsp;min</div><span>View Details →</span></a>`).join('')}</div>`
 break
 case 'ielts2':case 'ielts3':
 body=each(2,j=>`<a class="module" href="#${t[2*j].toLowerCase()}"><img loading="lazy" decoding="async" src="assets/module${(i-2)*2+j}.${i===3&&j===1?'webp':'svg'}" alt=""><div><h2>${t[2*j]}</h2>${t[2*j+1]}</div></a>`)
 break
 case 'ielts5':
 body='<h2>'+t[0]+'</h2>'+each(4,j=>`<details><summary>${t[1+2*j]}</summary>${t[2+2*j]}</details>`)
 break
 case 'home3':
 body=`<h2>${t[0]}</h2>${t[1]}<div class="grid">${[5,7,12].map((k,j)=>`<article><img loading="lazy" decoding="async" src="assets/tool${j}.webp" alt=""><h3>${t[k]}</h3>${t[k+1]}<ul>${t.slice(j?k+2:2,j?k+5:5).map(s=>'<li>'+s.replace('mintues','minutes')+'</li>').join('')}</ul></article>`).join('')}</div>`
 break
 case 'home4':
 // Exams with free practice tests open the free tests hub on that exam; the others explain what is coming.
 body=`<h2>${t[0]}</h2>${t[1]}<div class="grid">${each(5,j=>{const exam={ielts:'ielts',pte:'pte',det:'dte',dte:'dte'}[t[2+j*2].toLowerCase()];return `<a href="#${exam?'free-tests':t[2+j*2].toLowerCase()}"${exam?` data-exam="${exam}"`:''}><svg class="tile-edge" aria-hidden="true" width="100%" height="100%"><rect x="0" y="0" width="100%" height="100%" rx="10" pathLength="1"/></svg><h3>${t[2+j*2]}</h3>${t[3+j*2]}</a>`})}</div>`
 break
 case 'home7':
 body=`<h2>${t[0]}</h2>${t[1]}<div class="grid">${each(6,j=>`<div><img loading="lazy" decoding="async" src="assets/feature${j}.webp" alt=""><div><b>${t[2+j].replace('\n','</b><br>')}</div></div>`)}</div>`
 break
 case 'home9':
 body=`<h2>${t[1]}</h2>${t[0]}<div class="step-flight" aria-hidden="true"><i><svg viewBox="0 0 40 32"><path fill="#ff6114" d="M0 5 40 0 22 32 14 18Z"/><path fill="#a83509" d="M14 18 40 0 18 23 11 28Z"/><path fill="#ffb55e" d="M0 5 40 0 14 18Z"/></svg></i></div><div class="grid">${each(5,j=>`<div><img loading="lazy" decoding="async" src="assets/step${j}.webp" alt="">${t[j+2]}</div>`)}</div>`
 break
 case 'about5':
 body=`<h3>${t[0]}</h3><div class="grid">${each(5,j=>`<article><img loading="lazy" decoding="async" src="assets/value${j}.webp" alt=""><b>${t[1+2*j]}</b><p>${t[2+2*j]}</p></article>`)}</div>`
 break
 case 'home1':
 body=`<a class="preview" href="#preview" aria-label="Discover the ExamBricks experience"><h2>${t[0]}</h2><img decoding="async" loading="lazy" width="2720" height="1530" src="assets/preview.webp" alt=""><i class="shutters" aria-hidden="true"></i></a>`
 break
 case 'home2':
 body=`<div class="pair">${illustration('product',1666,944)}<div><h2>${inkAccent('Our Product')}</h2><h3>A complete exam preparation solution</h3><p>${t[2]}</p>${cta('our-product','Learn More')}</div></div>`
 break
 case 'home5':
 body=`<div class="pair"><div><h2>Everything Your Institution<br>Needs in One Place</h2><p>${t.slice(1,4).join(' ')}</p><ul>${each(3,j=>`<li>${illustration('service'+j,52,51)}${t[j+4]}</li>`)}</ul></div>${illustration('dashboard',4096,3072)}</div>`
 break
 case 'home6':
 body=`<div class="pair">${illustration('practice',705,507)}<div><h2>Experience Real<br>Exam-Style Practice</h2><p>${t[1]}</p><div class="skills">${['Listening','Writing','Reading','Speaking'].map((name,j)=>`<a href="#test/ielts/${name.toLowerCase()}">${illustration('skill'+j,31,30)}${name}</a>`).join('')}</div></div></div>`
 break
 case 'home8':
 body=`<div class="pair"><div><h2>Experience<br>${inkAccent('ExamBricks')} for free.</h2><p>${t[1]}</p>${cta('tests','Get your free test')}</div>${illustration('free-test',559,420)}</div>`
 break
 case 'home10':
 body=`<div class="banner"><div><h2>${t[0]}</h2><p>${t[1]}</p></div><div class="partner-actions">${cta('partner-with-us','Partner with Us')}${cta('request-a-demo','Request a Demo')}</div>${illustration('cap',223,160)}<div class="celebration" aria-hidden="true">${each(12,j=>`<i style="--angle:${j*30}deg;--distance:${[54,74,62,85][j%4]}px;--wait:${(j%3)*55}ms"></i>`)}</div></div>`
 break
 case 'about1':
 body=`<div class="pair">${illustration('office',690,437)}<div><b class="tag">Our Story</b><h2>${t[1]}<br>${t[2]}</h2><p>${t[3]}</p><p>${t[4]}.</p>${cta('about/3','Our Journey')}</div></div>`
 break
 case 'about2':
 body=`<div class="pair">${each(2,j=>`<article>${illustration('goal'+j,98,100)}<div><h2>${t[j*2]}</h2><p>${t[j*2+1]}</p></div></article>`)}</div>`
 break
 case 'about3':
 body=`<div class="impact"><div><h2>Our Impact<br>in Numbers</h2><p>Trusted · Proven · Growing</p></div>${['Institutions','Learners','Satisfaction Rate'].map((label,j)=>`<div>${illustration('impact'+j,64,50)}<strong>${t[j+2].split('\n')[0].trim()}</strong>${label}</div>`).join('')}</div>`
 break
 case 'about4':
 body=`<div class="pair"><div><h2>${t[0]}</h2><p>${t[1]}</p></div>${illustration('bricks',560,320)}</div>`
 break
 case 'about6':
 body=`<div class="pair">${illustration('map',595,317)}<div><h2>${t[0]}</h2><p>${t[1].replace(/-\s+/g,'-')}</p></div></div>`
 break
 case 'about7':
 body=`<div class="pair"><div><h2>${t[0]}</h2><p>${t[1]}</p>${cta('partner-with-us/3','Become a Founding Partner')}${cta('request-a-demo','Request a Demo')}</div>${illustration('partners',610,300)}</div>`
 break
 case 'tests2':
 body=`<div class="pair"><div class="chart">${illustration('strengths',340,273)}<h2>${t[0]}</h2><p>With Detailed<br>Performance Insights</p></div><div><h2>Why Choose<br><span>ExamBricks</span> Mock Test</h2><p>${t[3]}</p></div></div>`
 break
 case 'tests3':
 body=`<div class="instructions">${illustration('instructions',337,263)}<div><h2>Test Instructions</h2><ol>${[1,2,3,10,11,12].map(j=>`<li>${t[j]}</li>`).join('')}</ol></div>${cta('ielts','Start Test')}</div>`
 break
 case 'ielts1':
 body=`<div class="status">${illustration('academic',60,60)}<b>IELTS Academic</b><b>4 Modules</b><b>✓ Available</b></div>`
 break
 case 'ielts4':
 body=`<div class="pair"><div><h2>How ExamBricks Helps<br>Your IELTS Students</h2><ul>${t.slice(1).map(line=>`<li>${line}</li>`).join('')}</ul></div>
 <svg class="practice-quote" viewBox="0 0 454 285" role="img" aria-label="Practice today, perform better tomorrow.">
  <defs>
   <linearGradient id="peach" x2="1" y2=".35">
    <stop stop-color="#ffdab3"/><stop offset="1" stop-color="#fff1e4"/>
   </linearGradient>
   <linearGradient id="accent" x2="0" y2="1">
    <stop stop-color="#ffdb9f"/><stop offset="1" stop-color="#ff9d53"/>
   </linearGradient>
  </defs>
  <path fill="url(#peach)" d="M0 285V248C0 104 108 0 242 0H454V285Z"/>
  <path fill="url(#accent)" d="M388 285C420 246 422 200 454 155V285Z"/>
  <g fill="#fa9239">
   <path id="quote-mark" d="M116 55Q104 64 106 84C107 96 120 94 119 82Q119 73 112 74Q112 67 118 58Z"/>
   <use href="#quote-mark" x="18"/>
   <path d="M180 239Q275 196 360 209Q368 210 368 215Q282 206 180 239Z"/>
  </g>
  <g text-anchor="middle" transform="translate(250 143) rotate(-3) skewX(-8)">
   <text y="-14" textLength="162" lengthAdjust="spacingAndGlyphs">Practice today,</text>
   <text y="34" textLength="278" lengthAdjust="spacingAndGlyphs">perform better tomorrow.</text>
  </g>
 </svg></div>`
 break
 case 'ielts6':
 body=`<div class="banner">${illustration('idea',175,140)}<div><h2>${t[0]}</h2><p>${t[1]}</p></div>${cta('free-tests','Take a free IELTS test')}</div>`
 break
 case 'features1':{
  const cards=[['target','tests'],['headphones','test/ielts/listening'],['book','test/ielts/reading'],['pencil','test/ielts/writing'],['mic','test/ielts/speaking'],
   ['paper','tests'],['books','home/3'],['checklist','home/3'],['trophy','home/3']]
  body=`<h2 class="feature-title"><span>${featureIcon('student')}</span>${t[0]}</h2><div class="grid">${cards.map(([icon,url],j)=>
   `<a class="feature" href="#${url}"><i>${featureIcon(icon)}</i><h3>${t[1+2*j].replace(' - ',' &ndash; ')}</h3><p>${t[2+2*j]}</p><b aria-hidden="true">→</b></a>`).join('')}</div>`
  break
 }
 case 'features2':
  body=`<div class="teach"><div><b class="tag">${featureIcon('teacher')}${t[0]}</b><h2>${t[1].replace('\n','<br><span>')}</span></h2><p>${t[2]}</p></div>
  <div class="grid">${['paper','bars','checklist'].map((icon,j)=>`<article>${featureIcon(icon)}<h3>${t[3+2*j]}</h3><p>${t[4+2*j]}</p></article>`).join('')}</div>
  ${illustration('teacher',982,727)}</div>`
  break
 case 'features3':
  body=`<div class="suite"><div><b class="tag">${featureIcon('academy')}${t[0]}</b><h2>${t[1].replace('\n','<br><span>')}</span></h2><p>${t[2]}</p></div>
  <div class="grid">${['dashboard','people','coupon','growth'].map((icon,j)=>`<article>${featureIcon(icon)}<h3>${t[3+2*j]}</h3><p>${t[4+2*j]}</p></article>`).join('')}</div></div>`
  break
 case 'features4':
  body=`<h2>Why Academies Choose <span>ExamBricks</span></h2><table class="compare">
   <thead><tr><th scope="col">${t[1]}</th><td></td><th scope="col">${t[2]}</th></tr></thead>
   <tbody>${['pencil','mic','paper','growth','rupee'].map((icon,j)=>`<tr><td><span>${t[4+3*j]}</span></td><th scope="row"><i>${featureIcon(icon)}</i><span>${t[3+3*j]}</span></th><td><span>${t[5+3*j]}</span></td></tr>`).join('')}</tbody>
  </table>`
  break
 case 'features5':
  body=`<div class="platform"><div><h2>${t[0]}</h2><ul>${t.slice(1).map(line=>`<li>${line}</li>`).join('')}</ul>${cta('request-a-demo','Request a Demo')}${cta('partner-with-us','Partner with Us')}</div>${illustration('platform',900,656)}</div>`
  break
 }
 return `<div class="screen"><section id="${key}">${body}</section></div>`
}
const quiz=[
 {question:'What is the main topic of conversation?',options:['A new restaurant in town','A travel plan','A weekend event','A food festival'],correct:0},
 {question:'When will the speakers meet?',options:['Friday morning','Saturday evening','Sunday afternoon','Monday evening'],correct:1},
 {question:'Where will they meet?',options:['At the station','In the park','Outside the restaurant','At the library'],correct:2}
]
const transcript='Have you heard about the new restaurant in town? It just opened on King Street. Oh, I walked past it yesterday. The menu looked really good. Shall we try it on Saturday evening? That sounds great. Let\'s meet outside the restaurant at seven.'
let stop=()=>{}
function practice(){
 const main=$('main')
 main.innerHTML=`<div class="practice"><h1>IELTS Listening Practice Test</h1>
 <div class="audio"><div><b><svg viewBox="0 0 24 24"><path d="M2 15V12a10 10 0 0 1 20 0v3M3 12h3v8H3zM18 12h3v8h-3z"/></svg> Listening</b><button id="play" aria-label="Play demo recording"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-icon" d="M6 4.6Q6 3 7.5 3.8L21 11.2Q22.4 12 21 12.8L7.5 20.2Q6 21 6 19.4Z"/><path class="pause-icon" d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg></button><audio src="assets/listening.wav" preload="auto"></audio><label class="recording-track"><input id="seek" type="range" aria-label="Recording position" value="0" min="0" max="100" step="0.1"></label><label class="volume-control">
  <svg aria-hidden="true" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
   <path d="M2 9H6L12 4V20L6 15H2Z" style="fill:currentColor"/>
   <path class="near-wave" d="M15.5 8.5a5 5 0 0 1 0 7"/>
   <path class="far-wave" d="M18.5 5.5a9 9 0 0 1 0 13"/>
   <path class="silent" d="m16 10 5 5m0-5-5 5"/>
  </svg>
  <input id="volume" aria-label="Volume" type="range" min="0" max="100" value="60">
  <output aria-hidden="true">60%</output>
 </label></div><time><bdi><svg aria-hidden="true" viewBox="0 0 32 32" style="width:1.32em;height:1.32em;vertical-align:-.29em;margin-right:.32em" stroke-linecap="round" stroke-linejoin="round"> <circle cx="16" cy="17.5" r="12" style="fill:#fffaf3;stroke:#ffa259;stroke-width:2.5"/> <path d="M13 2h6M16 2v3M25 8l2-2" style="stroke:#a33805;stroke-width:2.5"/> <path d="M16 5.5a12 12 0 1 1-11.59 8.9" style="stroke:#f65a0b;stroke-width:3"/> <path d="M16 10v7.5l5 3" style="stroke:#682d13;stroke-width:2.6"/> <circle cx="16" cy="17.5" r="2" style="fill:#ff6816;stroke:none"/> </svg><bdi id="remaining">00:45:00</bdi></bdi></time></div>
 <form></form></div>`
 let current=0,answers=[],timer,remaining=2700
 const play=$('#play'),form=$('form'),audio=$('audio'),seek=$('#seek'),volume=$('#volume')
 // Phones often ignore audio.volume: iOS accepts and reports the new value
 // but keeps playing at full volume. So the recording plays through a Web
 // Audio gain node that the slider controls. A page opened from disk cannot
 // route its audio this way (it would go silent), so it keeps audio.volume.
 let sound,gain
 function connectGain(){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context||location.protocol==='file:')return
  if(!sound){
   // Keep playing with the silent switch on, as a plain <audio> element does.
   if(navigator.audioSession)navigator.audioSession.type='playback'
   sound=new Context()
   gain=sound.createGain()
   gain.gain.value=volume.valueAsNumber/100
   sound.createMediaElementSource(audio).connect(gain).connect(sound.destination)
  }
  if(sound.state==='suspended')sound.resume()
 }
 // While the position bar is dragged the recording fades out, rather than
 // stuttering through every point the finger passes, and fades back in once
 // it has jumped to where the bar was let go.
 let scrubbing=false
 function fadeTo(level,ease){
  if(!gain){audio.muted=level===0;return}
  const now=sound.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(level,now,ease)
 }
 volume.oninput=()=>{
  const level=volume.valueAsNumber
  if(gain){if(!scrubbing)fadeTo(level/100,.02)}
  else audio.volume=level/100
  volume.style.setProperty('--level',level+'%')
  volume.setAttribute('aria-valuetext',level+'%')
  volume.nextElementSibling.value=level+'%'
  volume.parentElement.dataset.sound=level===0?'off':level<50?'low':'high'
 }
 volume.oninput()
 let frame, lastSecond=-1
 function showPosition(pct){
  seek.parentElement.style.setProperty('--played',pct+'%')
  const second=Math.floor(pct*audio.duration/100)
  if(second!==lastSecond){
   seek.setAttribute('aria-valuetext',second+' of '+Math.round(audio.duration)+' seconds')
   lastSecond=second
  }
 }
 function updateProgress(){
  // The bar follows the finger, not the recording, while it is dragged.
  if(scrubbing||!Number.isFinite(audio.duration))return
  const pct=100*audio.currentTime/audio.duration
  seek.value=pct
  showPosition(pct)
 }
 function tick(){
  updateProgress()
  if(!audio.paused && !audio.ended)frame=requestAnimationFrame(tick)
 }
 function syncPlayback(){
  cancelAnimationFrame(frame)
  play.classList.toggle('playing',!audio.paused)
  play.setAttribute('aria-label',audio.paused?'Play demo recording':'Pause recording')
  tick()
 }
 audio.onplay=audio.onpause=audio.onended=syncPlayback
 audio.onloadedmetadata=updateProgress
 audio.onseeked=()=>{
  if(scrubbing)return
  updateProgress()
  fadeTo(volume.valueAsNumber/100,.06)
 }
 seek.oninput=()=>{
  if(!audio.duration)return
  if(!scrubbing){scrubbing=true;fadeTo(0,.015)}
  showPosition(Number(seek.value))
 }
 // Jump once, when the bar is let go (or a key has moved it).
 function commitSeek(){
  if(!scrubbing)return
  scrubbing=false
  audio.currentTime=Number(seek.value)*audio.duration/100
 }
 seek.onchange=commitSeek
 seek.addEventListener('pointerup',commitSeek)
 seek.addEventListener('pointercancel',commitSeek)
 stop=()=>{clearInterval(timer);cancelAnimationFrame(frame);audio.pause();sound?.close();sound=gain=null}
 function start(){
 if(timer)return
 const end=Date.now()+remaining*1000
 timer=setInterval(()=>{
 remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
 $('#remaining').textContent=new Date(remaining*1000).toISOString().slice(11,19)
 if(!remaining)finish()
 },250)
 }
 play.onclick=async()=>{
  if(!audio.paused){audio.pause();syncPlayback();return}
  try{
   connectGain()
   const playback=audio.play()
   syncPlayback()
   await playback
   if(play.isConnected && !audio.paused && !play.disabled)start()
  }
  catch(error){
   syncPlayback()
   if(error.name!=='AbortError' && play.isConnected)show(pop({kind:'transcript',icon:'headphones',kicker:'Listening practice',title:'Demo transcript',body:`<blockquote>${transcript}</blockquote>`}))
  }
 }
 function finish(){
 stop();play.disabled=seek.disabled=volume.disabled=true
 const score=quiz.filter((q,j)=>answers[j]===q.correct).length
 form.removeAttribute('aria-labelledby')
 form.innerHTML=`<h2 tabindex="-1">Practice complete</h2><p>Demo score　${score} / ${quiz.length}</p>
  <div class="review">${quiz.map(({question,options,correct},j)=>`<p><b>${j+1}. ${question}</b><br>${answers[j]===correct?'✓ Correct':('Your answer — '+(options[answers[j]]||'Unanswered')+'<br>Correct answer')} · ${options[j]}</p>`).join('')}</div>
  <button type="button">Try again</button>`
 $('form h2').focus()
 $('form button').onclick=practice
 }
 function draw(focus=true){
 const {question,options}=quiz[current]
 form.innerHTML=`<strong>Question <em>${current+1}</em> of ${quiz.length}</strong><span class="question-steps" aria-hidden="true">${quiz.map((_,i)=>`<i class="${i===current?'reached current':i<current?'reached':''}"></i>`).join('')}</span><h3 tabindex="-1" id="question">${question}</h3>
 ${options.map((opt,i)=>`<label><input required type="radio" name="answer" value="${i}" ${answers[current]===i?'checked':''}>${opt}</label>`).join('')}
 <button>${current===quiz.length-1?'Submit Test':'Next Question →'}</button><button type="button" ${current?'':'disabled'}>❮　Previous</button>`
 form.setAttribute('aria-labelledby','question')
 if(focus)$('#question').focus({preventScroll:true})
 $('form button[type=button]').onclick=()=>{current--;draw()}
 }
 form.onchange=e=>{start();answers[current]=Number(e.target.value)}
 form.onsubmit=e=>{e.preventDefault();if(++current===quiz.length)finish();else draw()}
 draw(false)
}
function focusSection(id,smooth=false){
 const target=document.getElementById(id)
 if(!target)return
 target.tabIndex=-1
 target.focus({preventScroll:true})
 const container=target.closest('.screen') || target
 container.scrollIntoView({behavior:smooth&&!reduceMotion.matches?'smooth':'instant'})
}
// Keep the original upper SVG edge. Sample only the lower contour in physical pixels
// so the long shallow arcs don't get flattened into short straight segments.
function drawFooterCurve(canvas,width,height){
 if(!width || !height)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.width=width
 canvas.height=height
 const pixels=ctx.createImageData(width,height)
 // [x, y, tangent] in the design's 1440 x 115 coordinate system.
 const knots=[
  [0,106,-.41],[180,57,-.171631],[405,36,-.015994],[610,46.5,.116054],
  [840,78.5,.115209],[1100,93,.017058],[1260,91.5,-.051176],[1440,81.5,0]
 ]
 const smoothing=narrow.matches?1.55:1.8
 let segment=0
 for(let x=0;x<width;x++){
  const u=(x+.5)*1440/width
  while(u>knots[segment+1][0])segment++
  const [left,a,m]=knots[segment], [right,b,n]=knots[segment+1]
  const span=right-left, t=(u-left)/span
  const y=a+(b-a)*t*t*(3-2*t)+span*t*(1-t)*(m*(1-t)-n*t)
  const edge=y*height/115
  // Smooth subpixel coverage, confined to a single pixel on either side.
  for(let row=Math.max(0,Math.floor(edge-4*height/115-2));row<height;row++){
   const f=Math.min(1,Math.max(0,(row+.5-edge)/smoothing+.5))
   const shade=255*f*f*(3-2*f)
   const i=(row*width+x)*4
   pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=shade
   pixels.data[i+3]=255
  }
 }
 ctx.putImageData(pixels,0,0)
}
const curveObserver=new ResizeObserver(([entry])=>{
 drawFooterCurve(entry.target,Math.round(entry.contentRect.width*devicePixelRatio),
                             Math.round(entry.contentRect.height*devicePixelRatio))
})
curveObserver.observe($('#footer-curve'),{box:'devicePixelContentBoxSize' in ResizeObserverEntry.prototype?'device-pixel-content-box':'content-box'})
function revealPage(){
 document.querySelector('.page-sweep')?.remove()
 if(reduceMotion.matches || !Element.prototype.animate)return
 const sweep=document.createElement('div')
 sweep.className='page-sweep'
 sweep.setAttribute('aria-hidden','true')
 document.body.append(sweep)
 const bands=[0,1,2].map(i=>{
  const band=document.createElement('i')
  sweep.append(band)
  return band.animate([{transform:'translateX(0)'},{transform:'translateX(100%)'}],
   {duration:410,delay:i*48,easing:'cubic-bezier(.62,0,.18,1)',fill:'both'})
 })
 Promise.allSettled(bands.map(b=>b.finished)).then(()=>sweep.remove())
}
function render(route=location.hash.slice(1)){
 // The old listening demo now lives on as the free IELTS Listening test.
 if(route==='listening'){route='test/ielts/listening';history.replaceState(null,'','#'+route)}
 route=resolveRoute(route)
 const [page,index]=route.split('/')
 const id=page||'home'
 toggleMenu(false)
 modal.close()
 const standalone=id==='listening'||id==='test'
 if(!$('main').children.length && !Object.hasOwn(sections,id) && !standalone) $('main').innerHTML=sections.home.map((s,i)=>section('home',i,s)).join('')
 launchPlane()
 if(id==='contact'){ $('#contact').scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'});$('#contact a').focus({preventScroll:true});return }
 if(id==='preview'){show(pop({
  kind:'preview',icon:'play',kicker:'Product tour',title:'ExamBricks Experience',
  body:`<p>Take the free IELTS Listening test: two recordings, eleven questions and an instant band score with a full answer review.</p>
   <div class="pop-chips">${[['clock',ftMinutes(ftTests['ielts/listening'])+'-minute test'],['headphones','2 recordings'],['check','Instant band score']].map(([icon,label])=>`<small>${popIcon(icon)}${label}</small>`).join('')}</div>`,
  actions:cta('test/ielts/listening','Start the free test')+ghost('free-tests','All free tests')
 }));return}
 if(id==='more'){show(pop({
  kind:'exams',icon:'grid',kicker:'Mock tests',title:'Examinations',
  body:`<p>Choose an exam to explore its practice modules.</p><div class="pop-exams">${[
   ['IELTS','International English Language Testing System','ielts'],['PTE','Pearson Test of English','pte'],
   ['DTE','Duolingo English Test','dte'],['OET','Occupational English Test','oet'],['TOEFL','Test of English as a Foreign Language','toefl']
  ].map(([code,name,url],i)=>`<a href="#${url}" style="--i:${i}"><b>${code}</b><small>${name}</small></a>`).join('')}</div>`
 }));return}
 if(!Object.hasOwn(sections,id)&&!standalone){
 const label={pte:'PTE',dte:'DTE',det:'DTE',oet:'OET',toefl:'TOEFL',writing:'Writing',reading:'Reading',speaking:'Speaking'}[id]||'Practice'
 // Point each module at the matching free practice tests.
 const exam={pte:'pte',dte:'dte',det:'dte'}[id],skill=Object.hasOwn(ftSkills,id)?id:''
 show(pop({
  kind:'module',icon:'layers',kicker:label,title:id==='oet'||id==='toefl'?'Coming soon':'Practice modules',
  body:id==='oet'||id==='toefl'?`<p>Free ${label} practice tests are coming soon. In the meantime, try the free IELTS, PTE and DTE tests in listening, reading, writing and speaking, each with an instant score.</p>`
   :exam?`<p>Try the free ${label} practice tests now: listening, reading, writing and speaking, each with an instant score.</p>`
   :skill?`<p>Try a free ${label.toLowerCase()} practice test now, in IELTS, PTE or DTE format, with an instant score.</p>`
   :'<p>This module is unavailable in the preview. Free IELTS, PTE and DTE practice tests are ready to try now.</p>',
  actions:exam?cta('free-tests',`Free ${label} tests`).replace('href=',`data-exam="${exam}" href=`)
   :skill?cta('test/ielts/'+skill,`Try IELTS ${label}`)+ghost('free-tests','All free tests')
   :cta('free-tests','See free tests')
 }));return
 }
 // A single solution page sits under Solutions in the menu.
 const inSolutions=Object.hasOwn(solutionPages,id)&&id!=='solutions'
 for(const link of nav.children){
  if(link.hash==='#'+(inSolutions?'solutions':route||'home'))link.setAttribute('aria-current',index||inSolutions?'location':'page')
  else link.removeAttribute('aria-current')
 }
 if(Object.hasOwn(sections,id) && $('main').firstElementChild?.id===id+'0'){
  if(index)focusSection(id+index,true)
  else window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'})
  return
 }
 if($('main').firstElementChild)revealPage()
 stop();stop=()=>{}
 document.title=(id==='test'?ftTitle(route):solutionPages[id]?.tab||sitePages[id]?.tab||{home:'Home',about:'About Us',tests:'Mock Tests',ielts:'IELTS Academic',features:'Products & Features',listening:'Listening Practice'}[id])+' | ExamBricks'
 if(id==='listening')practice()
 else if(id==='test')renderFreeTest(route)
 else $('main').innerHTML=sections[id].map((s,i)=>section(id,i,s)).join('')
 launchPlane()
 $('.explore')?.addEventListener('click',()=>{
  $('#home1').parentElement.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'})
 })
 window.scrollTo(0,0)
 if(index)focusSection(id+index)
 observeEntrances()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 toggleMenu(false)
 if(link.hash==='#main'){
  e.preventDefault()
  $('main').focus()
  $('main').scrollIntoView()
  return
 }
 const route=link.hash.slice(1)
 if(['contact','more','preview','pte','dte','det','toefl','oet','writing','reading','speaking'].includes(route)){
 e.preventDefault()
 render(route)
 }else if(link.hash===location.hash){
  modal.close()
  const [page,index]=resolveRoute(route).split('/')
  if(index)focusSection(page+index,true)
  else window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'})
 }
})
window.onhashchange=()=>render()
// Keep the artwork and live type on the same 1440-unit grid.
const root=document.documentElement
// The observer also fires whenever the page grows taller (a new page, images
// arriving). Only a new width changes these values, and rewriting them on
// the root would restyle the whole document for nothing.
let fittedWidth=-1
function fitPage(){
 const width=root.clientWidth
 if(width===fittedWidth)return
 fittedWidth=width
 const pageWidth=Math.min(width,width*.8+200,1320)
 root.style.setProperty('--outer-gap',(width-pageWidth)/2+'px')
 root.style.setProperty('--page-unit',pageWidth/1440+'px')
}
fitPage()
new ResizeObserver(fitPage).observe(root)
const narrow=matchMedia('(max-width:800px)')
narrow.onchange=()=>toggleMenu(false)

const backToTop=$('#back-to-top')
new IntersectionObserver(([header])=>{
 backToTop.hidden=header.isIntersecting
}).observe($('header'))

backToTop.onclick=()=>{
 // Clear the section selection without re-rendering the current page.
 const [page,sectionId]=location.hash.slice(1).split('/')
 if(/^\d+$/.test(sectionId||'') && Object.hasOwn(sections,page)){
  history.replaceState(history.state,'','#'+page)
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current')
  nav.querySelector(`a[href="#${page}"]`)?.setAttribute('aria-current','page')
 }
 const target=narrow.matches?menu:nav.firstElementChild
 target.focus({preventScroll:true})
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
 window.scrollTo({top:0,behavior:reducedMotion?'instant':'smooth'})
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
function countImpact(number,delay){
 const final=number.dataset.total
 const goal=parseInt(final,10)
 const unit=final.slice(String(goal).length)
 const start=performance.now()+delay
 function tick(now){
  if(!number.isConnected)return
  const progress=reduceMotion.matches?1:Math.min(1,Math.max(0,(now-start)/1100))
  const fraction=1-(1-progress)**2
  const value=goal*fraction
  number.textContent=progress===1?final:
   (unit==='L+'?(Math.floor(value*10)/10).toFixed(1):Math.floor(value))+unit
  number.style.setProperty('--fill',fraction)
  if(progress<1)requestAnimationFrame(tick)
  else number.classList.add('counted')
 }
 requestAnimationFrame(tick)
}
// Prepare large artwork ahead of the viewport, without delaying its reveal.
const artwork=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  artwork.unobserve(target)
  target.loading='eager'
  target.decode?.().catch(()=>{})
 }
},{rootMargin:'1200px 0px'})
// Start each entrance once. CSS controls playback independently of scrolling.
const entrances=new IntersectionObserver(entries=>{
 const groups=new Map()
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  entrances.unobserve(target)
  target.classList.remove('awaiting-entry')
  if(reduceMotion.matches || !target.isConnected || target.matches(':focus-within'))continue
  const group=target.parentElement
  const order=groups.get(group)||0
  groups.set(group,order+1)
  target.style.setProperty('--beat',Math.min(order,3)*35+'ms')
  target.classList.add('arrived')
  const number=target.querySelector('strong[data-total]:not(.counted)')
  if(number)countImpact(number,order*130)
 }
})
function observeEntrances(){
 entrances.disconnect()
 artwork.disconnect()
 for(const image of document.querySelectorAll('main :is(.preview,.pair > .illustration) img[loading="lazy"]')){
  artwork.observe(image)
 }
 if(reduceMotion.matches)return
 for(const number of document.querySelectorAll('.impact strong:not([data-total])')){
  number.dataset.total=number.textContent
  const accessible=document.createElement('span')
  accessible.className='impact-total'
  accessible.textContent=number.textContent+' '
  number.before(accessible)
  number.setAttribute('aria-hidden','true')
  number.textContent='0'+number.dataset.total.replace(/^\d+/,'')
  number.style.setProperty('--fill',0)
 }
 for(const item of document.querySelectorAll(
  'main :is(.shutters,.step-flight,#home2 h3,#home5 [data-art="dashboard"],#home8 [data-art="free-test"] img,section > h2,.pair h2,.pair > div > p,.preview h2,.grid > *,.impact > div,.banner,.module,#home5 li,.skills a,#about2 article,.teach,.suite,.compare tbody tr,.platform,.sol-intro,.sol-card,.sol-perks li,.sol-block,.sol-bridge,.sol-result,.sol-more-head,.sol-more a,.hiw-step,.hiw-role,.ct-form,.ct-card,.ct-next,.pg-links a,.faq-tools,.faq-list,.ft-pick,.ft-feat)'
 )){
  item.classList.add('awaiting-entry')
  entrances.observe(item)
 }
}
reduceMotion.addEventListener('change',()=>{
 if(!reduceMotion.matches){observeEntrances();return}
 entrances.disconnect()
 for(const number of document.querySelectorAll('.impact strong[data-total]')){
  number.textContent=number.dataset.total
  number.style.setProperty('--fill',1)
  number.classList.add('counted')
 }

 document.querySelectorAll('main .arrived,main .awaiting-entry').forEach(el=>el.classList.remove('arrived','awaiting-entry'))
})
render()
