const projects = [
 {
  "title": "Lawrence Aquahawks",
  "cat": "Sport Marketing",
  "role": "Brand Analyst & Designer",
  "desc": "My work with the Lawrence Aquahawks, a competitive youth swim program with roots dating back to 1968, was a deep dive into turning legacy into a cohesive, modern identity. After decades of growth, the club was dealing with fragmented visuals and mark usage confusion across its gear and communications. Stepping in as a brand analyst and designer, I audited their existing footprint and built a complete, scalable brand system from the ground up, including standardized logos, color architecture, apparel asset packages, and formal brand guidelines. The goal wasn’t just to refresh how the team looked on the pool deck, but to create a practical, unified visual language that honors their history while giving the program the energy and clarity to grow.",
  "gallery": [
   {
    "img": "images/LA.Overview-01.png",
    "label": "Instagram Feed",
    "cls": "full wide"
   },
   {
    "img": "images/LA.Overview-02.png",
    "label": "Long Course Champs",
    "cls": ""
   },
   {
    "img": "images/LA.Overview-03.png",
    "label": "Championship Oval",
    "cls": ""
   },
   {
    "img": "images/LA.Overview-06.png",
    "label": "Wordmark",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-07.png",
    "label": "Gray Tees",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-08.png",
    "label": "Yellow Tees",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-09.png",
    "label": "Swimming Wordmark",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-10.png",
    "label": "1968 Shield",
    "cls": "dk"
   },
   {
    "img": "images/LA.Overview-11.png",
    "label": "Long Sleeves",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-12.png",
    "label": "Futures Team",
    "cls": ""
   },
   {
    "img": "images/LA.Overview-13.png",
    "label": "Goin’ for the Gold",
    "cls": ""
   },
   {
    "img": "images/LA.Overview-14.png",
    "label": "Won’t Stop 2023",
    "cls": ""
   },
   {
    "img": "images/LA.Overview-15.png",
    "label": "Join the Club",
    "cls": "wide"
   },
   {
    "img": "images/LA.Overview-16.png",
    "label": "Championship Tee Graphic",
    "cls": ""
   }
  ]
 },
 {
  "title": "KU Swim & Dive Club",
  "cat": "Sport Marketing",
  "role": "President",
  "desc": "Leading the <strong>University of Kansas Swim & Dive Club</strong> as President has been my real-world testing ground for organizational leadership, operations, and brand building. Running a student-led competitive program means wearing every hat, from coaching and managing facility logistics to overseeing financial budgeting, meet travel, and athlete recruitment. Whether I’m coordinating the team’s road to College Club Swimming Nationals or shaping how we position the club to incoming swimmers, the role constantly challenges me to balance big-picture strategy with day-to-day execution. It’s where my passion for the sport meets the practical realities of managing a budget, a culture, and a growing community.",
  "gallery": [
   {
    "img": "images/KUSCRENDEZVOIS@THEZOU-03.png",
    "label": "Meet Results",
    "cls": "full"
   },
   {
    "img": "images/KUSDC.1Month.png",
    "label": "Instagram Grid",
    "cls": "dk"
   },
   {
    "img": "images/KUSDC.Logo.png",
    "label": "Primary Logo",
    "cls": ""
   },
   {
    "img": "images/KUSCRENDEZVOIS@THEZOU-04.png",
    "label": "Meet Recap",
    "cls": "full"
   },
   {
    "img": "images/KUSDC.TEMPLATES.26-27.png",
    "label": "Meet Schedule",
    "cls": "full"
   },
   {
    "img": "images/KUSDC.S&CFACILITY-02.png",
    "label": "Facility",
    "cls": "full"
   },
   {
    "img": "images/KUSDC..MembPlans-01.png",
    "label": "GroupMe Launch",
    "cls": "full"
   },
   {
    "img": "images/KUSDC.TEMPLATES-11.png",
    "label": "Team Scores & Records",
    "cls": "full"
   }
  ]
 }
];

const cardModal = document.getElementById('cardModal');
const cardGallery = document.getElementById('cardGallery');
const lightbox = document.getElementById('lightbox');
const lightboxInner = document.getElementById('lightboxInner');
let current = null, lbIndex = 0, lastFocus = null;

function openCard(i){
  const p = current = projects[i];
  lastFocus = document.activeElement;
  document.getElementById('cardTitle').textContent = p.title;
  document.getElementById('cardCat').textContent = p.cat;
  document.getElementById('cardRole').textContent = p.role;
  document.getElementById('cardDesc').innerHTML = p.desc;
  document.getElementById('cardScroll').scrollTop = 0;
  cardGallery.scrollTop = 0;
  cardGallery.innerHTML = p.gallery.map((g,k)=>`
    <button type="button" class="g-tile ${g.cls}" data-k="${k}" aria-label="Enlarge ${g.label}">
      <img src="${g.img}" alt="${p.title}: ${g.label}" loading="lazy" decoding="async">
      <div class="g-label">${g.label}</div>
    </button>`).join('');
  cardGallery.querySelectorAll('.g-tile').forEach(el=>
    el.addEventListener('click', ()=> openLightbox(parseInt(el.dataset.k,10))));
  cardModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('cardExit').focus();
}
function closeCard(){
  cardModal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
document.querySelectorAll('.work-card').forEach(c=>
  c.addEventListener('click', ()=> openCard(parseInt(c.dataset.id,10))));
document.getElementById('cardExit').addEventListener('click', closeCard);
document.getElementById('cardOverlay').addEventListener('click', closeCard);

function renderLightbox(){
  const g = current.gallery[lbIndex];
  lightboxInner.className = 'lightbox-inner' + (g.cls.includes('dk') ? ' dk' : '');
  lightboxInner.innerHTML = `<img src="${g.img}" alt="${current.title}: ${g.label}">
    <div class="lb-caption">${g.label} (${String(lbIndex+1).padStart(2,'0')} / ${String(current.gallery.length).padStart(2,'0')}) — ${current.title}</div>`;
}
function openLightbox(k){ lbIndex = k; renderLightbox(); lightbox.classList.add('open'); }
function closeLightbox(){ lightbox.classList.remove('open'); }
document.getElementById('lbClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e=>{ if (e.target === lightbox) closeLightbox(); });
document.getElementById('lbNext').addEventListener('click', ()=>{ lbIndex = (lbIndex+1) % current.gallery.length; renderLightbox(); });
document.getElementById('lbPrev').addEventListener('click', ()=>{ lbIndex = (lbIndex-1+current.gallery.length) % current.gallery.length; renderLightbox(); });
document.addEventListener('keydown', e=>{
  if (lightbox.classList.contains('open')){
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
    return;
  }
  if (e.key === 'Escape' && cardModal.classList.contains('open')) closeCard();
});
