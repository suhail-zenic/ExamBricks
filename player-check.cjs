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
  await call('Emulation.setDeviceMetricsOverride',{width,height:820,deviceScaleFactor:1,mobile:false})
  await run("location.hash='listening'")
  await sleep(350)
  console.log(width,await run("$('#play').click();[$('audio').duration, document.documentElement.scrollWidth===document.body.offsetWidth]"))
  await sleep(750)
  console.log('playing',await run("[$('audio').currentTime,$('audio').paused,$('#play').className,$('#seek').value]"))
  await run("$('#play').click();$('#volume').value=25;$('#volume').oninput();$('#seek').value=50;$('#seek').oninput()")
  await sleep(100)
  console.log('pause + seek',await run("[$('audio').currentTime,$('audio').paused,$('audio').volume]"))
  await run("$('#play').click()")
  await sleep(450)
  const r=await run("$('.audio').getBoundingClientRect().toJSON()")
  fs.writeFileSync('player-'+width+'.png',Buffer.from((await call('Page.captureScreenshot',{clip:{x:r.x,y:r.y,width:r.width,height:r.height,scale:1}})).data,'base64'))
  await run("$('audio').currentTime=$('audio').duration-.15")
  await sleep(600)
  console.log('end',await run("[$('audio').ended,$('#play').className,$('#seek').value]"))
  await run("$('#play').click()")
  await sleep(600)
  console.log('replay',await run("[$('audio').currentTime,$('audio').paused]"))
  await run("location.hash='home'")
  await sleep(150)
 }
 await call('Browser.close')
 }
})
setTimeout(()=>{if(!started){edge.kill();process.exit(1)}},5000).unref()


