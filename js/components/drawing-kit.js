// The SVG drawing kit: reusable shapes for the illustrated pages, drawn in the
// brand palette so they stay crisp at any size and can move (see the .sa-*
// rules in css/pages/solutions.css). Every drawing passes its own prefix p.

const f1=n=>Math.round(n*10)/10
const u=(p,k)=>`url(#${p}${k})`
function polar(cx,cy,r,deg){const a=deg*Math.PI/180;return [f1(cx+r*Math.cos(a)),f1(cy+r*Math.sin(a))]}
function arc(cx,cy,r,a0,a1){
 const [x0,y0]=polar(cx,cy,r,a0),[x1,y1]=polar(cx,cy,r,a1)
 return `M${x0} ${y0}A${r} ${r} 0 ${Math.abs(a1-a0)>180?1:0} 1 ${x1} ${y1}`
}
// Shared paints. Every drawing gets its own prefix so ids never collide.
function defs(p,extra=''){return `<defs>
 <linearGradient id="${p}o" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset=".5" stop-color="#ff6a1a"/><stop offset="1" stop-color="#e64503"/></linearGradient>
 <linearGradient id="${p}d" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#46322a"/><stop offset="1" stop-color="#110a07"/></linearGradient>
 <linearGradient id="${p}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8f1"/><stop offset="1" stop-color="#ffd9b8"/></linearGradient>
 <linearGradient id="${p}w" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f6e8dc"/></linearGradient>
 <linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#a1a9b2"/></linearGradient>
 <linearGradient id="${p}y" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ffd866"/><stop offset="1" stop-color="#f3920a"/></linearGradient>
 <radialGradient id="${p}g"><stop offset=".5" stop-color="#ffd4ab"/><stop offset="1" stop-color="#ffe9d6" stop-opacity="0"/></radialGradient>
 <radialGradient id="${p}h"><stop offset="0" stop-color="#7a3712" stop-opacity=".32"/><stop offset="1" stop-color="#7a3712" stop-opacity="0"/></radialGradient>
 <pattern id="${p}p" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7" fill="#ec702b" opacity=".42"/></pattern>
 <filter id="${p}f" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#8a3a0a" flood-opacity=".2"/></filter>
 <clipPath id="${p}k"><circle r="100"/></clipPath>${extra}
</defs>`}
const svg=(p,box,body,extra='')=>`<svg viewBox="${box}" aria-hidden="true" focusable="false">${defs(p,extra)}${body}</svg>`

