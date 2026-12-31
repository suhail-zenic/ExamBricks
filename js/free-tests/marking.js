// Marking: objective answers, and an indicative score for writing.
function ftBagMatch(target,response){
 const bag=ftWords(response)
 let hit=0
 for(const w of ftWords(target)){const i=bag.indexOf(w);if(i>=0){hit++;bag.splice(i,1)}}
 return hit
}
function ftGrade(page){
 const rows=[]
 ftRun.test.parts.forEach((part,pi)=>part.items.forEach((item,ii)=>{
  const key=`${pi}-${ii}`,el=page.querySelector(`.ft-q[data-key="${key}"]`)
  let earned=0,total=1,yours='',right=''
  switch(item.t){
   case 'choice':{
    const v=el.querySelector('input:checked')?.value
    earned=+(v!==undefined&&+v===item.a);yours=v!==undefined?item.o[v]:'';right=item.o[item.a];break
   }
   case 'multi':{
    const chosen=[...el.querySelectorAll('input:checked')].map(i=>+i.value)
    const hits=chosen.filter(c=>item.a.includes(c)).length
    total=item.a.length;earned=Math.max(0,hits-(chosen.length-hits))
    yours=chosen.map(c=>item.o[c]).join('; ');right=item.a.map(c=>item.o[c]).join('; ');break
   }
   case 'gap':{
    const v=el.querySelector('input').value
    earned=+item.a.some(a=>ftNorm(a)===ftNorm(v));yours=v.trim();right=item.a[0];break
   }
   case 'cloze':{
    total=item.gaps.length
    const yourParts=[],rightParts=[]
    item.gaps.forEach((gap,g)=>{
     const f=el.querySelector(`[data-g="${g}"]`)
     let ok,y,r
     if(gap.o){ok=f.value!==''&&+f.value===gap.a;y=f.value!==''?gap.o[f.value]:'—';r=gap.o[gap.a]}
     else{ok=[gap.a,...(gap.alt||[])].some(a=>ftNorm(a)===ftNorm(f.value));y=(gap.pre||'')+(f.value.trim()||'—');r=(gap.pre||'')+gap.a}
     earned+=ok
     yourParts.push(ok?`<span class="ok">${escapeHtml(y)}</span>`:`<span class="no">${escapeHtml(y)}</span>`)
     rightParts.push(escapeHtml(r))
    })
    yours=yourParts.join(', ');right=rightParts.join(', ');break
   }
   case 'order':{
    const ks=[...el.querySelectorAll('li')].map(li=>+li.dataset.k)
    total=ks.length-1
    for(let j=0;j<ks.length-1;j++)earned+=+(ks[j+1]===ks[j]+1)
    yours=ks.map(k=>k+1).join(' → ');right=item.items.map((_,k)=>k+1).join(' → ');break
   }
   case 'words':{
    const picked=[...el.querySelectorAll('[aria-pressed="true"]')].map(b=>b.dataset.w)
    const hits=picked.filter(w=>item.real.includes(w)).length
    total=item.real.length;earned=Math.max(0,hits-(picked.length-hits))
    yours=picked.join(', ');right=item.real.join(', ');break
   }
   case 'dict':{
    const v=el.querySelector('textarea').value
    total=ftWords(item.say).length;earned=ftBagMatch(item.say,v);yours=v.trim();right=item.say;break
   }
  }
  rows.push({n:+el.dataset.n,part:pi,item,earned,total,yours,right,tried:ftAnswered(el)})
 }))
 return {kind:'objective',rows}
}
const ftLinkers=['however','therefore','moreover','furthermore','in addition','for example','for instance','overall','firstly','secondly','finally','although','whereas','while','because','as a result','in conclusion','on the other hand','consequently','in contrast','similarly','also','such as','this means','to sum up','meanwhile','then','so']
const ftComplex=['because','although','which','who','that','if','when','while','unless','whereas','since','so that','even though']
function ftSentences(text){return String(text).split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(s=>ftWords(s).length)}
function ftCount(list,text){const t=' '+ftWords(text).join(' ')+' ';return list.reduce((n,w)=>n+(t.split(' '+w+' ').length-1),0)}
function ftKeyHits(keys,text){const t=ftWords(text).join(' ');return keys.filter(k=>t.includes(k.toLowerCase().replace(/s$/,''))).length}
function ftAnalyseWriting(item,text){
 const words=ftWords(text),n=words.length,sentences=ftSentences(text)
 const paras=String(text).split(/\n\s*\n|\n/).filter(p=>ftWords(p).length>3).length
 const unique=new Set(words.filter(w=>w.length>3)).size/Math.max(1,words.filter(w=>w.length>3).length)
 const long=words.filter(w=>w.length>=7).length/Math.max(1,n)
 const linkers=ftCount(ftLinkers,text),complex=ftCount(ftComplex,text)
 const avg=n/Math.max(1,sentences.length)
 const caps=sentences.filter(s=>/^[A-Z0-9"“‘']/.test(s)).length/Math.max(1,sentences.length)
 const keyCov=ftClamp(ftKeyHits(item.keys||[],text)/Math.min(5,(item.keys||[]).length||1))
 const big=item.kind==='essay'||item.kind==='report'
 const length=n<item.min?n/item.min:item.max&&n>item.max?Math.max(.4,1-(n-item.max)/item.max):1
 const wantLinkers=item.kind==='swt'?1:big?Math.max(4,Math.round(item.min/45)):2
 const wantParas=item.kind==='essay'?4:item.kind==='report'?3:1
 const coherence=ftClamp(.55*Math.min(1,linkers/wantLinkers)+.45*Math.min(1,paras/wantParas))
 const lexical=ftClamp(.6*ftClamp((unique-.45)/.35)+.4*ftClamp(long/.2))
 const sentenceFit=item.kind==='swt'?1:avg>=10&&avg<=26?1:avg<10?avg/10:Math.max(.4,26/avg)
 const grammar=ftClamp(.4*Math.min(1,complex/(big?6:2))+.3*sentenceFit+.3*caps)
 const task=ftClamp(.65*length+.35*keyCov)
 const exam=ftRun.exam
 const labels=exam==='ielts'?[item.kind==='report'?'Task achievement':'Task response','Coherence & cohesion','Lexical resource','Grammatical range & accuracy']
  :exam==='pte'?['Content','Form & development','Vocabulary','Grammar']:['Content & task','Organisation','Vocabulary','Grammar']
 let crit=[task,coherence,lexical,grammar]
 const notes=[]
 if(n<item.min)notes.push(`Write at least ${item.min} words. You wrote ${n}.`)
 if(item.max&&n>item.max)notes.push(`Keep to ${item.max} words or fewer. You wrote ${n}.`)
 if(item.kind==='swt'){
  const one=sentences.length===1&&n>=5&&n<=75
  crit[1]=one?1:0
  if(!one)notes.push('Summarize Written Text must be exactly one sentence of 5 to 75 words.')
 }
 if(keyCov<.6)notes.push('Cover more of the key ideas in the task.')
 if(big&&paras<wantParas)notes.push(`Organise your answer into about ${wantParas} paragraphs.`)
 if(linkers<wantLinkers)notes.push('Use more linking words, such as however, therefore or for example.')
 if(lexical<.55)notes.push('Vary your vocabulary and avoid repeating the same words.')
 if(grammar<.55)notes.push('Mix simple and complex sentences, using words like because, although and which.')
 // Short answers are capped on every criterion, as examiners penalise under-length writing.
 if(n<item.min)crit=crit.map(v=>v*(.35+.65*n/item.min))
 let pct=crit.reduce((a,b)=>a+b,0)/crit.length
 if(n<item.min*.25)pct*=.4
 if(!n){pct=0;crit=crit.map(()=>0);notes.splice(0,notes.length,'No answer was written for this task.')}
 if(item.kind==='swt'&&!crit[1])pct=Math.min(pct,.35)
 return {n,pct,crit:labels.map((label,k)=>({label,v:crit[k]})),notes}
}
function ftGradeWriting(page){
 const rows=[]
 ftRun.test.parts.forEach((part,pi)=>{
  const item=part.items[0],text=page.querySelector(`.ft-q[data-key="${pi}-0"] textarea`).value
  rows.push({part:pi,item,text,...ftAnalyseWriting(item,text)})
 })
 return {kind:'writing',rows}
}
