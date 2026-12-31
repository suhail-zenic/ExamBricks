// The About Us page. Its copy is in js/content/about.js.
heroes.about={badge:lines=>'<span class="badge">&#9728; '+lines.shift()+'</span>'}

sectionTemplates.about1=t=>`<div class="pair">${illustration('office',690,437)}<div><b class="tag">Our Story</b><h2>${t[1]}<br>${t[2]}</h2><p>${t[3]}</p><p>${t[4]}.</p>${cta('about/3','Our Journey')}</div></div>`

sectionTemplates.about2=t=>`<div class="pair">${repeat(2,j=>`<article>${illustration('goal'+j,98,100)}<div><h2>${t[j*2]}</h2><p>${t[j*2+1]}</p></div></article>`)}</div>`

sectionTemplates.about3=t=>`<div class="impact"><div><h2>Our Impact<br>in Numbers</h2><p>Trusted · Proven · Growing</p></div>${['Institutions','Learners','Satisfaction Rate'].map((label,j)=>`<div>${illustration('impact'+j,64,50)}<strong>${t[j+2].split('\n')[0].trim()}</strong>${label}</div>`).join('')}</div>`

sectionTemplates.about4=t=>`<div class="pair"><div><h2>${t[0]}</h2><p>${t[1]}</p></div>${illustration('bricks',560,320)}</div>`

sectionTemplates.about5=t=>`<h3>${t[0]}</h3><div class="grid">${repeat(5,j=>`<article><img loading="lazy" decoding="async" src="assets/value${j}.webp" alt=""><b>${t[1+2*j]}</b><p>${t[2+2*j]}</p></article>`)}</div>`

sectionTemplates.about6=t=>`<div class="pair">${illustration('map',595,317)}<div><h2>${t[0]}</h2><p>${t[1].replace(/-\s+/g,'-')}</p></div></div>`

sectionTemplates.about7=t=>`<div class="pair"><div><h2>${t[0]}</h2><p>${t[1]}</p>${cta('partner-with-us/3','Become a Founding Partner')}${cta('request-a-demo','Request a Demo')}</div>${illustration('partners',610,300)}</div>`
