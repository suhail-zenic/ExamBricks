// Draws the module and test icons. Run from the project folder: node tools/icon-build.cjs
const fs=require('fs')
const gradients=`<defs>
 <linearGradient id="orange" x1=".15" y1="0" x2=".7" y2="1">
  <stop stop-color="#ffcf78"/><stop offset=".22" stop-color="#ff952d"/><stop offset=".56" stop-color="#ff6911"/><stop offset="1" stop-color="#be3104"/>
 </linearGradient>
 <linearGradient id="rim"><stop stop-color="#a73209"/><stop offset=".2" stop-color="#ff611a"/><stop offset=".55" stop-color="#ffb050"/><stop offset=".88" stop-color="#f66714"/><stop offset="1" stop-color="#b73800"/></linearGradient>
 <linearGradient id="paper"><stop stop-color="#fff0d9"/><stop offset=".5" stop-color="#fffefa"/><stop offset="1" stop-color="#edd2b1"/></linearGradient>
 <linearGradient id="pages" x1="0" y1="0" x2=".1" y2="1"><stop stop-color="#fffdf7"/><stop offset="1" stop-color="#ffe8c9"/></linearGradient>
 <filter id="shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#a63200" flood-opacity=".32"/></filter>
</defs>`
const headphones=`
 <path d="M33 87V74a47 47 0 0 1 94 0v13" fill="none" stroke="#daae79" stroke-width="5"/>
 <path d="M32 75a48 48 0 0 1 96 0" fill="none" stroke="#bd3609" stroke-width="13"/>
 <path d="M32 73a48 48 0 0 1 96 0" fill="none" stroke="url(#orange)" stroke-width="11"/>
 <path d="M34 56Q45 26 79 25" fill="none" stroke="#ffd394" stroke-width="2.6" stroke-linecap="round"/>
 <g id="ear" transform="rotate(-9 45 105)">
  <rect x="21" y="84" width="36" height="45" rx="18" fill="url(#rim)"/>
  <rect x="31" y="75" width="30" height="62" rx="14" fill="url(#orange)"/>
  <ellipse cx="53" cy="106" rx="13" ry="30" fill="url(#rim)"/>
  <ellipse cx="55" cy="105" rx="7" ry="19" fill="#ae3204"/>
  <ellipse cx="26" cy="105" rx="5" ry="14" fill="url(#paper)"/>
  <path d="M33 93Q34 82 43 79" fill="none" stroke="#ffc368" stroke-width="2"/>
 </g><use href="#ear" transform="translate(160) scale(-1 1)"/>`
const book=`
 <path d="M17 41Q48 35 80 47Q111 35 143 41V126Q108 119 80 137Q50 119 17 126Z" fill="#b43705"/>
 <path d="M17 37Q48 30 80 43Q111 30 143 37V122Q108 114 80 132Q50 114 17 122Z" fill="url(#orange)"/>
 <g id="leaf">
  <path d="M24 39Q54 30 80 45V125Q52 110 24 115Z" fill="#df9857"/>
  <path d="M24 32Q54 24 80 40V121Q52 106 24 112Z" fill="url(#paper)"/>
  <path d="M34 48Q53 43 69 51M34 60Q53 55 69 63M34 72Q53 67 69 75M34 84Q53 79 69 87M34 96Q53 91 69 99" fill="none" stroke="#dbc2a7" stroke-linecap="round" stroke-width="3.5"/>
 </g><use href="#leaf" transform="translate(160) scale(-1 1)"/>`
const writing=`
 <rect x="28" y="29" width="94" height="103" rx="8" fill="url(#orange)"/>
 <rect x="33" y="23" width="89" height="103" rx="6" fill="url(#pages)"/>
 <path d="M47 41H104M47 55H104M47 69H95M47 83H83M47 97H68M47 107H64" stroke="#d8bda2" stroke-width="4.5" stroke-linecap="round"/>
 <g transform="translate(89 81) rotate(40)">
  <path d="M-9 4L0 27L9 4" fill="#d5965b"/><path d="M-3 19L0 27L3 19" fill="#422611"/>
  <rect x="-9" y="-77" width="18" height="83" fill="url(#rim)" rx="4"/>
  <path d="M-9 -61H9" stroke="#edd7bb" stroke-width="6"/>
 </g>`
const documentIcon=`
 <path d="M39 21H105L129 45V129Q129 139 119 139H39Q29 139 29 129V31Q29 21 39 21Z" fill="url(#orange)"/>
 <path d="M100 21L129 50H108Q100 50 100 42Z" fill="#d64408"/>
 <path d="M51 62H105M51 83H105M51 104H93" stroke="#ffefd8" stroke-width="6" stroke-linecap="round"/>`
function save(name,shape,transform=''){
 const round=name.startsWith('module')
 const bg=round?'<circle cx="80" cy="80" r="78" fill="#fedfc5"/>':'<rect x="2" y="4" width="156" height="152" rx="22" fill="#fcdabc"/>'
 fs.writeFileSync('assets/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
${gradients}
${bg}
<g filter="url(#shadow)" transform="${transform}">${shape}</g>
</svg>\n`)
}
save('module0',headphones,'translate(8 8) scale(.9)')
save('module1',book,'translate(6 6) scale(.92) rotate(-14 80 80)')
save('module2',writing,'translate(4 4) scale(.95) rotate(-10 80 80)')
save('test0',headphones,'translate(18 17) scale(.78)')
save('test1',book,'translate(18 15) scale(.78)')
save('test2',documentIcon,'translate(20 19) scale(.75)')
