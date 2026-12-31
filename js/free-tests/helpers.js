/* ---------- Small helpers ---------- */
const ftKey=(exam,skill)=>exam+'/'+skill
// A part's own name, or its number when the name only repeats the task type.
const ftPT=(part,pi)=>/^(part|passage|task) /i.test(part.title)?part.title:'Part '+(pi+1)
const ftWords=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").match(/[a-z0-9']+/g)||[]
const ftNorm=s=>ftWords(String(s||'').replace(/(\d)[.:](\d)/g,'$1$2')).join(' ')
const ftClamp=v=>Math.max(0,Math.min(1,v))
const ftTime=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`
const ftLinesOf=say=>Array.isArray(say)?say:[['Narrator',say]]
const ftIsProductive=skill=>skill==='writing'||skill==='speaking'
// The number of marked questions (each cloze gap counts as one).
const ftUnits=test=>test.parts.reduce((n,p)=>n+p.items.reduce((m,it)=>m+(it.t==='cloze'?it.gaps.length:1),0),0)
const ftTaskCount=test=>test.parts.reduce((n,p)=>n+p.items.length,0)
const ftMinutes=test=>test.minutes||Math.ceil(test.parts.flatMap(p=>p.items).reduce((s,it)=>s+(it.prep||0)+it.rec+12,0)/60)
function ftShuffle(list,seed){
 let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0
 const rand=()=>(h=(h*1103515245+12345)>>>0)/4294967296
 const out=[...list]
 for(let tries=0;tries<5;tries++){
  for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
  if(out.some((v,i)=>v!==list[i]))break
 }
 return out
}
function ftSaved(){try{return JSON.parse(localStorage.getItem('eb-free-tests')||'{}')}catch{return {}}}
function ftSave(key,score,pct){try{const all=ftSaved();all[key]={score,pct,at:Date.now()};localStorage.setItem('eb-free-tests',JSON.stringify(all))}catch{}}
const ftPrefExam=()=>{try{const e=sessionStorage.getItem('eb-ft-exam');return ftExams[e]?e:'ielts'}catch{return 'ielts'}}
const ftSetExam=exam=>{try{sessionStorage.setItem('eb-ft-exam',exam)}catch{}}

// Practice scores on each exam's own scale.
function ftScale(exam,pct,productive){
 if(exam==='ielts'){
  if(productive)return (Math.round(Math.min(8,3.5+pct*4.5)*2)/2).toFixed(1)
  const t=[[.93,9],[.86,8.5],[.79,8],[.71,7.5],[.63,7],[.55,6.5],[.47,6],[.39,5.5],[.31,5],[.24,4.5],[.17,4],[.1,3.5],[0,3]]
  return t.find(([m])=>pct>=m)[1].toFixed(1)
 }
 if(exam==='pte')return String(Math.round(10+pct*(productive?75:80)))
 return String(Math.round((10+pct*(productive?130:150))/5)*5)
}

const ftTitle=route=>{const [,exam,skill]=route.split('/');return ftExams[exam]&&ftSkills[skill]?`${ftExams[exam].code} ${ftSkills[skill].label} Free Test`:'Free Test'}
function ftTopBack(){return `<a class="ft-back" href="#free-tests">${iconSvg('back')}All free tests</a>`}
