/* ---------- Text to speech ---------- */
// The recordings are read by the browser's own voices, so they need no audio files.
const ftTTS={
 voices:[],
 ok:()=>'speechSynthesis' in window,
 load(){
  if(!this.ok())return
  const rank=v=>(/natural|online|neural/i.test(v.name)?0:4)+(/en[-_]gb/i.test(v.lang)?0:/en[-_](au|ie|nz)/i.test(v.lang)?1:/en[-_]us/i.test(v.lang)?2:3)
  this.voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>rank(a)-rank(b))
 }
}
if(ftTTS.ok()){ftTTS.load();speechSynthesis.addEventListener?.('voiceschanged',()=>ftTTS.load())}

let ftRun=null
function ftVoiceFor(speaker,lines){
 const names=[...new Set(lines.map(l=>l[0]))]
 const list=ftTTS.voices
 if(!list.length)return null
 // Different speakers get different voices where the browser has them.
 return list[(names.indexOf(speaker)*Math.max(1,Math.floor(list.length/3)))%list.length]
}
function ftStopAudio(){
 if(!ftRun)return
 ftRun.playing=null
 if(ftTTS.ok())speechSynthesis.cancel()
 document.querySelectorAll('.ft-player.playing').forEach(p=>{p.classList.remove('playing');p.querySelector('.ft-play').setAttribute('aria-label','Play '+p.dataset.label);const st=p.querySelector('.ft-pstate');if(st&&!p.classList.contains('played'))st.textContent='Paused'})
}
function ftPlay(id,onEnd){
 const player=document.querySelector(`.ft-player[data-clip="${id}"]`)
 const lines=ftRun.clips[id]
 // The follow-up (such as starting a recording) belongs to the clip, so pausing
 // or replaying it with the play button never loses it.
 ftRun.after??={}
 if(onEnd)ftRun.after[id]=onEnd
 const done=()=>{const next=ftRun?.after?.[id];if(next){delete ftRun.after[id];next()}}
 if(!player||!lines){done();return}
 if(ftRun.playing?.id===id){ftStopAudio();done();return}
 ftStopAudio()
 if(!ftTTS.ok()||ftRun.ttsFailed){ftTranscriptFallback(player,lines);done();return}
 const token={id}
 ftRun.playing=token
 player.classList.add('playing')
 player.querySelector('.ft-play').setAttribute('aria-label','Pause '+player.dataset.label)
 const state=player.querySelector('.ft-pstate'),bar=player.querySelector('.ft-ptrack i')
 let start=ftRun.pos[id]||0
 if(start>=lines.length)start=0
 const finish=()=>{
  ftRun.pos[id]=0
  if(ftRun.playing===token)ftRun.playing=null
  player.classList.remove('playing');player.classList.add('played')
  player.querySelector('.ft-play').setAttribute('aria-label','Play '+player.dataset.label+' again')
  bar.style.width='100%';state.textContent='Played'
  done()
 }
 const say=i=>{
  if(ftRun?.playing!==token)return
  if(i>=lines.length){finish();return}
  ftRun.pos[id]=i
  bar.style.width=Math.round(100*i/lines.length)+'%'
  state.textContent=lines.length>1?`${i+1} / ${lines.length}`:'Playing'
  const u=new SpeechSynthesisUtterance(lines[i][1].replace(/…$/,'...'))
  const voice=ftRun.plainVoice?null:ftVoiceFor(lines[i][0],lines)
  if(voice){u.voice=voice;u.lang=voice.lang}else u.lang='en-GB'
  u.rate=.94
  let moved=false
  const next=()=>{if(!moved){moved=true;setTimeout(()=>say(i+1),lines.length>1?260:0)}}
  u.onend=next
  u.onerror=e=>{
   if(e.error==='interrupted'||e.error==='canceled'||ftRun?.playing!==token)return
   // The browser blocked sound that started without a click: wait for the student to press play.
   if(e.error==='not-allowed'){ftStopAudio();state.textContent='Press play';player.classList.add('ft-tap');return}
   // One voice failed (often an online voice with no connection): try the built-in voice once.
   if(voice&&!ftRun.plainVoice){ftRun.plainVoice=true;moved=true;say(i);return}
   ftRun.ttsFailed=true;ftStopAudio();ftTranscriptFallback(player,lines);done()
  }
  // Chrome can drop an utterance nobody references, and then never reports its end.
  ftRun.utter=u
  player.classList.remove('ft-tap')
  if(speechSynthesis.paused)speechSynthesis.resume()
  speechSynthesis.speak(u)
 }
 setTimeout(()=>say(start),80)
}
// When the browser cannot speak, show the transcript once per recording. Pressing
// play again draws attention to the open transcript instead of adding a copy.
function ftTranscriptFallback(player,lines){
 const id=player.dataset.clip
 player.classList.add('ft-noaudio')
 player.querySelector('.ft-pstate').textContent='Transcript'
 player.querySelector('.ft-play').setAttribute('aria-label','Show the transcript of '+player.dataset.label)
 const open=document.querySelector(`.ft-fallback[data-for="${id}"]`)
 if(open){
  const body=open.querySelector('.ft-fb-body')
  if(body.hidden)open.querySelector('.ft-fb-toggle').click()
  const r=open.getBoundingClientRect()
  if(r.top<80||r.bottom>innerHeight)open.scrollIntoView({behavior:calm()?'auto':'smooth',block:'nearest'})
  open.classList.remove('ft-fb-nudge');void open.offsetWidth;open.classList.add('ft-fb-nudge')
  const hint=open.querySelector('.ft-fb-hint')
  hint.textContent='The transcript is right here. Read it, then answer the questions.'
  hint.hidden=false
  clearTimeout(open._t)
  open._t=setTimeout(()=>{hint.hidden=true;open.classList.remove('ft-fb-nudge')},4500)
  return
 }
 const many=new Set(lines.map(l=>l[0]).filter(Boolean)).size>1
 player.insertAdjacentHTML('afterend',`<div class="ft-fallback" data-for="${id}" role="region" aria-label="Transcript of ${escapeHtml(player.dataset.label)}">
  <div class="ft-fb-head">
   <span class="ft-fb-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg></span>
   <div><b>Audio isn\u2019t available in this browser</b><small>No problem. Read the transcript below. It has everything the ${many?'speakers say':'speaker says'}.</small></div>
   <div class="ft-fb-btns">
    <button type="button" class="ft-fb-retry">${iconSvg('replay')}<span>Try audio</span></button>
    <button type="button" class="ft-fb-toggle" aria-expanded="true">${iconSvg('book')}<span>Hide</span></button>
   </div>
  </div>
  <p class="ft-fb-hint" role="status" hidden></p>
  <div class="ft-fb-body">${lines.map(([who,t])=>`<p>${many&&who?`<span class="ft-fb-who">${escapeHtml(who)}</span>`:''}${escapeHtml(t)}</p>`).join('')}</div>
 </div>`)
 const box=player.nextElementSibling
 box.querySelector('.ft-fb-toggle').onclick=ev=>{
  const b=ev.currentTarget,body=box.querySelector('.ft-fb-body'),show=body.hidden
  body.hidden=!show;b.setAttribute('aria-expanded',show);b.querySelector('span').textContent=show?'Hide':'Show transcript'
  box.querySelector('.ft-fb-hint').hidden=true
 }
 box.querySelector('.ft-fb-retry').onclick=ev=>{
  const b=ev.currentTarget
  if(!ftTTS.ok()){b.disabled=true;b.querySelector('span').textContent='Not supported';return}
  ftRun.ttsFailed=false;ftRun.plainVoice=true
  b.querySelector('span').textContent='Trying\u2026'
  setTimeout(()=>{if(b.isConnected)b.querySelector('span').textContent='Try audio'},1600)
  player.classList.remove('ft-noaudio')
  ftPlay(id)
 }
}
function ftPlayerHtml(id,lines,label,mini=false){
 ftRun.clips[id]=lines
 const bars=Array.from({length:mini?14:28},(_,k)=>`<i style="--h:${[5,9,6,12,16,10,7,13,18,11,6,9,14,8][k%14]};--k:${k}"></i>`).join('')
 return `<div class="ft-player${mini?' ft-mini':''}" data-clip="${id}" data-label="${label}">
  <button type="button" class="ft-play" aria-label="Play ${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ft-i-play" d="M8 5.5v13l10.5-6.5z"/><path class="ft-i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button>
  <div class="ft-pinfo"><b>${label}</b><div class="ft-wave" aria-hidden="true">${bars}</div><div class="ft-ptrack" aria-hidden="true"><i></i></div></div>
  <span class="ft-pstate">Ready</span>
 </div>`
}
