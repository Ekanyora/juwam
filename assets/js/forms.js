
(()=>{
window.juwamForms=true;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const reach=()=>({mail:$('.jf-contact a[href^="mailto:"]')?.getAttribute('href').replace('mailto:','')||'',wa:$('.jf-contact')?.dataset.wa||''});
function serialize(form){
 if(typeof window.bcData==='function')return window.bcData(form);
 const d={};for(const x of form.elements){if(!['INPUT','SELECT','TEXTAREA'].includes(x.tagName)||['submit','button'].includes(x.type))continue;
  const k=x.name||x.id||x.type,on=!['checkbox','radio'].includes(x.type)||x.checked;d[k]=[d[k],on?x.value:''].filter(Boolean).join('|')}return d}
const labelOf=el=>(el.closest('.field')?.querySelector('label')?.textContent||el.name||'').replace('*','').trim();
async function post(type,data,ms=12000){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
 try{const meta=typeof window.bcMeta==='function'?window.bcMeta():{page:location.pathname.split('/').pop()||'index.html'};
  const r=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,data,...meta}),signal:c.signal});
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
  else if(x.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='That email address doesn’t look right.';
  else if(x.type==='date'&&v&&x.min&&v<x.min)m='Please choose a date from today onwards.';
  if(m){setErr(x,m);first=first||x}}
 if(first){first.focus({preventScroll:true});first.scrollIntoView({block:'center',behavior:'smooth'})}
 return !first}
document.addEventListener('input',e=>{if(e.target.closest?.('.has-error'))clearErr(e.target)},true);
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

/* enquiry pop-up */
const modal=$('#siteModal'),mForm=$('#modalForm'),mSuccess=$('#modalSuccess');
if(modal&&mForm){
 mForm.noValidate=true;let opener=null,wasOpen=false;
 const reset=()=>{mForm.querySelector('.form-alert')?.remove();$$('.has-error',mForm).forEach(f=>f.classList.remove('has-error'));$$('.field-error',mForm).forEach(e=>e.remove());busy(mForm,false)};
 new MutationObserver(()=>{const open=modal.classList.contains('show');if(open===wasOpen)return;wasOpen=open;
  if(open){opener=document.activeElement;reset();wireDates(mForm);const c=$('.modal-content',modal);if(c)c.scrollTop=0}
  else{reset();opener?.focus?.({preventScroll:true})}}).observe(modal,{attributes:true,attributeFilter:['class']});
 modal.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;const f=$$('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])',modal).filter(x=>!x.disabled&&x.offsetParent!==null);
  if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
 const send=async()=>{
  mForm.querySelector('.form-alert')?.remove();if(!validate(mForm))return;
  const data=serialize(mForm),type=window.__mt||'booking',title=$('#modalTitle')?.textContent||'';busy(mForm,true);
  try{await post(type,data);
   const first=(data.name||'').trim().split(/\s+/)[0],sum=summary(mForm,data);
   mSuccess.innerHTML=`${okSvg}<h3>Thank you${first?', '+esc(first):''} — let’s make it happen!</h3><p>Your enquiry has been received. Our team will reply to <b>${esc(data.email||'your email')}</b> shortly.</p>${sum.length?'<div class="ok-sum">'+sum.map(s=>`<span><b>${esc(s.l)}</b>${esc(s.v)}</span>`).join('')+'</div>':''}<button type="button" class="btn btn-primary" id="modalDone2">Lovely, thank you</button>`;
   mForm.style.display='none';mSuccess.style.display='block';mForm.reset();
   const done=$('#modalDone2');done.onclick=()=>{typeof window.closeModal==='function'?closeModal():modal.classList.remove('show')};done.focus({preventScroll:true});
  }catch(err){busy(mForm,false);showAlert(mForm,err,data,title,send)}
  finally{busy(mForm,false)}};
 mForm.addEventListener('submit',e=>{e.preventDefault();send()});
}

/* contact page form */
const cForm=$('#contactForm');
if(cForm){
 cForm.noValidate=true;wireDates(cForm);
 const go=async()=>{
  cForm.querySelector('.form-alert')?.remove();if(!validate(cForm))return;const data=serialize(cForm),btn=$('button[type=submit]',cForm);busy(cForm,true);
  try{await post('contact',data);
   const panel=cForm.closest('.form-panel')||cForm.parentElement,first=(data.name||'').trim().split(/\s+/)[0],note=panel.querySelector('.modal-note');
   const ok=document.createElement('div');ok.className='contact-form-ok';ok.setAttribute('role','status');
   ok.innerHTML=`${okSvg}<h3>Message sent${first?', '+esc(first):''}!</h3><p>Thank you for reaching out. We’ll reply to <b>${esc(data.email)}</b> as soon as we can.</p><button type="button" class="btn btn-primary">Send another message</button>`;
   cForm.style.display='none';if(note)note.style.display='none';cForm.after(ok);ok.scrollIntoView({block:'center',behavior:'smooth'});
   ok.querySelector('button').onclick=()=>{ok.remove();cForm.reset();cForm.style.display='';if(note)note.style.display=''};
  }catch(err){busy(cForm,false,btn);showAlert(cForm,err,data,'Website contact form',go)}
  finally{busy(cForm,false,btn)}};
 cForm.addEventListener('submit',e=>{e.preventDefault();go()});
}

/* newsletter (footer) */
$$('.newsletter-form').forEach(f=>{
 if(f.dataset.bound)return;f.dataset.bound=1;f.noValidate=true;const msg=f.parentElement.querySelector('.jf-msg'),btn=$('button',f),input=$('input',f);
 const say=(t,k)=>{if(!msg)return;msg.className='jf-msg '+k;msg.textContent=t};
 f.addEventListener('submit',async e=>{e.preventDefault();const v=input.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){say(v?'That email address doesn’t look right.':'Please enter your email address.','err');input.focus();return}
  busy(f,true,btn);say('','');
  try{await post('newsletter',{email:v});say('You’re on the list. Welcome aboard! Watch your inbox for travel inspiration.','ok');f.reset()}
  catch(err){say(problem(err)+' Please try again in a moment.','err')}
  finally{busy(f,false,btn)}})});
})();
