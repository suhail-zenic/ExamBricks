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
