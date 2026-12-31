// The four PTE free tests.
// Item types: choice, multi, gap, cloze, order, words and dict are marked
// automatically; write and speak get an instant indicative score.
Object.assign(ftTests,{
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
  ]}
})
