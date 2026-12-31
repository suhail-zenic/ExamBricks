// Links and buttons.
const anchors = obj => Object.entries(obj).map(([label,url])=>`<a href="#${url}">${label}</a>`).join('')
// Any "label →" link. Pass a class for a styled one, or another arrow.
const arrowLink=(url,label,{cls='',arrow='→'}={})=>`<a${cls?` class="${cls}"`:''} href="#${url}">${label} <span aria-hidden="true">${arrow}</span></a>`
const cta=(url,label)=>arrowLink(url,label,{cls:'cta'})
// The outlined second button, in a popup and on a dark banner.
const ghost=(url,label)=>arrowLink(url,label,{cls:'cta pop-ghost'})
const ghostCta=(url,label)=>arrowLink(url,label,{cls:'cta pg-ghost'})
// The row of buttons under a hero's text: [[url, label, arrow?], ...].
const heroActions=buttons=>`<div class="actions">${buttons.map(([url,label,arrow])=>arrowLink(url,label,{arrow})).join('')}</div>`
