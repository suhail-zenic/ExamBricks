// The popup dialog, and the branded layout most popups use.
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

function pop({kind,icon,kicker,title,body,actions=''}){
 return `<section class="pop" data-pop="${kind}">
  <div class="pop-head">
   <span class="pop-badge" aria-hidden="true"><i></i><i></i>${iconSvg(icon)}</span>
   <p class="pop-kicker">${kicker}</p><h2>${title}</h2>
  </div>
  <div class="pop-body">${body}</div>
  ${actions?`<div class="pop-actions">${actions}</div>`:''}
 </section>`
}

// Animate the popup away for the close button, backdrop clicks and Escape.
function dismissModal(){
 if(!modal.open || modal.classList.contains('closing'))return
 if(calm() || !modal.animate)return modal.close()
 modal.classList.add('closing')
 const opts={duration:200,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}
 const sheet=modal.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px) scale(.96)'}],opts)
 const shade=modal.animate([{opacity:1},{opacity:0}],{...opts,pseudoElement:'::backdrop'})
 sheet.onfinish=()=>{modal.close();sheet.cancel();shade.cancel()}
}
modal.addEventListener('close',()=>modal.classList.remove('closing'))
$('#close').onclick=dismissModal
modal.oncancel=e=>{e.preventDefault();dismissModal()}

modal.addEventListener('click',e=>{
 if(e.target!==modal)return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dismissModal()
})

$('#login').onclick=()=>show(pop({
 kind:'login',icon:'lock',kicker:'Students &amp; academies',title:'Log In',
 body:`<p>Account access is unavailable in this frontend preview. You can still ${freeTestsOpen?'try a free practice test, or ':''}ask us for a walkthrough of the platform.</p>`,
 actions:cta('free-tests','Take a free test')+ghost('request-a-demo','Request a demo')
}))
