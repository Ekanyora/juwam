/* JUWAM festive themes. Checks today's date in Nairobi time and, on the special days below, adds a garland under the
   navbar, falling decorations, a small greeting and (on some days) a festive hat on the logo.
   Nothing on the page is moved or rewritten, and on every other day this script does nothing.
   Preview any theme: add ?festive=christmas (newyear, easter, goodfriday, labour, madaraka, mazingira, mashujaa, jamhuri)
   to a page address. Use ?festive=off to switch it off. */
(()=>{
if(window.juwamFestive)return;window.juwamFestive=true;
const Q=new URLSearchParams(location.search).get('festive');
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- today's date in Nairobi ---------- */
const nairobi=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Nairobi',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(new Date()).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));return p};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return Date.UTC(y,mo-1,da)}
function which(n){
 if(Q==='off')return null;if(Q&&THEMES[Q])return Q;
 const{year:y,month:m,day:d}=n,t=Date.UTC(y,m-1,d),E=easter(y),D=864e5;
 if(m===12&&d>=24&&d<=28)return'christmas';
 if((m===12&&d===31)||(m===1&&d===1))return'newyear';
 if(t===E-2*D||t===E-D)return'goodfriday';          // Good Friday and Holy Saturday
 if(t===E||t===E+D)return'easter';                   // Easter Sunday and Easter Monday
 if(m===5&&d===1)return'labour';
 if(m===6&&d===1)return'madaraka';
 if(m===10&&d===10)return'mazingira';
 if(m===10&&d===20)return'mashujaa';
 if(m===12&&d===12)return'jamhuri';
 return null}

/* ---------- artwork ---------- */
const FLAG=['#111111','#c1121f','#0a7a3b','#ffffff'];
const uri=(w,h,inner)=>'url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`)+'")';
const wire=(w,sw,col='#4a3a55')=>{let s='';for(let x=0;x<w;x+=sw)s+=`M${x},4 Q${x+sw/2},${sw*.62} ${x+sw},4 `;return`<path d="${s}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/>`};
const sagY=sw=>4+sw*.62*.5;                                   // height of the wire at the middle of a swag
const bulb=(x,y,c)=>`<g transform="translate(${x},${y})"><rect x="-2.4" y="-5" width="4.8" height="5" rx="1" fill="#5b5060"/><ellipse cx="0" cy="4.5" rx="4.6" ry="6.2" fill="${c}"/><ellipse cx="-1.6" cy="2.6" rx="1.3" ry="2" fill="#fff" opacity=".6"/></g>`;
const star=(x,y,c,r=7)=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p.push((x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1))}return`<line x1="${x}" y1="${y-r-6}" x2="${x}" y2="${y-r+1}" stroke="#7a6a85" stroke-width="1"/><polygon points="${p.join(' ')}" fill="${c}"/>`};
const egg=(x,y,c,c2)=>`<line x1="${x}" y1="${y-14}" x2="${x}" y2="${y-6}" stroke="#a58bb8" stroke-width="1"/><ellipse cx="${x}" cy="${y+3}" rx="6.5" ry="8.5" fill="${c}"/><path d="M${x-6.3},${y+2} l3,-3 3,3 3,-3 3,3 3,-3" fill="none" stroke="${c2}" stroke-width="1.8" stroke-linejoin="round"/>`;
const flag=(x,c)=>`<path d="M${x-9},${sagY(40)-3} h18 l-9,20 z" fill="${c}" ${c==='#ffffff'?'stroke="#cfc6d6" stroke-width=".8"':''}/>`;
const leaf=(x,y,c,rot)=>`<g transform="translate(${x},${y}) rotate(${rot})"><line x1="0" y1="-8" x2="0" y2="0" stroke="#3b6b3a" stroke-width="1"/><path d="M0,0 C-8,5 -7,15 0,21 C7,15 8,5 0,0 Z" fill="${c}"/><path d="M0,3 V18" stroke="#ffffff" stroke-opacity=".35" stroke-width=".9"/></g>`;

