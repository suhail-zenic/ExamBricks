// The curved top edge of the footer.
// Keep the original upper SVG edge. Sample only the lower contour in physical pixels
// so the long shallow arcs don't get flattened into short straight segments.
function drawFooterCurve(canvas,width,height){
 if(!width || !height)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.width=width
 canvas.height=height
 const pixels=ctx.createImageData(width,height)
 // [x, y, tangent] in the design's 1440 x 115 coordinate system.
 const knots=[
  [0,106,-.41],[180,57,-.171631],[405,36,-.015994],[610,46.5,.116054],
  [840,78.5,.115209],[1100,93,.017058],[1260,91.5,-.051176],[1440,81.5,0]
 ]
 const smoothing=narrow.matches?1.55:1.8
 let segment=0
 for(let x=0;x<width;x++){
  const u=(x+.5)*1440/width
  while(u>knots[segment+1][0])segment++
  const [left,a,m]=knots[segment], [right,b,n]=knots[segment+1]
  const span=right-left, t=(u-left)/span
  const y=a+(b-a)*t*t*(3-2*t)+span*t*(1-t)*(m*(1-t)-n*t)
  const edge=y*height/115
  // Smooth subpixel coverage, confined to a single pixel on either side.
  for(let row=Math.max(0,Math.floor(edge-4*height/115-2));row<height;row++){
   const f=Math.min(1,Math.max(0,(row+.5-edge)/smoothing+.5))
   const shade=255*f*f*(3-2*f)
   const i=(row*width+x)*4
   pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=shade
   pixels.data[i+3]=255
  }
 }
 ctx.putImageData(pixels,0,0)
}
const curveObserver=new ResizeObserver(([entry])=>{
 drawFooterCurve(entry.target,Math.round(entry.contentRect.width*devicePixelRatio),
                             Math.round(entry.contentRect.height*devicePixelRatio))
})
curveObserver.observe($('#footer-curve'),{box:'devicePixelContentBoxSize' in ResizeObserverEntry.prototype?'device-pixel-content-box':'content-box'})
