// Keep the artwork and live type on the same 1440-unit grid.
const root=document.documentElement
// The observer also fires whenever the page grows taller (a new page, images
// arriving). Only a new width changes these values, and rewriting them on
// the root would restyle the whole document for nothing.
let fittedWidth=-1
function fitPage(){
 const width=root.clientWidth
 if(width===fittedWidth)return
 fittedWidth=width
 const pageWidth=Math.min(width,width*.8+200,1320)
 root.style.setProperty('--outer-gap',(width-pageWidth)/2+'px')
 root.style.setProperty('--page-unit',pageWidth/1440+'px')
}
fitPage()
new ResizeObserver(fitPage).observe(root)
