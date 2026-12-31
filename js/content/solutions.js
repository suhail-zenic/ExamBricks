// Solutions pages: the institution types ExamBricks serves, their addresses
// and all of their copy. The templates are in js/pages/solutions.js.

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
for(const [id,page] of Object.entries(solutionPages)){
 const hero=[page.title.join('\n'),page.intro]
 registerPage(id,page.tab,id==='solutions'
  ?[hero,solutionOrder.map(key=>solutionPages[key].name+'. '+solutionPages[key].card)]
  :[hero,
    ['The Challenges You Face',...page.challenges],
    ['How ExamBricks Helps',...page.helps.map(([,text])=>text)],
    ['The Result',page.result],
    ['Explore Other Solutions']])
}
