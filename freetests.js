// Free practice tests: the #free-tests hub page and twelve timed tests at
// #test/<exam>/<skill> for IELTS, PTE and the Duolingo English Test (DTE).
// All questions are original ExamBricks practice content written in each
// exam's task formats. Scores are practice estimates, not official results.

Object.assign(solIcons,{
 chat:'M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM8 10h8M8 13.2h5',
 book:'M12 6.5C9.5 4.8 6 4.4 3 5v14c3-.6 6.5-.2 9 1.5 2.5-1.7 6-2.1 9-1.5V5c-3-.6-6.5-.2-9 1.5zM12 6.5v14',
 pen:'M4 20l1.2-4.8L16 4.4 19.6 8 8.8 18.8zM13.8 6.6l3.6 3.6',
 list:'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
 replay:'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4',
 arrow:'M5 12h14M13 6l6 6-6 6',
 back:'M19 12H5M11 6l-6 6 6 6',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
 keyboard:'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10'
})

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

/* ---------- Pictures used by writing and speaking tasks ---------- */
const ftPictures={
 internet(){
  const data=[['Country A',[40,72,95]],['Country B',[15,48,86]],['Country C',[5,22,64]]]
  const cols=['#ffc796','#ff8a3d','#c94100'],x0=64,base=286,scale=2.2
  const grid=[0,20,40,60,80,100].map(v=>`<path d="M${x0} ${base-v*scale}H548" stroke="#f0e2d6" stroke-width="1.5"/><text x="${x0-10}" y="${base-v*scale+4}" text-anchor="end" font-size="12" fill="#7c6a5e">${v}%</text>`).join('')
  const bars=data.map(([name,vals],g)=>{
   const gx=x0+34+g*164
   return vals.map((v,k)=>`<rect x="${gx+k*40}" y="${base-v*scale}" width="34" height="${v*scale}" rx="4" fill="${cols[k]}"/><text x="${gx+k*40+17}" y="${base-v*scale-6}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b2a20">${v}</text>`).join('')
    +`<text x="${gx+57}" y="${base+22}" text-anchor="middle" font-size="13" font-weight="600" fill="#3b2a20">${name}</text>`
  }).join('')
  const legend=['2000','2010','2020'].map((y,k)=>`<rect x="${370+k*62}" y="14" width="14" height="14" rx="3" fill="${cols[k]}"/><text x="${389+k*62}" y="26" font-size="12.5" fill="#3b2a20">${y}</text>`).join('')
  return `<svg viewBox="0 0 560 320" font-family="Inter,Arial,sans-serif"><text x="${x0}" y="26" font-size="14" font-weight="700" fill="#241812">Households with home internet access (%)</text>${legend}${grid}${bars}<path d="M${x0} ${base}H548" stroke="#bfa898" stroke-width="2"/></svg>`
 },
 temperature(){
  const temps=[4,6,10,14,18,22,25,24,20,14,9,5],months='JFMAMJJASOND'.split('')
  const x0=60,base=278,step=40,sc=8.4
  const pts=temps.map((t,k)=>[x0+20+k*step,base-t*sc])
  const grid=[0,5,10,15,20,25,30].map(v=>`<path d="M${x0} ${base-v*sc}H546" stroke="#f0e2d6" stroke-width="1.5"/><text x="${x0-10}" y="${base-v*sc+4}" text-anchor="end" font-size="12" fill="#7c6a5e">${v}°</text>`).join('')
  const line=pts.map(([x,y],k)=>`${k?'L':'M'}${x} ${f1(y)}`).join('')
  return `<svg viewBox="0 0 560 320" font-family="Inter,Arial,sans-serif"><text x="${x0}" y="24" font-size="14" font-weight="700" fill="#241812">Average monthly temperature in Riverton (°C)</text>${grid}
   <path d="${line}L${pts[11][0]} ${base}L${pts[0][0]} ${base}Z" fill="#ff8a3d" opacity=".14"/>
   <path d="${line}" fill="none" stroke="#f05a0b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
   ${pts.map(([x,y],k)=>`<circle cx="${x}" cy="${f1(y)}" r="5" fill="#fff" stroke="#f05a0b" stroke-width="3"/><text x="${x}" y="${base+22}" text-anchor="middle" font-size="13" font-weight="600" fill="#3b2a20">${months[k]}</text>`).join('')}
   <path d="M${x0} ${base}H546" stroke="#bfa898" stroke-width="2"/></svg>`
 },
 desk(){
  const p='ftdesk'
  return svg(p,'0 0 560 360',`<rect width="560" height="360" fill="#fff6ee"/>
   <rect x="330" y="26" width="196" height="158" rx="10" fill="#cfe9ff" stroke="#ead3bf" stroke-width="10"/>
   <circle cx="486" cy="68" r="20" fill="#ffd866"/>
   <path d="M336 178c26-42 58-34 84-12 26-28 62-32 100 12z" fill="#9fd39b"/>
   <path d="M428 26v158M330 104h196" stroke="#ead3bf" stroke-width="8"/>
   <rect x="16" y="262" width="528" height="22" rx="6" fill="#8a5a3c"/>
   <rect x="44" y="284" width="18" height="76" fill="#6f4630"/><rect x="498" y="284" width="18" height="76" fill="#6f4630"/>
   ${book(p,34,228,120,34,'#ff6a1a')}${book(p,44,196,102,32,'#2b1d16')}${book(p,52,168,90,28,'#ffb35c',{ink:'#2b1d16'})}
   ${laptop(p,196,140,168,(x,y,w,h)=>`<rect x="${x+10}" y="${y+12}" width="${w-20}" height="12" rx="6" fill="#ffd2ad"/><rect x="${x+10}" y="${y+32}" width="${w-46}" height="8" rx="4" fill="#f1dccb"/><rect x="${x+10}" y="${y+46}" width="${w-66}" height="8" rx="4" fill="#f1dccb"/><rect x="${x+10}" y="${y+62}" width="58" height="16" rx="8" fill="#ff6a1a"/>`)}
   <path d="M412 226h44v26a10 10 0 0 1-10 10h-24a10 10 0 0 1-10-10z" fill="#fff" stroke="#e5cdb9" stroke-width="3"/>
   <path d="M456 232a10 10 0 0 1 0 20" fill="none" stroke="#e5cdb9" stroke-width="5"/>
   <path d="M424 216c-6-10 6-14 0-24M440 216c-6-10 6-14 0-24" fill="none" stroke="#d9c2b0" stroke-width="3" stroke-linecap="round"/>
   <path d="M484 262l6-34h36l6 34z" fill="#c94100"/>
   <path d="M508 228c-14-22-30-26-36-46 18 2 32 14 36 32 2-24 14-40 32-46-2 22-14 38-32 60z" fill="#5fae6a"/>`)
 }
}
const ftPicture=(key,label)=>`<figure class="ft-pic" role="img" aria-label="${label}">${ftPictures[key]()}</figure>`

