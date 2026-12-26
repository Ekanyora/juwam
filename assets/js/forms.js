/* JUWAM forms: enquiry pop-ups, contact form and newsletter, with validation, loading, success and a friendly fallback. */
(()=>{
window.juwamForms=true;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EMAIL=/^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
window.juwamEmailOk=v=>EMAIL.test(String(v||'').trim())&&!/\.\./.test(v);
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const reach=()=>({mail:$('.jf-contact a[href^="mailto:"]')?.getAttribute('href').replace('mailto:','')||'',wa:$('.jf-contact')?.dataset.wa||''});
function serialize(form){
 if(typeof window.bcData==='function')return window.bcData(form);
 const d={};for(const x of form.elements){if(!['INPUT','SELECT','TEXTAREA'].includes(x.tagName)||['submit','button'].includes(x.type)||x.dataset.phView!==undefined)continue;
  const k=x.name||x.id||x.type,on=!['checkbox','radio'].includes(x.type)||x.checked;d[k]=[d[k],on?x.value:''].filter(Boolean).join('|')}return d}
const labelOf=el=>(el.closest('.field')?.querySelector('label')?.textContent||el.name||'').replace('*','').trim();
async function post(type,data,ms=12000){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
 try{const meta=typeof window.bcMeta==='function'?window.bcMeta():{page:location.pathname.split('/').pop()||'index.html'};
  const r=await fetch(type==='testimonial'?'/api/testimonials':'/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,data,...meta}),signal:c.signal});
  if(!r.ok)throw Object.assign(new Error('http'),{status:r.status});return true}finally{clearTimeout(t)}}
function problem(err){
 if(err?.name==='AbortError')return 'The connection is slower than usual.';
 if(!navigator.onLine)return 'You appear to be offline.';
 if(err?.status===429)return 'Too many attempts in a short time. Please wait a minute.';
 return 'Our enquiry service did not respond.'}
function setErr(field,msg){
 const wrap=field.closest('.field')||field.parentElement;wrap.classList.add('has-error');field.setAttribute('aria-invalid','true');
 let e=wrap.querySelector('.field-error');if(!e){e=document.createElement('div');e.className='field-error';e.id='fe'+Math.random().toString(36).slice(2,7);wrap.append(e)}
 e.innerHTML='<i class="fa-solid fa-circle-exclamation"></i> '+esc(msg);field.setAttribute('aria-describedby',e.id)}
function clearErr(field){const wrap=field.closest('.field')||field.parentElement;wrap.classList.remove('has-error');field.removeAttribute('aria-invalid');wrap.querySelector('.field-error')?.remove()}
function validate(form){
 let first=null;
 for(const x of $$('input,select,textarea',form)){
  if(x.type==='hidden'||x.disabled)continue;clearErr(x);const v=x.value.trim();let m='';
  if(x.required&&!v)m=x.type==='email'?'Please enter your email address.':'Please fill in this field.';
  else if(x.type==='email'&&v&&!window.juwamEmailOk(v))m=v.includes('@')?'That email address doesn’t look right. Please check it.':'Please enter a full email address, including the @ and the domain.';
  else if(x.dataset.phView!==undefined&&v&&window.juwamPhoneOk&&!window.juwamPhoneOk(x))m='Please enter a valid phone number (digits only, without the country code).';
  else if(x.type==='date'&&v&&x.min&&v<x.min)m='Please choose a date from today onwards.';
  if(m){setErr(x,m);first=first||x}}
 if(first){first.focus({preventScroll:true});first.scrollIntoView({block:'center',behavior:'smooth'})}
 return !first}
document.addEventListener('input',e=>{if(e.target.closest?.('.has-error'))clearErr(e.target)},true);
/* email fields: lowercase keyboard hints, and check the address as soon as the person leaves the box */
const tuneEmail=x=>{if(x.dataset.em)return;x.dataset.em=1;x.setAttribute('inputmode','email');x.setAttribute('autocapitalize','none');x.setAttribute('autocorrect','off');x.spellcheck=false;x.setAttribute('pattern','[^\\s@]+@[^\\s@]+\\.[A-Za-z]{2,}')};
const scan=r=>(r.querySelectorAll?r.querySelectorAll('input[type=email]'):[]).forEach(tuneEmail);scan(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches?.('input[type=email]'))tuneEmail(n);scan(n)}}))).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('focusout',e=>{const x=e.target;if(!x.matches?.('input[type=email]')||x.closest('.newsletter-form'))return;const v=x.value.trim();clearErr(x);
 if(v&&!window.juwamEmailOk(v))setErr(x,v.includes('@')?'That email address doesn’t look right. Please check it.':'Please enter a full email address, including the @ and the domain.')},true);
