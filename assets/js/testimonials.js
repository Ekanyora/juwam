/* Traveller stories: a small carousel (name + message) and a "Share your story" form with a live preview. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ini=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const card=(n,q)=>`<figure class="tc-card"><span class="tc-q" aria-hidden="true">“</span><blockquote>${esc(q)}</blockquote><figcaption><span class="tc-av" aria-hidden="true">${esc(ini(n))}</span><strong>${esc(n)}</strong></figcaption></figure>`;

/* ---- carousel ---- */
const host=$('#testimonialGrid');
if(host){(async()=>{
 const source=$('.testimonials-panel')?.dataset.testimonialsSource||'assets/data/testimonials.json';
 let items=[];
 try{let r;try{r=await fetch('/api/testimonials')}catch{}if(!r||!r.ok)r=await fetch(source);if(r.ok){const p=await r.json();items=(Array.isArray(p)?p:(p.testimonials||[])).filter(t=>t&&t.approved===true&&String(t.quote||'').trim()&&String(t.name||'').trim())}}catch(e){}
 if(!items.length)return;
 host.className='tc';host.setAttribute('role','region');host.setAttribute('aria-roledescription','carousel');host.setAttribute('aria-label','Traveller stories');
 host.innerHTML=`<button type="button" class="tc-nav prev" aria-label="Previous story"><i class="fa-solid fa-arrow-left"></i></button><div class="tc-view"><div class="tc-track">${items.map((t,i)=>`<div class="tc-slide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${items.length}">${card(t.name,t.quote)}</div>`).join('')}</div></div><button type="button" class="tc-nav next" aria-label="Next story"><i class="fa-solid fa-arrow-right"></i></button><div class="tc-foot"><div class="tc-dots">${items.map((_,i)=>`<button type="button" aria-label="Story ${i+1}"></button>`).join('')}</div><div class="tc-bar" aria-hidden="true"><i></i></div></div>`;
 const track=$('.tc-track',host),dots=$$('.tc-dots button',host),bar=$('.tc-bar i',host),n=items.length,DUR=7000;
 let i=0,t0=Date.now(),paused=false,raf;
 const go=k=>{i=(k+n)%n;track.style.transform=`translateX(${-i*100}%)`;dots.forEach((d,x)=>d.setAttribute('aria-current',x===i));$$('.tc-slide',host).forEach((s,x)=>s.setAttribute('aria-hidden',x!==i));t0=Date.now()};
 const loop=()=>{const p=paused||n<2?0:Math.min(1,(Date.now()-t0)/DUR);bar.style.transform=`scaleX(${paused?bar._p||0:p})`;if(!paused)bar._p=p;if(!paused&&n>1&&p>=1)go(i+1);raf=requestAnimationFrame(loop)};
 const pause=v=>{if(v===paused)return;paused=v;if(!v)t0=Date.now()-(bar._p||0)*DUR};
 $('.prev',host).onclick=()=>go(i-1);$('.next',host).onclick=()=>go(i+1);dots.forEach((d,x)=>d.onclick=()=>go(x));
 host.addEventListener('mouseenter',()=>pause(true));host.addEventListener('mouseleave',()=>pause(false));host.addEventListener('focusin',()=>pause(true));host.addEventListener('focusout',()=>pause(false));
 document.addEventListener('visibilitychange',()=>pause(document.hidden));
 host.tabIndex=0;host.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);else if(e.key==='ArrowLeft')go(i-1)});
 let sx=null;host.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;sx=e.clientX});
 host.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40)go(i+(dx<0?1:-1))});
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)paused=true,bar.style.display='none';
 if(n<2){$$('.tc-nav,.tc-dots,.tc-bar',host).forEach(x=>x.hidden=true)}
 go(0);loop()
})()}

/* ---- "Share your story" form: character counter, a hidden spam trap and a live preview ---- */
const modal=$('#siteModal');
if(modal){
 const setup=()=>{
  if(window.__mt!=='testimonial'||$('.tc-prev',modal))return;
  const form=$('#modalForm'),name=form.elements.name,msg=form.elements.message;if(!msg)return;
  msg.maxLength=400;msg.rows=4;name.maxLength=60;
  msg.insertAdjacentHTML('afterend','<small class="tc-count" aria-live="off">0 / 400</small>');
  const trap=document.createElement('div');trap.setAttribute('aria-hidden','true');trap.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden';trap.innerHTML='<label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>';form.append(trap);
  const prev=document.createElement('div');prev.className='tc-prev';prev.innerHTML='<small>How your story will look</small><div class="tc-mini"></div>';$('#modalFields').after(prev);
  const draw=()=>{$('.tc-count',modal).textContent=msg.value.length+' / 400';$('.tc-mini',prev).innerHTML=card(name.value.trim()||'Your name',msg.value.trim()||'Your words will appear here, just like this.')};
  [name,msg].forEach(x=>x.addEventListener('input',draw));draw()};
 new MutationObserver(()=>{if(modal.classList.contains('show'))setTimeout(setup,0);else{$('.tc-prev',modal)?.remove();$('.tc-count',modal)?.remove();$('input[name=website]',modal)?.closest('div')?.remove()}}).observe(modal,{attributes:true,attributeFilter:['class']})}
})();