/* ---------- The tests ---------- */
// Item types: choice, multi, gap, cloze, order, words and dict are marked
// automatically; write and speak get an instant indicative score.
const ftTests={
 'ielts/listening':{minutes:15,
  intro:'Two recordings with eleven questions, in the order you hear the answers. In the real test you hear each recording once, so try to answer as you listen.',
  parts:[
   {title:'Part 1',type:'Form completion',instr:'Complete the booking form. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.',
    audio:[
     ['Agent','Good morning, Riverside Cycle Tours. How can I help?'],
     ['Caller','Hi. I’d like to book the city tour for this weekend, please.'],
     ['Agent','Of course. Can I take your surname?'],
     ['Caller','Yes, it’s Hartley. That’s H, A, R, T, L, E, Y.'],
     ['Agent','Thank you. And how many people will be cycling?'],
     ['Caller','There are three of us. Two adults and my son, who is twelve.'],
     ['Agent','That’s fine. Children over ten can join the standard tour. Would you like Saturday or Sunday?'],
     ['Caller','Sunday would be best. We’re busy on Saturday.'],
     ['Agent','The Sunday tour starts at nine thirty and lasts about three hours.'],
     ['Caller','Great. Where do we meet?'],
     ['Agent','Outside the old railway station, next to the café. Look for the green flags.'],
     ['Caller','Do we need to bring anything?'],
     ['Agent','We provide bikes and helmets. Just bring a bottle of water and a light jacket, because it can get windy by the river.'],
     ['Caller','And how much is it altogether?'],
     ['Agent','It’s twenty-five pounds per adult and fifteen pounds for children, so sixty-five pounds in total.']
    ],
    items:[
     {t:'gap',q:'Surname: ___',a:['hartley']},
     {t:'gap',q:'Number of people: ___',a:['3','three']},
     {t:'gap',q:'Day of tour: ___',a:['sunday']},
     {t:'gap',q:'Start time: ___ a.m.',a:['9.30','9:30','930','nine thirty','half past nine']},
     {t:'gap',q:'Meeting point: outside the old ___ station',a:['railway','train']},
     {t:'gap',q:'Bring: water and a light ___',a:['jacket']},
     {t:'gap',q:'Total cost: £ ___',a:['65','sixty-five','sixty five']}
    ]},
   {title:'Part 2',type:'Multiple choice',instr:'Choose the correct letter, <b>A, B, C or D</b>.',
    audio:[
     ['Guide','Hello, and welcome to Green Street Community Garden. Before we start the tour, let me tell you a little about how the garden began.'],
     ['Guide','Five years ago this site was an empty car park. A group of local parents wanted somewhere safe for their children to play, so they asked the council if they could use the land.'],
     ['Guide','The council agreed, on one condition: the garden had to be open to everyone, not only to people living on this street.'],
     ['Guide','Today we have more than forty plots. Most are looked after by families, but the largest area is used by the primary school next door, where pupils grow vegetables for their school lunches.'],
     ['Guide','We’re especially proud of our new rainwater tanks. Last summer was very dry, and we realised we were using far too much tap water, so this year we installed tanks that collect rain from the roof of the tool shed.'],
     ['Guide','Finally, if you’d like to get involved, the easiest way is to come to one of our volunteer mornings. They take place on the first Saturday of every month, and no experience is needed.']
    ],
    items:[
     {t:'choice',q:'Why was the garden first created?',o:['To grow food for local shops','To give children a safe place to play','To replace a park that had closed','To reduce traffic in the area'],a:1,why:'Local parents “wanted somewhere safe for their children to play”.'},
     {t:'choice',q:'Who uses the largest area of the garden?',o:['Local families','The council','A primary school','Volunteers'],a:2,why:'“The largest area is used by the primary school next door.”'},
     {t:'choice',q:'Why were the rainwater tanks installed?',o:['The council asked for them','The tool shed roof was leaking','To grow more vegetables for sale','They were using too much tap water in a dry summer'],a:3,why:'“Last summer was very dry … we were using far too much tap water.”'},
     {t:'choice',q:'When are the volunteer mornings held?',o:['Every Saturday','The first Saturday of every month','The last Sunday of every month','Whenever new plots are available'],a:1,why:'“They take place on the first Saturday of every month.”'}
    ]}
  ]},
 'ielts/reading':{minutes:20,
  intro:'One academic passage with ten questions: True/False/Not Given, multiple choice and sentence completion.',
  parts:[
   {title:'Passage 1',type:'Academic reading',instr:'Read the passage and answer questions 1 to 10.',
    passage:{title:'The Return of the Night Sky',paras:[
     'For most of human history, the night sky was a nightly spectacle. On a clear evening, people far from towns could see thousands of stars and the pale band of the Milky Way. Today, around a third of humanity, including most people in Europe and North America, can no longer see the Milky Way from where they live. The cause is artificial light that escapes upwards from streets, buildings and vehicles and is scattered by particles in the atmosphere, creating a glow known as skyglow.',
     'Light pollution is not only a problem for astronomers. Many animals depend on natural patterns of light and darkness. Newly hatched sea turtles, for example, find the ocean by moving towards the brightest horizon, which on an undeveloped beach is the sky over the water. Where hotels and roads are lit at night, hatchlings may head inland instead. Migrating birds can also become disoriented by brightly lit towers, sometimes circling them until they are exhausted.',
     'There is growing evidence that people are affected too. Exposure to bright light late in the evening suppresses melatonin, a hormone that helps regulate sleep. Researchers are still debating how serious the long-term health effects are, but many doctors now advise limiting bright light before bedtime.',
     'Unlike many environmental problems, light pollution can be reduced quickly and cheaply. Shielded street lamps direct light downwards, where it is needed, instead of into the sky. Warmer, dimmer bulbs scatter less and are less disruptive to wildlife, and timers can switch off lights in empty car parks and office buildings. Some towns that have made these changes have cut their lighting costs by almost half.',
     'A number of places have gone further and applied to become official “dark sky” areas. These communities agree to strict lighting rules, and in return they often attract visitors who travel specifically to see the stars. For small rural towns, this new form of tourism can bring welcome income during seasons when few other visitors arrive.'
    ]},
    items:[
     {t:'choice',q:'About one third of the world’s population cannot see the Milky Way from where they live.',o:['True','False','Not Given'],a:0,why:'Paragraph A: “around a third of humanity … can no longer see the Milky Way”.'},
     {t:'choice',q:'Sea turtle hatchlings move towards the darkest part of the horizon.',o:['True','False','Not Given'],a:1,why:'Paragraph B: they move “towards the brightest horizon”.'},
     {t:'choice',q:'Migrating birds are more affected by light pollution than sea turtles.',o:['True','False','Not Given'],a:2,why:'The passage describes both but never compares them.'},
     {t:'choice',q:'Doctors agree that evening light causes serious long-term illness.',o:['True','False','Not Given'],a:1,why:'Paragraph C: researchers “are still debating how serious the long-term health effects are”.'},
     {t:'choice',q:'What is the main point of paragraph D?',o:['Light pollution is expensive to fix','Light pollution can be reduced with simple measures','Street lamps should be removed','Warm bulbs are brighter than cold ones'],a:1,why:'“Light pollution can be reduced quickly and cheaply.”'},
     {t:'choice',q:'According to the passage, warmer, dimmer bulbs…',o:['cost more to install','scatter less light','last longer than other bulbs','are required by law'],a:1,why:'“Warmer, dimmer bulbs scatter less.”'},
     {t:'choice',q:'Why do some towns become official dark sky areas?',o:['To reduce crime','Because the government requires it','They can attract visitors who come to see the stars','To protect sea turtles'],a:2,why:'Paragraph E: they “attract visitors who travel specifically to see the stars”.'},
     {t:'gap',q:'Bright light in the evening reduces the body’s production of ___ .',a:['melatonin'],why:'Paragraph C. Answer with ONE WORD from the passage.'},
     {t:'gap',q:'Shielded street lamps send light ___ instead of into the sky.',a:['downwards','downward'],why:'Paragraph D.'},
     {t:'gap',q:'Some towns have cut their lighting ___ by almost half.',a:['costs','cost'],why:'Paragraph D.'}
    ]}
  ]},
 'ielts/writing':{minutes:60,
  intro:'Two tasks, as in IELTS Academic Writing. Spend about 20 minutes on Task 1 and 40 minutes on Task 2.',
  parts:[
   {title:'Task 1',type:'Describe a chart',instr:'You should spend about 20 minutes on this task. Write at least <b>150 words</b>.',
    items:[{t:'write',kind:'report',min:150,
     prompt:'The chart below shows the percentage of households with home internet access in three countries in 2000, 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
     pic:['internet','Bar chart of households with home internet access in three countries. Country A: 40% in 2000, 72% in 2010, 95% in 2020. Country B: 15%, 48%, 86%. Country C: 5%, 22%, 64%.'],
     keys:['internet','household','percent','increase','country','2000','2020','overall'],
     model:'The bar chart compares the proportion of households with home internet access in three countries in 2000, 2010 and 2020.\n\nOverall, internet access rose sharply in all three countries, and Country A had the highest figures throughout, while Country C had the lowest.\n\nIn 2000, 40% of households in Country A were online, compared with 15% in Country B and only 5% in Country C. Over the next decade, the figures rose to 72%, 48% and 22% respectively.\n\nBy 2020, access was almost universal in Country A, at 95%. Country B saw the most dramatic growth, rising to 86%, which narrowed the gap with Country A considerably. Although Country C improved significantly to reach 64%, it still lagged well behind the other two countries.'}]},
   {title:'Task 2',type:'Essay',instr:'You should spend about 40 minutes on this task. Write at least <b>250 words</b>.',
    items:[{t:'write',kind:'essay',min:250,
     prompt:'Some people believe that university students should study a wide range of subjects, while others think they should focus only on subjects related to their future careers. Discuss both views and give your own opinion.',
     keys:['university','subject','career','student','job','knowledge','skill','opinion'],
     model:'Universities are often expected to prepare students for work, but there is disagreement about whether this means a narrow or a broad education.\n\nOn the one hand, focusing on career-related subjects has clear advantages. Students who specialise early can develop deep expertise, graduate with skills that employers value, and avoid spending time and money on courses they will never use. In competitive fields such as medicine or engineering, this focus is arguably essential.\n\nOn the other hand, a broad education develops abilities that no single subject can teach. A science student who takes a course in philosophy or economics learns to think critically and see problems from different perspectives. Moreover, careers change rapidly, and many graduates eventually work in areas unrelated to their degree, so a wider foundation makes them more adaptable.\n\nIn my opinion, the best approach combines both. Students should concentrate mainly on their chosen field, but universities should also require a small number of courses outside it. This way, graduates gain specialist knowledge as well as the flexible thinking that modern workplaces demand.\n\nIn conclusion, while career-focused study offers depth, a degree of breadth makes graduates more creative and resilient, and a balance between the two serves students best.'}]}
  ]},
 'ielts/speaking':{
  intro:'Three parts, like the IELTS speaking interview. The examiner reads each question aloud, then you answer into your microphone.',
  parts:[
   {title:'Part 1',type:'Interview',instr:'Answer each question in two or three sentences.',
    items:[
     {t:'speak',kind:'open',label:'Interview',say:'Let’s talk about where you live. Do you live in a house or a flat?',prep:0,rec:30,keys:['house','flat','apartment','live','room','family']},
     {t:'speak',kind:'open',label:'Interview',say:'What do you like most about the area where you live?',prep:0,rec:30,keys:['like','because','near','quiet','people','park','shops']},
     {t:'speak',kind:'open',label:'Interview',say:'How do you usually spend your weekends?',prep:0,rec:30,keys:['weekend','usually','friends','family','relax','saturday','sunday']}
    ]},
   {title:'Part 2',type:'Long turn',instr:'You have one minute to prepare, then speak for up to two minutes.',
    items:[{t:'speak',kind:'open',label:'Cue card',say:'Now I’m going to give you a topic. Describe a skill you learned that you are proud of.',
     prompt:'Describe a skill you learned that you are proud of.',points:['what the skill is','how you learned it','how long it took to learn','and explain why you are proud of it'],
     prep:60,rec:120,keys:['skill','learn','practice','month','year','proud','because','difficult','teacher']}]},
   {title:'Part 3',type:'Discussion',instr:'Give longer answers with reasons and examples.',
    items:[
     {t:'speak',kind:'open',label:'Discussion',say:'Why do you think some adults find it hard to learn new skills?',prep:0,rec:45,keys:['adult','time','busy','work','confidence','because','example','children']},
     {t:'speak',kind:'open',label:'Discussion',say:'Should schools teach more practical skills, such as cooking or managing money? Why?',prep:0,rec:45,keys:['school','practical','money','cooking','students','life','because','should']}
    ]}
  ]},

 'pte/listening':{minutes:15,
  intro:'Five PTE listening item types. Each audio clip has its own play button, and Write from Dictation is marked word by word.',
  parts:[
   {title:'Part 1',type:'Write from Dictation',instr:'You will hear a sentence. Type the sentence exactly as you hear it.',
    items:[
     {t:'dict',say:'The library will be closed for renovation during the summer break.'},
     {t:'dict',say:'Students must submit their research proposals before the end of the month.'},
     {t:'dict',say:'Regular exercise has a positive effect on both memory and concentration.'}
    ]},
   {title:'Part 2',type:'Fill in the blanks',instr:'Listen and type the missing word in each gap.',
    items:[{t:'cloze',q:'Type the missing words.',
     say:'Coral reefs cover less than one percent of the ocean floor, yet they support around a quarter of all marine species. Rising sea temperatures cause corals to lose the algae that give them their colour, a process known as bleaching.',
     text:'Coral reefs cover less than one {0} of the ocean floor, yet they support around a quarter of all marine {1}. Rising sea {2} cause corals to lose the algae that give them their colour, a process known as {3}.',
     gaps:[{a:'percent',alt:['per cent']},{a:'species'},{a:'temperatures'},{a:'bleaching'}]}]},
   {title:'Part 3',type:'Multiple choice',instr:'Listen to each recording and answer the question.',
    items:[
     {t:'choice',q:'What is the speaker’s main point?',
      say:'Most people think of bees as producers of honey, but their most valuable contribution is pollination. When bees move from flower to flower collecting nectar, they carry pollen that allows plants to produce fruit and seeds. Scientists estimate that around one third of the food we eat depends, at least in part, on pollinators such as bees. This is why the recent decline in bee populations worries farmers as much as environmentalists.',
      o:['Bees are mainly important because of honey','Bees are vital to food production through pollination','Farmers should stop using pesticides','Bee populations are increasing quickly'],a:1,why:'The talk stresses that pollination is bees’ “most valuable contribution” to the food we eat.'},
     {t:'multi',q:'Which TWO advantages of working from home does the speaker mention?',
      say:'Working from home has changed how many companies operate. Employees often report that they save time and money because they no longer commute every day. Many also say they can concentrate better without the interruptions of a busy office. However, managers point out that it can be harder to train new staff and to build team spirit when people rarely meet in person.',
      o:['Less time and money spent on commuting','Easier training for new staff','Fewer interruptions while working','Higher salaries for employees','Stronger team spirit'],a:[0,2],why:'Saving on commuting and fewer interruptions are advantages; training and team spirit are described as problems.'},
     {t:'choice',q:'Select the missing word or words that complete the recording.',
      say:'To save energy at home, the simplest step is to switch off devices when they are not in use. Many appliances continue to draw power on standby, so unplugging them can noticeably reduce your…',
      o:['electricity bill','water supply','travel costs','internet speed'],a:0,why:'The talk is about saving energy and appliances drawing power.'}
    ]}
  ]},
 'pte/reading':{minutes:15,
  intro:'Four PTE reading item types: Reading Fill in the Blanks, Multiple Choice (single and multiple answers) and Re-order Paragraphs.',
  parts:[
   {title:'Part 1',type:'Reading: fill in the blanks',instr:'Choose the best word for each gap.',
    items:[{t:'cloze',q:'Complete the passage.',
     text:'Sleep plays an essential role in learning. During deep sleep, the brain {0} new memories, moving them from short-term to long-term storage. Students who stay up all night before an exam may therefore {1} more than they expect. Researchers {2} that learners review material in the evening and then get a full night’s rest, as this {3} recall the following day.',
     gaps:[{o:['consolidates','deletes','ignores','borrows'],a:0},{o:['remember','forget','repeat','prefer'],a:1},{o:['recommend','prohibit','doubt','refuse'],a:0},{o:['reduces','replaces','improves','delays'],a:2}]}]},
   {title:'Part 2',type:'Multiple choice',instr:'Read each text and answer the question.',
    passage:{title:'Trees in the City',paras:['Trees are among the most cost-effective tools a city has for coping with hotter summers. A single mature tree can cool the air around it by several degrees through shade and the evaporation of water from its leaves. Streets lined with trees also tend to have lower energy bills, because buildings need less air conditioning. In addition, tree roots absorb rainwater that would otherwise flow into drains, reducing the risk of flooding after heavy storms. Despite these benefits, many cities struggle to maintain their trees, as planting is cheap but long-term care is not.']},
    items:[
     {t:'multi',q:'Which TWO statements are supported by the passage?',o:['Trees reduce the need for air conditioning','Planting is the most expensive part of keeping city trees','Tree roots help to reduce flooding','Trees only cool the air in winter','Most cities have enough money to care for trees'],a:[0,2],why:'Buildings “need less air conditioning” and roots reduce “the risk of flooding”. Planting is described as cheap.'},
     {t:'choice',q:'What problem does the final sentence describe?',o:['Trees are too expensive to plant','Looking after trees over many years is costly','Trees cause flooding','Residents do not like trees'],a:1,why:'“Planting is cheap but long-term care is not.”'}
    ]},
   {title:'Part 3',type:'Re-order paragraphs',instr:'Put the sentences in the correct order using the arrow buttons.',
    items:[{t:'order',q:'Arrange the sentences into a logical paragraph.',items:[
     'The first public libraries in many towns were paid for by wealthy donors.',
     'These donors usually asked the town to provide the land and pay the staff.',
     'As a result, libraries became a shared responsibility of private money and local government.',
     'Today, most public libraries are funded entirely from public budgets.'],why:'The order follows time: the donors, their conditions, the result, and today.'}]}
  ]},
 'pte/writing':{minutes:30,
  intro:'Two PTE writing tasks: Summarize Written Text (one sentence) and an argumentative essay.',
  parts:[
   {title:'Task 1',type:'Summarize written text',instr:'Read the passage and summarise it in <b>one sentence</b> of 5 to 75 words. You have 10 minutes.',
    items:[{t:'write',kind:'swt',min:5,max:75,
     text:'Microplastics are tiny pieces of plastic, less than five millimetres long, that come from the breakdown of larger items such as bottles and bags, as well as from synthetic clothing and car tyres. Because they are so small, they are carried easily by wind and water, and they have now been found in oceans, rivers, soil and even in the air of remote mountain regions. Scientists are concerned because marine animals often mistake microplastics for food, which can harm their health and allow the particles to enter the human food chain. Although the full effects on human health are not yet understood, researchers argue that reducing single-use plastics and improving waste management are the most effective ways to limit the problem.',
     prompt:'Summarise the passage in one sentence.',
     keys:['microplastic','small','spread','food','animal','health','reduce','waste'],
     model:'Microplastics, tiny fragments from larger plastics, clothing and tyres, have spread through water, soil and air and can enter the food chain through animals, so researchers recommend reducing single-use plastics and improving waste management even though their full health effects are unknown.'}]},
   {title:'Task 2',type:'Essay',instr:'Write <b>200 to 300 words</b>. You have 20 minutes.',
    items:[{t:'write',kind:'essay',min:200,max:300,
     prompt:'Some people think governments should spend more money on public transport than on building new roads. To what extent do you agree or disagree?',
     keys:['public transport','road','government','traffic','money','pollution','city','agree'],
     model:'Governments must constantly decide how to divide limited transport budgets. I largely agree that public transport deserves more investment than new roads, although roads still have an important role.\n\nThe strongest argument for public transport is efficiency. A single train or bus can carry hundreds of people using far less space and fuel than the same number of cars. Investing in reliable networks therefore reduces traffic congestion and air pollution, which benefits everyone in a city, including drivers.\n\nFurthermore, public transport improves fairness. Not everyone can afford a car, and young people, the elderly and low-income workers depend on buses and trains to reach jobs, schools and hospitals. Spending on these services gives more citizens access to opportunities.\n\nHowever, roads cannot be ignored. Rural areas often have too few passengers to support frequent public transport, and goods are still delivered mainly by lorry. In these cases, maintaining safe roads remains essential.\n\nIn conclusion, while some road investment is necessary, especially outside cities, governments should prioritise public transport because it moves more people, cuts pollution and makes transport fairer.'}]}
  ]},
 'pte/speaking':{
  intro:'Four PTE speaking item types: Read Aloud, Repeat Sentence, Describe Image and Answer Short Question.',
  parts:[
   {title:'Read aloud',type:'Read aloud',instr:'Read the text aloud as naturally and clearly as possible.',
    items:[
     {t:'speak',kind:'read',label:'Read aloud',prep:30,rec:35,text:'Public parks are more than places to relax. They improve air quality, provide homes for wildlife and give people of all ages a reason to spend time outdoors, which benefits both physical and mental health.'},
     {t:'speak',kind:'read',label:'Read aloud',prep:30,rec:35,text:'Online courses have made education more accessible than ever before. However, students who study alone often need strong time-management skills to stay motivated and complete their programmes.'}
    ]},
   {title:'Repeat sentence',type:'Repeat sentence',instr:'You will hear a sentence. Repeat it exactly as you hear it.',
    items:[
     {t:'speak',kind:'repeat',label:'Repeat sentence',prep:0,rec:15,say:'Please return your library books before the end of the semester.'},
     {t:'speak',kind:'repeat',label:'Repeat sentence',prep:0,rec:15,say:'The seminar has been moved to the main lecture theatre on the second floor.'}
    ]},
   {title:'Describe image',type:'Describe image',instr:'Look at the chart, then describe it in detail.',
    items:[{t:'speak',kind:'open',label:'Describe image',prompt:'Describe the chart in detail.',prep:25,rec:40,pic:['temperature','Line chart of average monthly temperature in Riverton, from 4 degrees in January up to 25 degrees in July, then down to 5 degrees in December.'],
     keys:['temperature','highest','lowest','july','january','increase','decrease','degrees','summer','winter']}]},
   {title:'Answer short question',type:'Answer short question',instr:'Answer each question with a single word or a few words.',
    items:[
     {t:'speak',kind:'short',label:'Short question',prep:0,rec:10,say:'What instrument do we use to measure temperature?',answers:['thermometer']},
     {t:'speak',kind:'short',label:'Short question',prep:0,rec:10,say:'What do we call a person who designs buildings?',answers:['architect']}
    ]}
  ]},

 'dte/listening':{minutes:10,
  intro:'Listen and Type sentences, then an Interactive Listening conversation where you choose the best reply.',
  parts:[
   {title:'Listen and type',type:'Listen and type',instr:'Type the statement that you hear.',
    items:[
     {t:'dict',say:'She forgot her umbrella at the station.'},
     {t:'dict',say:'We need to finish the report by Friday.'},
     {t:'dict',say:'The museum is free on the first Sunday of the month.'},
     {t:'dict',say:'Could you turn the music down a little?'}
    ]},
   {title:'Interactive listening',type:'Interactive listening',instr:'You are talking to a classmate. Listen, then choose the best reply.',
    items:[
     {t:'choice',q:'Choose the best response.',say:[['Maya','Hi! I’m Maya, from your sociology class. Do you have a minute to talk about our group presentation?']],
      o:['Sure, I have a few minutes now.','I don’t like sociology.','The presentation was yesterday.','My name is the library.'],a:0},
     {t:'choice',q:'Choose the best response.',say:[['Maya','Great. The professor wants us to choose a topic by Thursday. I was thinking about social media and teenagers. What do you think?']],
      o:['Thursday comes after Wednesday.','That sounds interesting, but let’s check nobody else has chosen it.','I think so, because it’s raining.','No, I don’t use social media, so I’ll fail.'],a:1},
     {t:'choice',q:'Choose the best response.',say:[['Maya','Good idea. Also, I can’t meet on Friday because I work in the afternoons. Is Saturday morning okay for you?']],
      o:['Yes, I work on Friday too, so no.','Saturday is my favourite colour.','Saturday morning works for me. Shall we meet at the library?','I already finished the whole presentation alone.'],a:2},
     {t:'choice',q:'What was the main purpose of Maya’s conversation?',o:['To borrow your notes','To plan a group presentation','To change her course','To invite you to a party'],a:1}
    ]}
  ]},
 'dte/reading':{minutes:10,
  intro:'Three DTE reading tasks: Read and Select, Fill in the Missing Letters and Interactive Reading.',
  parts:[
   {title:'Read and select',type:'Read and select',instr:'Select the <b>real English words</b> in this list.',
    items:[{t:'words',q:'Select the real English words.',real:['garden','balance','window','quickly','honest','journey','ancient','protect'],fake:['flimber','trastle','plounce','wendary','crisk','glomish','sterple']}]},
   {title:'Missing letters',type:'Fill in the missing letters',instr:'Type the missing letters to complete the text.',
    items:[{t:'cloze',q:'Complete the words.',
     text:'Learning a new language takes time and patience. Most learners find that daily {0} is more {1} than long study sessions once a {2}. Listening to {3}, reading short {4} and speaking with {5} can all {6} you make {7} faster.',
     gaps:[{pre:'prac',a:'tice'},{pre:'use',a:'ful'},{pre:'we',a:'ek'},{pre:'pod',a:'casts'},{pre:'art',a:'icles'},{pre:'oth',a:'ers'},{pre:'he',a:'lp'},{pre:'prog',a:'ress'}]}]},
   {title:'Interactive reading',type:'Interactive reading',instr:'Read the passage and answer the questions.',
    passage:{title:'From Danger to Design',paras:['The modern bicycle took almost a century to develop. Early designs from the 1810s had no pedals at all; riders pushed themselves along with their feet. Later versions added pedals to the front wheel, which led to machines with enormous front wheels and tiny rear ones. These were fast but dangerous, because riders sat high above the ground. The breakthrough came in the 1880s with the “safety bicycle”, which used a chain to drive the rear wheel and had two wheels of equal size. It was so practical that its basic shape has barely changed since.']},
    items:[
     {t:'choice',q:'Why were bicycles with huge front wheels dangerous?',o:['They had no pedals','Riders sat high above the ground','They were too slow','The chain often broke'],a:1,why:'“Riders sat high above the ground.”'},
     {t:'choice',q:'What made the safety bicycle different?',o:['It had no pedals','It had a very large front wheel','It used a chain and two wheels of equal size','It was made of wood'],a:2,why:'It “used a chain to drive the rear wheel and had two wheels of equal size”.'},
     {t:'choice',q:'Which sentence best states the main idea?',o:['Bicycles have always looked the same','The bicycle slowly developed into a safe, practical design','Early bicycles were faster than modern ones','Bicycles became popular because they were dangerous'],a:1},
     {t:'choice',q:'Choose the best title for the passage.',o:['The Fastest Bikes Ever Built','A Century of Cycling Races','From Danger to Design: How the Bicycle Evolved','Why Pedals Were Invented'],a:2}
    ]}
  ]},
 'dte/writing':{minutes:10,
  intro:'Two DTE writing tasks: Write About the Photo and Read, Then Write.',
  parts:[
   {title:'Write about the photo',type:'Write about the photo',instr:'Write one or more sentences that describe the image. Aim for at least <b>30 words</b>.',
    items:[{t:'write',kind:'short',min:30,pic:['desk','A tidy study desk with a laptop, a stack of books, a coffee mug and a plant, in front of a sunny window.'],
     prompt:'Describe the image.',keys:['desk','laptop','book','window','plant','cup','mug','study','table'],
     model:'The picture shows a tidy study desk in front of a sunny window. There is an open laptop in the middle, a stack of three books on the left and a cup of hot coffee and a small plant on the right. It looks like a comfortable place to study.'}]},
   {title:'Read, then write',type:'Read, then write',instr:'Write about the topic below for 5 minutes. Aim for at least <b>50 words</b>.',
    items:[{t:'write',kind:'short',min:50,
     prompt:'Describe a place in your town where people like to spend time together. What do people do there, and why is it popular?',
     keys:['place','town','people','together','because','popular','friends','family','weekend'],
     model:'One of the most popular places in my town is the riverside park. In the evenings, families walk along the river, children play on the swings and groups of friends meet for picnics. It is popular because it is free, safe and close to the centre, and on weekends there is often live music, which makes it feel lively and welcoming.'}]}
  ]},
 'dte/speaking':{
  intro:'Three DTE speaking tasks: Read Aloud, Listen Then Speak and Speak About the Photo.',
  parts:[
   {title:'Read aloud',type:'Read aloud',instr:'Read the sentence aloud.',
    items:[
     {t:'speak',kind:'read',label:'Read aloud',prep:5,rec:20,text:'The weather was perfect for a long walk along the river.'},
     {t:'speak',kind:'read',label:'Read aloud',prep:5,rec:20,text:'Most students prefer to study in a quiet place with good light.'}
    ]},
   {title:'Listen, then speak',type:'Listen, then speak',instr:'Listen to the question, then speak for up to 90 seconds.',
    items:[{t:'speak',kind:'open',label:'Listen, then speak',prep:20,rec:90,say:'Talk about a time when you helped someone. Who did you help, what did you do, and how did it make you feel?',
     keys:['help','friend','family','felt','happy','because','when','problem']}]},
   {title:'Speak about the photo',type:'Speak about the photo',instr:'Look at the image and describe it in detail.',
    items:[{t:'speak',kind:'open',label:'Speak about the photo',prompt:'Describe the photo in detail.',prep:20,rec:60,pic:['desk','A tidy study desk with a laptop, a stack of books, a coffee mug and a plant, in front of a sunny window.'],
     keys:['desk','laptop','book','window','plant','cup','coffee','study','sunny']}]}
  ]}
}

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
    <button type="button" class="ft-fb-retry">${solIcon('replay')}<span>Try audio</span></button>
    <button type="button" class="ft-fb-toggle" aria-expanded="true">${solIcon('book')}<span>Hide</span></button>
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

