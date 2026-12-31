// The results page of every free test.

// A small score ring for the result tiles.
function ftMini(pct,inner){
 return `<span class="ft-gauge"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" class="ft-gauge-bg"/><circle cx="50" cy="50" r="42" class="ft-gauge-fg" pathLength="100" style="--off:${f1(100-ftClamp(pct)*100)}"/></svg><span class="ft-gauge-in">${inner}</span></span>`
}
const ftScaleMax={ielts:9,pte:90,dte:160}

// The student illustration on the result card, with a headset for listening and speaking.
function ftAvatar(skill){
 const headset=skill==='listening'||skill==='speaking'
 return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="ft-av-shirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2b"/><stop offset="1" stop-color="#e0480a"/></linearGradient></defs>
  <circle cx="60" cy="60" r="58" fill="#fff3e8"/>
  <path d="M18 122c2-24 18-38 42-38s40 14 42 38z" fill="url(#ft-av-shirt)"/>
  <path d="M52 76h16v12c0 4-16 4-16 0z" fill="#e9b48c"/>
  <path d="M50 86l10 9 10-9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="60" cy="56" r="19" fill="#f6c9a2"/>
  <path d="M40 54c-1-15 9-24 21-24 13 0 22 9 20 23-3-6-9-10-16-11-6 4-15 7-25 12z" fill="#2a1a12"/>
  <circle cx="53" cy="58" r="2" fill="#2a1a12"/><circle cx="67" cy="58" r="2" fill="#2a1a12"/>
  <path d="M54 65c3 3 9 3 12 0" fill="none" stroke="#2a1a12" stroke-width="2" stroke-linecap="round"/>
  <circle cx="48" cy="63" r="3" fill="#ff9e72" opacity=".45"/><circle cx="72" cy="63" r="3" fill="#ff9e72" opacity=".45"/>
  ${headset?`<path d="M39 58c0-15 9-24 21-24s21 9 21 24" fill="none" stroke="#1d140f" stroke-width="4" stroke-linecap="round"/>
  <rect x="34" y="53" width="9" height="15" rx="4" fill="#1d140f"/><rect x="77" y="53" width="9" height="15" rx="4" fill="#1d140f"/>
  <path d="M39 67c2 7 8 10 14 10" fill="none" stroke="#1d140f" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="77" r="2.6" fill="#f05a0b"/>`
  :`<circle cx="53" cy="58" r="6" fill="none" stroke="#1d140f" stroke-width="2"/><circle cx="67" cy="58" r="6" fill="none" stroke="#1d140f" stroke-width="2"/><path d="M59 58h2" stroke="#1d140f" stroke-width="2"/>`}
  <path d="M30 108c10-9 50-9 60 0-6 7-54 7-60 0z" fill="#ff9a4d"/>
  <path d="M36 104c8 2 16 7 22 11M84 104c-8 2-16 7-22 11" fill="none" stroke="#d9480a" stroke-width="2" stroke-linecap="round"/>
 </svg>`
}

// Shrinks any ring value that is too wide for its circle, at every screen size.
function ftFitRings(root){
 root.querySelectorAll('.ft-gauge').forEach(ring=>{
  const b=ring.querySelector('.ft-gauge-in>b')
  if(!b)return
  // Measure with the final value, even while the score is still counting up.
  const num=b.querySelector('[data-final]'),shown=num?.textContent
  if(num)num.textContent=num.dataset.final
  b.style.fontSize=''
  const room=ring.clientWidth*.6,w=b.scrollWidth
  if(num)num.textContent=shown
  if(w>room)b.style.fontSize=f1(parseFloat(getComputedStyle(b).fontSize)*room/w)+'px'
 })
}
function ftCarousel(box){
 const track=box.querySelector('.ft-cm-track'),slides=[...track.children],dots=[...box.querySelectorAll('.ft-cm-dots button')]
 const prev=box.querySelector('.ft-cm-prev'),next=box.querySelector('.ft-cm-next'),count=box.querySelector('.ft-cm-count')
 let k=0
 const go=n=>{
  k=Math.max(0,Math.min(slides.length-1,n))
  track.style.setProperty('--k',k)
  slides.forEach((sl,i)=>sl.toggleAttribute('aria-hidden',i!==k))
  dots.forEach((d,i)=>i===k?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'))
  prev.disabled=k===0;next.disabled=k===slides.length-1
  count.textContent=`${k+1} / ${slides.length}`
 }
 prev.onclick=()=>go(k-1);next.onclick=()=>go(k+1)
 dots.forEach((d,i)=>d.onclick=()=>go(i))
 box.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')go(k-1);else if(ev.key==='ArrowRight')go(k+1)})
 let x0=null
 box.addEventListener('pointerdown',ev=>{x0=ev.clientX})
 box.addEventListener('pointerup',ev=>{if(x0!==null&&Math.abs(ev.clientX-x0)>40)go(k+(ev.clientX<x0?1:-1));x0=null})
}
function ftResults(result,used){
 const {exam,skill,test,key}=ftRun
 const e=ftExams[exam],s=ftSkills[skill],productive=ftIsProductive(skill)
 let pct,marks=null,facts,breakdown,review
 if(result.kind==='objective'){
  const earned=result.rows.reduce((a,r)=>a+r.earned,0),total=result.rows.reduce((a,r)=>a+r.total,0)
  pct=total?earned/total:0
  marks=[earned,total]
  const correct=result.rows.filter(r=>r.earned===r.total).length
  facts=[['Total number of questions',result.rows.length],['Questions attempted',result.rows.filter(r=>r.tried).length],['Fully correct answers',correct]]
  breakdown=test.parts.map((part,pi)=>{
   const rs=result.rows.filter(r=>r.part===pi),a=rs.reduce((x,r)=>x+r.earned,0),b=rs.reduce((x,r)=>x+r.total,0)
   return [ftPT(part,pi)+' · '+part.type,b?a/b:0,`${a}/${b}`]
  })
  review=result.rows.map(r=>{
   const state=r.earned===r.total?'ok':r.earned>0?'half':'no'
   const show=r.item.q||(r.item.t==='dict'?'Dictation':'')
   return `<article class="ft-rev ft-${state}">
    <span class="ft-rmark" aria-hidden="true">${state==='ok'?'✓':state==='half'?'½':'✕'}</span>
    <div><p class="ft-rq"><b>${r.n}.</b> ${r.item.t==='cloze'||r.item.t==='order'||r.item.t==='words'?r.item.q:show}${r.total>1?` <em>${r.earned}/${r.total} marks</em>`:''}</p>
    <p><span class="ft-rl">Your answer</span>${r.yours?(r.item.t==='cloze'?r.yours:escapeHtml(r.yours)):'<i>No answer</i>'}</p>
    ${state==='ok'&&r.item.t!=='dict'?'':`<p><span class="ft-rl">Correct answer</span>${r.right}</p>`}
    ${r.item.why?`<p class="ft-why">${r.item.why}</p>`:''}</div>
   </article>`
  }).join('')
  const scripts=test.parts.filter(p=>p.audio).map(p=>`<h4>${p.title}</h4>${p.audio.map(([who,t])=>`<p><b>${who}:</b> ${t}</p>`).join('')}`).join('')
   +test.parts.flatMap(p=>p.items.filter(it=>it.say&&it.t!=='dict')).map((it,k)=>`<p><b>Clip ${k+1}:</b> ${ftLinesOf(it.say).map(l=>l[1]).join(' ')}</p>`).join('')
  if(scripts)review+=`<details class="ft-trans"><summary>${iconSvg('headphones')}Show the transcripts</summary><div>${scripts}</div></details>`
 }else if(result.kind==='writing'){
  const weight=r=>r.item.min,wsum=result.rows.reduce((a,r)=>a+weight(r),0)
  pct=result.rows.reduce((a,r)=>a+r.pct*weight(r),0)/wsum
  const words=result.rows.reduce((a,r)=>a+r.n,0)
  facts=[['Total number of tasks',result.rows.length],['Tasks attempted',result.rows.filter(r=>r.n).length],['Words written',words]]
  const labels=result.rows[0].crit.map(c=>c.label)
  breakdown=labels.map((label,k)=>{const v=result.rows.reduce((a,r)=>a+r.crit[k].v*weight(r),0)/wsum;return [label,v,ftScale(exam,v,true)]})
  review=result.rows.map(r=>`<article class="ft-rev ft-wrev">
   <div><p class="ft-rq"><b>${ftPT(test.parts[r.part],r.part)}</b> · ${test.parts[r.part].type} <em>${e.unit} ${ftScale(exam,r.pct,true)}</em></p>
   <p class="ft-why">${r.item.prompt}</p>
   <div class="ft-crit">${r.crit.map(c=>`<span><small>${c.label}</small><i style="--v:${f1(c.v)}"></i></span>`).join('')}</div>
   ${r.notes.length?`<ul class="ft-tips">${r.notes.map(t=>`<li>${t}</li>`).join('')}</ul>`:'<p class="ft-good">Well organised and on task. Keep it up.</p>'}
   <details class="ft-trans"><summary>${iconSvg('pen')}Your answer (${r.n} words)</summary><div><p class="ft-mine">${escapeHtml(r.text||'No answer').replace(/\n/g,'<br>')}</p></div></details>
   ${r.item.model?`<details class="ft-trans"><summary>${iconSvg('star')}Model answer</summary><div>${r.item.model.split('\n').filter(Boolean).map(p=>`<p>${p}</p>`).join('')}</div></details>`:''}
   </div></article>`).join('')
 }else{
  pct=result.rows.reduce((a,r)=>a+r.pct,0)/Math.max(1,result.rows.length)
  const spoken=result.rows.reduce((a,r)=>a+r.secs,0),words=result.rows.reduce((a,r)=>a+r.words,0)
  facts=[['Total number of tasks',ftRun.tasks?.length||result.rows.length],['Tasks answered',result.rows.filter(r=>r.secs>=2||r.words).length],['Speaking time',ftDur(spoken)],['Words recognised',words]]
  breakdown=test.parts.map((part,pi)=>{const rs=result.rows.filter(r=>r.part===pi);if(!rs.length)return null;const v=rs.reduce((a,r)=>a+r.pct,0)/rs.length;return [ftPT(part,pi)+' · '+part.type,v,ftScale(exam,v,true)]}).filter(Boolean)
  review=result.rows.map((r,k)=>`<article class="ft-rev ft-wrev">
   <div><p class="ft-rq"><b>Task ${k+1}</b> · ${r.item.label} <em>${e.unit} ${ftScale(exam,r.pct,true)}</em></p>
   <p class="ft-why">${r.item.text||r.item.prompt||ftLinesOf(r.item.say).map(l=>l[1]).join(' ')}</p>
   <div class="ft-mets">${r.mets.map(([label,v])=>`<span><b>${v}</b><small>${label}</small></span>`).join('')}</div>
   ${r.url?`<audio controls src="${r.url}" preload="metadata"></audio>`:''}
   <p class="ft-mine"><span class="ft-rl">${r.typed?'You typed':'Transcript'}</span>${r.transcript?escapeHtml(r.transcript):'<i>No speech was recognised.</i>'}</p>
   ${r.notes.length?`<ul class="ft-tips">${r.notes.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}
   </div></article>`).join('')
 }
 const score=ftScale(exam,pct,productive)
 ftSave(key,score,pct)
 const others=Object.keys(ftSkills).filter(k=>k!==skill)
 const nextSkill=others[(Object.keys(ftSkills).indexOf(skill))%others.length]
 const nextLabel=`${e.code} ${ftSkills[nextSkill].label}`
 const max=ftScaleMax[exam],allowed=(test.minutes||0)*60
 // Time reads as 56 sec, 12:05 min or 1:05 hrs, with the unit on its own line so it always fits the ring.
 const pad=n=>String(n).padStart(2,'0')
 const clock=t=>t<60?[t,'sec']:t<3600?[`${Math.floor(t/60)}:${pad(t%60)}`,'min']:[`${Math.floor(t/3600)}:${pad(Math.floor(t%3600/60))}`,'hrs']
 const [tVal,tUnit]=clock(used)
 const won=marks?marks[0]/Math.max(1,marks[1]):pct
 const attained=marks?`${marks[0]}<small>/${marks[1]}</small>`:`${Math.round(pct*100)}<small>%</small>`
 const lost=marks?`${marks[1]-marks[0]}<small>/${marks[1]}</small>`:`${100-Math.round(pct*100)}<small>%</small>`
 const comments=ftComments({exam,skill,pct,score,result,test,used,allowed,nextLabel})
 // Streamers, dots and stars that burst out around the student.
 const confetti=Array.from({length:22},(_,i)=>{
  const a=-172+i*(164/21)+(i%3)*3,d=58+(i*37%5)*14,kind=['ft-cf-line','ft-cf-dot','ft-cf-star','ft-cf-line','ft-cf-sq'][i%5]
  return `<i class="${kind}" style="--a:${f1(a)}deg;--d:${d}px;--c:${['#ffb14b','#fff','#ff6a1a','#ffd36b','#ff9e72'][i%5]};--t:${(i%6)*.04}s"></i>`
 }).join('')
 $('main').innerHTML=`<div class="ft-page ft-result">${ftTopBack()}
  <section class="ft-report" aria-labelledby="ft-res-title">
   <div class="ft-rep-top">
    <p class="ft-rep-tag">${iconSvg(s.icon)}${e.code} ${s.label} · Free test result</p>
    <div class="ft-rep-art"><div class="ft-confetti" aria-hidden="true">${confetti}</div><div class="ft-avatar">${ftAvatar(skill)}</div></div>
   </div>
   <div class="ft-rep-body">
    <h1 id="ft-res-title" tabindex="-1">${ftHeadline(pct)}</h1>
    <p class="ft-rep-sub">You have completed the ${e.code} ${s.label} free test.</p>
    ${productive?`<p class="ft-rep-note">${iconSvg('spark')}Instant indicative score from ${skill==='writing'?'text':'speech'} analysis</p>`:''}
    <div class="ft-tiles">
     <div class="ft-tile ft-t-time" style="--i:0">${ftMini(allowed?used/allowed:1,`<b>${tVal}</b><small class="ft-gauge-unit">${tUnit}</small>`)}<span>${iconSvg('clock')}Time taken</span><small>${allowed?`of ${Math.round(allowed/60)} min`:'total time'}</small></div>
     <div class="ft-tile ft-t-won" style="--i:1">${ftMini(won,`<b>${attained}</b>`)}<span>Attained score</span><small>${marks?'marks':'of the marks'}</small></div>
     <div class="ft-tile ft-t-lost" style="--i:2">${ftMini(1-won,`<b>${lost}</b>`)}<span>Lost score</span><small>${marks?'marks':'of the marks'}</small></div>
     <div class="ft-tile ft-t-main" style="--i:3">${ftMini(parseFloat(score)/max,`<b><span class="ft-num" data-final="${score}">${score}</span><small>/${max}</small></b>`)}<span>${exam==='ielts'?'Overall band':'Overall score'}</span><small>${productive?'Indicative · ':''}${e.scale}</small></div>
    </div>
    <dl class="ft-rep-rows">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="ft-rep-actions">
     <a class="ft-btn ft-ghost" href="#free-tests">${iconSvg('back')}Back to free tests</a>
     <button type="button" class="ft-btn ft-view">${iconSvg('chart')}View analytics</button>
    </div>
    <p class="ft-rep-links"><button type="button" class="ft-retake">${iconSvg('replay')}Retake this test</button><a href="#test/${exam}/${nextSkill}">Next: ${nextLabel}${iconSvg('arrow')}</a></p>
   </div>
  </section>
  <section class="ft-comments" aria-roledescription="carousel" aria-labelledby="ft-cm-title">
   <div class="ft-cm-head"><h2 id="ft-cm-title">${iconSvg('chat')}Comments</h2><span class="ft-cm-count" aria-live="polite">1 / ${comments.length}</span></div>
   <div class="ft-cm-view"><div class="ft-cm-track">${comments.map((c,i)=>`<article class="ft-cm ft-tone-${c.tone}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${comments.length}"${i?' aria-hidden="true"':''}>
     <span class="ft-cm-ico">${iconSvg(c.icon)}</span><div><span class="ft-cm-tag">${c.tag}</span><h3>${c.t}</h3><p>${c.x}</p>${c.meter!=null?`<span class="ft-cm-meter" style="--v:${f1(ftClamp(c.meter))}"><i></i><b>${c.mtxt||Math.round(ftClamp(c.meter)*100)+'%'}</b></span>`:''}</div></article>`).join('')}</div></div>
   <button type="button" class="ft-cm-nav ft-cm-prev" aria-label="Previous comment" disabled>${iconSvg('back')}</button>
   <button type="button" class="ft-cm-nav ft-cm-next" aria-label="Next comment">${iconSvg('arrow')}</button>
   <div class="ft-cm-dots">${comments.map((_,i)=>`<button type="button" aria-label="Comment ${i+1}"${i?'':' aria-current="true"'}></button>`).join('')}</div>
  </section>
  <section class="ft-block" id="ft-analytics" aria-labelledby="ft-bd"><h2 id="ft-bd">Analytics · ${productive&&skill==='writing'?'score by criterion':'score by part'}</h2>
   <div class="ft-bars">${breakdown.map(([label,v,txt],i)=>`<div class="ft-barrow" style="--v:${f1(v)};--i:${i}"><span>${label}</span><i></i><b>${txt}</b></div>`).join('')}</div>
  </section>
  <section class="ft-block" aria-labelledby="ft-rv"><h2 id="ft-rv">${result.kind==='objective'?'Answer review':'Task feedback'}</h2>${review}</section>
  <section class="ft-block ft-more"><h2>Try another free test</h2><div class="ft-morelinks">${Object.entries(ftExams).flatMap(([ek,ex])=>Object.entries(ftSkills).filter(([sk])=>!(ek===exam&&sk===skill)).map(([sk,si])=>[ek,ex,sk,si])).filter(([ek])=>ek===exam).concat(Object.entries(ftExams).filter(([ek])=>ek!==exam).map(([ek,ex])=>[ek,ex,skill,s])).map(([ek,ex,sk,si])=>`<a href="#test/${ek}/${sk}">${iconSvg(si.icon)}<span><b>${ex.code} ${si.label}</b><small>${ftMinutes(ftTests[ftKey(ek,sk)])} min</small></span></a>`).join('')}</div></section>
  <div class="ft-block">${darkBanner('rftr','For academies','Want This for Every Student?','ExamBricks gives your students full-length mock tests, AI scoring for writing and speaking, and dashboards for trainers.',cta('request-a-demo','Request a Demo')+ghostCta('free-tests','All free tests'))}</div>
 </div>`
 const main=$('main')
 main.querySelector('.ft-retake').onclick=()=>renderFreeTest(`test/${exam}/${skill}`)
 main.querySelector('.ft-view').onclick=()=>{
  const to=main.querySelector('#ft-analytics')
  to.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})
  to.querySelector('h2').setAttribute('tabindex','-1');to.querySelector('h2').focus({preventScroll:true})
 }
 ftCarousel(main.querySelector('.ft-comments'))
 ftFitRings(main)
 document.fonts?.ready.then(()=>{if(main.contains(main.querySelector('.ft-gauge')))ftFitRings(main)})
 const refit=()=>ftFitRings(main)
 addEventListener('resize',refit)
 window.scrollTo(0,0)
 main.querySelector('#ft-res-title').focus({preventScroll:true})
 const big=main.querySelector('.ft-num')
 if(!calm()){
  const target=parseFloat(score),dec=score.includes('.')?1:0,t0=performance.now()
  const step=now=>{const k=Math.min(1,(now-t0)/1300),ease=1-Math.pow(1-k,3);big.textContent=(target*ease).toFixed(dec);if(k<1&&big.isConnected)requestAnimationFrame(step)}
  requestAnimationFrame(step)
 }
 const keepUrls=ftRun.urls
 ftRun.urls=[]
 ftCleanup()
 ftRun={urls:keepUrls}
 stop=()=>{removeEventListener('resize',refit);keepUrls.forEach(url=>URL.revokeObjectURL(url))}
}
