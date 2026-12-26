/* Captures every form request and key visitor actions for the admin analytics. */
(()=>{let vid='';try{vid=localStorage.bcv||(localStorage.bcv=Math.random().toString(36).slice(2))}catch{}
let requested='',sent=false,last='',open=false,timer;
const post=(url,body)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true}).catch(()=>{});
window.bcMeta=()=>({vid,page:location.pathname.slice(1)||'index.html'});
const ev=(type,name,label='')=>post('/api/events',{type,name,label,...bcMeta()});
// Keeps every field, including empty ones and multiple ticks (joined with |).
window.bcData=f=>{const d={};for(const x of f.elements){if(!['INPUT','SELECT','TEXTAREA'].includes(x.tagName)||x.dataset.phView!==undefined)continue;const k=x.name||x.type,on=!['checkbox','radio'].includes(x.type)||x.checked;d[k]=[d[k],on?x.value:''].filter(Boolean).join('|')}if(f.id==='modalForm'&&requested)d.requested=requested;return d};
addEventListener('submit',e=>{const f=e.target;if(f.id==='modalForm')sent=true;const type={contactForm:'contact',newsletterForm:'newsletter'}[f.id];if(type&&!window.juwamForms)post('/api/enquiries',{type,data:bcData(f),...bcMeta()})},true);
addEventListener('click',e=>{const t=e.target.closest?.('[data-package],[data-destination],[data-article],[data-hotel],.ix-heart,.pk-heart,.dx-heart,a[href*="wa.me"]');
 if(!e.target.closest?.('#siteModal'))requested='';if(!t)return;const d=t.closest('[data-package],[data-destination],[data-article],[data-hotel],article,.image-card')||t;
 const what=d.dataset.package||d.dataset.destination||d.dataset.article||d.dataset.hotel||d.querySelector('h3,h4')?.textContent||'';
 if(t.matches('a[href*="wa.me"]'))ev('whatsapp','click');else if(/heart/.test(t.className))ev('saved',what);else requested=what},true);
addEventListener('input',e=>{if(e.target.closest?.('#modalForm'))last=e.target.name;if(e.target.id==='siteSearchInput'){clearTimeout(timer);const v=e.target.value.trim().toLowerCase();if(v.length>2)timer=setTimeout(()=>ev('search',v),1200)}},true);
const modal=document.getElementById('siteModal');
if(modal)new MutationObserver(()=>{const now=modal.classList.contains('show');if(now===open)return;open=now;const type=window.__mt||'booking';if(now){sent=false;last='';ev('open',type)}else if(!sent)ev('abandon',type,last||'nothing typed')}).observe(modal,{attributeFilter:['class']});
})();
