// Links and buttons. Those leading to the free tests are left out while the
// tests are closed (see freeTestsOpen in js/config.js).
const isClosedRoute=route=>!freeTestsOpen&&['free-tests','test','listening'].includes(route.split('/')[0])
// The link of a card that stays on the page as plain content when its route is closed.
const cardHref=(url,closed=isClosedRoute(url))=>closed?'style="pointer-events:none"':`href="#${url}"`
const anchors = obj => Object.entries(obj).filter(([,url])=>!isClosedRoute(url)).map(([label,url])=>`<a href="#${url}">${label}</a>`).join('')
// Any "label →" link. Pass a class for a styled one, or another arrow.
const arrowLink=(url,label,{cls='',arrow='→'}={})=>isClosedRoute(url)?'':`<a${cls?` class="${cls}"`:''} href="#${url}">${label} <span aria-hidden="true">${arrow}</span></a>`
const cta=(url,label)=>arrowLink(url,label,{cls:'cta'})
// The outlined second button, in a popup and on a dark banner.
const ghost=(url,label)=>arrowLink(url,label,{cls:'cta pop-ghost'})
const ghostCta=(url,label)=>arrowLink(url,label,{cls:'cta pg-ghost'})
// The row of buttons under a hero's text: [[url, label, arrow?], ...].
const heroActions=buttons=>`<div class="actions">${buttons.map(([url,label,arrow])=>arrowLink(url,label,{arrow})).join('')}</div>`
