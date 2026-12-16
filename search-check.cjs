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
 for(const width of [1440,390,320]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false})
  await run("$('#search').click()")
  await sleep(250)
  console.log(width,await run("[document.activeElement.type,modal.scrollWidth===modal.clientWidth,$('.site-search article').children.length]"))
  await run("$('dialog input').value='IELTS';$('dialog input').oninput()")
  const clip=await run("modal.getBoundingClientRect().toJSON()")
  fs.writeFileSync('search-'+width+'.png',Buffer.from((await call('Page.captureScreenshot',{clip:{x:clip.x,y:clip.y,width:clip.width,height:clip.height,scale:1}})).data,'base64'))
  console.log(await run("document.querySelector('dialog input').value='nonsense';$('dialog input').oninput();$('dialog article').innerText"))
  await run("$('dialog input').value='study planner';$('dialog input').oninput()")
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter'})
  await sleep(180)
  console.log(await run("[location.hash,modal.open]"))
  await run("$('#login').click()")
  console.log('login unaffected',await run("!modal.matches(':has(.site-search)')"))
  await run("modal.close();location.hash='home'")
  await sleep(200)
 }
 await call('Browser.close')
 }
})
setTimeout(()=>{if(!started){edge.kill();process.exit(1)}},5000).unref()