function wireDates(form){
 const t=today(),start=$('[name=date],[name=depart],[name=checkin]',form),end=$('[name=return],[name=checkout]',form);
 $$('input[type=date]',form).forEach(d=>d.min=t);
 if(start&&end)start.addEventListener('change',()=>{end.min=start.value||t;if(end.value&&end.value<end.min)end.value=''})}
function busy(form,on,btn){
 btn=btn||$('button[type=submit]',form);if(!btn)return;
 if(on){if(btn.dataset.label)return;btn.dataset.label=btn.innerHTML;btn.classList.add('is-loading');btn.setAttribute('aria-busy','true');btn.disabled=true;if(!btn.closest('.newsletter-form'))btn.textContent='Sending…'}
 else{btn.classList.remove('is-loading');btn.removeAttribute('aria-busy');btn.disabled=false;if(btn.dataset.label){btn.innerHTML=btn.dataset.label;delete btn.dataset.label}}
 form.closest('.modal')?.classList.toggle('is-busy',on)}
function summary(form,data){return Object.entries(data).filter(([k,v])=>v&&!/^(name|email|phone|notes|message)$/.test(k)).slice(0,4).map(([k,v])=>{const el=form.elements[k];return{l:el?labelOf(el):k,v:String(v).replace(/\|/g,', ')}})}
function composeText(form,data,title){
 const lines=Object.entries(data).filter(([k,v])=>v).map(([k,v])=>{const el=form.elements[k];return(el?labelOf(el):k)+': '+String(v).replace(/\|/g,', ')});
 return 'Hello JUWAM,\n'+(title?title+'\n':'')+'\n'+lines.join('\n')}