const THEMES={
 christmas:{emoji:'🎄',bar:'linear-gradient(90deg,#b3202a,#0f6b3a)',ink:'#fff',accent:'#f6c453',particles:'snow',hat:'santa',
  layers:()=>{const cs=['#e63946','#f6c453','#2a9d8f','#4aa3ff','#ff8fab','#7bd88f'],w=224,sw=56,mk=o=>wire(w,sw)+[0,1,2,3].map(i=>bulb(i*sw+(o?42:14),sagY(sw)+4,cs[(i*2+o)%cs.length])).join('');return[uri(w,40,mk(0)),uri(w,40,mk(1))]},tile:224,h:40,twinkle:true},
 newyear:{emoji:'🎆',bar:'linear-gradient(90deg,#1b1340,#5b2f91)',ink:'#fff',accent:'#ffd166',particles:'fireworks',hat:'party',
  layers:()=>{const cs=['#ffd166','#fff3b0','#e0c3fc','#ffd166'],w=224,sw=56,mk=o=>wire(w,sw,'#8c7aa8')+[0,1,2,3].map(i=>star(i*sw+(o?42:14),sagY(sw)+10,cs[(i+o)%cs.length],7.5)).join('');return[uri(w,40,mk(0)),uri(w,40,mk(1))]},tile:224,h:40,twinkle:true},
 easter:{emoji:'🐣',bar:'linear-gradient(90deg,#f7b6d6,#9ad1ff)',ink:'#3b2250',accent:'#7B4EA0',particles:'eggs',hat:'bunny',
  layers:()=>{const cs=[['#ffd6e8','#ff8fb8'],['#cdeccd','#6cc788'],['#cfe6ff','#5aa9e6'],['#fff2b3','#f2c14e']],w=224,sw=56,mk=o=>wire(w,sw,'#b79ccc')+[0,1,2,3].map(i=>{const c=cs[(i+o*2)%4];return egg(i*sw+(o?42:14),sagY(sw)+10,c[0],c[1])}).join('');return[uri(w,42,mk(0)),uri(w,42,mk(1))]},tile:224,h:42,twinkle:true,sway:true},
 goodfriday:{emoji:'✝️',bar:'linear-gradient(90deg,#2b1b3a,#5a3a78)',ink:'#f6e7b4',accent:'#f2c14e',particles:'dust',
  layers:()=>{const w=80;let s='';for(let x=0;x<w*3;x+=w)s+=`<path d="M${x},0 Q${x+w/2},38 ${x+w},0 Z" fill="#4b2c63"/><path d="M${x},0 Q${x+w/2},38 ${x+w},0" fill="none" stroke="#f2c14e" stroke-width="1.6"/><path d="M${x+w/2-4},13 h8 M${x+w/2},7 v13" stroke="#f2c14e" stroke-width="2" stroke-linecap="round"/>`;return[uri(w*3,40,s)]},tile:240,h:40},
 labour:{emoji:'🛠️',bar:'linear-gradient(90deg,#b3202a,#e0a21b)',ink:'#fff',accent:'#ffd166',particles:'confetti',colors:['#c1121f','#e0a21b','#111111','#ffffff'],
  layers:()=>{const cs=['#c1121f','#e0a21b','#111111','#e0a21b'],w=160,mk=cs.map((c,i)=>flag(i*40+20,c)).join('');return[uri(w,34,wire(w,40,'#6a5a70')+mk)]},tile:160,h:34,sway:true},
 madaraka:{emoji:'🇰🇪',bar:'linear-gradient(90deg,#111,#c1121f 50%,#0a7a3b)',ink:'#fff',accent:'#ffd166',particles:'confetti',colors:FLAG,
  layers:()=>{const w=160,mk=FLAG.map((c,i)=>flag(i*40+20,c)).join('');return[uri(w,34,wire(w,40,'#6a5a70')+mk)]},tile:160,h:34,sway:true},
 mazingira:{emoji:'🌿',bar:'linear-gradient(90deg,#1f7a3d,#7cc576)',ink:'#fff',accent:'#e9ffd9',particles:'leaves',
  layers:()=>{const g=['#2f8f4e','#5cb85c','#8bd17c','#3f9f5a'],w=200;let s=`<path d="M0,5 Q${w/2},16 ${w},5" fill="none" stroke="#3b6b3a" stroke-width="1.6"/>`;for(let i=0;i<8;i++){const x=12+i*25,t=x/w,y=5+22*t*(1-t)*2*.5*1.0+ (6*Math.sin(Math.PI*t)),r=(i%2?-18:16);s+=leaf(x,y+2,g[i%4],r)}return[uri(w,36,s)]},tile:200,h:36,sway:true},
 mashujaa:{emoji:'🌟',bar:'linear-gradient(90deg,#111,#c1121f 50%,#0a7a3b)',ink:'#fff',accent:'#ffd166',particles:'stars',colors:FLAG,
  layers:()=>{const w=160,mk=FLAG.map((c,i)=>flag(i*40+20,c)).join('');return[uri(w,34,wire(w,40,'#6a5a70')+mk)]},tile:160,h:34,sway:true},
 jamhuri:{emoji:'🎉',bar:'linear-gradient(90deg,#111,#c1121f 50%,#0a7a3b)',ink:'#fff',accent:'#ffd166',particles:'fireworks',colors:FLAG,
  layers:()=>{const w=160,mk=FLAG.map((c,i)=>flag(i*40+20,c)).join('');return[uri(w,34,wire(w,40,'#6a5a70')+mk)]},tile:160,h:34,sway:true}
};
const HATS={
 santa:'<svg viewBox="0 0 64 52" width="46" height="38"><path d="M6 42 C10 14 30 4 52 10 C46 14 44 22 46 30 L58 40 Z" fill="#d62839"/><path d="M4 40 q28 8 56 0 v9 q-28 8 -56 0z" fill="#fff"/><circle cx="53" cy="11" r="6.5" fill="#fff"/></svg>',
 party:'<svg viewBox="0 0 64 56" width="40" height="38"><path d="M10 52 L30 6 L50 52 Z" fill="#7B4EA0"/><path d="M17 38 l26 0 M22 26 l16 0" stroke="#ffd166" stroke-width="4"/><circle cx="30" cy="6" r="5" fill="#ffd166"/></svg>',
 bunny:'<svg viewBox="0 0 64 56" width="42" height="38"><ellipse cx="22" cy="22" rx="7" ry="20" fill="#fff" stroke="#e8d6ef"/><ellipse cx="22" cy="24" rx="3.2" ry="14" fill="#ffb3cf"/><ellipse cx="42" cy="22" rx="7" ry="20" transform="rotate(14 42 22)" fill="#fff" stroke="#e8d6ef"/><ellipse cx="42" cy="24" rx="3.2" ry="14" transform="rotate(14 42 24)" fill="#ffb3cf"/></svg>'
};

