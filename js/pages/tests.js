// The Mock Tests page. Its copy is in js/content/tests.js.
heroes.tests={}

sectionTemplates.tests1=t=>`<h2>Available Mock Tests</h2>${t[1]}<a class="more" href="#more">View More →</a><div class="grid">${['IELTS','PTE','DTE'].map((name,j)=>`<a class="test" href="#${name.toLowerCase()}"><img loading="lazy" decoding="async" src="assets/test${j}.svg" alt=""><div><strong>${name}</strong><b>Mock Test</b>☷&nbsp;${j?3:4}&nbsp;Modules　◷&nbsp;2hr&nbsp;30&nbsp;min</div><span>View Details →</span></a>`).join('')}</div>`

sectionTemplates.tests2=t=>`<div class="pair"><div class="chart">${illustration('strengths',340,273)}<h2>${t[0]}</h2><p>With Detailed<br>Performance Insights</p></div><div><h2>Why Choose<br><span>ExamBricks</span> Mock Test</h2><p>${t[3]}</p></div></div>`

sectionTemplates.tests3=t=>`<div class="instructions">${illustration('instructions',337,263)}<div><h2>Test Instructions</h2><ol>${[1,2,3,10,11,12].map(j=>`<li>${t[j]}</li>`).join('')}</ol></div>${cta('ielts','Start Test')}</div>`
