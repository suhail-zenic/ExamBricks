// Drawings for the Solutions pages, built with js/components/drawing-kit.js.

/* ---------- Hero scenes (720 x 540) ---------- */
const heroScenes={
 solutions(p){
  const cx=410,cy=280
  const tokens=['headphones','plane','heart','hall'].map((icon,k)=>{
   const [x,y]=polar(cx,cy,222,-150+k*90)
   return `<g transform="translate(${x} ${y})"><g class="sa-upright">${token(p,icon,31)}</g></g>`
  }).join('')
  return svg(p,HERO,`${backdrop(p,cx,cy,190)}
   ${shade(p,410,470,230,20)}
   ${book(p,262,404,300,62,u(p,'d'),{label:'PTE'})}
   ${book(p,282,348,272,56,u(p,'o'),{label:'IELTS'})}
   ${book(p,252,296,292,52,u(p,'w'),{label:'OET · DET',ink:'#c2410c'})}
   ${cap(p,404,242,1.02,-5)}
   ${pencilCup(p,622,464,.86)}
   <g class="sa-orbit" style="transform-origin:${cx}px ${cy}px">${tokens}</g>
   ${sparkle(224,120,1.1,'#ff6a1a','sa-twinkle')}${sparkle(600,92,.7,'#ffad46','sa-twinkle d2')}${sparkle(170,330,.6,'#fff','sa-twinkle d3')}`)
 },
 coaching(p){
  return svg(p,HERO,`${backdrop(p,430,280,195)}
   ${shade(p,410,472,270,22)}
   ${laptop(p,330,236,330,(x,y,w,h)=>dashScreen(p,x,y,w,h))}
   ${book(p,92,404,276,58,u(p,'d'),{label:'PTE'})}
   ${book(p,114,348,244,56,u(p,'o'),{label:'IELTS'})}
   ${book(p,100,302,256,46,u(p,'w'))}
   ${cap(p,230,246,.85,-7)}
   ${pill(p,404,140,'Writing · Band 7.5','check')}
   ${chip(p,676,212,56,'mic','d3')}
   ${chip(p,140,190,52,'headphones')}
   ${sparkle(300,112,.9,'#ff6a1a','sa-twinkle')}${sparkle(640,120,.6,'#ffad46','sa-twinkle d2')}`)
 },
 consultancy(p){
  const cx=420,cy=258,r=136,rx=206,ry=60,tilt=-14
  const loop=`M${cx-rx} ${cy}A${rx} ${ry} 0 1 1 ${cx+rx} ${cy}A${rx} ${ry} 0 1 1 ${cx-rx} ${cy}`
  // The far half of the orbit, and the plane on it, pass behind the globe.
  const behind=`<mask id="${p}m" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="540"><rect width="720" height="540" fill="#fff"/><path transform="rotate(${tilt} ${cx} ${cy})" d="M${cx-r-2} ${cy}A${r+2} ${r+2} 0 0 1 ${cx+r+2} ${cy}z" fill="#000"/></mask>`
  const craft=`<g transform="rotate(19) scale(.62) translate(-39 -30)">${planeShape()}</g>`
  const flying=calm()
   ?`<g transform="translate(${f1(cx+rx*.62)} ${f1(cy+ry*.78)}) rotate(160)">${craft}</g>`
   :`<g>${craft}<animateMotion dur="11s" repeatCount="indefinite" rotate="auto" path="${loop}"/></g>`
  return svg(p,HERO,`${backdrop(p,420,270,196)}
   ${shade(p,420,470,230,20)}
   <path d="M600 92A196 196 0 0 1 600 352" fill="none" stroke="#ff9c5f" stroke-width="2" stroke-dasharray="4 8"/>
   ${globe(p,cx,cy,r)}
   <g mask="url(#${p}m)"><g transform="rotate(${tilt} ${cx} ${cy})">
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ff7a24" stroke-width="3" stroke-dasharray="7 9"/>
    ${flying}
   </g></g>
   ${book(p,470,422,210,44,u(p,'d'),{band:'#ff6a1a'})}
   ${book(p,488,382,180,40,u(p,'o'))}
   ${passport(p,236,396,-14,1)}
   ${chip(p,612,92,54,'check')}
   ${chip(p,672,214,54,'person','d2')}
   ${chip(p,612,338,54,'chart','d3')}
   ${sparkle(176,150,1,'#ff6a1a','sa-twinkle')}${sparkle(320,64,.65,'#ffad46','sa-twinkle d2')}`,behind)
 },
 nursing(p){
  const ecg=(x,y,w)=>`M${x} ${y}h40l10-26 14 52 12-40 8 14h26l8-12 8 12H${x+w}`
  const board=(x,y,w,h)=>`
   <rect x="${x+16}" y="${y+16}" width="42" height="42" rx="11" fill="#ffe8d6"/>
   <path d="M${x+33} ${y+25}h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="${u(p,'o')}"/>
   <rect x="${x+70}" y="${y+22}" width="${w-92}" height="10" rx="5" fill="#eadbd0"/>
   <rect x="${x+70}" y="${y+40}" width="${w-130}" height="10" rx="5" fill="#f3e6dc"/>
   <path d="${ecg(x+14,y+104,w-14)}" fill="none" stroke="#ffd6b8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
   <path class="sa-ecg" pathLength="1" d="${ecg(x+14,y+104,w-14)}" fill="none" stroke="#ff5a0a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
   ${[0,1,2].map(k=>{const cy=y+156+k*34;return (k<2
    ?`<rect x="${x+16}" y="${cy-10}" width="20" height="20" rx="6" fill="${u(p,'o')}"/><path d="M${x+21} ${cy}l3.5 3.5 6.5-7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
    :`<rect x="${x+17}" y="${cy-9}" width="18" height="18" rx="5" fill="none" stroke="#cdbcb0" stroke-width="2.5"/>`)
    +`<rect x="${x+48}" y="${cy-5}" width="${w-70-k*22}" height="10" rx="5" fill="#eadbd0"/>`}).join('')}`
  return svg(p,HERO,`${backdrop(p,420,280,196)}
   ${shade(p,420,474,250,20)}
   <path d="M336 138C268 112 222 174 232 246S272 382 238 416" fill="none" stroke="#1e1410" stroke-width="10" stroke-linecap="round"/>
   <path d="M336 138l-26-36M336 138l24-38" stroke="${u(p,'s')}" stroke-width="7" stroke-linecap="round"/>
   <circle cx="310" cy="102" r="6" fill="#1e1410"/><circle cx="360" cy="100" r="6" fill="#1e1410"/>
   <g filter="url(#${p}f)">
    <rect x="296" y="150" width="228" height="304" rx="20" fill="${u(p,'o')}"/>
    <rect x="310" y="176" width="200" height="264" rx="10" fill="#fffdfa"/>
    <rect x="370" y="136" width="80" height="36" rx="12" fill="${u(p,'d')}"/>
    <circle cx="410" cy="148" r="6.5" fill="#ffb27a"/>
   </g>
   ${board(310,176,200,264)}
   <g filter="url(#${p}f)"><circle cx="236" cy="428" r="27" fill="${u(p,'s')}"/><circle cx="236" cy="428" r="17" fill="#e4e8ec"/><circle cx="236" cy="428" r="6" fill="#1e1410"/></g>
   ${heart(p,616,214,.95)}
   ${medkit(p,606,412,.92)}
   ${pill(p,118,96,'OET · Grade B','check','d3')}
   ${sparkle(560,90,.9,'#ff6a1a','sa-twinkle')}${sparkle(196,250,.6,'#ffad46','sa-twinkle d2')}`)
 },
 colleges(p){
  return svg(p,HERO,`${backdrop(p,440,280,196)}
   ${shade(p,450,474,260,20)}
   ${hall(p,334,264,272)}
   ${book(p,150,414,206,50,u(p,'d'),{label:'IELTS'})}
   ${book(p,168,368,184,46,u(p,'o'))}
   ${cap(p,262,318,.76,-8)}
   <g class="sa-float d3"><g transform="translate(560 96)">
    <path d="M0 18A18 18 0 0 1 18 0h84a18 18 0 0 1 18 18v42a18 18 0 0 1-18 18H44l-22 20 4-20h-8A18 18 0 0 1 0 60z" fill="${u(p,'o')}" filter="url(#${p}f)"/>
    <text x="60" y="51" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="28" fill="#fff">Aa</text>
   </g></g>
   ${chip(p,236,196,58,'headphones','d2')}
   ${pill(p,330,72,'IELTS · PTE · DET','layers','')}
   ${sparkle(176,300,.8,'#ff6a1a','sa-twinkle')}${sparkle(690,250,.6,'#ffad46','sa-twinkle d2')}`)
 }
}

/* ---------- Card badges (220 x 170) ---------- */
// Each institution has a small emblem: an orange sun with a ring swept around it.
function badgeArt(id,p){
 // The far half of the ring is drawn before the sun, the near half after it.
 const ring=near=>`<path transform="rotate(-10 110 118)" d="${near?'M202 118A92 24 0 0 1 18 118':'M18 118A92 24 0 0 1 202 118'}" fill="none" stroke="${u(p,'o')}" stroke-width="7" stroke-linecap="round" opacity="${near?1:.55}"/>`
 const art={
  coaching:`<g transform="rotate(10 156 66)" filter="url(#${p}f)"><rect x="122" y="22" width="70" height="88" rx="9" fill="#fff"/>
    <text x="157" y="58" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="16" fill="#f05a0b">IELTS</text>
    <text x="157" y="86" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="19" fill="#1d1410">PTE</text></g>
    ${headphones(p,94,84,.6,-6)}`,
  consultancy:`${globe(p,116,86,52)}
    <path d="M60 38C90 10 150 6 172 30" fill="none" stroke="#ff7a24" stroke-width="2" stroke-dasharray="3 5"/>
    ${plane(160,12,.46,8)}
    ${passport(p,64,112,-14,.5)}`,
  nursing:`<path d="M150 34c34 8 36 66 8 92" fill="none" stroke="#1e1410" stroke-width="6" stroke-linecap="round"/>
    <g filter="url(#${p}f)"><rect x="70" y="30" width="88" height="112" rx="12" fill="${u(p,'o')}"/>
    <rect x="78" y="44" width="72" height="90" rx="6" fill="#fffdfa"/><rect x="96" y="22" width="36" height="16" rx="6" fill="${u(p,'d')}"/></g>
    <path d="M108 56h12v10h10v12h-10v10h-12V78H98V66h10z" fill="${u(p,'o')}"/>
    <path d="M86 108h56M86 120h38" stroke="#eadbd0" stroke-width="6" stroke-linecap="round"/>
    <circle cx="158" cy="128" r="13" fill="${u(p,'s')}" filter="url(#${p}f)"/><circle cx="158" cy="128" r="5" fill="#1e1410"/>`,
  colleges:`<g transform="translate(69 65) scale(.48)">${hall(p,0,0,180)}</g>${cap(p,74,56,.4,-14)}`
 }[id]
 return `<span class="sol-badge" aria-hidden="true">${svg(p,'0 0 220 170',`
  ${ring(false)}
  <circle cx="112" cy="88" r="60" fill="${u(p,'o')}"/>
  <circle cx="92" cy="66" r="34" fill="#fff" opacity=".14"/>
  ${art}
  ${ring(true)}
  ${burst(178,26,.62,-8)}`)}</span>`
}

/* ---------- Section artwork (400 x 300) ---------- */
const SPOT='0 0 400 300'
const spotArt={
 coaching:{
  pains:p=>svg(p,SPOT,`<circle cx="176" cy="168" r="120" fill="${u(p,'c')}"/>
   <path d="M56 168a120 120 0 0 0 120 120V168z" fill="${u(p,'o')}"/>
   <g transform="rotate(-4 196 146)" filter="url(#${p}f)">
    <rect x="82" y="62" width="232" height="164" rx="18" fill="${u(p,'d')}"/>
    <rect x="94" y="74" width="208" height="140" rx="9" fill="#fffdfa"/>
   </g>
   <g transform="rotate(-4 196 146)">${[0,1,2,3].map(k=>{const y=100+k*30;return (k===2
    ?`<circle cx="120" cy="${y}" r="10" fill="#ff8a52"/>`
    :`<circle cx="120" cy="${y}" r="9" fill="none" stroke="#cdbcb0" stroke-width="2.5"/>`)
    +`<rect x="142" y="${y-5}" width="${130-(k%2)*34}" height="10" rx="5" fill="${k===2?'#ffd9bd':'#eadbd0'}"/>`}).join('')}</g>
   ${headphones(p,322,150,.64,10)}
   ${pencil(p,104,262,186,-3)}
   ${burst(332,56,.9,-6)}`),
  helps:p=>svg(p,SPOT,`<circle cx="214" cy="156" r="122" fill="${u(p,'c')}"/>
   <g filter="url(#${p}f)">
    <rect x="98" y="46" width="256" height="190" rx="18" fill="#fff"/>
    <path d="M98 82V64a18 18 0 0 1 18-18h220a18 18 0 0 1 18 18v18z" fill="${u(p,'o')}"/>
   </g>
   ${[0,1,2].map(k=>`<circle cx="${334-k*16}" cy="64" r="4.5" fill="#fff"/>`).join('')}
   <circle cx="168" cy="156" r="46" fill="#ffe6cf"/>
   <circle cx="168" cy="156" r="23" fill="none" stroke="${u(p,'o')}" stroke-width="46" pathLength="100" stroke-dasharray="44 100" transform="rotate(-90 168 156)"/>
   <circle cx="168" cy="156" r="23" fill="none" stroke="#2b1d16" stroke-width="46" pathLength="100" stroke-dasharray="20 100" stroke-dashoffset="-44" transform="rotate(-90 168 156)"/>
   <circle cx="168" cy="156" r="46" fill="none" stroke="#fff" stroke-width="2"/>
   ${[70,100,58,86].map((h,k)=>`<rect class="sa-bar" style="--d:${f1(.25+k*.1)}s" x="${236+k*28}" y="${212-h}" width="18" height="${h}" rx="4" fill="${k===1?'#2b1d16':u(p,'o')}"/>`).join('')}
   <path d="M228 212h112" stroke="#ecd8c8" stroke-width="2"/>
   <g class="sa-float"><g filter="url(#${p}f)"><rect x="46" y="192" width="84" height="72" rx="18" fill="#fff4e8"/></g>
    <path class="sa-draw" pathLength="1" d="M64 244l16-16 12 10 22-22" fill="none" stroke="#f05a0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M104 216h10v10" fill="none" stroke="#f05a0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`)
 },
 consultancy:{
  pains:p=>svg(p,SPOT,`<circle cx="168" cy="152" r="132" fill="${u(p,'c')}"/>
   ${shade(p,196,272,150,14)}
   ${book(p,74,220,254,50,u(p,'o'),{band:'#1d1410'})}
   ${book(p,96,172,214,48,u(p,'o'),{band:'#1d1410'})}
   ${headphones(p,206,102,.98)}
   ${burst(306,58,1,-4)}
   ${sparkle(70,90,.8,'#ff6a1a','sa-twinkle')}`),
  helps:p=>svg(p,SPOT,`<circle cx="210" cy="150" r="126" fill="${u(p,'c')}"/>
   <g transform="rotate(6 224 150)" filter="url(#${p}f)">
    <path d="M142 40h118l42 42v168a12 12 0 0 1-12 12H142a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" fill="${u(p,'w')}"/>
    <path d="M260 40l42 42h-30a12 12 0 0 1-12-12z" fill="#ffcfa6"/>
   </g>
   <g transform="rotate(6 224 150)">
    <rect x="158" y="150" width="120" height="10" rx="5" fill="#eadbd0"/>
    <rect x="158" y="170" width="92" height="10" rx="5" fill="#f2e5db"/>
    ${[10,22,14,30,18,34,16,26,12,20,8].map((h,k)=>`<rect class="sa-wave" style="--d:${f1(-k*.13)}s" x="${160+k*11}" y="${222-h/2}" width="6" height="${h}" rx="3" fill="#2b1d16"/>`).join('')}
   </g>
   <ellipse cx="146" cy="96" rx="72" ry="20" transform="rotate(-14 146 96)" fill="none" stroke="#ffb35c" stroke-width="3"/>
   <g class="sa-float d2"><rect x="104" y="58" width="86" height="76" rx="20" fill="${u(p,'o')}" filter="url(#${p}f)"/>
    <text x="147" y="109" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="34" fill="#fff">AI</text></g>
   <g filter="url(#${p}f)"><circle cx="300" cy="238" r="34" fill="${u(p,'d')}"/></g>
   <circle cx="300" cy="238" r="34" fill="none" stroke="#ff7a24" stroke-width="5"/>
   <path d="M286 238l10 10 19-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
   ${sparkle(84,44,.9,'#ff6a1a','sa-twinkle')}${sparkle(214,26,.55,'#ffad46','sa-twinkle d2')}`)
 },
 nursing:{
  pains:p=>{
   const base=262,bars=[[66,170,'o'],[126,108,'c'],[186,96,'o'],[246,64,'c'],[306,34,'c']]
   const cube=([x,h,c],k)=>{
    const front=c==='o'?u(p,'o'):'#ffe6d0',side=c==='o'?'#c94100':'#f0c9a8',top=c==='o'?'#ffb46a':'#fff6ee'
    return `<g class="sa-bar" style="--d:${f1(.2+k*.08)}s"><rect x="${x}" y="${base-h}" width="46" height="${h}" rx="3" fill="${front}"/>
     <path d="M${x+46} ${base-h}l12-9v${h}l-12 9z" fill="${side}"/><path d="M${x} ${base-h}l12-9h46l-12 9z" fill="${top}"/></g>`
   }
   return svg(p,SPOT,`<circle cx="190" cy="176" r="112" fill="${u(p,'c')}"/>
    ${shade(p,200,266,170,12)}
    ${bars.map(cube).join('')}
    <path class="sa-draw" pathLength="1" d="M144 222C214 210 262 150 318 86" fill="none" stroke="${u(p,'o')}" stroke-width="14" stroke-linecap="round"/>
    <path d="M300 78l34-12-6 36z" fill="#ff6a1a"/>
    ${cap(p,92,58,.46,-8)}`)
  },
  helps:p=>svg(p,SPOT,`<circle cx="200" cy="152" r="126" fill="${u(p,'c')}"/>
   ${sheet(p,92,32,190,236,-6,5,k=>k===0||k===2?'tick':'box')}
   ${pencil(p,116,272,168,-10)}
   ${rosette(p,292,168,.95)}
   <g class="sa-float d3"><path d="M330 20l-26 46h20l-10 38 32-52h-20l14-32z" fill="${u(p,'o')}" filter="url(#${p}f)"/></g>
   ${sparkle(366,104,.75,'#ffad46','sa-twinkle')}`)
 },
 colleges:{
  pains:p=>svg(p,SPOT,`<circle cx="104" cy="190" r="106" fill="${u(p,'o')}"/>
   <circle cx="298" cy="94" r="82" fill="#ffe1c6"/>
   ${sheet(p,112,38,184,222,-10,5,k=>k===2?'dot':'ring')}
   ${pencil(p,318,42,184,114)}
   ${burst(300,30,.9,-10)}`),
  helps:p=>svg(p,SPOT,`<circle cx="206" cy="150" r="126" fill="${u(p,'c')}"/>
   <g transform="rotate(-8 230 130)"><rect x="128" y="60" width="210" height="138" rx="18" fill="${u(p,'d')}" filter="url(#${p}f)"/></g>
   <g transform="rotate(-4 196 164)" filter="url(#${p}f)">
    <rect x="84" y="102" width="224" height="132" rx="18" fill="${u(p,'w')}"/>
   </g>
   <g transform="rotate(-4 196 164)">
    <circle cx="136" cy="168" r="28" fill="${u(p,'o')}"/>
    <path d="M128 155v26l21-13z" fill="#fff"/>
    <rect x="180" y="150" width="104" height="10" rx="5" fill="#eadbd0"/>
    <rect x="180" y="170" width="76" height="10" rx="5" fill="#f2e5db"/>
    <rect x="180" y="190" width="92" height="8" rx="4" fill="#ffe0c6"/>
    <rect x="180" y="190" width="54" height="8" rx="4" fill="#ff7a24"/>
   </g>
   <g class="sa-float d2">${rosette(p,284,84,.5)}</g>
   ${trophy(p,318,206,.92)}
   ${sparkle(70,72,.85,'#ff6a1a','sa-twinkle')}`)
 }
}
