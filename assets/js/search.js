/* JUWAM site search: instant results, recent searches, suggestions, typo tolerance and a full results page. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let IDX=(window.JUWAM_INDEX||[]).slice();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const SYN={safari:['wildlife','game drive','mara','big five'],wildlife:['safari','animals'],beach:['coast','diani','zanzibar','island'],honeymoon:['romance','romantic','couples'],romantic:['romance','honeymoon'],flight:['flights','airline'],flights:['flight'],hotel:['hotels','accommodation','stay','lodge','resort'],stay:['hotel','accommodation'],transfer:['airport','pickup'],airport:['transfer','pickup'],kids:['family','children'],family:['kids','children'],food:['dining','culture'],mountain:['hiking','climb','trek'],hike:['hiking','mountain','trek'],holiday:['package','tour'],tour:['package','holiday'],privacy:['data','cookies'],refund:['cancellation'],cancel:['cancellation','refund']};
const ICON={Package:'fa-suitcase-rolling',Destination:'fa-location-dot',Journal:'fa-book-open',Service:'fa-concierge-bell',Page:'fa-file-lines',Section:'fa-file-lines'};
const POP=[['Safari','fa-paw'],['Beach holiday','fa-umbrella-beach'],['Honeymoon','fa-heart'],['Mount Kenya','fa-mountain'],['Zanzibar','fa-sun'],['Flights','fa-plane']];
const prep=()=>IDX.forEach(e=>{e._t=norm(e.title);e._x=norm([e.sub,e.tags,e.text].join(' '))});prep();
const store={get(){try{return JSON.parse(localStorage.getItem('juwamSearches')||'[]')}catch{return[]}},set(a){try{localStorage.setItem('juwamSearches',JSON.stringify(a.slice(0,6)))}catch{}},
 add(q){q=q.trim();if(q.length<2)return;this.set([q,...this.get().filter(x=>x.toLowerCase()!==q.toLowerCase())])},remove(q){this.set(this.get().filter(x=>x!==q))},clear(){this.set([])}};
function scoreOne(e,toks){
 let total=0,hit=0;
 for(const t of toks){let s=0;const w=e._t.split(' ');
  if(w.some(x=>x===t))s=12;else if(w.some(x=>x.startsWith(t)))s=10;else if(e._t.includes(t))s=6;
  else if(new RegExp('(^| )'+t).test(e._x))s=3;else if(e._x.includes(t))s=1.5;
  if(!s&&SYN[t])for(const y of SYN[t]){const n=norm(y);if(e._t.includes(n))s=Math.max(s,3);else if(e._x.includes(n))s=Math.max(s,1.2)}
  if(s){hit++;total+=s}}
 if(hit<(toks.length<=2?toks.length:toks.length-1))return 0;
 if(e._t===toks.join(' '))total+=20;
 return total+({Package:2,Destination:2,Service:1.5,Journal:1}[e.type]||0)}
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
let vocab=null;const words=()=>vocab||(vocab=[...new Set(IDX.flatMap(e=>(e._t+' '+norm(e.tags)).split(' ')).filter(w=>w.length>3))]);
function search(q){
 const toks=norm(q).split(' ').filter(Boolean);if(!toks.length)return{items:[],fixed:null,toks:[]};
 const run=t=>IDX.map(e=>({e,s:scoreOne(e,t)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.e);
 let items=run(toks),fixed=null;
 if(!items.length){const f=toks.map(t=>{if(t.length<4)return t;let best=t,d=9;for(const w of words()){const x=lev(t,w);if(x<d&&x<=(t.length>7?2:1)){d=x;best=w}}return best});
  if(f.join(' ')!==toks.join(' ')){items=run(f);if(items.length)fixed=f.join(' ')}}
 return{items,fixed,toks:fixed?fixed.split(' '):toks}}
function mark(text,toks){const h=esc(text),ts=toks.filter(t=>t.length>1).sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 return ts.length?h.replace(new RegExp('('+ts.join('|')+')','gi'),'<mark>$1</mark>'):h}
function snippet(e,toks){const t=e.text||e.sub||'';if(!t)return '';const l=norm(t);let at=-1;for(const k of toks){at=l.indexOf(k);if(at>=0)break}
 const start=Math.max(0,(at<0?0:at)-40);return(start?'… ':'')+t.slice(start,start+150)+(start+150<t.length?' …':'')}

const form=$('.nav-search'),input=$('#siteSearchInput'),panel=$('#siteSearchResults');
if(form&&input&&panel){
 let active=-1;
 const rows=()=>$$('.search-result',panel),close=()=>{panel.hidden=true;input.setAttribute('aria-expanded','false');active=-1};
 const resultsUrl=q=>'search.html?q='+encodeURIComponent(q.trim());
 function idle(){
  const rec=store.get();
  panel.innerHTML=(rec.length?`<div class="sr-label"><span>Your recent searches</span><button type="button" data-clear>Clear</button></div><div class="sr-chips">${rec.map(r=>`<span class="sr-chip" data-q="${esc(r)}"><i class="fa-solid fa-clock-rotate-left"></i>${esc(r)}<b class="x" data-rm="${esc(r)}" title="Remove" aria-label="Remove ${esc(r)}">×</b></span>`).join('')}</div>`:'')
   +`<div class="sr-label"><span>Popular searches</span></div><div class="sr-chips">${POP.map(([t,i])=>`<button type="button" class="sr-chip" data-q="${esc(t)}"><i class="fa-solid ${i}"></i>${esc(t)}</button>`).join('')}</div><div class="sr-foot"><span>Type to search packages, destinations, stories and services.</span></div>`;
  panel.hidden=false;input.setAttribute('aria-expanded','true')}
 function render(){
  const q=input.value.trim();active=-1;
  if(q.length<2){idle();return}
  const{items,fixed,toks}=search(q),top=items.slice(0,7);
  if(!items.length)panel.innerHTML=`<div class="search-empty"><b>No matches for “${esc(q)}”</b>Try another word, or explore:</div><div class="sr-chips" style="justify-content:center">${POP.slice(0,4).map(([t,i])=>`<button type="button" class="sr-chip" data-q="${esc(t)}"><i class="fa-solid ${i}"></i>${esc(t)}</button>`).join('')}</div>`;
  else panel.innerHTML=(fixed?`<div class="sr-label"><span>Showing results for “${esc(fixed)}”</span></div>`:`<div class="sr-label"><span>${items.length} result${items.length>1?'s':''}</span></div>`)
   +top.map((e,i)=>`<a class="search-result" role="option" href="${esc(e.url)}" data-i="${i}"><span class="sr-ic" data-t="${esc(e.type)}"><i class="fa-solid ${ICON[e.type]||'fa-file-lines'}"></i></span><span class="sr-tx"><strong>${mark(e.title,toks)}</strong><small>${mark(e.sub?e.sub+' · '+snippet(e,toks):snippet(e,toks),toks)}</small></span><span class="sr-type">${esc(e.type==='Section'?'Page':e.type)}</span></a>`).join('')
   +`<div class="sr-foot"><span>Press <b>Enter</b> for all results</span><a href="${resultsUrl(q)}">See all ${items.length} →</a></div>`;
  panel.hidden=false;input.setAttribute('aria-expanded','true')}
 input.setAttribute('role','combobox');input.setAttribute('aria-expanded','false');input.setAttribute('aria-controls','siteSearchResults');input.setAttribute('aria-autocomplete','list');
 let t;input.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(render,90);refresh()});
 input.addEventListener('focus',()=>{refresh();render()});
 input.addEventListener('keydown',e=>{const r=rows();
  if(e.key==='Escape'){close();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(panel.hidden)render();if(!r.length)return;e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+r.length)%r.length;r.forEach((x,i)=>x.classList.toggle('is-active',i===active));r[active].scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'&&active>=0){e.preventDefault();store.add(input.value);location.href=r[active].href}});
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(q.length<2){input.focus();return}store.add(q);location.href=resultsUrl(q)});
 panel.addEventListener('mousedown',e=>e.preventDefault());
 panel.addEventListener('click',e=>{
  const rm=e.target.closest('[data-rm]');if(rm){e.preventDefault();store.remove(rm.dataset.rm);idle();return}
  if(e.target.closest('[data-clear]')){store.clear();idle();return}
  const ch=e.target.closest('[data-q]');if(ch){input.value=ch.dataset.q;input.focus();render();return}
  if(e.target.closest('a.search-result'))store.add(input.value)});
 document.addEventListener('click',e=>{if(!form.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();const m=$('#menuToggle');if(m&&m.offsetParent&&!$('#navLinks').classList.contains('open'))m.click();input.focus()}});
}

/* when served from a web server, refresh packages, destinations and stories from the live pages so edits show up in search */
let refreshed=false;
async function refresh(){
 if(refreshed||!/^https?:$/.test(location.protocol))return;refreshed=true;
 const grab=async(page,v)=>{try{const r=await fetch(page);if(!r.ok)return null;const m=(await r.text()).match(new RegExp('var '+v+'=(\\[[\\s\\S]*?\\])\\s*;[ \\t]*\\r?\\n'));return m?new Function('return '+m[1])():null}catch{return null}};
 const[pk,ds,jr]=await Promise.all([grab('packages.html','PKG'),grab('destinations.html','R'),grab('journal.html','A')]);
 const s=a=>String(a||'').replace(/\|/g,', '),q=encodeURIComponent;let out=IDX.slice();
 if(pk&&pk.length)out=out.filter(e=>e.type!=='Package').concat(pk.map(p=>({type:'Package',title:p.n,sub:[p.loc,p.d].filter(Boolean).join(' · '),text:p.txt,tags:[p.m,p.loc,s(p.inc)].join(' '),url:'packages.html?find='+q(p.n)})));
 if(ds&&ds.length)out=out.filter(e=>e.type!=='Destination').concat(ds.map(r=>({type:'Destination',title:r[0],sub:[r[3],r[4]].filter(Boolean).join(' · '),text:[r[11],r[12]].join(' '),tags:[r[1],r[2],r[3],r[5],s(r[13])].join(' '),url:'destinations.html?find='+q(r[0])})));
 if(jr&&jr.length)out=out.filter(e=>e.type!=='Journal').concat(jr.map(a=>({type:'Journal',title:a[0],sub:a[1],text:[a[6],a[8]].join(' '),tags:[a[1],a[11]].join(' '),url:'journal.html?find='+q(a[0])})));
 IDX=out;prep();vocab=null}

