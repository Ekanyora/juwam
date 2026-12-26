/* JUWAM enhancements: menu behaviour, back-to-top, cookie notice, "jump to result" highlighting. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const dd=$('.nav-dropdown'),tg=$('.nav-dropdown-toggle');
if(dd&&tg){
 tg.setAttribute('aria-haspopup','true');tg.setAttribute('aria-expanded','false');
 const sync=()=>tg.setAttribute('aria-expanded',dd.classList.contains('open')||dd.matches(':hover')?'true':'false');
 new MutationObserver(sync).observe(dd,{attributes:true,attributeFilter:['class']});dd.addEventListener('mouseenter',sync);dd.addEventListener('mouseleave',sync);
 document.addEventListener('click',e=>{if(!dd.contains(e.target)){dd.classList.remove('open');sync()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dd.classList.contains('open')){dd.classList.remove('open');sync();tg.focus()}});
 dd.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;const l=$$('.dropdown-menu a',dd),i=l.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();dd.classList.add('open');(l[i+1]||l[0]).focus()}else if(i>=0){e.preventDefault();(l[i-1]||tg).focus()}});
}
const top=document.createElement('button');top.className='to-top';top.type='button';top.setAttribute('aria-label','Back to top');top.innerHTML='<i class="fa-solid fa-arrow-up"></i>';document.body.append(top);
top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
const onScroll=()=>top.classList.toggle('show',window.scrollY>700);addEventListener('scroll',onScroll,{passive:true});onScroll();

const KEY='juwamConsent';let saved=null;try{saved=localStorage.getItem(KEY)}catch{}
function banner(){
 if($('.ck'))return;const b=document.createElement('div');b.className='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie notice');
 b.innerHTML='<span class="ck-ic"><i class="fa-solid fa-cookie-bite"></i></span><div class="ck-tx"><b>Your privacy, your choice</b>We use essential cookies to make this site work, and optional ones to understand how it is used and improve your experience. Read our <a href="cookies.html">Cookie Policy</a> and <a href="privacy.html">Privacy Notice</a>.</div><div class="ck-act"><button type="button" data-c="essential">Essential only</button><button type="button" class="yes" data-c="all">Accept all</button></div>';
 b.addEventListener('click',e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(!c)return;try{localStorage.setItem(KEY,c)}catch{}b.classList.remove('show');setTimeout(()=>b.remove(),700)});
 document.body.append(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('show')))}
if(!saved)setTimeout(banner,document.documentElement.classList.contains('is-loading')?6200:1500);
document.addEventListener('click',e=>{if(e.target.closest('[data-cookie-settings]')){e.preventDefault();banner()}});

/* arriving from a search result: clear filters, scroll to the item and highlight it */
const find=new URLSearchParams(location.search).get('find');
if(find){
 const norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim(),want=norm(find);let n=0;
 const visible=el=>el&&el.offsetParent!==null&&!el.closest('[hidden]');
 const locate=()=>$$('h3,h4,.pk-body h3,[class*=title]').find(h=>{const t=norm(h.textContent);return t===want||t.startsWith(want)});
 const unfilter=el=>{const card=el?.closest('[data-cat]');if(card?.dataset.cat)$(`.dest-tab[data-tab="${card.dataset.cat}"]`)?.click();
  $('#dxVibes .dx-vibe[data-v="all"]')?.click();$('#regionChips .region-chip')?.click();$('#pkMoods .pk-mood[data-m="all"]')?.click();$('#jrChips button')?.click()};
 const tick=()=>{const h=locate(),card=h&&(h.closest('.pk-card,.image-card,article,[class*=card]')||h);
  if(h&&visible(card)){card.scrollIntoView({block:'center',behavior:'smooth'});card.classList.add('search-flash');setTimeout(()=>card.classList.remove('search-flash'),4000);return}
  if(h)unfilter(h);if(++n<14)setTimeout(tick,350)};
 addEventListener('load',()=>setTimeout(tick,450));
}
})();
