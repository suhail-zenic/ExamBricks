// A free test: its introduction, the listening, reading and writing screens,
// and submitting.

function renderFreeTest(route){
 const [,exam,skill]=route.split('/')
 const test=ftTests[ftKey(exam,skill)]
 const main=$('main')
 if(!test){
  main.innerHTML=`<div class="ft-page"><div class="ft-intro"><div><h1>Test not found</h1><p>This free test does not exist.</p><a class="ft-btn" href="#free-tests">See all free tests</a></div></div></div>`
  return
 }
 ftSetExam(exam)
 ftRun={exam,skill,test,key:ftKey(exam,skill),clips:{},pos:{},speech:{},urls:[]}
 const e=ftExams[exam],s=ftSkills[skill],productive=ftIsProductive(skill)
 const needs={listening:['volume','Use headphones or speakers. Recordings are read aloud by your browser.'],
  reading:['book','Read carefully. You can move between questions freely.'],
  writing:['keyboard','Type your answers. A live word count keeps you on track.'],
  speaking:['mic','Allow microphone access. Use Chrome or Edge for live transcripts.']}[skill]
 main.innerHTML=`<div class="ft-page">${ftTopBack()}
  <section class="ft-intro" aria-labelledby="ft-title">
   <div class="ft-intro-art" aria-hidden="true"><span class="ft-bigico">${iconSvg(s.icon)}</span><span class="ft-elogo">${e.code}</span></div>
   <div>
    <p class="ft-tag"><span class="sol-dot" aria-hidden="true"></span>${e.name} · Free test</p>
    <h1 id="ft-title" tabindex="-1">${e.code} ${s.label} <span>Practice Test</span></h1>
    <p class="ft-lead">${test.intro}</p>
    <div class="ft-facts">
     <span>${iconSvg('clock')}<b>${ftMinutes(test)} min</b>${test.minutes?'Timed':'Approx.'}</span>
     <span>${iconSvg('list')}<b>${productive?ftTaskCount(test):ftUnits(test)}</b>${productive?'Tasks':'Questions'}</span>
     <span>${iconSvg('layers')}<b>${test.parts.length}</b>${test.parts.length===1?'Part':'Parts'}</span>
     <span>${iconSvg('target')}<b>${e.scale.replace(/^\w+ /,'')}</b>${e.unit}</span>
    </div>
    <ol class="ft-plan">${test.parts.map((p,i)=>`<li><b>${i+1}</b><span>${p.type}</span><small>${p.items.reduce((n,it)=>n+(it.t==='cloze'?it.gaps.length:1),0)} ${productive?(p.items.length===1?'task':'tasks'):'questions'}</small></li>`).join('')}</ol>
    <p class="ft-need">${iconSvg(needs[0])}${needs[1]}</p>
    <div class="ft-actions"><button type="button" class="ft-btn ft-begin">Start test ${iconSvg('arrow')}</button>
     ${productive?'':`<span class="ft-hint">The timer starts when you press Start.</span>`}</div>
   </div>
  </section>
 </div>`
 main.querySelector('.ft-begin').onclick=()=>skill==='speaking'?ftSpeakingStart():ftStart()
 stop=ftCleanup
}
function ftCleanup(){
 if(!ftRun)return
 clearInterval(ftRun.timer)
 clearTimeout(ftRun.listenGuard)
 cancelAnimationFrame(ftRun.meterFrame)
 ftStopAudio()
 ftRun.rec?.stop?.()
 ftRun.recognizer?.stop()
 ftRun.stream?.getTracks().forEach(t=>t.stop())
 ftRun.audioCtx?.close?.()
 ftRun.urls.forEach(url=>URL.revokeObjectURL(url))
 ftRun=null
}

