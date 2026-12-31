// Shows the page that matches the address (#page/section).

// Called when leaving a page that has timers, sound or recordings to end.
let stop=()=>{}

function focusSection(id,smooth=false){
 const target=document.getElementById(id)
 if(!target)return
 target.tabIndex=-1
 target.focus({preventScroll:true})
 const container=target.closest('.screen') || target
 container.scrollIntoView({behavior:smooth&&!calm()?'smooth':'instant'})
}

function render(route=location.hash.slice(1)){
 // While the free tests are closed (see js/config.js), their addresses open a popup instead.
 if(isClosedRoute(route)){
  // Opened directly by address: put the home page behind the popup.
  if(!$('main').children.length){history.replaceState(null,'','#home');render('home')}
  toggleMenu(false)
  modal.close()
  return showFreeTestsClosedPopup()
 }
 // The old listening demo now lives on as the free IELTS Listening test.
 if(route==='listening'){route='test/ielts/listening';history.replaceState(null,'','#'+route)}
 route=resolveRoute(route)
 const [page,index]=route.split('/')
 const id=page||'home'
 toggleMenu(false)
 modal.close()
 const standalone=id==='listening'||id==='test'
 if(!$('main').children.length && !Object.hasOwn(sections,id) && !standalone) $('main').innerHTML=renderPage('home')
 launchPlane()
 if(id==='contact'){ $('#contact').scrollIntoView({behavior:calm()?'instant':'smooth'});$('#contact a').focus({preventScroll:true});return }
 if(id==='preview')return showVideoPopup()
 if(id==='more')return showExamsPopup()
 if(!Object.hasOwn(sections,id)&&!standalone)return showModulePopup(id)
 // A single solution page sits under Solutions in the menu.
 const inSolutions=Object.hasOwn(solutionPages,id)&&id!=='solutions'
 for(const link of nav.children){
  if(link.hash==='#'+(inSolutions?'solutions':route||'home'))link.setAttribute('aria-current',index||inSolutions?'location':'page')
  else link.removeAttribute('aria-current')
 }
 if(Object.hasOwn(sections,id) && $('main').firstElementChild?.id===id+'0'){
  if(index)focusSection(id+index,true)
  else scrollToTop()
  return
 }
 if($('main').firstElementChild)revealPage()
 stop();stop=()=>{}
 document.title=(id==='test'?ftTitle(route):pageTabs[id])+' | ExamBricks'
 if(id==='listening')practice()
 else if(id==='test')renderFreeTest(route)
 else $('main').innerHTML=renderPage(id)
 launchPlane()
 $('.explore')?.addEventListener('click',()=>{
  $('#home1').parentElement.scrollIntoView({behavior:calm()?'instant':'smooth'})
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
 if(['contact','more','preview','pte','dte','det','toefl','oet','writing','reading','speaking'].includes(route)||isClosedRoute(route)){
 e.preventDefault()
 render(route)
 }else if(link.hash===location.hash){
  modal.close()
  const [page,index]=resolveRoute(route).split('/')
  if(index)focusSection(page+index,true)
  else scrollToTop()
 }
})