function showAlert(form,err,data,title,retry){
 form.querySelector('.form-alert')?.remove();const{mail,wa}=reach(),text=composeText(form,data,title);
 const waLink=wa?`<a class="wa" target="_blank" rel="noopener" href="https://wa.me/${esc(wa)}?text=${encodeURIComponent(text)}"><i class="fa-brands fa-whatsapp"></i> WhatsApp us</a>`:'';
 const mailLink=mail?`<a href="mailto:${esc(mail)}?subject=${encodeURIComponent(title||'Website enquiry')}&body=${encodeURIComponent(text)}"><i class="fa-regular fa-envelope"></i> Email us</a>`:'';
 const box=document.createElement('div');box.className='form-alert';box.setAttribute('role','alert');
 box.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><div><b>We couldn’t send that just now.</b>${esc(problem(err))} Your details are still here, so nothing is lost. Please try again, or reach us directly:<div class="form-alert-actions"><button type="button" data-retry><i class="fa-solid fa-rotate-right"></i> Try again</button>${waLink}${mailLink}</div></div>`;
 box.querySelector('[data-retry]').onclick=retry;
 const sb=$('button[type=submit]',form);(sb?.closest('.field')||sb).before(box);box.scrollIntoView({block:'nearest',behavior:'smooth'})}
const okSvg='<svg class="ok-ring" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="41"/><path d="M28 47l12 12 24-26"/></svg>';


/* sending + success experience */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const CONF=['#7B4EA0','#F2C14E','#2f9e6e','#e8806b','#5aa9e6','#b48ad0'];
const confetti=()=>'<div class="jf-confetti" aria-hidden="true">'+Array.from({length:36},(_,i)=>{const a=i/36*Math.PI*2+Math.random()*.4,v=90+Math.random()*160;return `<i style="--x:${Math.round(Math.cos(a)*v)}px;--y:${Math.round(Math.sin(a)*v*.7-70)}px;--r:${Math.round(Math.random()*720-360)}deg;--c:${CONF[i%6]};--dl:${(Math.random()*.25).toFixed(2)}s;--w:${6+Math.round(Math.random()*5)}px"></i>`}).join('')+'</div>';
const nextSteps=()=>'<ol class="ok-steps"><li><i class="fa-regular fa-eye"></i><b>We read it</b><span>A real person reads every request.</span></li><li><i class="fa-solid fa-pen-ruler"></i><b>We plan it</b><span>Ideas and a quote shaped around you.</span></li><li><i class="fa-solid fa-suitcase-rolling"></i><b>You decide</b><span>Choose what you love. We do the rest.</span></li></ol>';
const sendingPanel=(text)=>{const d=document.createElement('div');d.className='jf-sending';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
 d.innerHTML='<div class="jf-sky"><svg viewBox="0 0 240 80" aria-hidden="true"><path d="M6 66 C60 70 70 14 124 30 S200 8 232 14"/></svg><svg class="jf-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 11.2 21 3.4c.8-.3 1.5.4 1.2 1.2l-7.800 18.500c-.4.900-1.700.900-2-.1l-2.200-6.700-6.700-2.200c-.9-.3-.9-1.600 0-1.900z" fill="#7B4EA0"/><path d="m9.900 14.800 12-11.200-9.700 14z" fill="#b48ad0"/></svg></div><h3>'+esc(text||'Sending your request')+'<span class="jf-dots"><b>.</b><b>.</b><b>.</b></span></h3><p>It is on its way to our team.</p>';return d};
/* hide/show forms with a class: a form that has a field named "style" (Travel style) hides its own .style property */
const gone=(f,on)=>f.classList.toggle('jf-gone',on);
async function leave(form){form.classList.add('jf-leaving');await wait(320);gone(form,true);form.classList.remove('jf-leaving')}

/* enquiry pop-up */
const modal=$('#siteModal'),mForm=$('#modalForm'),mSuccess=$('#modalSuccess');
if(modal&&mForm){
 mForm.noValidate=true;let opener=null,wasOpen=false;
 const reset=()=>{mForm.querySelector('.form-alert')?.remove();$$('.has-error',mForm).forEach(f=>f.classList.remove('has-error'));$$('.field-error',mForm).forEach(e=>e.remove());busy(mForm,false)};
 new MutationObserver(()=>{const open=modal.classList.contains('show');if(open===wasOpen)return;wasOpen=open;
  if(open){opener=document.activeElement;reset();modal.querySelector('.jf-sending')?.remove();mForm.classList.remove('jf-leaving');gone(mForm,false);inflight=false;wireDates(mForm);const c=$('.modal-content',modal);if(c)c.scrollTop=0}
  else{reset();opener?.focus?.({preventScroll:true})}}).observe(modal,{attributes:true,attributeFilter:['class']});
 modal.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;const f=$$('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])',modal).filter(x=>!x.disabled&&x.offsetParent!==null);
  if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
 let inflight=false;
 const send=async()=>{
  if(inflight)return;mForm.querySelector('.form-alert')?.remove();if(!validate(mForm))return;inflight=true;
  const data=serialize(mForm),type=window.__mt||'booking',title=$('#modalTitle')?.textContent||'';busy(mForm,true);
  const sp=sendingPanel(type==='testimonial'?'Sending your story':'Sending your enquiry');await leave(mForm);mForm.after(sp);const t0=Date.now();
  try{await post(type,data);await wait(Math.max(0,1300-(Date.now()-t0)));
   const first=(data.name||'').trim().split(/\s+/)[0],sum=summary(mForm,data),wa=reach().wa;
   const chat=wa?`<a class="ok-wa" target="_blank" rel="noopener" href="https://wa.me/${esc(wa)}"><i class="fa-brands fa-whatsapp"></i> Prefer to chat? WhatsApp us</a>`:'';
   mSuccess.innerHTML=confetti()+(type==='testimonial'?`${okSvg}<h3>Thank you${first?', '+esc(first):''}!</h3><p>Your story has reached our team. We read every testimonial, and once it is approved it will join the stories above.</p><button type="button" class="btn btn-primary" id="modalDone2">Lovely, thank you</button>`:`${okSvg}<h3>Thank you${first?', '+esc(first):''}, your request is in!</h3><p>We have received your enquiry and will reply to <b>${esc(data.email||'your email')}</b> shortly.</p>${sum.length?'<div class="ok-sum">'+sum.map(s=>`<span><b>${esc(s.l)}</b>${esc(s.v)}</span>`).join('')+'</div>':''}${nextSteps()}<button type="button" class="btn btn-primary" id="modalDone2">Lovely, thank you</button>${chat}`);
   sp.remove();gone(mForm,true);mSuccess.style.display='block';mForm.reset();
   const done=$('#modalDone2');done.onclick=()=>{typeof window.closeModal==='function'?closeModal():modal.classList.remove('show')};done.focus({preventScroll:true});
  }catch(err){inflight=false;sp.remove();gone(mForm,false);busy(mForm,false);showAlert(mForm,err,data,title,send)}
  finally{busy(mForm,false)}};
 mForm.addEventListener('submit',e=>{e.preventDefault();send()});
}

/* contact page form */
const cForm=$('#contactForm');
if(cForm){
 cForm.noValidate=true;wireDates(cForm);
 const go=async()=>{
  cForm.querySelector('.form-alert')?.remove();if(!validate(cForm))return;const data=serialize(cForm),btn=$('button[type=submit]',cForm);busy(cForm,true);
  const panel=cForm.closest('.form-panel')||cForm.parentElement,note=panel.querySelector('.modal-note'),sp=sendingPanel('Sending your message');if(note)note.style.display='none';await leave(cForm);cForm.after(sp);const t0=Date.now();
  try{await post('contact',data);await wait(Math.max(0,1300-(Date.now()-t0)));
   const first=(data.name||'').trim().split(/\s+/)[0],ok=document.createElement('div');ok.className='contact-form-ok';ok.setAttribute('role','status');
   ok.innerHTML=`${confetti()}${okSvg}<h3>Message sent${first?', '+esc(first):''}!</h3><p>Thank you for reaching out. We’ll reply to <b>${esc(data.email)}</b> as soon as we can.</p>${nextSteps()}<button type="button" class="btn btn-primary">Send another message</button>`;
   sp.replaceWith(ok);ok.scrollIntoView({block:'center',behavior:'smooth'});
   ok.querySelector('button').onclick=()=>{ok.remove();cForm.reset();gone(cForm,false);if(note)note.style.display=''};
  }catch(err){sp.remove();gone(cForm,false);if(note)note.style.display='';busy(cForm,false,btn);showAlert(cForm,err,data,'Website contact form',go)}
  finally{busy(cForm,false,btn)}};
 cForm.addEventListener('submit',e=>{e.preventDefault();go()});
}

/* newsletter (footer) */
$$('.newsletter-form').forEach(f=>{
 if(f.dataset.bound)return;f.dataset.bound=1;f.noValidate=true;const msg=f.parentElement.querySelector('.jf-msg'),btn=$('button',f),input=$('input',f);
 const say=(t,k)=>{if(!msg)return;msg.className='jf-msg '+k;msg.textContent=t};
 f.addEventListener('submit',async e=>{e.preventDefault();const v=input.value.trim();
  if(!window.juwamEmailOk(v)){say(v?(v.includes('@')?'That email address doesn’t look right.':'Please enter a full email address, including the @ and the domain.'):'Please enter your email address.','err');input.focus();return}
  busy(f,true,btn);say('','');
  try{await post('newsletter',{email:v});f.reset();gone(f,true);say('','');msg.className='jf-msg ok jf-done';msg.innerHTML='<i class="fa-solid fa-circle-check"></i><span><b>You’re on the list. Welcome aboard!</b> Watch your inbox for travel inspiration.</span><button type="button" class="jf-again">Use another email</button>';msg.querySelector('.jf-again').onclick=()=>{msg.className='jf-msg';msg.textContent='';gone(f,false);input.focus()}}
  catch(err){say(problem(err)+' Please try again in a moment.','err')}
  finally{busy(f,false,btn)}})});
})();
