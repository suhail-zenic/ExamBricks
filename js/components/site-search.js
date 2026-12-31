// The search popup, and the pages and topics it can find.
const topics=[
 ...Object.entries({...links,...products}),
 ['Our Story','about/1'],['Our Vision and Mission','about/2'],['Our Impact','about/3'],
 ['Founding Partner Programme','about/7'],['Test Instructions','tests/3'],
 ['IELTS Listening and Reading Modules','ielts/2'],['IELTS Writing and Speaking Modules','ielts/3'],['Study Planner and Test Generator','home/3'],
 ['Supported Examinations','home/4'],['Product Features','home/7'],
 ['Tools for Students','features/1'],['Tools for Teachers','features/2'],['Academy Management Suite','features/3'],
 ['Why Academies Choose ExamBricks','features/4'],['Platform Details','features/5'],
 ...solutionOrder.map(id=>['Solutions for '+solutionPages[id].name,solutionUrl(id)]),
 ...Object.keys(ftTests).map(key=>[ftTitle('test/'+key),'test/'+key])
].filter(([,url])=>!isClosedRoute(url))
$('#search').onclick=()=>{
 show(`<section class="site-search">
  <h2>Search <span>ExamBricks</span></h2>
  <label>
   <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
   <input type="search" aria-label="Search pages and topics" placeholder="Search pages and topics" autocomplete="off">
  </label>
  <p role="status"></p>
  <article aria-label="Search results"></article>
 </section>`)
 const input=$('dialog input'), results=$('dialog article')
 const status=$('.site-search [role="status"]')
 input.oninput=()=>{
  const terms=input.value.trim().toLowerCase().split(/\s+/)
  const matches=topics.filter(([key,url])=>{
   const [id,index]=resolveRoute(url).split('/')
   const page=sections[id]
   // An illustrated page is searched by all of its copy.
   const whole=Object.hasOwn(solutionPages,id)||Object.hasOwn(sitePages,id)
   const lines=index!==undefined?page?.[index]||[]:whole?page.flat():[]
   const content=[key,id,...lines].join(' ').toLowerCase()
   return terms.every(term=>content.includes(term))
  })
  matches.sort(([a],[b])=>Number(b.toLowerCase().includes(terms[0]))-Number(a.toLowerCase().includes(terms[0])))
  status.textContent=input.value.trim() ? `${matches.length} result${matches.length===1?'':'s'}` : 'Browse pages and topics'
  results.innerHTML=anchors(Object.fromEntries(matches))||'<p>No matches. Try “IELTS” or “mock tests”.</p>'
  results.scrollTop=0
 }
 input.onkeydown=e=>{
  if(e.key==='Enter')results.querySelector('a')?.click()
  if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('a')?.focus()}
 }
 results.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  if(e.key==='ArrowUp')(e.target.previousElementSibling||input).focus()
  else e.target.nextElementSibling?.focus()
 }
 input.oninput()
}