/* ---------- The hub page ---------- */
sitePages['free-tests']={
 tab:'Free Tests',kicker:'Free practice tests',
 title:['Free IELTS, PTE & DTE','Practice Tests'],
 intro:'Timed, exam-style listening, reading, writing and speaking tests with an instant score and a full answer review. No sign-up needed.',
 buttons:[['free-tests/1','Choose a test','↓'],['test/ielts/listening','Start IELTS Listening']]
}
{
 const line=text=>[0,0,String(text).replace(/<[^>]+>/g,'')]
 sections['free-tests']=[[0,[line(sitePages['free-tests'].title.join(' ')),line(sitePages['free-tests'].intro)]],
  [0,Object.values(ftExams).map(e=>line(e.name+' '+e.blurb)).concat(Object.entries(ftTests).flatMap(([k,t])=>t.parts.map(p=>line(k+' '+p.type))))],
  [0,[line('Timed like the real exam. Real task types. Instant score. Full answer review.')]],
  [0,[line('Give every student unlimited practice')]]]
}
pageScenes['free-tests']=p=>{
 const cx=420,cy=262
 const rows=[['L',.86],['R',.72],['W',.64],['S',.78]]
 return svg(p,HERO,`${backdrop(p,cx,cy+18,196)}
  ${shade(p,cx,470,210,18)}
  <g class="sa-float"><g filter="url(#${p}f)"><rect x="${cx-128}" y="96" width="256" height="330" rx="30" fill="#fff"/></g>
   <rect x="${cx-104}" y="120" width="92" height="12" rx="6" fill="#ffd2ad"/><rect x="${cx+40}" y="118" width="64" height="16" rx="8" fill="${u(p,'o')}"/>
   <circle cx="${cx}" cy="226" r="62" fill="none" stroke="#ffe3cc" stroke-width="16"/>
   <path class="sa-draw" pathLength="1" d="${arc(cx,226,62,-90,198)}" fill="none" stroke="${u(p,'o')}" stroke-width="16" stroke-linecap="round"/>
   <text x="${cx}" y="236" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="700" font-size="40" fill="#1d140f">7.5</text>
   <text x="${cx}" y="258" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#b34500">BAND</text>
   ${rows.map(([k,v],j)=>`<text x="${cx-102}" y="${325+j*25}" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="13" fill="#3b2a20">${k}</text>
    <rect x="${cx-82}" y="${315+j*25}" width="180" height="12" rx="6" fill="#fbe9da"/>
    <rect class="sa-bar" style="--d:${f1(.4+j*.12)}s" x="${cx-82}" y="${315+j*25}" width="${f1(180*v)}" height="12" rx="6" fill="${j%2?'#ff9a52':u(p,'o')}"/>`).join('')}
  </g>
  ${chip(p,232,144,62,'headphones','d2')}
  ${chip(p,612,160,62,'book','d3')}
  ${chip(p,226,392,62,'pen')}
  ${chip(p,618,380,62,'mic','d2')}
  ${pill(p,38,252,'Instant score','check','d3')}
  ${pill(p,520,454,'Timed tests','clock')}
  <g class="sa-float d3">${plane(560,40,.72,6)}</g>
  <path class="sa-trail" d="M452 98C500 70 520 66 552 66" fill="none" stroke="#ff7a24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 9"/>
  ${sparkle(300,84,.8,'#ff6a1a','sa-twinkle')}${sparkle(660,292,.6,'#ffad46','sa-twinkle d2')}`)
}
function ftCardsHtml(exam){
 const saved=ftSaved()
 return Object.entries(ftSkills).map(([skill,info],i)=>{
  const test=ftTests[ftKey(exam,skill)],last=saved[ftKey(exam,skill)]
  const units=ftIsProductive(skill)?`${ftTaskCount(test)} tasks`:`${ftUnits(test)} questions`
  return `<a class="ft-card" href="#test/${exam}/${skill}" style="--i:${i}">
   <span class="ft-cico">${solIcon(info.icon)}</span>
   ${last?`<span class="ft-last">Last ${ftExams[exam].unit.toLowerCase()} <b>${last.score}</b></span>`:''}
   <h3>${info.label}</h3>
   <p class="ft-meta"><span>${solIcon('clock')}${ftMinutes(test)} min</span><span>${solIcon('list')}${units}</span></p>
   <span class="ft-chips">${[...new Set(test.parts.map(p=>p.type))].map(t=>`<small>${t}</small>`).join('')}</span>
   <span class="ft-go">Start test ${solIcon('arrow')}</span>
  </a>`
 }).join('')
}
function ftPickerHtml(){
 const exam=ftPrefExam()
 return `<div class="sol-intro"><p class="sol-eyebrow">Choose your test</p><h2>Pick an Exam, Then a Skill</h2>
  <p>Every test is timed, follows the real task types and ends with an instant score and a full answer review.</p></div>
  <div class="ft-pick">
   <p class="ft-step"><b>1</b>Choose your exam</p>
   <div class="ft-exams" role="group" aria-label="Exam">${Object.entries(ftExams).map(([k,e])=>`<button type="button" class="ft-exam" data-exam="${k}" aria-pressed="${k===exam}">
    <span class="ft-elogo">${e.code}</span><span><b>${e.name}</b><small>${e.scale}</small></span></button>`).join('')}</div>
   <p class="ft-step"><b>2</b>Pick a skill and start</p>
   <p class="ft-eblurb">${ftExams[exam].blurb}</p>
   <div class="ft-cards">${ftCardsHtml(exam)}</div>
  </div>`
}
sitePageBodies['free-tests']=[
 ftPickerHtml,
 ()=>`<div class="sol-intro"><p class="sol-eyebrow">Built like test day</p><h2>More Than a Quiz</h2></div>
  <div class="ft-feats">${[
   ['clock','Timed like the real exam','A countdown on every test, with automatic submission when time runs out.'],
   ['layers','Real task types','Form completion, True/False/Not Given, Write from Dictation, Read Aloud, Read and Select and more.'],
   ['target','Score on the exam’s scale','An IELTS band, a PTE score out of 90 or a DTE score out of 160 the moment you finish.'],
   ['report','Full answer review','Every answer marked, with the correct answers, explanations, transcripts and model answers.']
  ].map(([icon,title,text],i)=>`<article class="ft-feat" style="--i:${i}"><span class="hiw-ico">${solIcon(icon)}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
  <p class="ft-note">${solIcon('spark')}Writing and speaking get an instant indicative score from text and speech analysis. All scores are practice estimates, not official results.</p>`,
 ()=>darkBanner('rft','For academies','Give Every Student Unlimited Practice','Full-length mock tests, AI scoring for writing and speaking, and progress dashboards for every batch.',
  cta('request-a-demo','Request a Demo')+ghostCta('solutions','Explore solutions'))
]
// Switch the exam on the hub, and remember the exam a link asks for.
document.addEventListener('click',e=>{
 const pick=e.target.closest?.('.ft-exam')
 if(pick){
  const exam=pick.dataset.exam
  ftSetExam(exam)
  for(const b of pick.parentElement.children)b.setAttribute('aria-pressed',String(b===pick))
  const wrap=pick.closest('.ft-pick')
  wrap.querySelector('.ft-eblurb').textContent=ftExams[exam].blurb
  const cards=wrap.querySelector('.ft-cards')
  cards.innerHTML=ftCardsHtml(exam)
  cards.classList.remove('ft-swap');void cards.offsetWidth;cards.classList.add('ft-swap')
  return
 }
 const link=e.target.closest?.('a[data-exam]')
 if(link)ftSetExam(link.dataset.exam)
})

/* ---------- Test pages ---------- */
const ftTitle=route=>{const [,exam,skill]=route.split('/');return ftExams[exam]&&ftSkills[skill]?`${ftExams[exam].code} ${ftSkills[skill].label} Free Test`:'Free Test'}
function ftTopBack(){return `<a class="ft-back" href="#free-tests">${solIcon('back')}All free tests</a>`}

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
   <div class="ft-intro-art" aria-hidden="true"><span class="ft-bigico">${solIcon(s.icon)}</span><span class="ft-elogo">${e.code}</span></div>
   <div>
    <p class="ft-tag"><span class="sol-dot" aria-hidden="true"></span>${e.name} · Free test</p>
    <h1 id="ft-title" tabindex="-1">${e.code} ${s.label} <span>Practice Test</span></h1>
    <p class="ft-lead">${test.intro}</p>
    <div class="ft-facts">
     <span>${solIcon('clock')}<b>${ftMinutes(test)} min</b>${test.minutes?'Timed':'Approx.'}</span>
     <span>${solIcon('list')}<b>${productive?ftTaskCount(test):ftUnits(test)}</b>${productive?'Tasks':'Questions'}</span>
     <span>${solIcon('layers')}<b>${test.parts.length}</b>${test.parts.length===1?'Part':'Parts'}</span>
     <span>${solIcon('target')}<b>${e.scale.replace(/^\w+ /,'')}</b>${e.unit}</span>
    </div>
    <ol class="ft-plan">${test.parts.map((p,i)=>`<li><b>${i+1}</b><span>${p.type}</span><small>${p.items.reduce((n,it)=>n+(it.t==='cloze'?it.gaps.length:1),0)} ${productive?(p.items.length===1?'task':'tasks'):'questions'}</small></li>`).join('')}</ol>
    <p class="ft-need">${solIcon(needs[0])}${needs[1]}</p>
    <div class="ft-actions"><button type="button" class="ft-btn ft-begin">Start test ${solIcon('arrow')}</button>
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
   return `<div class="ft-q ft-order" ${base}>${head(item.q)}<ol class="ft-olist">${order.map(k=>`<li data-k="${k}"><span class="ft-grip" aria-hidden="true"></span><span class="ft-otext">${item.items[k]}</span><span class="ft-moves"><button type="button" data-move="-1" aria-label="Move up">${solIcon('arrow')}</button><button type="button" data-move="1" aria-label="Move down">${solIcon('arrow')}</button></span></li>`).join('')}</ol></div>`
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
 if(part.audio)return `<div class="ft-stim ft-stim-audio">${ftPlayerHtml('p'+pi,part.audio,part.title+' recording')}<p class="ft-tip">${solIcon('volume')}${ftRun.exam==='ielts'?'In the real test you hear the recording once. Here you can pause and replay.':'Press play to hear the recording.'}</p></div>`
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
   <span class="ft-timer" role="timer" aria-label="Time remaining">${solIcon('clock')}<span>${ftTime(test.minutes*60)}</span></span>
   <button type="button" class="ft-btn ft-submit">Submit</button>
  </div>
  <div class="ft-confirm" hidden role="alertdialog" aria-labelledby="ft-confirm-text"><p id="ft-confirm-text"></p><button type="button" class="ft-btn ft-ghost" data-confirm="no">Keep working</button><button type="button" class="ft-btn" data-confirm="yes">Submit anyway</button></div>
  ${test.parts.length>1?`<div class="ft-tabs" role="group" aria-label="Test parts">${test.parts.map((p,pi)=>`<button type="button" data-goto="${pi}" ${pi?'':'aria-current="step"'}><span>${ftPT(p,pi)}</span><small>${p.type}</small></button>`).join('')}</div>`:''}
  ${parts}
  <div class="ft-foot">
   <button type="button" class="ft-btn ft-ghost ft-prev" disabled>${solIcon('back')}Previous</button>
   <div class="ft-dots" aria-label="Questions">${dots}</div>
   <button type="button" class="ft-btn ft-next">${test.parts.length>1?'Next part':'Submit test'}${solIcon('arrow')}</button>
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
 next.innerHTML=(pi===count-1?'Submit test':'Next part')+solIcon('arrow')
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

/* Marking */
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

/* Results */
// A small score ring for the result tiles.
function ftMini(pct,inner){
 return `<span class="ft-gauge"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" class="ft-gauge-bg"/><circle cx="50" cy="50" r="42" class="ft-gauge-fg" pathLength="100" style="--off:${f1(100-ftClamp(pct)*100)}"/></svg><span class="ft-gauge-in">${inner}</span></span>`
}
const ftScaleMax={ielts:9,pte:90,dte:160}
const ftHeadline=pct=>pct>=.85?'Excellent!':pct>=.7?'Great job!':pct>=.5?'Good effort!':pct>=.3?'Keep going!':'Good start!'
// The student illustration on the result card, with a headset for listening and speaking.
function ftAvatar(skill){
 const headset=skill==='listening'||skill==='speaking'
 return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="ft-av-shirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2b"/><stop offset="1" stop-color="#e0480a"/></linearGradient></defs>
  <circle cx="60" cy="60" r="58" fill="#fff3e8"/>
  <path d="M18 122c2-24 18-38 42-38s40 14 42 38z" fill="url(#ft-av-shirt)"/>
  <path d="M52 76h16v12c0 4-16 4-16 0z" fill="#e9b48c"/>
  <path d="M50 86l10 9 10-9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="60" cy="56" r="19" fill="#f6c9a2"/>
  <path d="M40 54c-1-15 9-24 21-24 13 0 22 9 20 23-3-6-9-10-16-11-6 4-15 7-25 12z" fill="#2a1a12"/>
  <circle cx="53" cy="58" r="2" fill="#2a1a12"/><circle cx="67" cy="58" r="2" fill="#2a1a12"/>
  <path d="M54 65c3 3 9 3 12 0" fill="none" stroke="#2a1a12" stroke-width="2" stroke-linecap="round"/>
  <circle cx="48" cy="63" r="3" fill="#ff9e72" opacity=".45"/><circle cx="72" cy="63" r="3" fill="#ff9e72" opacity=".45"/>
  ${headset?`<path d="M39 58c0-15 9-24 21-24s21 9 21 24" fill="none" stroke="#1d140f" stroke-width="4" stroke-linecap="round"/>
  <rect x="34" y="53" width="9" height="15" rx="4" fill="#1d140f"/><rect x="77" y="53" width="9" height="15" rx="4" fill="#1d140f"/>
  <path d="M39 67c2 7 8 10 14 10" fill="none" stroke="#1d140f" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="77" r="2.6" fill="#f05a0b"/>`
  :`<circle cx="53" cy="58" r="6" fill="none" stroke="#1d140f" stroke-width="2"/><circle cx="67" cy="58" r="6" fill="none" stroke="#1d140f" stroke-width="2"/><path d="M59 58h2" stroke="#1d140f" stroke-width="2"/>`}
  <path d="M30 108c10-9 50-9 60 0-6 7-54 7-60 0z" fill="#ff9a4d"/>
  <path d="M36 104c8 2 16 7 22 11M84 104c-8 2-16 7-22 11" fill="none" stroke="#d9480a" stroke-width="2" stroke-linecap="round"/>
 </svg>`
}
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
// Shrinks any ring value that is too wide for its circle, at every screen size.
function ftFitRings(root){
 root.querySelectorAll('.ft-gauge').forEach(ring=>{
  const b=ring.querySelector('.ft-gauge-in>b')
  if(!b)return
  // Measure with the final value, even while the score is still counting up.
  const num=b.querySelector('[data-final]'),shown=num?.textContent
  if(num)num.textContent=num.dataset.final
  b.style.fontSize=''
  const room=ring.clientWidth*.6,w=b.scrollWidth
  if(num)num.textContent=shown
  if(w>room)b.style.fontSize=f1(parseFloat(getComputedStyle(b).fontSize)*room/w)+'px'
 })
}
function ftCarousel(box){
 const track=box.querySelector('.ft-cm-track'),slides=[...track.children],dots=[...box.querySelectorAll('.ft-cm-dots button')]
 const prev=box.querySelector('.ft-cm-prev'),next=box.querySelector('.ft-cm-next'),count=box.querySelector('.ft-cm-count')
 let k=0
 const go=n=>{
  k=Math.max(0,Math.min(slides.length-1,n))
  track.style.setProperty('--k',k)
  slides.forEach((sl,i)=>sl.toggleAttribute('aria-hidden',i!==k))
  dots.forEach((d,i)=>i===k?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'))
  prev.disabled=k===0;next.disabled=k===slides.length-1
  count.textContent=`${k+1} / ${slides.length}`
 }
 prev.onclick=()=>go(k-1);next.onclick=()=>go(k+1)
 dots.forEach((d,i)=>d.onclick=()=>go(i))
 box.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')go(k-1);else if(ev.key==='ArrowRight')go(k+1)})
 let x0=null
 box.addEventListener('pointerdown',ev=>{x0=ev.clientX})
 box.addEventListener('pointerup',ev=>{if(x0!==null&&Math.abs(ev.clientX-x0)>40)go(k+(ev.clientX<x0?1:-1));x0=null})
}
function ftResults(result,used){
 const {exam,skill,test,key}=ftRun
 const e=ftExams[exam],s=ftSkills[skill],productive=ftIsProductive(skill)
 let pct,marks=null,facts,breakdown,review
 if(result.kind==='objective'){
  const earned=result.rows.reduce((a,r)=>a+r.earned,0),total=result.rows.reduce((a,r)=>a+r.total,0)
  pct=total?earned/total:0
  marks=[earned,total]
  const correct=result.rows.filter(r=>r.earned===r.total).length
  facts=[['Total number of questions',result.rows.length],['Questions attempted',result.rows.filter(r=>r.tried).length],['Fully correct answers',correct]]
  breakdown=test.parts.map((part,pi)=>{
   const rs=result.rows.filter(r=>r.part===pi),a=rs.reduce((x,r)=>x+r.earned,0),b=rs.reduce((x,r)=>x+r.total,0)
   return [ftPT(part,pi)+' · '+part.type,b?a/b:0,`${a}/${b}`]
  })
  review=result.rows.map(r=>{
   const state=r.earned===r.total?'ok':r.earned>0?'half':'no'
   const show=r.item.q||(r.item.t==='dict'?'Dictation':'')
   return `<article class="ft-rev ft-${state}">
    <span class="ft-rmark" aria-hidden="true">${state==='ok'?'✓':state==='half'?'½':'✕'}</span>
    <div><p class="ft-rq"><b>${r.n}.</b> ${r.item.t==='cloze'||r.item.t==='order'||r.item.t==='words'?r.item.q:show}${r.total>1?` <em>${r.earned}/${r.total} marks</em>`:''}</p>
    <p><span class="ft-rl">Your answer</span>${r.yours?(r.item.t==='cloze'?r.yours:escapeHtml(r.yours)):'<i>No answer</i>'}</p>
    ${state==='ok'&&r.item.t!=='dict'?'':`<p><span class="ft-rl">Correct answer</span>${r.right}</p>`}
    ${r.item.why?`<p class="ft-why">${r.item.why}</p>`:''}</div>
   </article>`
  }).join('')
  const scripts=test.parts.filter(p=>p.audio).map(p=>`<h4>${p.title}</h4>${p.audio.map(([who,t])=>`<p><b>${who}:</b> ${t}</p>`).join('')}`).join('')
   +test.parts.flatMap(p=>p.items.filter(it=>it.say&&it.t!=='dict')).map((it,k)=>`<p><b>Clip ${k+1}:</b> ${ftLinesOf(it.say).map(l=>l[1]).join(' ')}</p>`).join('')
  if(scripts)review+=`<details class="ft-trans"><summary>${solIcon('headphones')}Show the transcripts</summary><div>${scripts}</div></details>`
 }else if(result.kind==='writing'){
  const weight=r=>r.item.min,wsum=result.rows.reduce((a,r)=>a+weight(r),0)
  pct=result.rows.reduce((a,r)=>a+r.pct*weight(r),0)/wsum
  const words=result.rows.reduce((a,r)=>a+r.n,0)
  facts=[['Total number of tasks',result.rows.length],['Tasks attempted',result.rows.filter(r=>r.n).length],['Words written',words]]
  const labels=result.rows[0].crit.map(c=>c.label)
  breakdown=labels.map((label,k)=>{const v=result.rows.reduce((a,r)=>a+r.crit[k].v*weight(r),0)/wsum;return [label,v,ftScale(exam,v,true)]})
  review=result.rows.map(r=>`<article class="ft-rev ft-wrev">
   <div><p class="ft-rq"><b>${ftPT(test.parts[r.part],r.part)}</b> · ${test.parts[r.part].type} <em>${e.unit} ${ftScale(exam,r.pct,true)}</em></p>
   <p class="ft-why">${r.item.prompt}</p>
   <div class="ft-crit">${r.crit.map(c=>`<span><small>${c.label}</small><i style="--v:${f1(c.v)}"></i></span>`).join('')}</div>
   ${r.notes.length?`<ul class="ft-tips">${r.notes.map(t=>`<li>${t}</li>`).join('')}</ul>`:'<p class="ft-good">Well organised and on task. Keep it up.</p>'}
   <details class="ft-trans"><summary>${solIcon('pen')}Your answer (${r.n} words)</summary><div><p class="ft-mine">${escapeHtml(r.text||'No answer').replace(/\n/g,'<br>')}</p></div></details>
   ${r.item.model?`<details class="ft-trans"><summary>${solIcon('star')}Model answer</summary><div>${r.item.model.split('\n').filter(Boolean).map(p=>`<p>${p}</p>`).join('')}</div></details>`:''}
   </div></article>`).join('')
 }else{
  pct=result.rows.reduce((a,r)=>a+r.pct,0)/Math.max(1,result.rows.length)
  const spoken=result.rows.reduce((a,r)=>a+r.secs,0),words=result.rows.reduce((a,r)=>a+r.words,0)
  facts=[['Total number of tasks',ftRun.tasks?.length||result.rows.length],['Tasks answered',result.rows.filter(r=>r.secs>=2||r.words).length],['Speaking time',ftDur(spoken)],['Words recognised',words]]
  breakdown=test.parts.map((part,pi)=>{const rs=result.rows.filter(r=>r.part===pi);if(!rs.length)return null;const v=rs.reduce((a,r)=>a+r.pct,0)/rs.length;return [ftPT(part,pi)+' · '+part.type,v,ftScale(exam,v,true)]}).filter(Boolean)
  review=result.rows.map((r,k)=>`<article class="ft-rev ft-wrev">
   <div><p class="ft-rq"><b>Task ${k+1}</b> · ${r.item.label} <em>${e.unit} ${ftScale(exam,r.pct,true)}</em></p>
   <p class="ft-why">${r.item.text||r.item.prompt||ftLinesOf(r.item.say).map(l=>l[1]).join(' ')}</p>
   <div class="ft-mets">${r.mets.map(([label,v])=>`<span><b>${v}</b><small>${label}</small></span>`).join('')}</div>
   ${r.url?`<audio controls src="${r.url}" preload="metadata"></audio>`:''}
   <p class="ft-mine"><span class="ft-rl">${r.typed?'You typed':'Transcript'}</span>${r.transcript?escapeHtml(r.transcript):'<i>No speech was recognised.</i>'}</p>
   ${r.notes.length?`<ul class="ft-tips">${r.notes.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}
   </div></article>`).join('')
 }
 const score=ftScale(exam,pct,productive)
 ftSave(key,score,pct)
 const others=Object.keys(ftSkills).filter(k=>k!==skill)
 const nextSkill=others[(Object.keys(ftSkills).indexOf(skill))%others.length]
 const nextLabel=`${e.code} ${ftSkills[nextSkill].label}`
 const max=ftScaleMax[exam],allowed=(test.minutes||0)*60
 // Time reads as 56 sec, 12:05 min or 1:05 hrs, with the unit on its own line so it always fits the ring.
 const pad=n=>String(n).padStart(2,'0')
 const clock=t=>t<60?[t,'sec']:t<3600?[`${Math.floor(t/60)}:${pad(t%60)}`,'min']:[`${Math.floor(t/3600)}:${pad(Math.floor(t%3600/60))}`,'hrs']
 const [tVal,tUnit]=clock(used)
 const won=marks?marks[0]/Math.max(1,marks[1]):pct
 const attained=marks?`${marks[0]}<small>/${marks[1]}</small>`:`${Math.round(pct*100)}<small>%</small>`
 const lost=marks?`${marks[1]-marks[0]}<small>/${marks[1]}</small>`:`${100-Math.round(pct*100)}<small>%</small>`
 const comments=ftComments({exam,skill,pct,score,result,test,used,allowed,nextLabel})
 // Streamers, dots and stars that burst out around the student.
 const confetti=Array.from({length:22},(_,i)=>{
  const a=-172+i*(164/21)+(i%3)*3,d=58+(i*37%5)*14,kind=['ft-cf-line','ft-cf-dot','ft-cf-star','ft-cf-line','ft-cf-sq'][i%5]
  return `<i class="${kind}" style="--a:${f1(a)}deg;--d:${d}px;--c:${['#ffb14b','#fff','#ff6a1a','#ffd36b','#ff9e72'][i%5]};--t:${(i%6)*.04}s"></i>`
 }).join('')
 $('main').innerHTML=`<div class="ft-page ft-result">${ftTopBack()}
  <section class="ft-report" aria-labelledby="ft-res-title">
   <div class="ft-rep-top">
    <p class="ft-rep-tag">${solIcon(s.icon)}${e.code} ${s.label} · Free test result</p>
    <div class="ft-rep-art"><div class="ft-confetti" aria-hidden="true">${confetti}</div><div class="ft-avatar">${ftAvatar(skill)}</div></div>
   </div>
   <div class="ft-rep-body">
    <h1 id="ft-res-title" tabindex="-1">${ftHeadline(pct)}</h1>
    <p class="ft-rep-sub">You have completed the ${e.code} ${s.label} free test.</p>
    ${productive?`<p class="ft-rep-note">${solIcon('spark')}Instant indicative score from ${skill==='writing'?'text':'speech'} analysis</p>`:''}
    <div class="ft-tiles">
     <div class="ft-tile ft-t-time" style="--i:0">${ftMini(allowed?used/allowed:1,`<b>${tVal}</b><small class="ft-gauge-unit">${tUnit}</small>`)}<span>${solIcon('clock')}Time taken</span><small>${allowed?`of ${Math.round(allowed/60)} min`:'total time'}</small></div>
     <div class="ft-tile ft-t-won" style="--i:1">${ftMini(won,`<b>${attained}</b>`)}<span>Attained score</span><small>${marks?'marks':'of the marks'}</small></div>
     <div class="ft-tile ft-t-lost" style="--i:2">${ftMini(1-won,`<b>${lost}</b>`)}<span>Lost score</span><small>${marks?'marks':'of the marks'}</small></div>
     <div class="ft-tile ft-t-main" style="--i:3">${ftMini(parseFloat(score)/max,`<b><span class="ft-num" data-final="${score}">${score}</span><small>/${max}</small></b>`)}<span>${exam==='ielts'?'Overall band':'Overall score'}</span><small>${productive?'Indicative · ':''}${e.scale}</small></div>
    </div>
    <dl class="ft-rep-rows">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="ft-rep-actions">
     <a class="ft-btn ft-ghost" href="#free-tests">${solIcon('back')}Back to free tests</a>
     <button type="button" class="ft-btn ft-view">${solIcon('chart')}View analytics</button>
    </div>
    <p class="ft-rep-links"><button type="button" class="ft-retake">${solIcon('replay')}Retake this test</button><a href="#test/${exam}/${nextSkill}">Next: ${nextLabel}${solIcon('arrow')}</a></p>
   </div>
  </section>
  <section class="ft-comments" aria-roledescription="carousel" aria-labelledby="ft-cm-title">
   <div class="ft-cm-head"><h2 id="ft-cm-title">${solIcon('chat')}Comments</h2><span class="ft-cm-count" aria-live="polite">1 / ${comments.length}</span></div>
   <div class="ft-cm-view"><div class="ft-cm-track">${comments.map((c,i)=>`<article class="ft-cm ft-tone-${c.tone}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${comments.length}"${i?' aria-hidden="true"':''}>
     <span class="ft-cm-ico">${solIcon(c.icon)}</span><div><span class="ft-cm-tag">${c.tag}</span><h3>${c.t}</h3><p>${c.x}</p>${c.meter!=null?`<span class="ft-cm-meter" style="--v:${f1(ftClamp(c.meter))}"><i></i><b>${c.mtxt||Math.round(ftClamp(c.meter)*100)+'%'}</b></span>`:''}</div></article>`).join('')}</div></div>
   <button type="button" class="ft-cm-nav ft-cm-prev" aria-label="Previous comment" disabled>${solIcon('back')}</button>
   <button type="button" class="ft-cm-nav ft-cm-next" aria-label="Next comment">${solIcon('arrow')}</button>
   <div class="ft-cm-dots">${comments.map((_,i)=>`<button type="button" aria-label="Comment ${i+1}"${i?'':' aria-current="true"'}></button>`).join('')}</div>
  </section>
  <section class="ft-block" id="ft-analytics" aria-labelledby="ft-bd"><h2 id="ft-bd">Analytics · ${productive&&skill==='writing'?'score by criterion':'score by part'}</h2>
   <div class="ft-bars">${breakdown.map(([label,v,txt],i)=>`<div class="ft-barrow" style="--v:${f1(v)};--i:${i}"><span>${label}</span><i></i><b>${txt}</b></div>`).join('')}</div>
  </section>
  <section class="ft-block" aria-labelledby="ft-rv"><h2 id="ft-rv">${result.kind==='objective'?'Answer review':'Task feedback'}</h2>${review}</section>
  <section class="ft-block ft-more"><h2>Try another free test</h2><div class="ft-morelinks">${Object.entries(ftExams).flatMap(([ek,ex])=>Object.entries(ftSkills).filter(([sk])=>!(ek===exam&&sk===skill)).map(([sk,si])=>[ek,ex,sk,si])).filter(([ek])=>ek===exam).concat(Object.entries(ftExams).filter(([ek])=>ek!==exam).map(([ek,ex])=>[ek,ex,skill,s])).map(([ek,ex,sk,si])=>`<a href="#test/${ek}/${sk}">${solIcon(si.icon)}<span><b>${ex.code} ${si.label}</b><small>${ftMinutes(ftTests[ftKey(ek,sk)])} min</small></span></a>`).join('')}</div></section>
  <div class="ft-block">${darkBanner('rftr','For academies','Want This for Every Student?','ExamBricks gives your students full-length mock tests, AI scoring for writing and speaking, and dashboards for trainers.',cta('request-a-demo','Request a Demo')+ghostCta('free-tests','All free tests'))}</div>
 </div>`
 const main=$('main')
 main.querySelector('.ft-retake').onclick=()=>renderFreeTest(`test/${exam}/${skill}`)
 main.querySelector('.ft-view').onclick=()=>{
  const to=main.querySelector('#ft-analytics')
  to.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})
  to.querySelector('h2').setAttribute('tabindex','-1');to.querySelector('h2').focus({preventScroll:true})
 }
 ftCarousel(main.querySelector('.ft-comments'))
 ftFitRings(main)
 document.fonts?.ready.then(()=>{if(main.contains(main.querySelector('.ft-gauge')))ftFitRings(main)})
 const refit=()=>ftFitRings(main)
 addEventListener('resize',refit)
 window.scrollTo(0,0)
 main.querySelector('#ft-res-title').focus({preventScroll:true})
 const big=main.querySelector('.ft-num')
 if(!calm()){
  const target=parseFloat(score),dec=score.includes('.')?1:0,t0=performance.now()
  const step=now=>{const k=Math.min(1,(now-t0)/1300),ease=1-Math.pow(1-k,3);big.textContent=(target*ease).toFixed(dec);if(k<1&&big.isConnected)requestAnimationFrame(step)}
  requestAnimationFrame(step)
 }
 const keepUrls=ftRun.urls
 ftRun.urls=[]
 ftCleanup()
 ftRun={urls:keepUrls}
 stop=()=>{removeEventListener('resize',refit);keepUrls.forEach(url=>URL.revokeObjectURL(url))}
}

