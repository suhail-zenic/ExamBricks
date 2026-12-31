// The speaking tests: prompts, recording, live transcript and scoring.
const FtRecognition=window.SpeechRecognition||window.webkitSpeechRecognition
async function ftSpeakingStart(){
 const btn=$('main').querySelector('.ft-begin')
 btn.disabled=true
 btn.innerHTML='Allowing microphone…'
 try{ftRun.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}
 catch{ftRun.stream=null}
 if(!ftRun)return
 ftRun.tasks=ftRun.test.parts.flatMap((part,pi)=>part.items.map((item,ii)=>({part,pi,item,key:`${pi}-${ii}`})))
 ftRun.step=0
 ftRun.results=[]
 ftRun.started=Date.now()
 const {exam,skill,tasks}=ftRun
 $('main').innerHTML=`<div class="ft-page ft-run ft-speak" data-skill="${skill}">
  <div class="ft-bar">
   <span class="ft-elogo ft-elogo-s">${ftExams[exam].code}</span><b class="ft-bname">${ftSkills[skill].label}</b>
   <span class="ft-taskno">Task <b>1</b> of ${tasks.length}</span>
   <button type="button" class="ft-btn ft-ghost ft-end">End test</button>
  </div>
  <div class="ft-steps" aria-hidden="true">${tasks.map(()=>'<i></i>').join('')}</div>
  ${ftRun.stream?'':`<p class="ft-warn">${iconSvg('keyboard')}Microphone not available, so you can type what you would say instead. Allow microphone access and retake the test for a speaking score.</p>`}
  <div class="ft-sstage"></div>
 </div>`
 $('main').querySelector('.ft-end').onclick=()=>ftSpeakFinish()
 ftSpeakTask()
}
function ftSpeakTask(){
 const page=$('main').querySelector('.ft-speak')
 if(!page||!ftRun)return
 const {tasks,step}=ftRun
 const {part,item,key}=tasks[step]
 page.querySelector('.ft-taskno b').textContent=step+1
 page.querySelectorAll('.ft-steps i').forEach((d,k)=>{d.className=k<step?'done':k===step?'now':''})
 const hideText=item.kind==='repeat'||item.kind==='short'
 const showSay=item.say&&!hideText
 page.querySelector('.ft-sstage').innerHTML=`<section class="ft-task" aria-labelledby="ft-task-title">
  <div class="ft-tcard">
   <p class="ft-kick">${ftPT(part,ftRun.test.parts.indexOf(part))} · ${item.label}</p>
   <h2 id="ft-task-title" tabindex="-1">${item.prompt||(item.kind==='read'?'Read the text aloud':showSay?item.say:item.kind==='repeat'?'Listen and repeat the sentence':'Listen and answer the question')}</h2>
   <p class="ft-instr">${part.instr}</p>
   ${item.text?`<blockquote class="ft-readtext">${item.text}</blockquote>`:''}
   ${item.points?`<div class="ft-cue"><b>You should say:</b><ul>${item.points.map(p=>`<li>${p}</li>`).join('')}</ul></div>`:''}
   ${item.pic?ftPicture(...item.pic):''}
   ${item.say?ftPlayerHtml('s'+key,ftLinesOf(item.say),hideText?'Play the recording':'Examiner question',true):''}
  </div>
  <div class="ft-mic" data-phase="wait">
   <div class="ft-count"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="ft-ring-bg"/><circle cx="60" cy="60" r="52" class="ft-count-fg" pathLength="100"/></svg>
    <div><b class="ft-secs">${item.prep||item.rec}</b><small class="ft-phase">${item.say?'Listen first':item.prep?'Preparation':'Ready'}</small></div></div>
   <div class="ft-level" aria-hidden="true">${Array.from({length:16},(_,k)=>`<i style="--k:${k}"></i>`).join('')}</div>
   <p class="ft-live" aria-live="polite"></p>
   ${ftRun.stream?'':'<textarea class="ft-in ft-typed" rows="4" placeholder="Type what you would say…" aria-label="Type your answer" hidden></textarea>'}
   <div class="ft-mbtns">
    <button type="button" class="ft-btn ft-go-now" hidden>${iconSvg('mic')}Start speaking now</button>
    <button type="button" class="ft-btn ft-done-now" hidden>Finish answer</button>
    <button type="button" class="ft-btn ft-next-task" hidden>${step===tasks.length-1?'See my results':'Next task'}${iconSvg('arrow')}</button>
   </div>
  </div>
 </section>`
 const stage=page.querySelector('.ft-task')
 stage.querySelector('#ft-task-title').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:'instant'})
 const mic=stage.querySelector('.ft-mic'),goNow=stage.querySelector('.ft-go-now')
 // Move on from listening exactly once: when the question has been read out,
 // when the student skips ahead, or when the safety timer runs out.
 const afterListen=()=>{
  if(ftRun?.tasks?.[ftRun.step]!==tasks[step]||!stage.isConnected)return
  if(mic.dataset.phase!=='listen'&&mic.dataset.phase!=='wait')return
  clearTimeout(ftRun.listenGuard)
  delete ftRun.after?.['s'+key]
  item.prep?ftPrep():ftRecord()
 }
 stage.querySelector('.ft-play')?.addEventListener('click',()=>ftPlay('s'+key))
 goNow.onclick=()=>{
  if(mic.dataset.phase==='listen'){ftStopAudio();afterListen()}
  else ftRecord()
 }
 stage.querySelector('.ft-done-now').onclick=()=>ftStopRecording()
 stage.querySelector('.ft-next-task').onclick=()=>{
  ftRun.step++
  if(ftRun.step>=ftRun.tasks.length)ftSpeakFinish()
  else ftSpeakTask()
 }
 if(item.say){
  mic.dataset.phase='listen'
  stage.querySelector('.ft-phase').textContent='Listen first'
  goNow.innerHTML='Skip to answer'+iconSvg('arrow')
  goNow.hidden=false
  const words=ftWords(ftLinesOf(item.say).map(l=>l[1]).join(' ')).length
  clearTimeout(ftRun.listenGuard)
  // A safety net in case the browser never reports that speech has finished.
  // While the voice is still audibly speaking, keep waiting (slow online voices), up to a hard limit.
  const hardStop=Date.now()+(words/1.2+20)*1000
  const guard=()=>{
   if(speechSynthesis.speaking&&!speechSynthesis.paused&&Date.now()<hardStop){ftRun.listenGuard=setTimeout(guard,1000);return}
   ftStopAudio();afterListen()
  }
  ftRun.listenGuard=setTimeout(guard,(words/2.1+6)*1000)
  setTimeout(()=>{if(stage.isConnected&&mic.dataset.phase==='listen')ftPlay('s'+key,afterListen)},500)
 }
 else item.prep?ftPrep():ftRecord()
}
function ftCountdown(secs,onTick,onDone){
 clearInterval(ftRun.timer)
 const end=Date.now()+secs*1000
 const tick=()=>{
  const left=Math.max(0,(end-Date.now())/1000)
  onTick(left)
  if(left<=0){clearInterval(ftRun.timer);onDone()}
 }
 tick()
 ftRun.timer=setInterval(tick,200)
}
function ftPrep(){
 const stage=$('main').querySelector('.ft-task'),item=ftRun.tasks[ftRun.step].item
 const mic=stage.querySelector('.ft-mic')
 if(mic.dataset.phase!=='wait'&&mic.dataset.phase!=='listen')return
 mic.dataset.phase='prep'
 stage.querySelector('.ft-phase').textContent='Preparation'
 const goNow=stage.querySelector('.ft-go-now')
 goNow.innerHTML=iconSvg('mic')+'Start speaking now'
 goNow.hidden=false
 const fg=stage.querySelector('.ft-count-fg')
 ftCountdown(item.prep,left=>{stage.querySelector('.ft-secs').textContent=Math.ceil(left);fg.style.strokeDashoffset=f1(100-100*left/item.prep)},()=>ftRecord())
}
function ftRecord(){
 const stage=$('main').querySelector('.ft-task')
 if(!stage||!ftRun)return
 const mic=stage.querySelector('.ft-mic')
 if(mic.dataset.phase==='rec'||mic.dataset.phase==='done')return
 ftStopAudio()
 const {item}=ftRun.tasks[ftRun.step]
 mic.dataset.phase='rec'
 stage.querySelector('.ft-go-now').hidden=true
 stage.querySelector('.ft-done-now').hidden=false
 stage.querySelector('.ft-phase').textContent='Recording'
 const live=stage.querySelector('.ft-live')
 const cur={finalText:'',interim:'',t0:Date.now(),url:null}
 ftRun.cur=cur
 if(ftRun.stream){
  // Keep a recording to play back on the results page.
  try{
   const rec=new MediaRecorder(ftRun.stream),chunks=[]
   rec.ondataavailable=e=>e.data.size&&chunks.push(e.data)
   rec.onstop=()=>{if(chunks.length){cur.url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));ftRun?.urls?.push(cur.url)}cur.recDone?.()}
   rec.start()
   ftRun.rec=rec
  }catch{ftRun.rec=null}
  // A live level meter.
  try{
   ftRun.audioCtx=ftRun.audioCtx||new (window.AudioContext||window.webkitAudioContext)()
   const an=ftRun.audioCtx.createAnalyser();an.fftSize=256
   ftRun.audioCtx.createMediaStreamSource(ftRun.stream).connect(an)
   const data=new Uint8Array(an.frequencyBinCount),bars=stage.querySelectorAll('.ft-level i')
   const draw=()=>{
    an.getByteFrequencyData(data)
    bars.forEach((b,k)=>b.style.setProperty('--lv',f1(Math.min(1,data[2+k*3]/190))))
    ftRun.meterFrame=requestAnimationFrame(draw)
   }
   draw()
  }catch{}
  // Live transcript where the browser supports speech recognition.
  if(FtRecognition){
   try{
    const r=new FtRecognition()
    r.lang=/^en/i.test(navigator.language)?navigator.language:'en-GB'
    r.continuous=true;r.interimResults=true
    let active=true
    r.onresult=e=>{
     let interim=''
     for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)cur.finalText+=t+' ';else interim+=t}
     cur.interim=interim
     live.textContent=(cur.finalText+interim).trim()
    }
    r.onerror=ev=>{if(ev.error==='not-allowed'||ev.error==='service-not-allowed'||ev.error==='network'){active=false;cur.srError=ev.error}}
    r.onend=()=>{if(active)try{r.start()}catch{}}
    r.start()
    ftRun.recognizer={stop(){active=false;try{r.stop()}catch{}}}
   }catch{ftRun.recognizer=null}
  }
 }else{
  const typed=stage.querySelector('.ft-typed')
  typed.hidden=false;typed.focus()
 }
 const fg=stage.querySelector('.ft-count-fg')
 ftCountdown(item.rec,left=>{stage.querySelector('.ft-secs').textContent=Math.ceil(left);fg.style.strokeDashoffset=f1(100-100*left/item.rec)},()=>ftStopRecording())
}
function ftStopRecording(){
 const stage=$('main').querySelector('.ft-task')
 if(!stage||!ftRun?.cur)return
 const mic=stage.querySelector('.ft-mic')
 if(mic.dataset.phase!=='rec')return
 clearInterval(ftRun.timer)
 cancelAnimationFrame(ftRun.meterFrame)
 mic.dataset.phase='done'
 const cur=ftRun.cur
 cur.secs=Math.max(1,Math.round((Date.now()-cur.t0)/1000))
 stage.querySelector('.ft-phase').textContent='Saved'
 stage.querySelector('.ft-done-now').hidden=true
 stage.querySelectorAll('.ft-level i').forEach(b=>b.style.setProperty('--lv','0'))
 const {part,pi,item}=ftRun.tasks[ftRun.step]
 const save=()=>{
  if(!ftRun)return
  const typed=stage.querySelector('.ft-typed')
  const transcript=(typed?typed.value:(cur.finalText+' '+cur.interim)).trim()
  ftRun.results[ftRun.step]={part:pi,item,transcript,secs:cur.secs,url:cur.url,typed:!!typed,srError:cur.srError}
  const btn=stage.querySelector('.ft-next-task')
  btn.hidden=false;btn.focus()
 }
 ftRun.recognizer?.stop();ftRun.recognizer=null
 if(ftRun.rec&&ftRun.rec.state!=='inactive'){cur.recDone=()=>setTimeout(save,350);ftRun.rec.stop();ftRun.rec=null}
 else setTimeout(save,350)
}
function ftScoreSpeech(r){
 const item=r.item,words=ftWords(r.transcript),n=words.length
 const mins=r.secs/60,wpm=n&&mins?Math.round(n/mins):0
 const mets=[['Speaking time',ftTime(r.secs)]]
 const notes=[]
 let pct
 const heard=n>0
 const fluency=r.typed?.7:wpm?ftClamp(wpm<90?wpm/90:wpm>175?175/wpm:1):0
 if(!r.typed)mets.push(['Pace',wpm?wpm+' wpm':'—'])
 if(item.kind==='read'||item.kind==='repeat'){
  const target=item.text||item.say
  const acc=ftBagMatch(target,r.transcript)/ftWords(target).length
  mets.push(['Words matched',Math.round(acc*100)+'%'])
  pct=heard?.65*acc+.35*fluency:0
  if(acc<.8)notes.push(item.kind==='read'?'Read every word clearly; skipped or unclear words lower your score.':'Try to repeat every word in the same order.')
 }else if(item.kind==='short'){
  const ok=item.answers.some(a=>ftWords(r.transcript).join(' ').includes(a))
  mets.push(['Answer',ok?'Correct':'Not heard'])
  pct=ok?1:0
  if(!ok)notes.push(`A correct answer would be “${item.answers[0]}”.`)
 }else{
  const keys=ftClamp(ftKeyHits(item.keys||[],r.transcript)/Math.min(4,(item.keys||[]).length||1))
  const want=item.rec*1.15
  const amount=ftClamp(n/want)
  mets.push(['Words',String(n)],['Key ideas',Math.round(keys*100)+'%'])
  pct=heard?.4*amount+.3*keys+.3*fluency:0
  if(amount<.6)notes.push('Speak for longer and add reasons and examples.')
  if(keys<.5)notes.push('Stay on topic and cover every part of the question.')
 }
 if(!heard&&!r.typed&&r.secs>2){
  // No transcript (for example, a browser without speech recognition): judge by speaking time only.
  pct=.45*ftClamp(r.secs/(item.rec*.7))
  notes.unshift(r.srError?'Live transcription was not available, so this score is based on speaking time only.':'No speech was recognised. Speak closer to the microphone.')
 }
 if(!r.typed&&wpm&&wpm<90)notes.push('Speak a little more fluently, with fewer long pauses.')
 if(!r.typed&&wpm>175)notes.push('Slow down slightly so every word is clear.')
 return {...r,pct,words:n,mets,notes}
}
function ftSpeakFinish(){
 if(!ftRun?.tasks)return
 ftStopAudio()
 clearInterval(ftRun.timer)
 ftRun.recognizer?.stop()
 const rows=ftRun.results.filter(Boolean).map(ftScoreSpeech)
 if(!rows.length){renderFreeTest(`test/${ftRun.exam}/${ftRun.skill}`);return}
 ftResults({kind:'speaking',rows},Math.round((Date.now()-ftRun.started)/1000))
}