/* ---------- words ---------- */
function words(id,n){
 const y=n.year,d=n.day;
 switch(id){
  case'christmas':return{t:d===24?'Merry Christmas Eve!':d===25?'Merry Christmas!':d===26?'Happy Boxing Day!':'Season’s greetings!',s:'Heri ya Krismasi! Wishing you joy, peace and beautiful journeys.'};
  case'newyear':return n.month===12?{t:'Happy New Year is almost here',s:'live'}:{t:'Happy New Year '+y+'!',s:'Heri ya Mwaka Mpya! May this year take you to places you love.'};
  case'easter':return{t:Date.UTC(y,n.month-1,d)===easter(y)?'Happy Easter!':'Happy Easter Monday!',s:'Heri ya Pasaka! Wishing you hope, joy and new beginnings.'};
  case'goodfriday':return{t:Date.UTC(y,n.month-1,d)===easter(y)-2*864e5?'Good Friday':'Holy Saturday',s:Date.UTC(y,n.month-1,d)===easter(y)-2*864e5?'Ijumaa Kuu. Wishing you a peaceful and reflective day.':'Wishing you a calm and peaceful Easter weekend.'};
  case'labour':return{t:'Happy Labour Day!',s:'Heri ya Siku ya Wafanyakazi. Honouring every hand that builds Kenya.'};
  case'madaraka':return{t:'Happy Madaraka Day!',s:'Heri ya Siku ya Madaraka. Celebrating '+(y-1963)+' years of self-rule in Kenya.'};
  case'mazingira':return{t:'Happy Mazingira Day!',s:'Siku ya Mazingira. Let us care for the land and wildlife we love.'};
  case'mashujaa':return{t:'Happy Mashujaa Day!',s:'Heri ya Siku ya Mashujaa. We honour the heroes who shaped Kenya.'};
  case'jamhuri':return{t:'Happy Jamhuri Day!',s:'Heri ya Siku ya Jamhuri. Celebrating '+(y-1964)+' years of the Republic of Kenya.'};}
 return{t:'',s:''}}