const shade=(p,cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${u(p,'h')}"/>`
// The position sits on the group: a CSS animation on the path would replace it.
const sparkle=(x,y,s=1,fill='#ff6a1a',cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" fill="${fill}" d="M0-16Q1.8-1.8 16 0Q1.8 1.8 0 16Q-1.8 1.8-16 0Q-1.8-1.8 0-16z"/></g>`
const burst=(x,y,s=1,deg=0)=>`<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})" stroke="#ff7a1f" stroke-width="7" stroke-linecap="round"><path d="M0 0 8-26M18 8l22-16M22 30h26"/></g>`

// A large hero backdrop: a sun of peach light, a slow dashed orbit and dot paper.
function backdrop(p,cx,cy,r){
 return `<circle cx="${cx}" cy="${cy}" r="${r+80}" fill="${u(p,'g')}"/>
 <rect x="${cx+r-60}" y="${cy-r-20}" width="120" height="110" fill="${u(p,'p')}"/>
 <rect x="${cx-r-30}" y="${cy+r-110}" width="110" height="120" fill="${u(p,'p')}"/>
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="${u(p,'c')}"/>
 <circle class="sa-ring" cx="${cx}" cy="${cy}" r="${r+42}" fill="none" stroke="#ff9c5f" stroke-width="1.6" stroke-dasharray="3 10"/>
 <path d="${arc(cx,cy,r+20,182,236)}" fill="none" stroke="#ff7a24" stroke-width="5" stroke-linecap="round"/>
 <path d="${arc(cx,cy,r+20,-14,30)}" fill="none" stroke="#ffb06a" stroke-width="5" stroke-linecap="round"/>
 ${(([x,y])=>`<rect x="${x-14}" y="${y-7}" width="28" height="14" rx="4" fill="#ff6a1a" transform="rotate(-36 ${x} ${y})"/>`)(polar(cx,cy,r+20,236))}`
}

function book(p,x,y,w,h,cover,{label='',ink='#fff',band='#ffffff2e'}={}){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${f1(h*.2)}" fill="${cover}"/>
 <rect x="${x+w-18}" y="${y+5}" width="13" height="${h-10}" rx="3" fill="#fffaf3"/>
 <path d="M${x+w-18} ${f1(y+h*.38)}h13M${x+w-18} ${f1(y+h*.62)}h13" stroke="#ead4c0" stroke-width="1.3"/>
 <rect x="${f1(x+w*.08)}" y="${y}" width="${f1(w*.05)}" height="${h}" fill="${band}"/>
 ${label?`<text x="${f1(x+w*.12+(w*.88-18)/2)}" y="${f1(y+h*.66)}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="${f1(h*.4)}" letter-spacing="2" fill="${ink}">${label}</text>`:''}`
}

function cap(p,x,y,s=1,deg=0){
 return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">
 <path d="M-60 6v36c0 15 27 25 60 25s60-10 60-25V6z" fill="${u(p,'d')}"/>
 <path d="M0-44 116 0 0 44-116 0z" fill="#1a110d"/>
 <path d="M0-44 116 0 0 32-116 0z" fill="#2f221c"/>
 <path d="M0-44 116 0 102 5 0-34-102 5-116 0z" fill="#ffffff17"/>
 <path d="M0 0C42 4 66 9 78 15v48" fill="none" stroke="#ff8a2a" stroke-width="4" stroke-linecap="round"/>
 <circle r="7" fill="#ff7a1f"/>
 <g class="sa-tassel"><path d="M78 60c-5 0-8 4-8 8l-4 38h24l-4-38c0-4-3-8-8-8z" fill="${u(p,'o')}"/><path d="M69 98h18" stroke="#c74000" stroke-width="2"/></g>
</g>`
}

function headphones(p,x,y,s=1,deg=0){
 return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">
 <path d="M-62 28V8a62 62 0 0 1 124 0v20" fill="none" stroke="#1e1410" stroke-width="13" stroke-linecap="round"/>
 <path d="M-50 2a50 50 0 0 1 100 0" fill="none" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round" opacity=".75"/>
 <rect x="-84" y="6" width="40" height="68" rx="19" fill="${u(p,'d')}"/>
 <rect x="-58" y="14" width="18" height="52" rx="9" fill="${u(p,'o')}"/>
 <rect x="44" y="6" width="40" height="68" rx="19" fill="${u(p,'d')}"/>
 <rect x="40" y="14" width="18" height="52" rx="9" fill="${u(p,'o')}"/>
 <path d="M-76 20v36M52 20v36" stroke="#ffffff22" stroke-width="5" stroke-linecap="round"/>
</g>`
}

function laptop(p,x,y,w,inner){
 const h=f1(w*.62)
 return `<g>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${u(p,'d')}"/>
 <rect x="${x+11}" y="${y+11}" width="${w-22}" height="${f1(h-22)}" rx="6" fill="#fffaf5"/>
 ${inner(x+11,y+11,w-22,h-22)}
 <path d="M${x-34} ${y+h}h${w+68}l-16 18H${x-18}z" fill="${u(p,'s')}"/>
 <path d="M${x-34} ${y+h}h${w+68}" stroke="#dfe3e7" stroke-width="3"/>
 <rect x="${f1(x+w/2-34)}" y="${y+h}" width="68" height="6" rx="3" fill="#8c949d"/>
</g>`
}
// Analytics screen: navigation rail, a trend line, a score ring and rising bars.
function dashScreen(p,x,y,w,h){
 const bars=[34,52,42,64,56,78],bw=18,bx=x+58,base=f1(y+h-14),cx=f1(x+w-44),cy=y+56
 return `<rect x="${x}" y="${y}" width="40" height="${h}" fill="#fff0e2"/>
 ${[0,1,2,3].map(k=>`<rect x="${x+12}" y="${y+18+k*26}" width="16" height="16" rx="5" fill="${k===1?'#ff6a1a':'#f5d2b4'}"/>`).join('')}
 <rect x="${x+58}" y="${y+14}" width="${f1(w*.34)}" height="9" rx="4.5" fill="#f1dccb"/>
 <path class="sa-draw" pathLength="1" d="M${x+58} ${y+70}l26-16 24 10 28-24 26 9 24-19" fill="none" stroke="#ff6a1a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
 <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#ffe0c4" stroke-width="12"/>
 <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="${u(p,'o')}" stroke-width="12" pathLength="100" stroke-dasharray="66 100" transform="rotate(-90 ${cx} ${cy})"/>
 <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#2b1d16" stroke-width="12" pathLength="100" stroke-dasharray="14 100" stroke-dashoffset="-66" transform="rotate(-90 ${cx} ${cy})"/>
 ${bars.map((b,k)=>`<rect class="sa-bar" style="--d:${f1(.3+k*.09)}s" x="${bx+k*(bw+10)}" y="${f1(base-b)}" width="${bw}" height="${b}" rx="4" fill="${k===5?u(p,'o'):k%2?'#ff9a52':'#ffc796'}"/>`).join('')}
 <path d="M${bx-4} ${base}H${x+w-14}" stroke="#ecd8c8" stroke-width="2"/>
 <rect x="${cx-34}" y="${f1(base-40)}" width="68" height="10" rx="5" fill="#f1dccb"/>
 <rect x="${cx-34}" y="${f1(base-22)}" width="46" height="10" rx="5" fill="#ffd2ad"/>`
}

function globe(p,cx,cy,r){
 return `<g>
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="${u(p,'o')}"/>
 <g transform="translate(${cx} ${cy}) scale(${f1(r/100)})" clip-path="url(#${p}k)">
  <g fill="#fff3e6">
   <path d="M-80-36c14-28 48-40 72-30 18 8 12 28-6 34-14 5-8 22-24 28-18 6-30-4-34-14-4-8-14-10-8-18z"/>
   <path d="M8 6c18-10 44-4 52 14 8 16-2 40-20 50-12 6-24-4-24-18 0-12-18-20-8-46z"/>
   <path d="M26-80c14-6 38 0 44 12 4 10-10 16-22 12-10-3-32-14-22-24z"/>
   <path d="M-42 40c10-4 22 2 22 14s-10 20-20 16-14-24-2-30z"/>
  </g>
  <ellipse rx="44" ry="100" fill="none" stroke="#ffffff40" stroke-width="2"/>
  <path d="M-100 0H100M-92-40H92M-92 40H92" stroke="#ffffff33" stroke-width="2"/>
  <circle cx="34" cy="44" r="100" fill="#9c2f00" opacity=".14"/>
  <circle cx="-38" cy="-44" r="62" fill="#fff" opacity=".14"/>
 </g>
</g>`
}

const planeShape=(c=['#ff6517','#983415','#ffbd78'])=>`<path fill="${c[0]}" d="M0 27 78 0 52 62 29 41Z"/><path fill="${c[1]}" d="M29 41 78 0 36 47 30 60Z"/><path fill="${c[2]}" d="M0 27 78 0 29 41Z"/>`
const plane=(x,y,s=1,deg=0,c)=>`<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">${planeShape(c)}</g>`

function passport(p,x,y,deg=-12,s=1){
 return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})" filter="url(#${p}f)">
 <rect x="-50" y="-68" width="100" height="136" rx="10" fill="${u(p,'d')}"/>
 <rect x="-50" y="-68" width="12" height="136" rx="5" fill="#00000045"/>
 <circle cy="-10" r="24" fill="none" stroke="#ff8a3d" stroke-width="3"/>
 <path d="M-24-10h48M0-34c11 8 11 40 0 48M0-34c-11 8-11 40 0 48" fill="none" stroke="#ff8a3d" stroke-width="2.4"/>
 <text y="38" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" letter-spacing="2.4" fill="#ffb27a">PASSPORT</text>
 <rect x="-18" y="48" width="36" height="5" rx="2.5" fill="#ff8a3d" opacity=".6"/>
</g>`
}

function pencilCup(p,x,y,s=1){
 const stick=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="3.6" fill="#f6d9b8"/>`
 return `<g transform="translate(${x} ${y}) scale(${s})">
 ${stick(-12,-70,-26,-150,'#2b1d16')}${stick(4,-70,6,-164,'#ff6a1a')}${stick(18,-70,36,-146,'#2b1d16')}
 <rect x="-38" y="-88" width="76" height="88" rx="12" fill="${u(p,'w')}" filter="url(#${p}f)"/>
 <ellipse cx="0" cy="-88" rx="38" ry="8" fill="#f1dccb"/>
 <rect x="-38" y="-50" width="76" height="11" fill="#ffd9b8"/>
</g>`
}

function pencil(p,x,y,len,deg){
 return `<g transform="translate(${x} ${y}) rotate(${deg})">
 <rect x="0" y="-9" width="${len}" height="18" rx="2" fill="${u(p,'o')}"/>
 <rect x="0" y="-9" width="${len}" height="6" fill="#ffffff38"/>
 <rect x="-18" y="-9" width="20" height="18" rx="6" fill="#f3b3a0"/>
 <rect x="-3" y="-9" width="9" height="18" fill="#c3c9cf"/>
 <path d="M${len} -9l30 9-30 9z" fill="#f6d9b8"/>
 <path d="M${len+19} -3.3l11 3.3-11 3.3z" fill="#2b1d16"/>
</g>`
}

// A sheet of paper with a checklist. mark(k) picks each row's marker.
function sheet(p,x,y,w,h,deg,rows,mark){
 const gap=(h-60)/(rows-1)
 const marks={
  ring:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="#cdbcb0" stroke-width="2.5"/>`,
  dot:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="10" fill="#ff8a52"/>`,
  tick:(cx,cy)=>`<rect x="${cx-10}" y="${cy-10}" width="20" height="20" rx="6" fill="${u(p,'o')}"/><path d="M${cx-5} ${cy}l3.5 3.5 6.5-7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  box:(cx,cy)=>`<rect x="${cx-9}" y="${cy-9}" width="18" height="18" rx="5" fill="none" stroke="#cdbcb0" stroke-width="2.5"/>`
 }
 return `<g transform="rotate(${deg} ${x+w/2} ${y+h/2})" filter="url(#${p}f)">
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${u(p,'w')}"/>
 ${Array.from({length:rows},(_,k)=>{
  const cy=f1(y+30+k*gap)
  return marks[mark(k)](x+28,cy)+`<rect x="${x+50}" y="${f1(cy-5)}" width="${f1(w-76-(k%2)*26)}" height="10" rx="5" fill="${mark(k)==='dot'?'#ffd9bd':'#eadbd0'}"/>`
 }).join('')}
</g>`
}

function heart(p,x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})"><g class="sa-pulse">
 <path d="M0 62C-50 30-74 4-74-22c0-24 18-40 39-40 15 0 28 9 35 21 7-12 20-21 35-21 21 0 39 16 39 40 0 26-24 52-74 84z" fill="${u(p,'o')}" filter="url(#${p}f)"/>
 <path d="M-46-40c-11 4-17 12-18 22" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M-58 4h24l9-20 14 42 12-34 8 12h33" fill="none" stroke="#ffffff55" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="sa-ecg" pathLength="1" d="M-58 4h24l9-20 14 42 12-34 8 12h33" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</g></g>`
}

function medkit(p,x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#${p}f)">
 <path d="M-24-44v-10a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v10" fill="none" stroke="#cdb6a5" stroke-width="7"/>
 <rect x="-66" y="-46" width="132" height="92" rx="16" fill="${u(p,'w')}"/>
 <rect x="-66" y="-10" width="132" height="8" fill="#ffe3cc"/>
 <path d="M-9-30h18v16h16v18H9v16H-9V4h-16v-18h16z" fill="${u(p,'o')}"/>
</g>`
}

function hall(p,x,y,w){
 const cols=5,cw=f1(w*.1),gap=(w-cols*cw)/(cols+1),eh=f1(w*.06),ch=f1(w*.5),roof=f1(w*.24),top=y+eh,foot=f1(y+eh+ch)
 return `<g filter="url(#${p}f)">
 <path d="M${x-12} ${y}L${x+w/2} ${y-roof}L${x+w+12} ${y}z" fill="${u(p,'w')}"/>
 <path d="M${x+w*.12} ${y-6}L${x+w/2} ${f1(y-roof+w*.07)}L${x+w*.88} ${y-6}z" fill="#ffe6cf"/>
 <circle cx="${x+w/2}" cy="${f1(y-roof*.4)}" r="${f1(w*.045)}" fill="${u(p,'o')}"/>
 <rect x="${x-16}" y="${y}" width="${w+32}" height="${eh}" rx="4" fill="${u(p,'o')}"/>
 ${Array.from({length:cols},(_,k)=>{
  const cx=f1(x+gap+k*(cw+gap))
  return `<rect x="${cx}" y="${top}" width="${cw}" height="${ch}" fill="${u(p,'w')}"/>
  <rect x="${f1(cx-4)}" y="${top}" width="${f1(cw+8)}" height="7" rx="2" fill="#f3d6bd"/>
  <path d="M${f1(cx+cw*.33)} ${top+10}V${foot}M${f1(cx+cw*.66)} ${top+10}V${foot}" stroke="#efd9c6" stroke-width="2"/>`
 }).join('')}
 <rect x="${x-20}" y="${foot}" width="${w+40}" height="14" rx="3" fill="#f6dfcb"/>
 <rect x="${x-36}" y="${foot+14}" width="${w+72}" height="14" rx="3" fill="${u(p,'c')}"/>
 <rect x="${x-52}" y="${foot+28}" width="${w+104}" height="14" rx="3" fill="#f2cfb2"/>
</g>`
}

function trophy(p,x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#${p}f)">
 <path d="M-36-46h-20c0 30 14 46 36 48M36-46h20c0 30-14 46-36 48" fill="none" stroke="#e38a12" stroke-width="8" stroke-linecap="round"/>
 <path d="M-42-62h84v28c0 32-18 52-42 54-24-2-42-22-42-54z" fill="${u(p,'y')}"/>
 <rect x="-8" y="18" width="16" height="24" fill="#d2780a"/>
 <rect x="-36" y="40" width="72" height="28" rx="6" fill="${u(p,'d')}"/>
 <rect x="-14" y="49" width="28" height="9" rx="3" fill="#ffb13c"/>
 <path d="M-22-50c-4 18-2 34 8 46" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/>
</g>`
}

function rosette(p,x,y,s=1){
 const pts=Array.from({length:32},(_,k)=>polar(0,0,k%2?50:57,k*11.25).join(',')).join(' ')
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#${p}f)">
 <path d="M-22 30-38 88l22-10 12 22 12-56zM22 30l16 58-22-10-12 22-12-56z" fill="#d94300"/>
 <polygon points="${pts}" fill="${u(p,'o')}" stroke="#ff7a24" stroke-width="5" stroke-linejoin="round"/>
 <circle r="36" fill="#fff4e8"/>
 <circle r="36" fill="none" stroke="#ffc796" stroke-width="3" stroke-dasharray="2 5"/>
 <path d="M-15 0l10 10 21-22" fill="none" stroke="#f05a0b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</g>`
}

// A small floating white tile with a line icon.
const chip=(p,x,y,size,icon,cls='')=>`<g class="sa-float ${cls}"><g transform="translate(${x} ${y})">
 <rect x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" rx="${f1(size*.28)}" fill="#fff" filter="url(#${p}f)"/>
 <g transform="translate(${f1(-size*.29)} ${f1(-size*.29)}) scale(${f1(size*.58/24*100)/100})" fill="none" stroke="#f05a0b" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon]}"/></g>
</g></g>`
// A round token, used for the orbiting institution icons.
const token=(p,icon,r=30)=>`<circle r="${r}" fill="#fff" filter="url(#${p}f)"/><circle r="${r-5}" fill="none" stroke="#ffd9bd" stroke-width="1.5"/>
 <g transform="translate(${f1(-r*.55)} ${f1(-r*.55)}) scale(${f1(r*1.1/24*100)/100})" fill="none" stroke="#f05a0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon]}"/></g>`
// A floating status pill: an orange disc with an icon, then a label.
function pill(p,x,y,text,icon='check',cls='d2'){
 const w=Math.round(text.length*8.6+64)
 return `<g class="sa-float ${cls}"><g transform="translate(${x} ${y})">
 <rect width="${w}" height="46" rx="23" fill="#fff" filter="url(#${p}f)"/>
 <circle cx="23" cy="23" r="15" fill="${u(p,'o')}"/>
 <g transform="translate(14.5 14.5) scale(.71)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon]}"/></g>
 <text x="46" y="29" font-family="Inter,Arial,sans-serif" font-weight="650" font-size="14" fill="#2a1d16">${text}</text>
</g></g>`
}

// The canvas of a hero scene.
const HERO='0 0 720 540'

// The result card's paper plane, banking away along a dotted trail.
const resultArt=p=>svg(p,'0 0 320 220',`
 <path class="sa-trail" d="M150 96C210 104 236 132 252 162S286 206 318 214" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2.5 9"/>
 <g class="sa-float">${`<g transform="translate(162 34) scale(-1.2 1.2) rotate(-8)">${planeShape(['#ffffff','#b7aca5','#ece5e0'])}</g>`}</g>
 ${sparkle(54,150,.7,'#ff8a3d','sa-twinkle')}${sparkle(250,40,.5,'#ffb06a','sa-twinkle d2')}`)

const planeMark=`<svg viewBox="0 0 80 64" aria-hidden="true"><g transform="translate(2 2)">${planeShape()}</g></svg>`
