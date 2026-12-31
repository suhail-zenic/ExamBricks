// Enquiry forms: the fields they are built from, checking, and sending. Used
// by Contact Us, Partner with Us and Request a Demo.

const institutionTypes=['IELTS & PTE coaching institute','Study-abroad consultancy','Nursing & healthcare academy','College or university','Other']
const examNames=['IELTS','PTE','DET','OET','TOEFL']
const studentCounts=['Under 50','50 to 200','200 to 500','500 or more']

/* ---------- Fields ---------- */
const formField=(name,label,attrs,required=true)=>`<label class="ct-field"><span>${label}${required?' <i aria-hidden="true">*</i>':''}</span>
 <input name="${name}" ${attrs} ${required?'required':''}><small class="ct-err" aria-live="polite"></small></label>`
const formSelect=(name,label,options)=>`<label class="ct-field"><span>${label}</span><select name="${name}"><option value="">Choose one</option>${options.map(o=>`<option>${o}</option>`).join('')}</select></label>`
const formChips=(name,legend,options,type='checkbox',checked=-1)=>`<fieldset class="ct-chips"><legend>${legend}</legend>${options.map((o,j)=>
 `<label><input type="${type}" name="${name}" value="${o}"${j===checked?' checked':''}><span>${o}</span></label>`).join('')}</fieldset>`
const formMessage=(label,rows,placeholder)=>`<label class="ct-field"><span>${label}</span><textarea name="message" rows="${rows}" placeholder="${placeholder}"></textarea></label>`
const formRow=(...fields)=>`<div class="ct-row">${fields.join('')}</div>`
const formSubmit=label=>`<button type="submit" class="ct-send">${label} ${iconSvg('send')}</button>`
const formStep=(n,title)=>`<p class="pt-fstep"><b>${n}</b>${title}</p>`
// The fields every enquiry form asks for.
const nameField=()=>formField('name','Full name','autocomplete="name" placeholder="Your name"')
const institutionField=()=>formField('institution','Institution','autocomplete="organization" placeholder="Academy or college name"')
const emailField=()=>formField('email','Email','type="email" autocomplete="email" placeholder="you@institution.com"')
const phoneField=()=>formField('phone','Phone','type="tel" autocomplete="tel" placeholder="Optional"',false)

// The "What happens next" list beside a form: [[title, text], ...].
const nextSteps=steps=>`<div class="ct-next"><h3>What happens next</h3><ol>${steps.map(([title,text])=>`
 <li><b>${title}</b><span>${text}</span></li>`).join('')}
</ol></div>`

/* ---------- Checking and sending ---------- */
// Each page adds its form here, under the form's data-kind (or "contact"):
//  kicker, subject   the popup's label and the start of the email subject
//  rows              [label, field name] pairs listed in the email
//  opened, unsent    the popup's text with and without an email address set
//  openedActions, unsentActions  the buttons for each
const enquiryForms={}

const fieldError=({validity})=>validity.valueMissing?'Please fill this in.'
 :validity.typeMismatch?'Please enter a valid email address.'
 :validity.rangeUnderflow?'Please choose a future date.':''

function checkForm(form){
 for(const input of form.querySelectorAll('input[name]:not([type=checkbox]):not([type=radio])')){
  const error=input.parentElement.querySelector('.ct-err')
  if(error)error.textContent=fieldError(input)
 }
 if(form.checkValidity())return true
 form.classList.add('ct-tried')
 form.querySelector(':invalid')?.focus()
 return false
}
function enquiryEmail(enquiry,data){
 const value=key=>data.getAll(key).filter(Boolean).join(', ')||'-'
 const body=enquiry.rows.map(([label,key])=>`${label}: ${value(key)}`).concat('',String(data.get('message')||'')).join('\n')
 return `mailto:${contactDetails.email}?subject=${encodeURIComponent(`ExamBricks ${enquiry.subject} from ${data.get('institution')}`)}&body=${encodeURIComponent(body)}`
}
// Check the fields, then hand the message to the visitor's email app when an
// address is set, or explain that sending is not connected yet.
document.addEventListener('submit',e=>{
 const form=e.target.closest?.('.ct-form')
 if(!form)return
 e.preventDefault()
 if(!checkForm(form))return
 const data=new FormData(form),enquiry=enquiryForms[form.dataset.kind||'contact']
 const first=escapeHtml(String(data.get('name')).trim().split(/\s+/)[0])
 const sending=!!contactDetails.email
 if(sending)location.href=enquiryEmail(enquiry,data)
 show(pop({kind:'contact',icon:'check',kicker:enquiry.kicker,title:`Thanks, ${first}`,
  body:`<p>${sending?enquiry.opened:enquiry.unsent}</p>`,
  actions:sending?enquiry.openedActions:enquiry.unsentActions}))
})