const root=$('#spRoot');
if(root){
 const inp=$('#spInput'),meta=$('#spMeta'),grid=$('#spGrid'),filt=$('#spFilters');let type='All';
 const T=e=>e.type==='Section'?'Page':e.type;
 const draw=()=>{
  const q=inp.value.trim(),{items,fixed,toks}=q.length<2?{items:[],fixed:null,toks:[]}:search(q),types=['All',...new Set(items.map(T))],shown=items.filter(e=>type==='All'||T(e)===type);
  filt.innerHTML=q.length<2?'':types.map(t=>`<button type="button" class="${t===type?'on':''}" data-t="${esc(t)}">${esc(t)}<b>${t==='All'?items.length:items.filter(e=>T(e)===t).length}</b></button>`).join('');
  meta.innerHTML=q.length<2?'Type at least two letters to search packages, destinations, stories and services.':items.length?`${shown.length} result${shown.length>1?'s':''} for <b>“${esc(q)}”</b>${fixed?` (showing results for “${esc(fixed)}”)`:''}`:'';
  grid.innerHTML=q.length>=2&&!items.length?`<div class="search-empty" style="grid-column:1/-1"><b>No matches for “${esc(q)}”</b>Check the spelling, try a broader word, or start with one of these:<div class="sr-chips" style="justify-content:center;margin-top:14px">${POP.map(([t,i])=>`<button type="button" class="sr-chip" data-q="${esc(t)}"><i class="fa-solid ${i}"></i>${esc(t)}</button>`).join('')}</div></div>`
   :shown.map(e=>`<a class="sp-card" href="${esc(e.url)}"><span class="sr-type">${esc(T(e))}</span><h3>${mark(e.title,toks)}</h3>${e.sub?`<small>${mark(e.sub,toks)}</small>`:''}<p>${mark(snippet(e,toks),toks)}</p><span class="go">Open <i class="fa-solid fa-arrow-right"></i></span></a>`).join('');
  document.title=(q.length>=2?q+' – ':'')+'Search | JUWAM International Tours & Travel'};
 const sync=()=>{const q=inp.value.trim();history.replaceState(null,'',q?'?q='+encodeURIComponent(q):location.pathname)};
 $('#spForm').addEventListener('submit',e=>{e.preventDefault();type='All';store.add(inp.value);sync();draw()});
 inp.addEventListener('input',()=>{type='All';sync();draw();refresh()});
 filt.addEventListener('click',e=>{const b=e.target.closest('button');if(b){type=b.dataset.t;draw()}});
 grid.addEventListener('click',e=>{const c=e.target.closest('[data-q]');if(c){inp.value=c.dataset.q;type='All';sync();draw();store.add(c.dataset.q)}});
 inp.value=new URLSearchParams(location.search).get('q')||'';if(inp.value)store.add(inp.value);draw();refresh().then(draw);inp.focus({preventScroll:true});
}
})();
