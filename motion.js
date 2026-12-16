// Interactive motion layer: card tilt + spotlight, magnetic buttons, ripples,
// hero parallax with floating bricks and scroll parallax.
// Everything uses `transform` through CSS variables, so it composes with the
// entrance animations in sections.css (which use translate/scale/rotate).
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)')
 const root=document.documentElement
 const CARDS='#main :is(.test,.module,#home3 article,#about5 article,#home4 .grid a,#about2 article)'
 const MAGNETS=':is(.actions a,.cta,#login,#search,.listen-demo,#back-to-top)'
 const RIPPLES=':is(.actions a,.cta,#login,.drawer-test,.practice form button,.skills a,.test,.module)'
 const active=()=>!reduce.matches
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))

 /* ---------- Enhance freshly rendered content ---------- */
 function enhance(){
  if(!active())return
  for(const card of document.querySelectorAll(CARDS)){
   if(card.querySelector(':scope>.fx-spot'))continue
   card.classList.add('fx-card')
   // Custom tags, so existing rules such as `.test span` (the View Details
   // pill) or `.hero > div` can never style these decorative layers.
   const spot=document.createElement('fx-spot')
   spot.className='fx-spot'
   spot.setAttribute('aria-hidden','true')
   card.append(spot)
  }
  for(const hero of document.querySelectorAll('#main .hero')){
   if(hero.querySelector(':scope>.fx-orbs'))continue
   const layer=document.createElement('fx-orbs')
   layer.className='fx-orbs'
   layer.setAttribute('aria-hidden','true')
   layer.innerHTML='<fx-orb></fx-orb><fx-orb></fx-orb><fx-orb></fx-orb>'+Array.from({length:7},(_,i)=>
    `<fx-brick style="--x:${[8,22,37,49,61,83,93][i]}%;--s:${[14,9,18,11,8,15,10][i]}px;--d:${[13,17,11,19,15,12,18][i]}s;--w:${-[2,7,4,11,1,9,6][i]}s"></fx-brick>`).join('')
   hero.prepend(layer)
  }
  // Images still downloading fade in from a soft blur instead of popping in.
  for(const img of document.querySelectorAll('#main img:not(.fx-img-in)')){
   if(img.complete && img.naturalWidth)continue
   img.classList.add('fx-img-in','fx-img-wait')
   const reveal=()=>{
    requestAnimationFrame(()=>img.classList.remove('fx-img-wait'))
    setTimeout(()=>img.classList.remove('fx-img-in'),900)
   }
   img.addEventListener('load',reveal,{once:true})
   img.addEventListener('error',reveal,{once:true})
  }
  scrollFrame()
 }
 new MutationObserver(enhance).observe(document.getElementById('main'),{childList:true})

 /* ---------- Pointer effects (fine pointers only) ---------- */
 let tiltCard=null, magnet=null
 // Glide back to rest, then drop the transform entirely so the element is
 // drawn crisply again (a resting transform can leave text and icons soft).
 const settleTimers=new WeakMap()
 function settle(el,activeClass,ms){
  el.classList.add('fx-settling')
  el.classList.remove(activeClass)
  clearTimeout(settleTimers.get(el))
  settleTimers.set(el,setTimeout(()=>el.classList.remove('fx-settling'),ms))
 }
 function resetCard(card){
  card.style.setProperty('--rx','0deg')
  card.style.setProperty('--ry','0deg')
  settle(card,'fx-live',750)
 }
 function resetMagnet(el){
  el.style.setProperty('--tx','0px')
  el.style.setProperty('--ty','0px')
  settle(el,'fx-pulling',600)
 }
 document.addEventListener('pointermove',e=>{
  if(!active() || !finePointer.matches || e.pointerType!=='mouse')return
  const target=e.target instanceof Element ? e.target : null

  // Tilt + spotlight
  const card=target?.closest(CARDS)
  if(card!==tiltCard){ if(tiltCard)resetCard(tiltCard); tiltCard=card }
  if(card){
   const r=card.getBoundingClientRect()
   const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height
   card.classList.add('fx-live')
   card.style.setProperty('--mx',x*100+'%')
   card.style.setProperty('--my',y*100+'%')
   card.style.setProperty('--rx',((.5-y)*9).toFixed(2)+'deg')
   card.style.setProperty('--ry',((x-.5)*11).toFixed(2)+'deg')
  }

  // Magnetic pull
  const m=target?.closest(MAGNETS)
  if(m!==magnet){ if(magnet)resetMagnet(magnet); magnet=m }
  if(m){
   const r=m.getBoundingClientRect()
   const dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2)
   const pull=m.matches('.listen-demo')?.12:.3
   m.classList.add('fx-pulling')
   m.style.setProperty('--tx',clamp(dx*pull,-14,14).toFixed(1)+'px')
   m.style.setProperty('--ty',clamp(dy*pull,-10,10).toFixed(1)+'px')
   m.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%')
  }

  // Hero parallax (normalised -1..1 around the hero centre)
  const hero=target?.closest('#main .hero')
  if(hero){
   const r=hero.getBoundingClientRect()
   hero.style.setProperty('--px',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3))
   hero.style.setProperty('--py',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3))
  }
 },{passive:true})
 root.addEventListener('mouseleave',()=>{
  if(tiltCard)resetCard(tiltCard)
  if(magnet)resetMagnet(magnet)
  tiltCard=magnet=null
 })

 /* ---------- Click ripple ---------- */
 document.addEventListener('pointerdown',e=>{
  if(!active() || e.button!==0)return
  const host=e.target instanceof Element && e.target.closest(RIPPLES)
  if(!host || host.disabled)return
  const container=host.querySelector(':scope>.fx-spot')||host
  const r=container.getBoundingClientRect()
  const size=Math.hypot(r.width,r.height)*2
  const wave=document.createElement('fx-ripple')
  wave.className='fx-ripple'
  wave.setAttribute('aria-hidden','true')
  wave.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`
  container.append(wave)
  wave.addEventListener('animationend',()=>wave.remove(),{once:true})
 },{passive:true})

 /* ---------- Scroll-linked motion ---------- */
 let scrollQueued=false
 function scrollFrame(){
  scrollQueued=false
  if(!active())return
  const y=scrollY, vh=innerHeight
  const hero=document.querySelector('#main .hero')
  if(hero){
   const h=hero.offsetHeight||1
   hero.style.setProperty('--hs',clamp(y/h,0,1).toFixed(3))
  }
  for(const art of document.querySelectorAll('#main .pair>.illustration')){
   const r=art.getBoundingClientRect()
   if(r.bottom<-100 || r.top>vh+100)continue
   const progress=clamp((r.top+r.height/2-vh/2)/vh,-1,1)
   art.style.setProperty('--sy',progress.toFixed(3))
  }
 }
 addEventListener('scroll',()=>{
  if(!scrollQueued){scrollQueued=true;requestAnimationFrame(scrollFrame)}
 },{passive:true})
 addEventListener('resize',()=>requestAnimationFrame(scrollFrame),{passive:true})

 reduce.addEventListener('change',()=>{
  if(reduce.matches){
   document.querySelectorAll('.fx-spot,.fx-orbs,.fx-ripple').forEach(el=>el.remove())
   document.querySelectorAll('.fx-card').forEach(el=>el.classList.remove('fx-card','fx-live'))
   document.querySelectorAll('.fx-img-in').forEach(el=>el.classList.remove('fx-img-in','fx-img-wait'))
  }else enhance()
 })
 enhance()
})()
