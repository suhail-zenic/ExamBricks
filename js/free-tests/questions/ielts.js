// The four IELTS free tests.
// Item types: choice, multi, gap, cloze, order, words and dict are marked
// automatically; write and speak get an instant indicative score.
Object.assign(ftTests,{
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
  ]}
})