/* ---------- styles (added only on festive days) ---------- */
const CSS=`
.fz-garland{position:absolute;left:0;right:0;top:100%;height:var(--fz-h,40px);pointer-events:none;z-index:-1;overflow:hidden}
.fz-garland>i{position:absolute;inset:0;background-repeat:repeat-x;background-position:0 0;background-size:var(--fz-t) var(--fz-h);filter:drop-shadow(0 3px 3px rgba(0,0,0,.18))}
.fz-twinkle>i:nth-child(1){animation:fzA 1.6s ease-in-out infinite}.fz-twinkle>i:nth-child(2){animation:fzB 1.6s ease-in-out infinite}
@keyframes fzA{0%,100%{opacity:1}50%{opacity:.28}}@keyframes fzB{0%,100%{opacity:.28}50%{opacity:1}}
.fz-sway>i{transform-origin:50% 0;animation:fzS 4.5s ease-in-out infinite}@keyframes fzS{0%,100%{transform:skewX(0)}50%{transform:skewX(1.4deg)}}
.fz-on .navbar{border-bottom-color:var(--fz-ac,#e8ddec)!important}
.fz-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:900}
.fz-hat{position:absolute;left:-10px;top:-8px;z-index:3;pointer-events:none;transform:rotate(-16deg);filter:drop-shadow(0 2px 2px rgba(0,0,0,.25));animation:fzH 3.4s ease-in-out infinite}
@keyframes fzH{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(-11deg) translateY(-1px)}}
.fz-pill{position:fixed;left:50%;width:max-content;top:var(--fz-top,96px);transform:translate(-50%,-30px);opacity:0;z-index:950;display:flex;align-items:center;gap:12px;max-width:min(560px,calc(100vw - 20px));padding:10px 14px 10px 12px;border-radius:999px;background:var(--fz-bar);color:var(--fz-ink);box-shadow:0 18px 40px -14px rgba(20,10,30,.55),0 0 0 1px rgba(255,255,255,.18) inset;transition:transform .6s cubic-bezier(.2,.9,.3,1.15),opacity .5s;font-family:var(--font-body,Inter,system-ui,sans-serif)}
.fz-pill.show{transform:translate(-50%,0);opacity:1}
.fz-em{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.2);font-size:21px;animation:fzP 2.4s ease-in-out infinite}
@keyframes fzP{0%,100%{transform:scale(1)}50%{transform:scale(1.12) rotate(-6deg)}}
.fz-tx{min-width:0;line-height:1.25}.fz-tx b{display:block;font:600 15px var(--font-display,Georgia,serif);letter-spacing:.2px}.fz-tx span{display:block;font-size:12px;opacity:.92;margin-top:2px}
.fz-tx span em{font-style:normal;font-weight:700;color:var(--fz-ac);font-variant-numeric:tabular-nums;letter-spacing:.5px}
.fz-x{flex:none;border:0;background:rgba(255,255,255,.2);color:inherit;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:15px;line-height:1;display:grid;place-items:center}.fz-x:hover{background:rgba(255,255,255,.36)}
@media(max-width:700px){.fz-pill{padding:8px 10px;gap:9px;border-radius:20px}.fz-tx b{font-size:13.5px}.fz-tx span{font-size:11.5px}.fz-em{width:32px;height:32px;font-size:18px}.fz-hat{transform:rotate(-16deg) scale(.8);left:-8px;top:-12px}}
@media(prefers-reduced-motion:reduce){.fz-twinkle>i,.fz-sway>i,.fz-hat,.fz-em{animation:none!important}.fz-canvas{display:none}}
`;

