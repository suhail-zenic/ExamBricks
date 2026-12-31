// The header menu, the phone menu drawer, the footer links and Back to top.
const links = {
 Home:'home','About Us':'about','Products and Features':'features',Solutions:'solutions',
 'How It Works':'how-it-works','Contact Us':'contact-us',FAQs:'faqs'
}
const products={'IELTS Preparation':'ielts','PTE Preparation':'pte','Practice Materials':'home/6','Mock Tests':'tests','Free Tests':'free-tests'}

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
 if(calm())return close()
 drawer.animate([{translate:'0 0'},{translate:'100% 0'}],{duration:190,easing:'ease-in'}).onfinish=close
}
drawer.querySelector('button').onclick=dismissDrawer
drawer.oncancel=e=>{e.preventDefault();dismissDrawer()}
drawer.onclick=e=>{
 if(e.target===drawer && e.clientX<drawer.getBoundingClientRect().left)dismissDrawer()
}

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
 scrollToTop()
}