/* Speaking */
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
  ${ftRun.stream?'':`<p class="ft-warn">${solIcon('keyboard')}Microphone not available, so you can type what you would say instead. Allow microphone access and retake the test for a speaking score.</p>`}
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
    <button type="button" class="ft-btn ft-go-now" hidden>${solIcon('mic')}Start speaking now</button>
    <button type="button" class="ft-btn ft-done-now" hidden>Finish answer</button>
    <button type="button" class="ft-btn ft-next-task" hidden>${step===tasks.length-1?'See my results':'Next task'}${solIcon('arrow')}</button>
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
  goNow.innerHTML='Skip to answer'+solIcon('arrow')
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
 goNow.innerHTML=solIcon('mic')+'Start speaking now'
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

/* The hero's free-test card cycles through the three listening tests. */
{
 const demos=Object.keys(ftExams).map(exam=>({exam,label:`${ftExams[exam].code} Listening`,
  meta:`${ftMinutes(ftTests[ftKey(exam,'listening')])} min · Instant ${exam==='ielts'?'band ':''}score`}))
 let at=0
 setInterval(()=>{
  const card=document.querySelector('.listen-demo')
  if(!card||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches||card.matches(':hover,:focus-visible'))return
  at=(at+1)%demos.length
  const d=demos[at],swap=card.querySelector('.ld-swap')
  if(!swap)return
  swap.classList.add('ld-out')
  setTimeout(()=>{
   card.href='#test/'+d.exam+'/listening';card.dataset.exam=d.exam
   card.setAttribute('aria-label',`Take the free ${d.label} test`)
   swap.querySelector('.ld-title').textContent=d.label
   swap.querySelector('.ld-meta').textContent=d.meta
   swap.classList.remove('ld-out')
  },260)
 },4200)
}

