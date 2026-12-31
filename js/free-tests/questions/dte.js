// The four Duolingo English Test (DTE) free tests.
// Item types: choice, multi, gap, cloze, order, words and dict are marked
// automatically; write and speak get an instant indicative score.
Object.assign(ftTests,{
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
})
