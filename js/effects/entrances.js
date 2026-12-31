// Page transitions and the entrance of each section as it scrolls into view.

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
