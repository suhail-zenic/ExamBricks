// Free practice tests: the #free-tests hub page and twelve timed tests at
// #test/<exam>/<skill> for IELTS, PTE and the Duolingo English Test (DTE).
// All questions are original ExamBricks practice content written in each
// exam's task formats. Scores are practice estimates, not official results.

/* ---------- Exams and skills ---------- */
const ftExams={
 ielts:{code:'IELTS',name:'IELTS Academic',scale:'Band 0–9',unit:'Band',
  blurb:'Computer-delivered IELTS task types with an estimated band score from 0 to 9.'},
 pte:{code:'PTE',name:'PTE Academic',scale:'Score 10–90',unit:'Score',
  blurb:'PTE item types, from Write from Dictation to Read Aloud, scored from 10 to 90.'},
 dte:{code:'DTE',name:'Duolingo English Test',scale:'Score 10–160',unit:'Score',
  blurb:'Short, fast DTE question types with a score on the 10 to 160 scale.'}
}
const ftSkills={
 listening:{label:'Listening',icon:'headphones'},
 reading:{label:'Reading',icon:'book'},
 writing:{label:'Writing',icon:'pen'},
 speaking:{label:'Speaking',icon:'mic'}
}

// "exam/skill" -> test. The questions are in js/free-tests/questions/.
const ftTests={}
