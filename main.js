
/* ---------- custom cursor dot ---------- */
const dot = document.getElementById('cursorDot');
let mx = innerWidth/2, my = innerHeight/2, dx = mx, dy = my;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop(){
  dx += (mx - dx) * 0.35; dy += (my - dy) * 0.35;
  dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
})();
document.addEventListener('mouseover', e=>{
  if (e.target.closest('a, button')) dot.classList.add('is-hover');
});
document.addEventListener('mouseout', e=>{
  if (e.target.closest('a, button')) dot.classList.remove('is-hover');
});

/* ---------- menu toggle ---------- */
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', ()=>{
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.firstChild.textContent = open ? 'Close ' : 'Menu ';
});
document.querySelectorAll('.overlay-links a').forEach(a=>{
  a.addEventListener('click', ()=> document.body.classList.remove('menu-open'));
});

/* ---------- click-to-copy contact rows ---------- */
document.querySelectorAll('.copy-email').forEach(btn=>{
  btn.addEventListener('click', async ()=>{
    const email = btn.dataset.email;
    try{ await navigator.clipboard.writeText(email); }catch(e){}
    btn.classList.add('copied');
    setTimeout(()=> btn.classList.remove('copied'), 1400);
  });
});

/* ---------- ambient cursor-trail canvas ---------- */
const canvas = document.getElementById('trail-canvas');
const ctx = canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize(){
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
resize();
window.addEventListener('resize', resize);

let bx = mx, by = my;
let trail = [];
const MAX_POINTS = 18;

window.addEventListener('touchmove', e=>{
  const t = e.touches[0];
  if (t){ mx = t.clientX; my = t.clientY; }
}, {passive:true});

function updateTrail(){
  bx += (mx - bx) * 0.16;
  by += (my - by) * 0.16;
  trail.push({x:bx, y:by});
  if (trail.length > MAX_POINTS) trail.shift();
}

function drawBlob(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  if (trail.length < 2) return;

  ctx.save();
  ctx.filter = 'blur(14px)';
  for (let i=0;i<trail.length;i++){
    const p = trail[i];
    const t = i/(trail.length-1);
    const radius = 5 + t*30;
    ctx.globalAlpha = 0.12 + t*0.5;
    ctx.fillStyle = '#e28413';
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.restore();
}

function tick(){
  updateTrail();
  drawBlob();
  requestAnimationFrame(tick);
}
if (!reduceMotion) tick();
else {
  trail = [{x:mx,y:my},{x:mx,y:my}];
  drawBlob();
}