/* ---------- falling decorations ---------- */
function engine(kind,colors){
 const cv=document.createElement('canvas');cv.className='fz-canvas';cv.setAttribute('aria-hidden','true');document.body.append(cv);const ctx=cv.getContext('2d');
 let W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),P=[],S=[],raf=0,last=0,burstAt=0;const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
 const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener('resize',()=>{size();seed()});
 const N=()=>Math.max(14,Math.min(Math.round(W/(innerWidth<700?20:15)),90));
 const mk=(top)=>{const x=R(0,W),y=top?R(-H*.1,-10):R(0,H),o={x,y,ph:R(0,6.28),sp:R(.6,1.4)};
  if(kind==='snow'){o.r=R(1.2,4.2);o.vy=R(.35,1.2)*o.r*.55+.25;o.vx=R(-.15,.15)}
  else if(kind==='leaves'){o.s=R(7,13);o.vy=R(.45,1.1);o.vx=R(-.3,.3);o.rot=R(0,6.28);o.vr=R(-.03,.03);o.c=pick(['#2f8f4e','#5cb85c','#8bd17c','#c8a43a','#3f9f5a'])}
  else if(kind==='eggs'){o.s=R(8,14);o.vy=R(.35,.9);o.vx=R(-.2,.2);o.rot=R(-.5,.5);o.vr=R(-.01,.01);o.c=pick([['#ffd6e8','#ff8fb8'],['#cdeccd','#6cc788'],['#cfe6ff','#5aa9e6'],['#fff2b3','#f2c14e'],['#e6d6ff','#a073c7']]);o.petal=Math.random()<.4}
  else if(kind==='stars'){o.s=R(5,10);o.vy=R(.35,.9);o.vx=R(-.2,.2);o.rot=R(0,6.28);o.vr=R(-.02,.02);o.c=pick(['#ffd166','#fff3b0','#ffffff','#f2c14e']);o.conf=Math.random()<.5;if(o.conf){o.c=pick(colors);o.w=R(6,10);o.h=R(3,6);o.vy=R(.9,2)}}
  else if(kind==='dust'){o.r=R(.8,2.4);o.vy=-R(.12,.4);o.vx=R(-.08,.08);o.a=R(.15,.5)}
  else{o.w=R(6,11);o.h=R(3,6);o.vy=R(.9,2.1);o.vx=R(-.4,.4);o.rot=R(0,6.28);o.vr=R(-.1,.1);o.c=pick(colors)}
  return o};
 const seed=()=>{P=[];S=[];const n=kind==='fireworks'?Math.round(N()*.5):N();for(let i=0;i<n;i++)P.push(mk(false))};seed();
 const burst=()=>{const cx=R(W*.12,W*.88),cy=R(H*.1,H*.46),n=Math.round(R(46,78)),c=pick([['#ffd166','#fff3b0'],['#ff6b6b','#ffd6d6'],['#7bd88f','#d6ffe0'],['#8ecbff','#e0f2ff'],['#e0c3fc','#fff'],...(colors?[colors.slice(0,3)]:[])]),sp=R(1.6,3.8);
  for(let i=0;i<n;i++){const a=i/n*6.28+R(-.05,.05),v=sp*R(.55,1);S.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:R(58,92),age:0,c:pick(c)})}
  S.push({x:cx,y:cy,vx:0,vy:0,life:10,age:0,c:'#fff',flash:true})};
 const draw=(t)=>{raf=requestAnimationFrame(draw);if(document.hidden){last=t;return}const dt=Math.min(2.2,(t-last)/16.7||1);last=t;
  if(kind==='fireworks'){ctx.globalCompositeOperation='destination-out';ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';if(t>burstAt){burst();burstAt=t+R(900,1900)}}
  else ctx.clearRect(0,0,W,H);
  for(const o of P){o.ph+=.02*o.sp*dt;
   if(kind==='dust'){o.y+=o.vy*dt;o.x+=(o.vx+Math.sin(o.ph)*.15)*dt;if(o.y<-6){o.y=H+6;o.x=R(0,W)}ctx.globalAlpha=o.a*(.6+.4*Math.sin(o.ph*2));ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.28);ctx.fill();continue}
   o.y+=o.vy*dt;o.x+=(o.vx+Math.sin(o.ph)*(kind==='snow'?.35:.5))*dt;if(o.vr)o.rot+=o.vr*dt;
   if(o.y>H+20){Object.assign(o,mk(true));o.y=R(-30,-8)}if(o.x<-20)o.x=W+20;if(o.x>W+20)o.x=-20;
   ctx.save();ctx.translate(o.x,o.y);
   if(kind==='snow'){ctx.globalAlpha=.55+o.r/10;ctx.fillStyle='#fff';ctx.shadowColor='rgba(120,160,220,.5)';ctx.shadowBlur=4;ctx.beginPath();ctx.arc(0,0,o.r,0,6.28);ctx.fill()}
   else if(kind==='leaves'){ctx.rotate(o.rot+Math.sin(o.ph)*.5);ctx.globalAlpha=.9;ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(0,-o.s);ctx.bezierCurveTo(o.s*.9,-o.s*.4,o.s*.7,o.s*.7,0,o.s);ctx.bezierCurveTo(-o.s*.7,o.s*.7,-o.s*.9,-o.s*.4,0,-o.s);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-o.s);ctx.lineTo(0,o.s);ctx.stroke()}
   else if(kind==='eggs'){ctx.rotate(o.rot+Math.sin(o.ph)*.35);ctx.globalAlpha=.95;if(o.petal){ctx.fillStyle='#ffc2dd';ctx.beginPath();ctx.ellipse(0,0,o.s*.55,o.s*.28,0,0,6.28);ctx.fill()}else{ctx.fillStyle=o.c[0];ctx.beginPath();ctx.ellipse(0,0,o.s*.62,o.s*.82,0,0,6.28);ctx.fill();ctx.strokeStyle=o.c[1];ctx.lineWidth=2;ctx.beginPath();const w=o.s*.55;ctx.moveTo(-w,-1);for(let k=0;k<4;k++)ctx.lineTo(-w+(k+.5)*w/2,k%2?-4:2);ctx.stroke()}}
   else if(kind==='stars'&&!o.conf){ctx.rotate(o.rot);ctx.globalAlpha=.55+.45*Math.sin(o.ph*2.2);ctx.fillStyle=o.c;ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?o.s*.45:o.s;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();ctx.fill()}
   else{ctx.rotate(o.rot||0);ctx.globalAlpha=.92;ctx.scale(1,Math.max(.15,Math.abs(Math.sin(o.ph*2))));ctx.fillStyle=o.c;if(o.c==='#ffffff'){ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.8}ctx.fillRect(-o.w/2,-o.h/2,o.w,o.h);if(o.c==='#ffffff')ctx.strokeRect(-o.w/2,-o.h/2,o.w,o.h)}
   ctx.restore()}
  if(kind==='fireworks'){for(let i=S.length-1;i>=0;i--){const s=S[i];s.age+=dt;if(s.age>s.life){S.splice(i,1);continue}s.vy+=.035*dt;s.vx*=.988;s.vy*=.988;s.x+=s.vx*dt;s.y+=s.vy*dt;ctx.globalAlpha=Math.max(0,1-s.age/s.life);ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(s.x,s.y,s.flash?14:2,0,6.28);ctx.fill()}}
  ctx.globalAlpha=1};
 raf=requestAnimationFrame(draw);
 return()=>{cancelAnimationFrame(raf);cv.remove()}}

