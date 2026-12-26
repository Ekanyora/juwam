/* JUWAM phone fields: a country-code picker (flag + dial code, searchable) in front of every phone number box. */
(()=>{
if(window.juwamPhone)return;window.juwamPhone=true;
const C=[["ke","Kenya",254],["tz","Tanzania",255],["ug","Uganda",256],["rw","Rwanda",250],["bi","Burundi",257],["ss","South Sudan",211],["et","Ethiopia",251],["so","Somalia",252],["cd","DR Congo",243],["af","Afghanistan",93],["al","Albania",355],["dz","Algeria",213],["as","American Samoa",1],["ad","Andorra",376],["ao","Angola",244],["ai","Anguilla",1],["ag","Antigua and Barbuda",1],["ar","Argentina",54],["am","Armenia",374],["aw","Aruba",297],["au","Australia",61],["at","Austria",43],["az","Azerbaijan",994],["bs","Bahamas",1],["bh","Bahrain",973],["bd","Bangladesh",880],["bb","Barbados",1],["by","Belarus",375],["be","Belgium",32],["bz","Belize",501],["bj","Benin",229],["bm","Bermuda",1],["bt","Bhutan",975],["bo","Bolivia",591],["ba","Bosnia and Herzegovina",387],["bw","Botswana",267],["br","Brazil",55],["io","British Indian Ocean Territory",246],["bn","Brunei",673],["bg","Bulgaria",359],["bf","Burkina Faso",226],["cv","Cabo Verde",238],["kh","Cambodia",855],["cm","Cameroon",237],["ca","Canada",1],["bq","Caribbean Netherlands",599],["ky","Cayman Islands",1],["cf","Central African Republic",236],["td","Chad",235],["cl","Chile",56],["cn","China",86],["cx","Christmas Island",61],["cc","Cocos (Keeling) Islands",61],["co","Colombia",57],["km","Comoros",269],["cg","Congo",242],["ck","Cook Islands",682],["cr","Costa Rica",506],["hr","Croatia",385],["cu","Cuba",53],["cw","Curaçao",599],["cy","Cyprus",357],["cz","Czechia",420],["ci","Côte d’Ivoire",225],["dk","Denmark",45],["dj","Djibouti",253],["dm","Dominica",1],["do","Dominican Republic",1],["ec","Ecuador",593],["eg","Egypt",20],["sv","El Salvador",503],["gq","Equatorial Guinea",240],["er","Eritrea",291],["ee","Estonia",372],["sz","Eswatini",268],["fk","Falkland Islands",500],["fo","Faroe Islands",298],["fj","Fiji",679],["fi","Finland",358],["fr","France",33],["gf","French Guiana",594],["pf","French Polynesia",689],["ga","Gabon",241],["gm","Gambia",220],["ge","Georgia",995],["de","Germany",49],["gh","Ghana",233],["gi","Gibraltar",350],["gr","Greece",30],["gl","Greenland",299],["gd","Grenada",1],["gp","Guadeloupe",590],["gu","Guam",1],["gt","Guatemala",502],["gg","Guernsey",44],["gn","Guinea",224],["gw","Guinea-Bissau",245],["gy","Guyana",592],["ht","Haiti",509],["hn","Honduras",504],["hk","Hong Kong",852],["hu","Hungary",36],["is","Iceland",354],["in","India",91],["id","Indonesia",62],["ir","Iran",98],["iq","Iraq",964],["ie","Ireland",353],["im","Isle of Man",44],["il","Israel",972],["it","Italy",39],["jm","Jamaica",1],["jp","Japan",81],["je","Jersey",44],["jo","Jordan",962],["kz","Kazakhstan",7],["ki","Kiribati",686],["xk","Kosovo",383],["kw","Kuwait",965],["kg","Kyrgyzstan",996],["la","Laos",856],["lv","Latvia",371],["lb","Lebanon",961],["ls","Lesotho",266],["lr","Liberia",231],["ly","Libya",218],["li","Liechtenstein",423],["lt","Lithuania",370],["lu","Luxembourg",352],["mo","Macao",853],["mg","Madagascar",261],["mw","Malawi",265],["my","Malaysia",60],["mv","Maldives",960],["ml","Mali",223],["mt","Malta",356],["mh","Marshall Islands",692],["mq","Martinique",596],["mr","Mauritania",222],["mu","Mauritius",230],["yt","Mayotte",262],["mx","Mexico",52],["fm","Micronesia",691],["md","Moldova",373],["mc","Monaco",377],["mn","Mongolia",976],["me","Montenegro",382],["ms","Montserrat",1],["ma","Morocco",212],["mz","Mozambique",258],["mm","Myanmar",95],["na","Namibia",264],["nr","Nauru",674],["np","Nepal",977],["nl","Netherlands",31],["nc","New Caledonia",687],["nz","New Zealand",64],["ni","Nicaragua",505],["ne","Niger",227],["ng","Nigeria",234],["nu","Niue",683],["nf","Norfolk Island",672],["kp","North Korea",850],["mk","North Macedonia",389],["mp","Northern Mariana Islands",1],["no","Norway",47],["om","Oman",968],["pk","Pakistan",92],["pw","Palau",680],["ps","Palestine",970],["pa","Panama",507],["pg","Papua New Guinea",675],["py","Paraguay",595],["pe","Peru",51],["ph","Philippines",63],["pl","Poland",48],["pt","Portugal",351],["pr","Puerto Rico",1],["qa","Qatar",974],["ro","Romania",40],["ru","Russia",7],["re","Réunion",262],["bl","Saint Barthélemy",590],["sh","Saint Helena",290],["kn","Saint Kitts and Nevis",1],["lc","Saint Lucia",1],["mf","Saint Martin (French part)",590],["pm","Saint Pierre and Miquelon",508],["vc","Saint Vincent and the Grenadines",1],["ws","Samoa",685],["sm","San Marino",378],["st","Sao Tome and Principe",239],["sa","Saudi Arabia",966],["sn","Senegal",221],["rs","Serbia",381],["sc","Seychelles",248],["sl","Sierra Leone",232],["sg","Singapore",65],["sx","Sint Maarten (Dutch part)",1],["sk","Slovakia",421],["si","Slovenia",386],["sb","Solomon Islands",677],["za","South Africa",27],["kr","South Korea",82],["es","Spain",34],["lk","Sri Lanka",94],["sd","Sudan",249],["sr","Suriname",597],["sj","Svalbard and Jan Mayen",47],["se","Sweden",46],["ch","Switzerland",41],["sy","Syria",963],["tw","Taiwan",886],["tj","Tajikistan",992],["th","Thailand",66],["tl","Timor-Leste",670],["tg","Togo",228],["tk","Tokelau",690],["to","Tonga",676],["tt","Trinidad and Tobago",1],["tn","Tunisia",216],["tm","Turkmenistan",993],["tc","Turks and Caicos Islands",1],["tv","Tuvalu",688],["tr","Türkiye",90],["ua","Ukraine",380],["ae","United Arab Emirates",971],["gb","United Kingdom",44],["us","United States",1],["uy","Uruguay",598],["uz","Uzbekistan",998],["vu","Vanuatu",678],["va","Vatican City",39],["ve","Venezuela",58],["vn","Vietnam",84],["vg","Virgin Islands, British",1],["vi","Virgin Islands, U.S.",1],["wf","Wallis and Futuna",681],["eh","Western Sahara",212],["ye","Yemen",967],["zm","Zambia",260],["zw","Zimbabwe",263],["ax","Åland Islands",358]]; // [iso2, name, dial code]
const $=(s,r=document)=>r.querySelector(s),FLAG=i=>'assets/flags/'+i+'.svg',DEF='ke';
const byIso=Object.fromEntries(C.map(c=>[c[0],c]));
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const codes=[...new Set(C.map(c=>String(c[2])))].sort((a,b)=>b.length-a.length);
const digits=v=>String(v||'').replace(/\D/g,'');
/* a number is fine when it has 6 to 14 digits (after the country code) */
window.juwamPhoneOk=inp=>{const n=digits(inp.value).replace(/^0+/,'');return n.length>=6&&n.length<=14};

let menu,list,query,cur=null,items=[],active=-1;
function build(){
 if(menu)return;menu=document.createElement('div');menu.className='ph-menu';menu.hidden=true;
 menu.innerHTML='<div class="ph-s"><i class="fa-solid fa-magnifying-glass"></i><input class="ph-q" type="text" placeholder="Search country or code" aria-label="Search country or dialling code" autocomplete="off" spellcheck="false"></div><ul role="listbox" aria-label="Countries"></ul><p class="ph-none" hidden>No country found</p>';
 document.body.append(menu);list=$('ul',menu);query=$('.ph-q',menu);
 list.innerHTML=C.map(c=>'<li role="option" data-i="'+c[0]+'" data-n="'+esc((c[1]+' '+c[2]+' '+c[0]).toLowerCase())+'"><img loading="lazy" decoding="async" width="22" height="16" alt="" src="'+FLAG(c[0])+'"><span class="n">'+esc(c[1])+'</span><span class="c">+'+c[2]+'</span></li>').join('');
 items=[...list.children];
 list.addEventListener('mousedown',e=>e.preventDefault());
 list.addEventListener('click',e=>{const li=e.target.closest('li');if(li&&cur){pick(cur,li.dataset.i);close(true)}});
 query.addEventListener('input',()=>{const q=query.value.trim().toLowerCase().replace(/^\+/,''),n=$('.ph-none',menu);let shown=0;
  items.forEach(li=>{const ok=!q||li.dataset.n.includes(q)||('+'+q)===('+'+li.dataset.n.split(' ').slice(-2)[0]);li.hidden=!ok;if(ok)shown++});n.hidden=shown>0;setActive(items.findIndex(li=>!li.hidden),true)});
 query.addEventListener('keydown',e=>{
  const vis=items.filter(li=>!li.hidden);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const p=vis.indexOf(items[active]),n=vis[Math.max(0,Math.min(vis.length-1,p+(e.key==='ArrowDown'?1:-1)))];if(n)setActive(items.indexOf(n),true)}
  else if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(items[active]&&cur){pick(cur,items[active].dataset.i);close(true)}}
  else if(e.key==='Tab')close(false)});
 document.addEventListener('mousedown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!e.target.closest('.ph-btn'))close(false)},true);
 addEventListener('resize',()=>close(false));addEventListener('scroll',e=>{if(!menu.hidden&&!menu.contains(e.target))close(false)},true)}
function setActive(i,scroll){items[active]?.classList.remove('on');active=i;const li=items[i];if(!li)return;li.classList.add('on');if(scroll)li.scrollIntoView({block:'nearest'})}
function open(box){
 build();cur=box;const r=box.btn.getBoundingClientRect(),w=Math.min(330,innerWidth-16);menu.style.width=w+'px';menu.hidden=false;query.value='';items.forEach(li=>{li.hidden=false});$('.ph-none',menu).hidden=true;
 const h=menu.offsetHeight,below=innerHeight-r.bottom,top=below<h+16&&r.top>below?Math.max(8,r.top-h-6):r.bottom+6;
 menu.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';menu.style.top=top+'px';box.btn.setAttribute('aria-expanded','true');
 items.forEach(li=>li.classList.toggle('sel',li.dataset.i===box.iso));const sel=items.findIndex(li=>li.dataset.i===box.iso);setActive(sel,false);list.scrollTop=Math.max(0,(items[sel]?.offsetTop||0)-90);
 if(innerWidth>700)query.focus({preventScroll:true})}
function close(refocus){if(!menu||menu.hidden)return;menu.hidden=true;if(cur){cur.btn.setAttribute('aria-expanded','false');if(refocus)cur.inp.focus({preventScroll:true})}cur=null}
function sync(box){const n=digits(box.inp.value).replace(/^0+/,'');box.hid.value=n?'+'+byIso[box.iso][2]+' '+n:''}
function pick(box,iso){if(!byIso[iso])return;box.iso=iso;const c=byIso[iso];box.img.src=FLAG(iso);box.img.alt=c[1]+' flag';box.code.textContent='+'+c[2];box.btn.title=c[1]+' (+'+c[2]+')';box.btn.setAttribute('aria-label','Country code: '+c[1]+' +'+c[2]+'. Press to change.');sync(box)}
function enhance(inp){
 if(inp.dataset.ph||inp.closest('.ph'))return;inp.dataset.ph=1;
 const wrap=document.createElement('div');wrap.className='ph';const btn=document.createElement('button');btn.type='button';btn.className='ph-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 btn.innerHTML='<img width="22" height="16" alt=""><span class="ph-code"></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
 const hid=document.createElement('input');hid.type='hidden';hid.name=inp.name||'phone';hid.value='';
 inp.after(wrap);wrap.append(btn,inp,hid);inp.removeAttribute('name');inp.type='tel';inp.dataset.phView='';inp.setAttribute('inputmode','tel');inp.setAttribute('autocomplete','tel-national');inp.setAttribute('maxlength','20');
 if(!inp.placeholder||/^\+?254/.test(inp.placeholder)||/^\+/.test(inp.placeholder))inp.placeholder='Enter your phone number';
 inp.closest('.jf-wrap')?.classList.add('has-ph');
 const box={inp,btn,hid,img:btn.querySelector('img'),code:btn.querySelector('.ph-code'),iso:DEF};pick(box,DEF);
 btn.addEventListener('click',()=>cur===box&&!menu.hidden?close(false):open(box));
 btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();open(box)}});
 inp.addEventListener('input',()=>{let v=inp.value.replace(/[^\d+\s()-]/g,'');
  if(/^\s*\+/.test(v)){const d=digits(v),m=codes.find(c=>d.startsWith(c)&&d.length>c.length);if(m){const iso=(C.find(c=>String(c[2])===m&&c[0]===box.iso)||C.find(c=>String(c[2])===m))[0];pick(box,iso);v=d.slice(m.length)}}
  else v=v.replace(/\+/g,'');
  if(v!==inp.value)inp.value=v;sync(box)});
 inp.form?.addEventListener('reset',()=>setTimeout(()=>{pick(box,DEF);sync(box)},0));
 sync(box);if(inp.value)inp.dispatchEvent(new Event('input'))}
const scan=r=>(r.querySelectorAll?r.querySelectorAll('input[type=tel]:not([data-ph])'):[]).forEach(enhance);scan(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches?.('input[type=tel]'))enhance(n);else scan(n)}}))).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu&&!menu.hidden){e.stopPropagation();close(true)}},true);
})();
