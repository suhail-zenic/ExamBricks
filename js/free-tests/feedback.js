// The comments on the results page: descriptors, tips and how they are chosen.

const ftHeadline=pct=>pct>=.85?'Excellent!':pct>=.7?'Great job!':pct>=.5?'Good effort!':pct>=.3?'Keep going!':'Good start!'

// Short comments for the result carousel, built from the score and each part.
// Examiner-style descriptors for each skill, from the strongest level down.
const ftLevels={
 listening:[
  ['Very good listener','You followed fast, natural speech with ease and caught precise details such as names, numbers and spellings. This is the profile of a confident listener in both academic and everyday settings.'],
  ['Good listener','You understood most of the recordings, including specific details. The few answers you missed came where speakers corrected themselves or expressed the answer in different words.'],
  ['Competent listener','You followed the main ideas, but some details were missed, especially where the answer was paraphrased or a speaker changed their mind partway through.'],
  ['Developing listener','You caught parts of the recordings, mostly familiar words and phrases. Precise information such as numbers, names and spellings was often missed.'],
  ['Early-stage listener','The recordings were hard to follow at natural speed. Short everyday audio, played twice with a transcript, is the quickest way to build up.']],
 reading:[
  ['Very good reader','You read accurately and efficiently, located specific information quickly and understood what the writer meant, even when the questions used different wording from the text.'],
  ['Good reader','You understood the passages well. Most errors came from closely worded options or from synonyms that slightly changed the meaning.'],
  ['Competent reader','You understood the general meaning of each text, but precise details and paraphrased information led to some wrong answers.'],
  ['Developing reader','You found some of the information, but often matched words rather than meaning. Reading for the idea behind each sentence will lift your score.'],
  ['Early-stage reader','The texts were challenging at this level. Shorter articles on familiar topics will build the vocabulary you need for full exam passages.']],
 writing:[
  ['Very good writer','Your writing fully answers the task, with well developed ideas, clear paragraphing and a wide range of vocabulary and sentence structures used with control.'],
  ['Good writer','Your response covers the task with a clear line of argument and good use of linking words. Some word choices and sentences could be more precise.'],
  ['Competent writer','You address the task, but ideas need more support and examples. Paragraphs and linking words are present, yet they sometimes feel mechanical.'],
  ['Developing writer','Your response only partly covers the task. Ideas are limited and the organisation is not always clear to the reader.'],
  ['Early-stage writer','The response is too short or too far from the task to show your full ability. Aim to complete every task with at least the required number of words.']],
 speaking:[
  ['Very good speaker','You speak at length with natural flow and cover each question fully. Your ideas are well connected and easy to follow.'],
  ['Good speaker','You speak with good fluency and relevant content. Occasional hesitation or brief answers kept some responses from reaching their full potential.'],
  ['Competent speaker','You can keep going on familiar topics, but answers need more development and pauses sometimes interrupt the flow.'],
  ['Developing speaker','Your responses are short and pauses are frequent. Extending each answer with a reason or an example will make the biggest difference.'],
  ['Early-stage speaker','Very little speech was captured. Check your microphone, then aim to keep talking for the full response time on every task.']]
}
// Advice for each question or task type, so tips always match the skill being tested.
const ftTypeTips={
 'listening:Form completion':'Predict the kind of answer (a name, number or date) before the audio starts, and check the word limit and spelling. A misspelt answer scores zero.',
 'listening:Multiple choice':'Speakers often mention every option. The correct one is the option that is confirmed, not simply the first one you hear.',
 'listening:Write from Dictation':'Note the key content words while you listen, then rebuild the sentence with the small grammar words. Every correct word earns a mark.',
 'listening:Fill in the blanks':'Type as you hear, then check spelling and endings such as -s and -ed. One wrong letter loses the mark.',
 'listening:Listen and type':'Pay close attention to word endings and short function words like "the", "of" and "to", which are easy to miss at natural speed.',
 'listening:Interactive listening':'Follow the purpose of the conversation. The best reply fits the whole exchange, not just the last sentence.',
 'reading:Academic reading':'Use names, dates and numbers to find the right paragraph, then read the sentences around them closely. Questions use synonyms, not the passage\u2019s own words.',
 'reading:Reading: fill in the blanks':'Check whether each gap needs a noun, verb or adjective, and choose the word that naturally pairs with its neighbours.',
 'reading:Multiple choice':'Rule out options that are true but do not answer the question, and options that reuse the passage\u2019s words out of context.',
 'reading:Re-order paragraphs':'Find the opening sentence that does not refer back to anything, then link pairs using pronouns, articles and words such as "however" or "this".',
 'reading:Read and select':'Trust the spelling patterns of real English words and reject options that only look almost right.',
 'reading:Fill in the missing letters':'Read the whole sentence first. Grammar, such as plurals and tense, tells you how each word must end.',
 'reading:Interactive reading':'Skim the passage for its main idea first, then reread only the sentence each question points to.',
 'speaking:Interview':'Answer the question directly, then extend it with a reason and a short example. Two or three sentences is ideal.',
 'speaking:Long turn':'Use the preparation time to note one keyword per bullet point, then keep talking until the examiner stops you.',
 'speaking:Discussion':'Give a clear opinion, explain why, then consider the other side. This shows the range examiners look for.',
 'speaking:Read aloud':'Read in meaningful phrases, pause naturally at commas and full stops, and stress the key content words.',
 'speaking:Repeat sentence':'Repeat in chunks, not single words, and keep the original rhythm even if you miss a word.',
 'speaking:Describe image':'Say what the image shows, give the main trend, add two details and finish with a conclusion, all at a steady pace.',
 'speaking:Answer short question':'One word or a short phrase is enough. Answer straight away.',
 'speaking:Listen, then speak':'Answer the question you heard in the first sentence, then add detail from your own experience.',
 'speaking:Speak about the photo':'Describe the setting, the people and what they are doing, then suggest what might be happening and why.'
}
const ftCritTips=[
 ['Task response','Cover every part of the question, give a clear position or overview, and support each main point with a specific example.'],
 ['Organisation','Give each paragraph one main idea and open it with a clear topic sentence. Use a range of linking phrases rather than repeating "and" or "also".'],
 ['Vocabulary','Use precise words and natural collocations such as "a significant increase" or "address the problem", and avoid repeating the same words.'],
 ['Grammar','Mix simple and complex sentences with "although", "which" and "if", and leave time to check verb tenses, articles and plurals.']
]
const ftWritingRules={
 ielts:'In IELTS Writing, Task 2 is worth twice as much as Task 1, so give it about 40 minutes. Answers under 150 or 250 words lose marks.',
 pte:'In PTE, Summarize Written Text must be one sentence of 5 to 75 words, and the essay must be 200 to 300 words. Answers outside these limits lose form marks.',
 dte:'The Duolingo English Test rewards length and variety. Aim for at least 50 words on each writing task and use a range of sentence types.'
}
const ftSpeakingRules={
 ielts:'In the IELTS speaking test the examiner rates fluency, vocabulary, grammar and pronunciation equally. Natural, extended answers score better than memorised ones.',
 pte:'In PTE, the microphone closes after about three seconds of silence, so start speaking promptly and keep a steady flow without long pauses.',
 dte:'The Duolingo English Test is adaptive and every response is recorded, so keep talking for the full time even if you need to rephrase.'
}
const ftDur=t=>t<60?`${t} sec`:`${Math.floor(t/60)} min${t%60?` ${t%60} sec`:''}`
// Builds the comment slides from the student's own answers. Each slide only
// talks about the skill that was tested.
function ftComments({exam,skill,pct,score,result,test,used,allowed,nextLabel}){
 const E=ftExams[exam],list=[],lvl=pct>=.85?0:pct>=.7?1:pct>=.5?2:pct>=.3?3:4
 const unit=exam==='ielts'?'band':'score'
 const [ltitle,ltext]=ftLevels[skill][lvl]
 list.push({tag:'Examiner\u2019s view',tone:'view',icon:'star',t:`${ltitle} \u00b7 ${E.code} ${unit} ${score}`,x:ltext})
 const tip=type=>ftTypeTips[`${skill}:${type}`]||''
 if(result.kind==='objective'){
  const parts=test.parts.map((part,pi)=>{const rs=result.rows.filter(r=>r.part===pi),a=rs.reduce((x,r)=>x+r.earned,0),b=rs.reduce((x,r)=>x+r.total,0);return {part,pi,v:b?a/b:0,a,b}}).filter(p=>p.b)
  const sorted=[...parts].sort((x,y)=>y.v-x.v),best=sorted[0],worst=sorted.at(-1)
  if(best&&best.v>=.5&&(parts.length>1||best.v>=.85))list.push({tag:'Strength',tone:'good',icon:'growth',t:`${best.part.type} (${ftPT(best.part,best.pi)})`,x:`You scored ${best.a} of ${best.b} marks here${best.v===1?', a perfect section':''}. ${skill==='listening'?'You are tracking the speakers well in this format.':'Your strategy for this question type is working, so keep using it.'}`,meter:best.v,mtxt:`${best.a}/${best.b}`})
  if(worst&&worst!==best&&worst.v<.85||worst&&parts.length===1&&worst.v<.85)list.push({tag:'Priority',tone:'focus',icon:'target',t:`Improve: ${worst.part.type}`,x:`You scored ${worst.a} of ${worst.b} marks. ${tip(worst.part.type)}`,meter:worst.v,mtxt:`${worst.a}/${worst.b}`})
  const blank=result.rows.filter(r=>!r.tried).length
  if(blank)list.push({tag:'Exam strategy',tone:'tip',icon:'spark',t:`${blank} ${blank===1?'question':'questions'} left unanswered`,
   x:exam==='ielts'?'IELTS has no penalty for wrong answers, so always write a best guess. A blank answer can never score.'
    :exam==='pte'?'In PTE only multiple-answer questions carry negative marking. Always attempt gap-fill, single-answer and dictation items.'
    :'Unanswered items in the Duolingo English Test count against you, so give your best attempt on every one.'})
  const partial=result.rows.filter(r=>r.total>1&&r.earned>0&&r.earned<r.total).length
  if(partial)list.push({tag:'Partial credit',tone:'tip',icon:'check',t:`Partial marks on ${partial} ${partial===1?'question':'questions'}`,x:skill==='listening'?'You heard most of the words but lost a few. Check spelling, plural endings and short words such as articles and prepositions.':'You found part of the answer. Read the full sentence again to check that every choice fits both the grammar and the meaning.'})
  if(skill==='reading'&&allowed){
   const k=used/allowed
   list.push({tag:'Timing',tone:'tip',icon:'clock',t:'Your reading pace',x:k>.95?`You used almost all of the ${Math.round(allowed/60)} minutes. Skim each passage for about two minutes first, then go straight to the questions.`
    :k<.4&&pct<.7?`You finished in ${ftDur(used)}, well inside the ${Math.round(allowed/60)} minutes. Use the spare time to check each answer against the passage.`
    :`You finished in ${ftDur(used)} of the ${Math.round(allowed/60)} minutes, a comfortable pace for the real exam.`})
  }
  if(skill==='listening')list.push({tag:'Exam strategy',tone:'tip',icon:'headphones',t:'You only hear it once',x:exam==='ielts'?'In IELTS Listening each recording plays only once. Use the pause before each part to read the questions and underline keywords.':exam==='pte'?'In PTE Listening each clip plays once and starts automatically. Keep your notes short: key words only, then fill in the grammar.':'In the Duolingo English Test you can replay some clips, but replays cost time. Listen for meaning the first time and replay only to check details.'})
 }else if(result.kind==='writing'){
  const done=result.rows.filter(r=>r.n)
  if(!done.length)list.push({tag:'Priority',tone:'focus',icon:'pen',t:'No writing was submitted',x:'Every task needs a written answer to be scored. Even a short, well organised response earns marks, so always write something.'})
  const wsum=result.rows.reduce((a,r)=>a+r.item.min,0)
  const crit=ftCritTips.map(([label,advice],k)=>({label:result.rows[0].crit[k].label,advice,v:result.rows.reduce((a,r)=>a+r.crit[k].v*r.item.min,0)/wsum}))
  const sorted=[...crit].sort((a,b)=>b.v-a.v),best=sorted[0],worst=sorted.at(-1)
  if(done.length&&best.v>=.5)list.push({tag:'Strength',tone:'good',icon:'growth',t:best.label,x:best.label.includes('Lexical')||best.label.includes('Vocab')?'Your vocabulary is varied, with good use of less common words. This is one of the clearest signs of a higher score.':best.label.includes('Gramm')?'You use a good mix of sentence types with clear punctuation, which makes your writing easy to follow.':best.label.match(/Coher|Form|Organ/)?'Your ideas are logically ordered and well linked, so the reader can follow your argument easily.':'You responded directly to the task and covered its key points clearly.',meter:best.v,mtxt:ftScale(exam,best.v,true)})
  if(done.length&&worst!==best&&worst.v<.85)list.push({tag:'Priority',tone:'focus',icon:'target',t:`Improve: ${worst.label}`,x:worst.advice,meter:worst.v,mtxt:ftScale(exam,worst.v,true)})
  const short=result.rows.filter(r=>r.n&&r.n<r.item.min)
  short.forEach(r=>list.push({tag:'Word count',tone:'focus',icon:'pen',t:`${ftPT(test.parts[r.part],r.part)} \u00b7 ${r.n} of ${r.item.min}+ words`,x:`This ${test.parts[r.part].type.toLowerCase()} was ${r.item.min-r.n} words short of the minimum. Short answers are capped on every criterion, so plan a quick outline and develop each point fully.`}))
  const missed=result.rows.filter(r=>!r.n)
  if(done.length&&missed.length)list.push({tag:'Exam strategy',tone:'tip',icon:'clock',t:`${missed.length} ${missed.length===1?'task was':'tasks were'} left blank`,x:'An empty task scores zero, which pulls down your overall result. Divide your time across all tasks before you start.'})
  list.push({tag:'Exam strategy',tone:'tip',icon:'spark',t:`${E.code} writing rules`,x:ftWritingRules[exam]})
 }else{
  const rows=result.rows,total=ftRun?.tasks?.length||rows.length
  const heard=rows.filter(r=>r.words),secs=heard.reduce((a,r)=>a+r.secs,0),words=heard.reduce((a,r)=>a+r.words,0)
  const wpm=secs?Math.round(words/(secs/60)):0
  if(rows.length&&!heard.length&&rows.some(r=>r.secs>2))list[0].x='You spoke on '+rows.filter(r=>r.secs>2).length+' of '+total+' tasks, but no transcript was available, so this '+unit+' is an estimate from speaking time only. Fluency, vocabulary and grammar could not be assessed this time.'
  if(rows.length&&!heard.length&&rows.some(r=>r.secs>2))list.push({tag:'Recording',tone:'focus',icon:'mic',t:'Your voice was recorded, but not transcribed',x:'Live transcription works best in Chrome or Edge with a quiet room. Your score here is based on speaking time, so retake the test there for full feedback.'})
  if(wpm)list.push({tag:wpm>=100&&wpm<=165?'Strength':'Priority',tone:wpm>=100&&wpm<=165?'good':'focus',icon:'chart',t:`Speaking pace: ${wpm} words per minute`,
   x:wpm<100?'This is slower than natural speech. Long pauses suggest you are searching for words, so practise answering common topics aloud in full sentences.':wpm>165?'You speak quickly. Slowing down slightly makes every word clearer and gives you time to choose better vocabulary.':'This is a natural, clear pace for exam speaking, typically between 100 and 165 words per minute.',meter:ftClamp(wpm/165),mtxt:`${wpm} wpm`})
  const parts=test.parts.map((part,pi)=>{const rs=rows.filter(r=>r.part===pi);return rs.length?{part,pi,v:rs.reduce((a,r)=>a+r.pct,0)/rs.length}:null}).filter(Boolean)
  const sorted=[...parts].sort((a,b)=>b.v-a.v),best=sorted[0],worst=sorted.at(-1)
  if(best&&best.v>=.5&&parts.length>1)list.push({tag:'Strength',tone:'good',icon:'growth',t:`${best.part.type} (${ftPT(best.part,best.pi)})`,x:'This was your most confident task type, with relevant content and a steady flow.',meter:best.v,mtxt:ftScale(exam,best.v,true)})
  if(worst&&worst.v<.85&&worst!==best||worst&&parts.length===1&&worst.v<.85)list.push({tag:'Priority',tone:'focus',icon:'target',t:`Improve: ${worst.part.type}`,x:tip(worst.part.type)||'Develop each answer with a reason and an example.',meter:worst.v,mtxt:ftScale(exam,worst.v,true)})
  const answered=rows.filter(r=>r.secs>=2||r.words).length
  if(answered<total)list.push({tag:'Exam strategy',tone:'tip',icon:'mic',t:`You answered ${answered} of ${total} tasks`,x:'In the real test a silent or skipped response scores zero. Even a short attempt earns marks, so always say something.'})
  list.push({tag:'Exam strategy',tone:'tip',icon:'spark',t:`How ${E.code} speaking is marked`,x:ftSpeakingRules[exam]})
 }
 const next={
  listening:'Open the transcripts below and replay the recordings. Underline where each answer was spoken to train your ear for paraphrase.',
  reading:'Go through each wrong answer and find the exact sentence in the passage that proves the correct option.',
  writing:'Compare your answer with the model answer below, then rewrite one paragraph using two of its linking phrases.',
  speaking:'Play back your recordings below and pick one habit to fix, such as long pauses or filler words, before you retake the test.'
 }[skill]
 list.push({tag:'Next step',tone:'next',icon:'arrow',t:`Your next move`,x:`${next} Then try the ${nextLabel} test to build your full ${E.code} profile.`})
 return list.slice(0,7)
}