/* ---------- apply / remove ---------- */
let state=null,timer=0;
function remove(){if(!state)return;state.stop?.();clearInterval(state.tick);state.nodes.forEach(n=>n.remove());document.documentElement.classList.remove('fz-on');document.documentElement.style.removeProperty('--fz-ac');state=null}
function apply(id,n){
 const th=THEMES[id],nodes=[],nav=document.querySelector('.navbar');if(!th||!nav)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);nodes.push(st);
 document.documentElement.classList.add('fz-on');document.documentElement.style.setProperty('--fz-ac',th.accent);
 /* garland under the navbar */
 const g=document.createElement('div');g.className='fz-garland'+(th.twinkle?' fz-twinkle':'')+(th.sway?' fz-sway':'');g.setAttribute('aria-hidden','true');g.style.setProperty('--fz-h',th.h+'px');g.style.setProperty('--fz-t',th.tile+'px');
 th.layers().forEach(bg=>{const i=document.createElement('i');i.style.backgroundImage=bg;g.append(i)});nav.append(g);nodes.push(g);
 /* hat on the logo */
 const brand=nav.querySelector('.brand');if(th.hat&&brand){if(getComputedStyle(brand).position==='static'){brand.style.position='relative';nodes.push({remove(){brand.style.position=''}})}const h=document.createElement('span');h.className='fz-hat';h.setAttribute('aria-hidden','true');h.innerHTML=HATS[th.hat];brand.append(h);nodes.push(h)}
 /* falling decorations */
 let stop=null;if(!REDUCED&&th.particles)stop=engine(th.particles,th.colors||['#ffd166','#fff','#e0c3fc']);
 /* greeting */
 const key='fz-'+id+'-'+n.year+'-'+n.month+'-'+n.day,w=words(id,n);let tick=0;
 const seen=()=>{try{return sessionStorage.getItem(key)}catch{return null}};
 if(!seen()){
  const pill=document.createElement('div');pill.className='fz-pill';pill.setAttribute('role','status');pill.style.setProperty('--fz-bar',th.bar);pill.style.setProperty('--fz-ink',th.ink);pill.style.setProperty('--fz-ac',th.accent);
  const live=w.s==='live';pill.innerHTML=`<span class="fz-em" aria-hidden="true">${th.emoji}</span><span class="fz-tx"><b>${w.t}</b><span>${live?'':w.s}</span></span><button class="fz-x" type="button" aria-label="Close greeting">&times;</button>`;
  document.body.append(pill);nodes.push(pill);
  const place=()=>pill.style.setProperty('--fz-top',(nav.getBoundingClientRect().bottom+th.h+8)+'px');place();addEventListener('resize',place);
  const close=()=>{pill.classList.remove('show');try{sessionStorage.setItem(key,'1')}catch{}setTimeout(()=>pill.remove(),700);clearTimeout(auto)};pill.querySelector('.fz-x').onclick=close;
  let auto=0;setTimeout(()=>pill.classList.add('show'),900);
  if(live){const sub=pill.querySelector('.fz-tx span'),tk=()=>{const c=nairobi(),left=86400-(c.hour*3600+c.minute*60+c.second),p=v=>String(v).padStart(2,'0');
    if(left>86390||c.day===1){sub.innerHTML='Heri ya Mwaka Mpya! Happy '+(c.year)+'.';return}sub.innerHTML='Midnight in <em>'+p(Math.floor(left/3600))+':'+p(Math.floor(left/60)%60)+':'+p(left%60)+'</em> (Nairobi time)'};tk();tick=setInterval(tk,1000)}
  else auto=setTimeout(close,13000)}
 state={id,nodes,stop,tick};
}
function run(){const n=nairobi(),id=which(n),key=id&&id+n.year+n.month+n.day;if(state&&state.key===key)return;remove();if(id){apply(id,n);if(state)state.key=key}}
const start=()=>{run();if(!Q)setInterval(run,30000)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
