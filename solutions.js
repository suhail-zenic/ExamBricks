// Solutions pages: an overview of the institution types ExamBricks serves and
// one page for each. The copy lives here; app.js renders each section through
// solutionSection(). All artwork is inline SVG drawn in the brand palette, so
// it stays crisp at any size and can move (see the .sa-* rules in solutions.css).

// Pretty addresses (#solutions/coaching-institutes) map to internal page ids.
const solutionRoutes={
 'solutions/coaching-institutes':'coaching',
 'solutions/study-abroad-consultancies':'consultancy',
 'solutions/nursing-academies':'nursing',
 'solutions/colleges':'colleges'
}
function resolveRoute(route){
 const [page,slug,index]=route.split('/')
 const id=solutionRoutes[page+'/'+slug]
 return id?(index?id+'/'+index:id):route
}
const solutionUrl=id=>Object.keys(solutionRoutes).find(key=>solutionRoutes[key]===id)||'solutions'
const solutionOrder=['coaching','consultancy','nursing','colleges']

const solutionPages={
 solutions:{
  tab:'Solutions',name:'Solutions',
  title:['Exam Preparation Solutions for','Every Type of Institution'],
  intro:'Whether you run a single coaching centre or a network of branches, ExamBricks fits the way you already teach.'
 },
 coaching:{
  tab:'Coaching Institutes',name:'IELTS & PTE Coaching Institutes',
  title:['Software for IELTS and PTE','Coaching Institutes'],
  intro:'Your trainers are your strength. ExamBricks gives them back hours every week and gives your students the practice volume they need to reach their target score.',
  card:'Modernise your classes, cut marking time and prove results.',
  challenges:[
   'Trainers spend hours marking essays instead of teaching.',
   'Students get too little speaking practice.',
   'Paper mock tests do not reflect the computer-based exam.',
   'Hard to show parents and students clear progress.',
   'Competing with bigger brands that have their own apps.'
  ],
  helps:[
   ['spark','AI evaluation for writing and speaking within seconds.'],
   ['infinity','Unlimited computer-based practice and full mock tests.'],
   ['bars','Dashboards that show progress by student and batch.'],
   ['star','A modern, premium platform you can promote to new enquiries.'],
   ['people','Per-student pricing, so it scales with your admissions.']
  ],
  result:'A premium, technology-led academy experience, more confident students and results you can market, without hiring developers or buying expensive licences.'
 },
 consultancy:{
  tab:'Study-Abroad Consultancies',name:'Study-Abroad Consultancies',
  title:['Add Test Preparation to Your','Study-Abroad Consultancy'],
  intro:'Your students need a test score before they can apply. With ExamBricks you can offer professional test preparation in-house, instead of sending them elsewhere.',
  card:'Keep students in-house from test prep to admission.',
  challenges:[
   'Students leave to join separate coaching centres and may not come back.',
   'No in-house trainers or content for test prep.',
   'Visa and admission timelines depend on students hitting test deadlines.'
  ],
  helps:[
   ['layers','Ready-made IELTS, PTE and DET practice under one login.'],
   ['target','Track who is test-ready so you can plan applications.'],
   ['growth','A new revenue line with no content or tech investment.'],
   ['wallet','Pay only for the students you enrol.']
  ],
  result:'Students stay with you from first counselling session to admission, and you add test prep revenue to every file.'
 },
 nursing:{
  tab:'Nursing & Healthcare Academies',name:'Nursing & Healthcare Academies',
  title:['Solutions for Nursing &','Healthcare Academies'],
  intro:'Nurses preparing to work overseas need the right grade, the first time. ExamBricks helps your academy deliver focused OET practice at scale.',
  card:'OET preparation built for healthcare careers.',
  challenges:[
   'Letter writing needs detailed, time-consuming feedback.',
   'Nurses on shifts struggle to attend fixed classes.',
   'Hard to judge when a candidate is ready to book the exam.'
  ],
  helps:[
   ['letter','AI feedback on referral and discharge letters.'],
   ['clock','Practise any time, around shift patterns.'],
   ['target','Mock test scores that show test-readiness.'],
   ['globe','IELTS also available for candidates choosing that route.']
  ],
  result:'More candidates reaching their required grade, faster, so they can move forward with registration and overseas careers.'
 },
 colleges:{
  tab:'Colleges & Universities',name:'Colleges & Universities',
  title:['English Test Preparation for','Colleges and Universities'],
  intro:'Support students planning postgraduate study or careers abroad with structured, AI-powered English test preparation.',
  card:'English proficiency practice for outgoing students.',
  challenges:[
   'Growing student demand for study-abroad support.',
   'No dedicated test-prep faculty.',
   'Need to show placement and progression outcomes.'
  ],
  helps:[
   ['layers','Turn-key IELTS, PTE and DET practice for any department.'],
   ['coupon','Credits assigned to students in minutes.'],
   ['report','Reports for placement and international offices.']
  ],
  result:'A premium, technology-led academy experience, more confident students and results you can market, without hiring developers or buying expensive licences.'
 }
}