/* Listening, reading and writing */
function ftItemHtml(item,key,n,partIndex){
 const head=text=>`<p class="ft-qt"><b class="ft-n">${n}</b><span>${text}</span></p>`
 const clip=item.say?ftPlayerHtml('c'+key,ftLinesOf(item.say),ftRun.exam==='pte'&&item.t==='dict'?'Play sentence':'Play audio',true):''
 const base=`data-key="${key}" data-n="${n}" data-part="${partIndex}"`
 switch(item.t){
  case 'choice':case 'multi':{
   const type=item.t==='choice'?'radio':'checkbox'
   return `<fieldset class="ft-q" ${base}><legend class="ft-qt"><b class="ft-n">${n}</b><span>${item.q}${item.t==='multi'?` <em>Choose ${item.a.length===2?'TWO':item.a.length}</em>`:''}</span></legend>${clip}
    <div class="ft-opts${item.o.every(o=>o.length<14)?' ft-opts-row':''}">${item.o.map((o,oi)=>`<label class="ft-opt"><input type="${type}" name="q${key}" value="${oi}"><span class="ft-mark" aria-hidden="true">${String.fromCharCode(65+oi)}</span><span>${o}</span></label>`).join('')}</div></fieldset>`
  }
  case 'gap':{
   const [before,after='']=item.q.split('___')
   return `<div class="ft-q ft-gapq" ${base}><b class="ft-n">${n}</b><label class="ft-gapline"><span>${before}</span><input class="ft-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Question ${n}: ${escapeHtml(item.q.replace('___','blank'))}"><span>${after}</span></label></div>`
  }
  case 'cloze':{
   const text=item.text.replace(/\{(\d+)\}/g,(_,g)=>{
    const gap=item.gaps[g],label=`Gap ${+g+1}`
    if(gap.o)return `<select class="ft-sel" data-g="${g}" aria-label="${label}"><option value="">Select…</option>${gap.o.map((o,oi)=>`<option value="${oi}">${o}</option>`).join('')}</select>`
    if(gap.pre)return `<span class="ft-fill"><span>${gap.pre}</span><input class="ft-in ft-letters" data-g="${g}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="${gap.a.length}" placeholder="${'_'.repeat(gap.a.length)}" style="--n:${gap.a.length}" aria-label="${label}: the word starts ${gap.pre}, ${gap.a.length} letters missing"></span>`
    return `<input class="ft-in ft-word-in" data-g="${g}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${label}">`
   })
   return `<div class="ft-q ft-cloze" ${base}>${head(item.q)}${clip}<p class="ft-clozetext">${text}</p></div>`
  }
  case 'order':{
   const order=ftShuffle(item.items.map((_,k)=>k),key)
   return `<div class="ft-q ft-order" ${base}>${head(item.q)}<ol class="ft-olist">${order.map(k=>`<li data-k="${k}"><span class="ft-grip" aria-hidden="true"></span><span class="ft-otext">${item.items[k]}</span><span class="ft-moves"><button type="button" data-move="-1" aria-label="Move up">${iconSvg('arrow')}</button><button type="button" data-move="1" aria-label="Move down">${iconSvg('arrow')}</button></span></li>`).join('')}</ol></div>`
  }
  case 'words':{
   const all=ftShuffle([...item.real,...item.fake],key)
   return `<div class="ft-q ft-words" ${base}>${head(item.q)}<div class="ft-wordgrid">${all.map(w=>`<button type="button" class="ft-word" aria-pressed="false" data-w="${w}">${w}</button>`).join('')}</div></div>`
  }
  case 'dict':
   return `<div class="ft-q ft-dict" ${base}>${head('Type the sentence exactly as you hear it.')}${clip}<textarea class="ft-in ft-area" rows="2" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Question ${n}: type what you hear"></textarea></div>`
  case 'write':{
   const range=item.max?`${item.min}–${item.max} words`:`at least ${item.min} words`
   return `<div class="ft-q ft-write" ${base}>
    <div class="ft-wbar"><span class="ft-wc"><b>0</b> words</span><span class="ft-wneed">${range}</span>${item.kind==='swt'?'<span class="ft-sc"><b>0</b> sentences</span>':''}<span class="ft-wmeter" aria-hidden="true"><i></i></span></div>
    <textarea class="ft-in ft-editor" spellcheck="false" autocomplete="off" aria-label="Your answer for ${escapeHtml(ftRun.test.parts[partIndex].title)}" placeholder="Start typing your answer here…"></textarea></div>`
  }
 }
 return ''
}
function ftStimulusHtml(part,pi){
 const skill=ftRun.skill
 if(part.audio)return `<div class="ft-stim ft-stim-audio">${ftPlayerHtml('p'+pi,part.audio,part.title+' recording')}<p class="ft-tip">${iconSvg('volume')}${ftRun.exam==='ielts'?'In the real test you hear the recording once. Here you can pause and replay.':'Press play to hear the recording.'}</p></div>`
 if(part.passage)return `<article class="ft-stim ft-passage" tabindex="0" aria-label="Reading passage"><h2>${part.passage.title}</h2>${part.passage.paras.map((t,i)=>`<p>${part.passage.paras.length>1?`<b class="ft-para">${String.fromCharCode(65+i)}</b>`:''}${t}</p>`).join('')}</article>`
 if(skill==='writing'){
  const item=part.items[0]
  return `<article class="ft-stim ft-prompt"><p class="ft-kick">${part.type}</p><p class="ft-ptext">${item.prompt}</p>${item.text?`<div class="ft-source">${item.text}</div>`:''}${item.pic?ftPicture(...item.pic):''}</article>`
 }
 return ''
}
function ftStart(){
 const {test,exam,skill}=ftRun
 let n=0
 const parts=test.parts.map((part,pi)=>{
  const stim=ftStimulusHtml(part,pi)
  const split=part.passage||skill==='writing'
  const items=part.items.map((item,ii)=>ftItemHtml(item,`${pi}-${ii}`,++n,pi)).join('')
  return `<section class="ft-part" data-part="${pi}" ${pi?'hidden':''} aria-label="${part.title}: ${part.type}">
   <div class="ft-phead"><p class="ft-kick">${ftPT(part,pi)} · ${part.type}</p><p class="ft-instr">${part.instr}</p></div>
   <div class="ft-stage${split?' ft-split':''}">${stim}<div class="ft-qs${part.items.every(it=>it.t==='gap')&&!split?' ft-qs-gaps':''}">${items}</div></div>
  </section>`
 }).join('')
 const dots=test.parts.flatMap((part,pi)=>part.items.map((_,ii)=>`<button type="button" class="ft-dot" data-goto-q="${pi}-${ii}" aria-label="Go to question"></button>`)).join('')
 $('main').innerHTML=`<div class="ft-page ft-run" data-skill="${skill}">
  <div class="ft-bar">
   <span class="ft-elogo ft-elogo-s">${ftExams[exam].code}</span><b class="ft-bname">${ftSkills[skill].label}</b>
   <span class="ft-timer" role="timer" aria-label="Time remaining">${iconSvg('clock')}<span>${ftTime(test.minutes*60)}</span></span>
   <button type="button" class="ft-btn ft-submit">Submit</button>
  </div>
  <div class="ft-confirm" hidden role="alertdialog" aria-labelledby="ft-confirm-text"><p id="ft-confirm-text"></p><button type="button" class="ft-btn ft-ghost" data-confirm="no">Keep working</button><button type="button" class="ft-btn" data-confirm="yes">Submit anyway</button></div>
  ${test.parts.length>1?`<div class="ft-tabs" role="group" aria-label="Test parts">${test.parts.map((p,pi)=>`<button type="button" data-goto="${pi}" ${pi?'':'aria-current="step"'}><span>${ftPT(p,pi)}</span><small>${p.type}</small></button>`).join('')}</div>`:''}
  ${parts}
  <div class="ft-foot">
   <button type="button" class="ft-btn ft-ghost ft-prev" disabled>${iconSvg('back')}Previous</button>
   <div class="ft-dots" aria-label="Questions">${dots}</div>
   <button type="button" class="ft-btn ft-next">${test.parts.length>1?'Next part':'Submit test'}${iconSvg('arrow')}</button>
  </div>
 </div>`
 ftRun.part=0
 ftRun.started=Date.now()
 ftRun.end=Date.now()+test.minutes*60000
 const timer=$('main').querySelector('.ft-timer')
 ftRun.timer=setInterval(()=>{
  const left=Math.max(0,Math.round((ftRun.end-Date.now())/1000))
  timer.lastElementChild.textContent=ftTime(left)
  timer.classList.toggle('ft-low',left<=120)
  if(!left){clearInterval(ftRun.timer);ftSubmit(true)}
 },500)
 ftWire()
 ftUpdateDone()
 window.scrollTo(0,0)
}
function ftShowPart(pi,focus=true){
 const page=$('main').querySelector('.ft-run')
 const count=ftRun.test.parts.length
 ftRun.part=pi
 page.querySelectorAll('.ft-part').forEach(p=>p.hidden=+p.dataset.part!==pi)
 page.querySelectorAll('.ft-tabs button').forEach(b=>+b.dataset.goto===pi?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
 page.querySelector('.ft-prev').disabled=pi===0
 const next=page.querySelector('.ft-next')
 next.innerHTML=(pi===count-1?'Submit test':'Next part')+iconSvg('arrow')
 ftStopAudio()
 if(focus){
  window.scrollTo({top:page.offsetTop-8,behavior:'instant'})
  page.querySelector(`.ft-part[data-part="${pi}"] .ft-phead`)?.setAttribute('tabindex','-1')
  page.querySelector(`.ft-part[data-part="${pi}"] .ft-phead`)?.focus({preventScroll:true})
 }
}
function ftAnswered(el){
 if(el.matches('.ft-order'))return el.dataset.touched==='1'
 if(el.matches('.ft-words'))return !!el.querySelector('[aria-pressed="true"]')
 if(el.querySelector('input:checked'))return true
 const fields=[...el.querySelectorAll('input[type=text],textarea,select')]
 return fields.length>0&&fields.some(f=>f.value.trim())
}
function ftUpdateDone(){
 const page=$('main').querySelector('.ft-run')
 if(!page)return
 const qs=[...page.querySelectorAll('.ft-q')]
 for(const q of qs){
  const done=ftAnswered(q)
  q.classList.toggle('ft-done',done)
  const dot=page.querySelector(`.ft-dot[data-goto-q="${q.dataset.key}"]`)
  if(dot){dot.classList.toggle('done',done);dot.textContent=q.dataset.n;dot.setAttribute('aria-label',`Question ${q.dataset.n}${done?', answered':''}`)}
 }
 page.querySelectorAll('.ft-tabs button').forEach(b=>{
  const inPart=qs.filter(q=>q.dataset.part===b.dataset.goto)
  b.classList.toggle('done',inPart.every(ftAnswered))
 })
 // Live word counts for writing.
 page.querySelectorAll('.ft-write').forEach(w=>{
  const pi=+w.dataset.part,item=ftRun.test.parts[pi].items[0]
  const text=w.querySelector('textarea').value
  const words=ftWords(text).length
  w.querySelector('.ft-wc b').textContent=words
  const sc=w.querySelector('.ft-sc b');if(sc)sc.textContent=ftSentences(text).length
  const ok=words>=item.min&&(!item.max||words<=item.max)
  w.classList.toggle('ft-wok',ok);w.classList.toggle('ft-wover',!!item.max&&words>item.max)
  w.querySelector('.ft-wmeter i').style.width=Math.min(100,Math.round(100*words/(item.max||item.min)))+'%'
 })
}
function ftWire(){
 const page=$('main').querySelector('.ft-run')
 page.addEventListener('input',ftUpdateDone)
 page.addEventListener('change',ftUpdateDone)
 page.addEventListener('click',e=>{
  const play=e.target.closest('.ft-play')
  if(play){ftPlay(play.closest('.ft-player').dataset.clip);return}
  const word=e.target.closest('.ft-word')
  if(word){word.setAttribute('aria-pressed',String(word.getAttribute('aria-pressed')!=='true'));ftUpdateDone();return}
  const move=e.target.closest('[data-move]')
  if(move){
   const li=move.closest('li'),list=li.parentElement,dir=+move.dataset.move
   const sib=dir<0?li.previousElementSibling:li.nextElementSibling
   if(sib){dir<0?list.insertBefore(li,sib):list.insertBefore(sib,li);li.classList.remove('ft-moved');void li.offsetWidth;li.classList.add('ft-moved')}
   move.focus()
   list.closest('.ft-order').dataset.touched='1'
   ftUpdateDone();return
  }
  const tab=e.target.closest('[data-goto]')
  if(tab){ftShowPart(+tab.dataset.goto);return}
  const dot=e.target.closest('[data-goto-q]')
  if(dot){
   const [pi]=dot.dataset.gotoQ.split('-').map(Number)
   if(pi!==ftRun.part)ftShowPart(pi,false)
   const q=page.querySelector(`.ft-q[data-key="${dot.dataset.gotoQ}"]`)
   q.scrollIntoView({block:'center',behavior:calm()?'instant':'smooth'})
   q.querySelector('input,select,textarea,button')?.focus({preventScroll:true})
   return
  }
  if(e.target.closest('.ft-prev')){ftShowPart(Math.max(0,ftRun.part-1));return}
  if(e.target.closest('.ft-next')){
   if(ftRun.part<ftRun.test.parts.length-1)ftShowPart(ftRun.part+1)
   else ftSubmit(false)
   return
  }
  if(e.target.closest('.ft-submit')){ftSubmit(false);return}
  const confirm=e.target.closest('[data-confirm]')
  if(confirm){
   page.querySelector('.ft-confirm').hidden=true
   if(confirm.dataset.confirm==='yes')ftSubmit(true)
  }
 })
}
function ftSubmit(force){
 const page=$('main').querySelector('.ft-run')
 if(!page)return
 if(!force){
  const left=[...page.querySelectorAll('.ft-q')].filter(q=>!ftAnswered(q)).length
  if(left){
   const box=page.querySelector('.ft-confirm')
   box.querySelector('p').textContent=`${left} ${ftRun.skill==='writing'?(left===1?'task is':'tasks are'):(left===1?'question is':'questions are')} still unanswered.`
   box.hidden=false
   box.querySelector('[data-confirm="no"]').focus()
   return
  }
 }
 clearInterval(ftRun.timer)
 ftStopAudio()
 const used=Math.min(ftRun.test.minutes*60,Math.round((Date.now()-ftRun.started)/1000))
 if(ftRun.skill==='writing')ftResults(ftGradeWriting(page),used)
 else ftResults(ftGrade(page),used)
}
