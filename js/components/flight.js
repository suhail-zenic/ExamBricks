// The home hero's sun and paper-plane scene. It is inline rather than a CSS
// background image: browsers cache an SVG image together with its animation
// clock, so a background image only animated on the very first visit.
const FLIGHT_ROUTE='M608 146C684 159 774 55 714 55C664 55 718 180 836 76'
const flightArt=`<svg class="flight" viewBox="0 0 1440 600" preserveAspectRatio="none">
 <defs>
  <linearGradient id="fl-sun" x2=".8" y2="1"><stop stop-color="#ffac46"/><stop offset=".55" stop-color="#ff6316"/><stop offset="1" stop-color="#f04107"/></linearGradient>
  <pattern id="fl-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#ec702b" opacity=".42"/></pattern>
  <path id="fl-spark" d="M0-18Q2-2 15 0Q2 2 0 18Q-2 2-15 0Q-2-2 0-18"/>
  <mask id="fl-trail" maskUnits="userSpaceOnUse" x="580" y="20" width="300" height="180">
   <path class="flight-trace" pathLength="1" d="${FLIGHT_ROUTE}" fill="none" stroke="white" stroke-width="10" stroke-dasharray="1 1"/>
  </mask>
 </defs>
 <circle class="flight-halo" cx="1040" cy="412" r="325" fill="#ffe3cb"/>
 <circle cx="1040" cy="412" r="291" fill="url(#fl-sun)"/>
 <circle cx="1040" cy="412" r="342" fill="none" stroke="#ff9c5f" stroke-width="1.4"/>
 <g class="flight-orbit" fill="#f55d13">
  <path d="M698 412a342 342 0 0 1 62-196M1302 192a342 342 0 0 1 80 220" fill="none" stroke="#ff883c" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(760 216) rotate(-55)"><rect x="-20" y="-7" width="28" height="14" rx="4"/><rect x="12" y="-7" width="14" height="14" rx="4" fill="#ffb33c"/></g>
  <circle cx="1302" cy="192" r="9" stroke="white" stroke-width="4"/>
 </g>
 <g class="flight-orbit inner" fill="white">
  <path d="M738 412a302 302 0 0 1 302-302" fill="none" stroke="white" stroke-width="3" stroke-dasharray="4 12"/>
  <rect x="751" y="293" width="24" height="12" rx="3" transform="rotate(-68 763 299)"/>
  <circle cx="1342" cy="412" r="7"/>
 </g>
 <path fill="url(#fl-dots)" d="M677 408h116v130H677zM1282 126h112v114h-112z"/>
 <path class="flight-route" mask="url(#fl-trail)" d="${FLIGHT_ROUTE}" fill="none" stroke="#ae491d" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 8"/>
 <circle class="flight-burst" cx="836" cy="76" r="30" fill="none" stroke="#ff7a2a" stroke-width="2.5" opacity="0"/>
 <g class="flight-plane"><g class="flight-idle"><g transform="translate(1 -42) rotate(6)">
  <path fill="#ff6517" d="M0 27 78 0 52 62 29 41Z"/>
  <path fill="#983415" d="M29 41 78 0 36 47 30 60Z"/>
  <path fill="#ffbd78" d="M0 27 78 0 29 41Z"/>
 </g></g></g>
 <g class="flight-glints"><use href="#fl-spark" x="1212" y="66" fill="#ff6719"/><use href="#fl-spark" transform="translate(1240 43) scale(.54)" fill="#ffad46"/></g>
 <use href="#fl-spark" x="790" y="326" fill="white"/>
</svg>`
// Flies the plane along the exact route the trail draws: it loops the loop,
// rolls as it turns, grows as it comes closer and lands with a soft pulse.
function launchPlane(){
 const art=$('#home0 .flight')
 if(!art||art.dataset.flown||calm())return
 art.dataset.flown=1
 const route=art.querySelector('.flight-route'),plane=art.querySelector('.flight-plane')
 const total=route.getTotalLength(),steps=96
 const at=l=>route.getPointAtLength(Math.min(total,Math.max(0,l)))
 // Heading in degrees, unwrapped so the loop turns smoothly through 360°.
 const samples=[];let heading=0
 for(let i=0;i<=steps;i++){
  const l=total*i/steps,a=at(l-1.5),b=at(l+1.5),p=at(l)
  let angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
  if(i){angle=heading+((angle-heading+540)%360-180)}
  heading=angle
  samples.push({x:p.x,y:p.y,angle})
 }
 const rest=samples[steps].angle
 // Turn rate drives the roll: the wings narrow while the plane banks.
 const turn=samples.map((s,i)=>Math.abs((samples[Math.min(steps,i+1)].angle-samples[Math.max(0,i-1)].angle)/2))
 const frames=samples.map((s,i)=>{
  const t=i/steps
  const avg=(turn[Math.max(0,i-2)]+turn[Math.max(0,i-1)]+turn[i]+turn[Math.min(steps,i+1)]+turn[Math.min(steps,i+2)])/5
  const roll=1-Math.min(.5,avg*.045)
  const size=.4+.6*(1-Math.pow(1-t,1.6))
  return {offset:t,opacity:Math.min(1,t*9),
   transform:`translate(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px) rotate(${(s.angle-rest).toFixed(2)}deg) scale(${size.toFixed(3)},${(size*roll).toFixed(3)})`}
 })
 const timing={duration:2300,delay:260,easing:'cubic-bezier(.42,0,.2,1)',fill:'backwards'}
 plane.animate(frames,timing)
 art.querySelector('.flight-trace').animate([{strokeDashoffset:'1'},{strokeDashoffset:'0'}],timing)
 art.querySelector('.flight-burst').animate([
  {opacity:.9,transform:'scale(.3)'},{opacity:0,transform:'scale(1.9)'}
 ],{duration:900,delay:timing.delay+timing.duration-120,easing:'cubic-bezier(.2,.8,.2,1)'})
}
