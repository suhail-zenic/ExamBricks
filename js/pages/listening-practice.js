// The original listening practice demo, with its own player and short quiz.
pageTabs.listening='Listening Practice'

const quiz=[
 {question:'What is the main topic of conversation?',options:['A new restaurant in town','A travel plan','A weekend event','A food festival'],correct:0},
 {question:'When will the speakers meet?',options:['Friday morning','Saturday evening','Sunday afternoon','Monday evening'],correct:1},
 {question:'Where will they meet?',options:['At the station','In the park','Outside the restaurant','At the library'],correct:2}
]
const transcript='Have you heard about the new restaurant in town? It just opened on King Street. Oh, I walked past it yesterday. The menu looked really good. Shall we try it on Saturday evening? That sounds great. Let\'s meet outside the restaurant at seven.'

function practice(){
 const main=$('main')
 main.innerHTML=`<div class="practice"><h1>IELTS Listening Practice Test</h1>
 <div class="audio"><div><b><svg viewBox="0 0 24 24"><path d="M2 15V12a10 10 0 0 1 20 0v3M3 12h3v8H3zM18 12h3v8h-3z"/></svg> Listening</b><button id="play" aria-label="Play demo recording"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-icon" d="M6 4.6Q6 3 7.5 3.8L21 11.2Q22.4 12 21 12.8L7.5 20.2Q6 21 6 19.4Z"/><path class="pause-icon" d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg></button><audio src="assets/listening.wav" preload="auto"></audio><label class="recording-track"><input id="seek" type="range" aria-label="Recording position" value="0" min="0" max="100" step="0.1"></label><label class="volume-control">
  <svg aria-hidden="true" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
   <path d="M2 9H6L12 4V20L6 15H2Z" style="fill:currentColor"/>
   <path class="near-wave" d="M15.5 8.5a5 5 0 0 1 0 7"/>
   <path class="far-wave" d="M18.5 5.5a9 9 0 0 1 0 13"/>
   <path class="silent" d="m16 10 5 5m0-5-5 5"/>
  </svg>
  <input id="volume" aria-label="Volume" type="range" min="0" max="100" value="60">
  <output aria-hidden="true">60%</output>
 </label></div><time><bdi><svg aria-hidden="true" viewBox="0 0 32 32" style="width:1.32em;height:1.32em;vertical-align:-.29em;margin-right:.32em" stroke-linecap="round" stroke-linejoin="round"> <circle cx="16" cy="17.5" r="12" style="fill:#fffaf3;stroke:#ffa259;stroke-width:2.5"/> <path d="M13 2h6M16 2v3M25 8l2-2" style="stroke:#a33805;stroke-width:2.5"/> <path d="M16 5.5a12 12 0 1 1-11.59 8.9" style="stroke:#f65a0b;stroke-width:3"/> <path d="M16 10v7.5l5 3" style="stroke:#682d13;stroke-width:2.6"/> <circle cx="16" cy="17.5" r="2" style="fill:#ff6816;stroke:none"/> </svg><bdi id="remaining">00:45:00</bdi></bdi></time></div>
 <form></form></div>`
 let current=0,answers=[],timer,remaining=2700
 const play=$('#play'),form=$('form'),audio=$('audio'),seek=$('#seek'),volume=$('#volume')
 // Phones often ignore audio.volume: iOS accepts and reports the new value
 // but keeps playing at full volume. So the recording plays through a Web
 // Audio gain node that the slider controls. A page opened from disk cannot
 // route its audio this way (it would go silent), so it keeps audio.volume.
 let sound,gain
 function connectGain(){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context||location.protocol==='file:')return
  if(!sound){
   // Keep playing with the silent switch on, as a plain <audio> element does.
   if(navigator.audioSession)navigator.audioSession.type='playback'
   sound=new Context()
   gain=sound.createGain()
   gain.gain.value=volume.valueAsNumber/100
   sound.createMediaElementSource(audio).connect(gain).connect(sound.destination)
  }
  if(sound.state==='suspended')sound.resume()
 }
 // While the position bar is dragged the recording fades out, rather than
 // stuttering through every point the finger passes, and fades back in once
 // it has jumped to where the bar was let go.
 let scrubbing=false
 function fadeTo(level,ease){
  if(!gain){audio.muted=level===0;return}
  const now=sound.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(level,now,ease)
 }
 volume.oninput=()=>{
  const level=volume.valueAsNumber
  if(gain){if(!scrubbing)fadeTo(level/100,.02)}
  else audio.volume=level/100
  volume.style.setProperty('--level',level+'%')
  volume.setAttribute('aria-valuetext',level+'%')
  volume.nextElementSibling.value=level+'%'
  volume.parentElement.dataset.sound=level===0?'off':level<50?'low':'high'
 }
 volume.oninput()
 let frame, lastSecond=-1
 function showPosition(pct){
  seek.parentElement.style.setProperty('--played',pct+'%')
  const second=Math.floor(pct*audio.duration/100)
  if(second!==lastSecond){
   seek.setAttribute('aria-valuetext',second+' of '+Math.round(audio.duration)+' seconds')
   lastSecond=second
  }
 }
 function updateProgress(){
  // The bar follows the finger, not the recording, while it is dragged.
  if(scrubbing||!Number.isFinite(audio.duration))return
  const pct=100*audio.currentTime/audio.duration
  seek.value=pct
  showPosition(pct)
 }
 function tick(){
  updateProgress()
  if(!audio.paused && !audio.ended)frame=requestAnimationFrame(tick)
 }
 function syncPlayback(){
  cancelAnimationFrame(frame)
  play.classList.toggle('playing',!audio.paused)
  play.setAttribute('aria-label',audio.paused?'Play demo recording':'Pause recording')
  tick()
 }
 audio.onplay=audio.onpause=audio.onended=syncPlayback
 audio.onloadedmetadata=updateProgress
 audio.onseeked=()=>{
  if(scrubbing)return
  updateProgress()
  fadeTo(volume.valueAsNumber/100,.06)
 }
 seek.oninput=()=>{
  if(!audio.duration)return
  if(!scrubbing){scrubbing=true;fadeTo(0,.015)}
  showPosition(Number(seek.value))
 }
 // Jump once, when the bar is let go (or a key has moved it).
 function commitSeek(){
  if(!scrubbing)return
  scrubbing=false
  audio.currentTime=Number(seek.value)*audio.duration/100
 }
 seek.onchange=commitSeek
 seek.addEventListener('pointerup',commitSeek)
 seek.addEventListener('pointercancel',commitSeek)
 stop=()=>{clearInterval(timer);cancelAnimationFrame(frame);audio.pause();sound?.close();sound=gain=null}
 function start(){
 if(timer)return
 const end=Date.now()+remaining*1000
 timer=setInterval(()=>{
 remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
 $('#remaining').textContent=new Date(remaining*1000).toISOString().slice(11,19)
 if(!remaining)finish()
 },250)
 }
 play.onclick=async()=>{
  if(!audio.paused){audio.pause();syncPlayback();return}
  try{
   connectGain()
   const playback=audio.play()
   syncPlayback()
   await playback
   if(play.isConnected && !audio.paused && !play.disabled)start()
  }
  catch(error){
   syncPlayback()
   if(error.name!=='AbortError' && play.isConnected)show(pop({kind:'transcript',icon:'headphones-wide',kicker:'Listening practice',title:'Demo transcript',body:`<blockquote>${transcript}</blockquote>`}))
  }
 }
 function finish(){
 stop();play.disabled=seek.disabled=volume.disabled=true
 const score=quiz.filter((q,j)=>answers[j]===q.correct).length
 form.removeAttribute('aria-labelledby')
 form.innerHTML=`<h2 tabindex="-1">Practice complete</h2><p>Demo score　${score} / ${quiz.length}</p>
  <div class="review">${quiz.map(({question,options,correct},j)=>`<p><b>${j+1}. ${question}</b><br>${answers[j]===correct?'✓ Correct':('Your answer — '+(options[answers[j]]||'Unanswered')+'<br>Correct answer')} · ${options[j]}</p>`).join('')}</div>
  <button type="button">Try again</button>`
 $('form h2').focus()
 $('form button').onclick=practice
 }
 function draw(focus=true){
 const {question,options}=quiz[current]
 form.innerHTML=`<strong>Question <em>${current+1}</em> of ${quiz.length}</strong><span class="question-steps" aria-hidden="true">${quiz.map((_,i)=>`<i class="${i===current?'reached current':i<current?'reached':''}"></i>`).join('')}</span><h3 tabindex="-1" id="question">${question}</h3>
 ${options.map((opt,i)=>`<label><input required type="radio" name="answer" value="${i}" ${answers[current]===i?'checked':''}>${opt}</label>`).join('')}
 <button>${current===quiz.length-1?'Submit Test':'Next Question →'}</button><button type="button" ${current?'':'disabled'}>❮　Previous</button>`
 form.setAttribute('aria-labelledby','question')
 if(focus)$('#question').focus({preventScroll:true})
 $('form button[type=button]').onclick=()=>{current--;draw()}
 }
 form.onchange=e=>{start();answers[current]=Number(e.target.value)}
 form.onsubmit=e=>{e.preventDefault();if(++current===quiz.length)finish();else draw()}
 draw(false)
}
