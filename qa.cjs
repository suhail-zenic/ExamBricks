const {spawn}=require('child_process'),fs=require('fs'),path=require('path')
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-first-run','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+fs.mkdtempSync(path.join(require('os').tmpdir(),'exam-')),'about:blank'],{windowsHide:true})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
let started=false
edge.stderr.on('data',async data=>{
 const url=String(data).match(/ws:\/\/[^/]+/)
 if(!url||started)return
 started=true
 const pages=await (await fetch(url[0].replace('ws','http')+'/json')).json()
 const ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl)
 let id=0,pending={}
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)pending[m.id](m.result)}
 const call=(method,params={})=>new Promise(resolve=>{pending[++id]=resolve;ws.send(JSON.stringify({id,method,params}))})
 const run=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,userGesture:true,awaitPromise:true})).result.value
 ws.onopen=async()=>{
 await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve('index.html')).href})
 await sleep(600)
 for(const width of [1920,1440,1280,1024,820,390,320]){
 await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:width===390?2:1,mobile:false})
 for(const page of ['home','about','tests','ielts','listening']){
 await run("location.hash='"+page+"'")
 await sleep(350);await run('Promise.allSettled(Array.from(document.images,i=>i.decode())).then(()=>true)')
 console.log(width,page,await run("[document.documentElement.scrollWidth,document.body.offsetWidth,Array.from(document.querySelectorAll('nav,.grid>*,.module,.audio div,.hero,form,footer,.pair,.pair h2,.banner,.status,.instructions,.impact,.skills')).filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.className||e.tagName), document.fonts.check('500 20px Poppins'),document.querySelector('main').innerText.includes('undefined'),Array.from(document.images).filter(i=>!i.naturalWidth).length]"))
 if([1920,1440,390].includes(width))fs.writeFileSync('qa-'+width+'-'+page+'.png',Buffer.from((await call('Page.captureScreenshot',{captureBeyondViewport:true})).data,'base64'))
 }
 if(width===390||width===1440){
  console.log('audio',await run("$('#play').click();$('audio').duration"))
  await sleep(500)
  console.log('playing',await run("[$('audio').currentTime,$('audio').paused]"))
  console.log('controls',await run("$('#play').click();$('#volume').value=25;$('#volume').oninput();$('#seek').value=50;$('#seek').oninput();[$('audio').currentTime,$('audio').paused,$('audio').volume]"))
 }
 console.log(await run("[0,1,2].forEach(i=>{document.querySelectorAll('form input')[i].click();document.querySelector('form button').click()});document.querySelector('form').innerText"))
 }
 console.log('retry',await run("$('form button').click();$('form strong').innerText"))
 console.log('search',await run("$('#search').click();$('dialog input').value='study planner';$('dialog input').oninput();$('dialog a').getAttribute('href')"))
 await run("$('dialog a').click()")
 await sleep(200)
 console.log('destination',await run("[location.hash,modal.open,document.querySelector('#home3').getBoundingClientRect().top]"))
 console.log('menu',await run("$('#menu').click();$('#menu').getAttribute('aria-expanded')"))
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'})
 console.log('closed',await run("$('#menu').getAttribute('aria-expanded')"))
 await call('Browser.close')
 }
})
setTimeout(()=>{if(!started){edge.kill();process.exit(1)}},5000).unref()