// Register the pages with the site data, so routing and search find them.
// Each entry is one rendered section; its lines hold the searchable text.
for(const [id,page] of Object.entries(solutionPages)){
 const line=text=>[0,0,text]
 const hero=[0,[line(page.title.join('\n')),line(page.intro)]]
 sections[id]=id==='solutions'
  ?[hero,[0,solutionOrder.map(key=>line(solutionPages[key].name+'. '+solutionPages[key].card))]]
  :[hero,
    [0,[line('The Challenges You Face'),...page.challenges.map(line)]],
    [0,[line('How ExamBricks Helps'),...page.helps.map(([,text])=>line(text))]],
    [0,[line('The Result'),line(page.result)]],
    [0,[line('Explore Other Solutions')]]]
}

/* ---------- Line icons (24-unit grid) ---------- */
const solIcons={
 spark:'M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
 infinity:'M8 8.5a3.5 3.5 0 1 0 0 7c2.4 0 4-2.2 4-3.5s1.6-3.5 4-3.5a3.5 3.5 0 1 1 0 7c-2.4 0-4-2.2-4-3.5S10.4 8.5 8 8.5z',
 bars:'M5 20v-6M12 20V5M19 20v-9M3 20h18',
 star:'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z',
 people:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 13.5a6.5 6.5 0 0 1 3.5 6.5',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 target:'M20 12a8 8 0 1 1-8-8M16 12a4 4 0 1 1-4-4M12 12l7-7M16 5h3v3',
 growth:'M3 21h18M6 17v-3M11 17v-6M16 17v-4M4 11l6-5 4 3 6-5M16.5 4H20v3.5',
 wallet:'M3 7.5h16.5A1.5 1.5 0 0 1 21 9v10a1.5 1.5 0 0 1-1.5 1.5H3zM3 7.5 16 3.5v4M16.5 14h1.5',
 letter:'M3 6h18v13H3zM3 7l9 6.5L21 7',
 clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
 globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18',
 coupon:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14.5 7v2M14.5 11v2M14.5 15v2',
 report:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h4',
 paper:'M6 3h8.5L19 7.5V21H6zM14 3v5h5M9 13h7M9 17h5',
 headphones:'M4 15v-3a8 8 0 0 1 16 0v3M4 13h3.5v7H4zM16.5 13H20v7h-3.5z',
 plane:'M3 12.5 21 4l-5 16-4.2-6.3zM11.8 13.7 21 4',
 heart:'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20zM12 10v5M9.5 12.5h5',
 hall:'M3 9 12 4l9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18',
 check:'M5 12.5l4.5 4.5L19 7.5',
 person:'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 21a7.5 7.5 0 0 1 15 0',
 chart:'M5 20v-6M12 20V6M19 20v-10M3 20h18',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21'
}
const solIcon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${solIcons[name]}"/></svg>`

/* ---------- SVG drawing kit ---------- */
const f1=n=>Math.round(n*10)/10
const u=(p,k)=>`url(#${p}${k})`
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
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
 <g transform="translate(${f1(-size*.29)} ${f1(-size*.29)}) scale(${f1(size*.58/24*100)/100})" fill="none" stroke="#f05a0b" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${solIcons[icon]}"/></g>
</g></g>`
// A round token, used for the orbiting institution icons.
const token=(p,icon,r=30)=>`<circle r="${r}" fill="#fff" filter="url(#${p}f)"/><circle r="${r-5}" fill="none" stroke="#ffd9bd" stroke-width="1.5"/>
 <g transform="translate(${f1(-r*.55)} ${f1(-r*.55)}) scale(${f1(r*1.1/24*100)/100})" fill="none" stroke="#f05a0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${solIcons[icon]}"/></g>`
// A floating status pill: an orange disc with an icon, then a label.
function pill(p,x,y,text,icon='check',cls='d2'){
 const w=Math.round(text.length*8.6+64)
 return `<g class="sa-float ${cls}"><g transform="translate(${x} ${y})">
 <rect width="${w}" height="46" rx="23" fill="#fff" filter="url(#${p}f)"/>
 <circle cx="23" cy="23" r="15" fill="${u(p,'o')}"/>
 <g transform="translate(14.5 14.5) scale(.71)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${solIcons[icon]}"/></g>
 <text x="46" y="29" font-family="Inter,Arial,sans-serif" font-weight="650" font-size="14" fill="#2a1d16">${text}</text>
