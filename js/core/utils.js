// Small helpers shared by every part of the site.
const $ = selector => document.querySelector(selector)
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const narrow=matchMedia('(max-width:800px)')
const calm=()=>reduceMotion.matches
const escapeHtml=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const stripTags=text=>String(text).replace(/<[^>]+>/g,'')
// Renders n copies of a template: repeat(3,i=>`<li>${i}</li>`).
const repeat=(n,template)=>Array.from({length:n},(_,i)=>template(i)).join('')
const twoDigits=n=>String(n).padStart(2,'0')
const scrollToTop=()=>window.scrollTo({top:0,behavior:calm()?'instant':'smooth'})
