
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#navLinks'),menu=$('#menuToggle'),dropdown=$('.nav-dropdown');
if(menu) menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',opened);menu.innerHTML=opened?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'});
const dropToggle=$('.nav-dropdown-toggle');
if(dropToggle) dropToggle.addEventListener('click',()=>dropdown.classList.toggle('open'));
$$('#navLinks a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');dropdown?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.innerHTML='<i class="fa-solid fa-bars"></i>'}));
const slides=$$('.hero-slide'),dots=$$('.dot');let slideIndex=0,slideTimer;
function showSlide(n){if(!slides.length)return;slideIndex=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===slideIndex));dots.forEach((d,i)=>d.classList.toggle('active',i===slideIndex))}
function restartCarousel(){clearInterval(slideTimer);if(slides.length>1)slideTimer=setInterval(()=>showSlide(slideIndex+1),6500)}
$('#nextSlide')?.addEventListener('click',()=>{showSlide(slideIndex+1);restartCarousel()});
$('#prevSlide')?.addEventListener('click',()=>{showSlide(slideIndex-1);restartCarousel()});
dots.forEach((d,i)=>d.addEventListener('click',()=>{showSlide(i);restartCarousel()}));restartCarousel();

const modal=$('#siteModal'),modalTitle=$('#modalTitle'),modalEyebrow=$('#modalEyebrow'),modalDesc=$('#modalDesc'),modalForm=$('#modalForm'),modalFields=$('#modalFields'),modalSuccess=$('#modalSuccess');
const templates={
 booking:{eyebrow:'Your next chapter',title:'Let’s plan your trip.',desc:'Tell us what you have in mind and our travel team can help shape the details.',submit:'Send my trip enquiry',fields:[['name','Your name','text','e.g. John John',1],['email','Email address','email','you@gmail.com',1],['destination','Preferred destination','select',['I’m open to ideas','Maasai Mara','Diani Beach','Amboseli','Mount Kenya','Zanzibar','Dubai','Somewhere else']],['date','Preferred travel date','date'],['travellers','Number of travellers','select',['1','2','3','4','5','6+']],['style','Travel style','select',['Safari & wildlife','Beach escape','Adventure & hiking','Culture & discovery','Family holiday','Not sure yet']],['notes','Tell us more','textarea','Your ideas, budget or special requests…']]},
 destination:{eyebrow:'Destination guide',title:'Make this place yours.',desc:'Get a tailored guide with suggested experiences, ideal trip length and travel tips.',submit:'Request destination guide',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['destination','Destination','text','Destination'],['interests','What would you love to experience?','select',['Wildlife','Beaches & relaxation','Culture & food','Photography','Adventure','A little of everything']],['date','When might you travel?','date'],['notes','Any questions?','textarea','Tell us what you would like to know…']]},
 package:{eyebrow:'Package enquiry',title:'Let’s personalise this escape.',desc:'Choose your preferred dates and group details. We’ll help you explore the package.',submit:'Enquire about this package',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['package','Selected package','text','Package name'],['date','Preferred departure date','date'],['travellers','Travellers','select',['1','2','3','4','5','6+']],['room','Accommodation preference','select',['Standard','Comfort','Luxury','Family room','Need advice']],['notes','Special requests','textarea','Anything we should consider?']]},
 hotel:{eyebrow:'Stay request',title:'Find your perfect stay.',desc:'Share the location, dates and style of accommodation you prefer.',submit:'Request hotel options',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@example.com',1],['location','Where do you need a stay?','text','Destination or town'],['checkin','Check-in','date'],['checkout','Check-out','date'],['guests','Guests','select',['1','2','3','4','5+']],['comfort','Stay style','select',['Boutique lodge','Beach resort','Safari camp','City hotel','Luxury retreat','Budget-friendly']],['notes','Preferences','textarea','Room type, amenities or budget…']]},
 flight:{eyebrow:'Flight assistance',title:'Let’s get you on your way.',desc:'Tell us your route and timing so we can guide your flight enquiry.',submit:'Request flight assistance',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@example.com',1],['from','Flying from','text','Departure city'],['to','Flying to','text','Arrival city'],['depart','Departure date','date'],['return','Return date','date'],['passengers','Passengers','select',['1','2','3','4','5+']],['cabin','Cabin preference','select',['Economy','Premium economy','Business','First','Flexible']],['notes','Additional details','textarea','Flexible dates, baggage or other requests…']]},
 transfer:{eyebrow:'Smooth arrival',title:'Arrange your transfer.',desc:'Let us know where and when you need a pickup.',submit:'Request a transfer',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['pickup','Pickup location','text','Airport, hotel or address'],['dropoff','Drop-off location','text','Where are you going?'],['date','Pickup date','date'],['time','Pickup time','text','e.g. 14:30'],['people','Passengers','select',['1','2','3','4','5','6+']],['luggage','Luggage','select',['Light','Standard','Extra luggage']],['notes','Flight number / notes','textarea','Share flight details or special requirements…']]},
 safari:{eyebrow:'Into the wild',title:'Create your safari.',desc:'Tell us what wildlife experience you are dreaming about.',submit:'Plan my safari',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['park','Safari destination','select',['Maasai Mara','Amboseli','Tsavo','Samburu','Lake Nakuru','Not sure yet']],['date','Travel date','date'],['duration','Trip duration','select',['2–3 days','4–5 days','6–7 days','More than a week']],['travellers','Travellers','select',['1','2','3','4','5','6+']],['style','Safari style','select',['Private safari','Small group','Family safari','Photography safari','Luxury safari']],['notes','What would make it special?','textarea','Wildlife interests, accommodation or budget…']]},
 article:{eyebrow:'Travel journal',title:'A little more inspiration.',desc:'Ask us for more details or recommendations related to this travel story.',submit:'Send me more travel tips',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['topic','Story topic','text','Travel story'],['interests','What interests you?','select',['Practical travel tips','Destinations','Food & culture','Wildlife','Photography','Family travel']],['notes','Your question','textarea','What would you like to learn more about?']]},
 contact:{eyebrow:'Say hello',title:'We’d love to hear from you.',desc:'Send a message to the Our Journey team.',submit:'Send message',fields:[['name','Your name','text','Your name',1],['email','Email address','email','you@gmail.com',1],['subject','What is this about?','select',['General enquiry','Existing booking','Partnership','Feedback','Other']],['notes','Your message','textarea','Write your message…',1]]}
};
function fieldMarkup(f){const [name,label,type='text',extra='',required]=f;let control='';if(type==='select'){control=`<select name="${name}" ${required?'required':''}>${extra.map(v=>`<option>${v}</option>`).join('')}</select>`}else if(type==='textarea'){control=`<textarea name="${name}" placeholder="${extra||''}" ${required?'required':''}></textarea>`}else{control=`<input name="${name}" type="${type}" placeholder="${extra||''}" ${required?'required':''}>`}return `<div class="field ${type==='textarea'?'full':''}"><label>${label}${required?' *':''}</label>${control}</div>`}
function openModal(type='booking',data={}){if(!modal)return;window.__mt=type;const t=templates[type]||templates.booking;modalEyebrow.textContent=t.eyebrow;modalTitle.textContent=t.title;modalDesc.textContent=t.desc;modalFields.innerHTML=t.fields.map(fieldMarkup).join('');modalForm.querySelector('button[type="submit"]').textContent=t.submit;modalSuccess.style.display='none';modalForm.style.display='block';Object.entries(data).forEach(([k,v])=>{const el=modalForm.elements[k];if(el)el.value=v});modal.classList.add('show');document.body.classList.add('modal-open');setTimeout(()=>modalForm.querySelector('input')?.focus(),120)}
function closeModal(){modal?.classList.remove('show');document.body.classList.remove('modal-open')}
$$('[data-modal]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal(el.dataset.modal,el.dataset)}));
$('#modalClose')?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
$('#modalDone')?.addEventListener('click',closeModal);
$$('[data-package]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('package',{package:el.dataset.package})}));
$$('[data-destination]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('destination',{destination:el.dataset.destination})}));
$$('[data-article]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('article',{topic:el.dataset.article})}));
$$('[data-hotel]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('hotel',{location:el.dataset.hotel})}));
$$('[data-flight]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('flight')}));
$$('[data-transfer]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('transfer')}));
$$('[data-safari]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal('safari')}));
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.append(t)}t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),3000)}
$$('.reveal').forEach(el=>{if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target)}}),{threshold:.1});ob.observe(el)}else el.classList.add('visible')});
$$('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());


(async()=>{
 const grid=$('#testimonialGrid');if(!grid)return;
 const source=$('.testimonials-panel')?.dataset.testimonialsSource||'assets/data/testimonials.json';
 try{
  let response;
  try{response=await fetch('/api/testimonials')}catch{}
  if(!response||!response.ok)response=await fetch(source);
  if(!response.ok)throw new Error('Testimonials feed unavailable');
  const payload=await response.json(),items=Array.isArray(payload)?payload:(payload.testimonials||[]);
  const approved=items.filter(t=>t&&t.approved===true&&typeof t.quote==='string'&&t.quote.trim()&&typeof t.name==='string'&&t.name.trim()).slice(0,6);
  if(!approved.length)return;
  grid.innerHTML='';
  approved.forEach(t=>{
   const card=document.createElement('article');card.className='testimonial-card';
   const stars=document.createElement('div');stars.className='testimonial-stars';stars.setAttribute('aria-label','Traveller testimonial');stars.textContent='★★★★★';
   const quote=document.createElement('blockquote');quote.textContent='“'+t.quote.trim()+'”';
   const person=document.createElement('div');person.className='testimonial-person';
   const avatar=document.createElement('span');avatar.className='testimonial-avatar';avatar.textContent=t.name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
   const details=document.createElement('div'),name=document.createElement('strong'),meta=document.createElement('small');
   name.textContent=t.name.trim();meta.textContent=[t.trip,t.date].filter(Boolean).join(' · ')||'Our Journey traveller';
   if(t.photo){const im=document.createElement('img');im.src=t.photo;im.alt=t.name.trim();im.loading='lazy';im.style.cssText='width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0';im.onerror=()=>im.replaceWith(avatar);details.append(name,meta);person.append(im,details)}else{details.append(name,meta);person.append(avatar,details)}card.append(stars,quote,person);grid.append(card);
  });
 }catch(error){console.warn('Testimonials could not be loaded:',error)}
})();

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".content-card");

  
    let selectedCard = null;

 
    let hoveredCard = null;

 
    function activateCard(card) {

        cards.forEach(item => {
            item.classList.remove("is-active");
        });

        if (card) {
            card.classList.add("is-active");
        }
    }


    function getSelectedCard() {

        const id = window.location.hash.substring(1);

        if (!id) return null;

        const element = document.getElementById(id);

        if (element && element.classList.contains("content-card")) {
            return element;
        }

        return null;
    }

 
    function loadSelectedCard() {

        selectedCard = getSelectedCard();

        activateCard(selectedCard);

        if (selectedCard) {
            setTimeout(() => {
                selectedCard.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 300);
        }
    }

    // Hover interaction
    cards.forEach(card => {

        card.addEventListener("pointerenter", function () {

            hoveredCard = card;
            activateCard(card);

        });

        card.addEventListener("pointerleave", function () {

            hoveredCard = null;

            // Restore navbar selection, if one exists
            activateCard(selectedCard);

        });

        // Keyboard accessibility
        card.addEventListener("focusin", function () {
            activateCard(card);
        });

        card.addEventListener("focusout", function () {

            setTimeout(() => {
                if (!card.contains(document.activeElement)) {
                    activateCard(selectedCard);
                }
            }, 0);

        });

    });

    // Initial page load
    loadSelectedCard();

    // Handle changes to the URL hash
    window.addEventListener("hashchange", loadSelectedCard);

});