</g></g>`
}

/* ---------- Hero scenes (720 x 540) ---------- */
const HERO='0 0 720 540'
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

// The result card's paper plane, banking away along a dotted trail.
const resultArt=p=>svg(p,'0 0 320 220',`
 <path class="sa-trail" d="M150 96C210 104 236 132 252 162S286 206 318 214" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2.5 9"/>
 <g class="sa-float">${`<g transform="translate(162 34) scale(-1.2 1.2) rotate(-8)">${planeShape(['#ffffff','#b7aca5','#ece5e0'])}</g>`}</g>
 ${sparkle(54,150,.7,'#ff8a3d','sa-twinkle')}${sparkle(250,40,.5,'#ffb06a','sa-twinkle d2')}`)

const bridgePlane=`<svg viewBox="0 0 80 64" aria-hidden="true"><g transform="translate(2 2)">${planeShape()}</g></svg>`

/* ---------- Sections ---------- */
function solutionHero(id){
 const page=solutionPages[id]
 const words=page.title[0].split(' ').map((word,i)=>`<b style="--word:${i}">${word}</b>`).join(' ')
 const kicker=id==='solutions'
  ?'<span class="sol-dot" aria-hidden="true"></span>Solutions'
  :`<a href="#solutions">Solutions</a><i aria-hidden="true">/</i>${page.name}`
 const buttons=id==='solutions'
  ?[['solutions/1','Find Your Solution'],['request-a-demo','Request a Demo']]
  :[['request-a-demo','Request a Demo'],['partner-with-us','Partner with Us']]
 return `<section id="${id}0" class="hero sol-hero" data-sol="${id}">
  <figure class="hero-art sol-scene" aria-hidden="true">${heroScenes[id]('h'+id)}</figure>
  <div><p class="sol-kicker">${kicker}</p><h1>${words}<br><span>${page.title[1]}</span></h1>
  <p>${page.intro}</p>
  <div class="actions">${buttons.map(([url,label])=>`<a href="#${url}">${label} <span aria-hidden="true">${url==='solutions/1'?'↓':'→'}</span></a>`).join('')}</div></div>
 </section>`
}

function solutionsOverview(){
 const perks=[['spark','AI writing & speaking evaluation'],['paper','Computer-based mock tests'],['bars','Progress by student & batch'],['people','Per-student pricing']]
 return `<div class="sol-intro"><p class="sol-eyebrow">Choose your institution</p><h2>Find the Right Fit for Your Institution</h2>
  <p>One AI-powered platform, shaped around four kinds of institution. Pick yours to see the challenges we solve and what changes for your learners.</p></div>
 <div class="sol-grid">${solutionOrder.map((key,j)=>{
  const page=solutionPages[key]
  return `<a class="sol-card" href="#${solutionUrl(key)}" style="--i:${j}">
   <span class="sol-num" aria-hidden="true">0${j+1}</span>${badgeArt(key,'b'+key)}
   <h3>${page.name}</h3><p>${page.card}</p>
   <span class="sol-go">Explore solution <span aria-hidden="true">→</span></span>
  </a>`}).join('')}</div>
 <div class="sol-included"><p>Included in every solution</p><ul class="sol-perks">${perks.map(([icon,label])=>`<li>${solIcon(icon)}${label}</li>`).join('')}</ul></div>
 <div class="sol-cta-row"><a class="cta sol-demo" href="#request-a-demo">Find Your Solution – Request a Demo <span aria-hidden="true">→</span></a></div>`
}

function solutionSection(id,i){
 const page=solutionPages[id]
 if(i===0)return solutionHero(id)
 let body=''
 if(id==='solutions')body=solutionsOverview()
 else if(i===1)body=`<div class="sol-block sol-pains-block">
  <div class="sol-art">${spotArt[id].pains('p'+id)}</div>
  <div><p class="sol-eyebrow">Sound familiar?</p><h2>The Challenges You Face</h2>
  <ol class="sol-list sol-pains">${page.challenges.map((text,j)=>`<li><b aria-hidden="true">${String(j+1).padStart(2,'0')}</b><span>${text}</span></li>`).join('')}</ol></div>
 </div>`
 else if(i===2)body=`<div class="sol-bridge" aria-hidden="true"><i></i><span>${bridgePlane}With ExamBricks</span><i></i></div>
 <div class="sol-block sol-helps-block">
  <div><p class="sol-eyebrow">What changes</p><h2>How ExamBricks Helps</h2>
  <ul class="sol-list sol-fixes">${page.helps.map(([icon,text])=>`<li><i>${solIcon(icon)}</i><span>${text}</span></li>`).join('')}</ul></div>
  <div class="sol-art">${spotArt[id].helps('f'+id)}</div>
 </div>`
 else if(i===3)body=`<div class="sol-result">
  <div><p class="sol-eyebrow">The outcome</p><h2>The Result</h2><p>${page.result}</p>
  <a class="cta" href="#request-a-demo">Book Your Free Demo <span aria-hidden="true">→</span></a></div>
  <div class="sol-flight">${resultArt('r'+id)}</div>
 </div>`
 else if(i===4)body=`<div class="sol-more-head"><div><p class="sol-eyebrow">Keep exploring</p><h2>Explore Other Solutions</h2></div>
  <a class="sol-all" href="#solutions">All solutions <span aria-hidden="true">→</span></a></div>
 <div class="sol-more">${solutionOrder.filter(key=>key!==id).map(key=>`<a href="#${solutionUrl(key)}">${badgeArt(key,'m'+id+key)}
  <span><b>${solutionPages[key].name}</b><small>${solutionPages[key].card}</small></span></a>`).join('')}</div>`
 return `<div class="screen"><section id="${id}${i}" class="sol-sec">${body}</section></div>`
}
