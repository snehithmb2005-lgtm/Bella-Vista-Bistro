window.addEventListener('load',()=>{
  const lf=document.getElementById('lf');
  lf.style.width='100%';
  setTimeout(()=>{
    document.getElementById('loader').classList.add('out');
  },1900);
});

/* ═══ CURSOR ═══ */
const cur=document.getElementById('cur'),ring=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function animRing(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animRing);})();
document.querySelectorAll('a,button,.mc,.gal-item,.ci-item,.exp-card,.tc,.stat-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'));
});

/* ═══ NAVBAR SCROLL ═══ */
const nav=document.getElementById('mainNav');
window.addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60));

/* ═══ PARTICLE SYSTEM ═══ */
const pc=document.getElementById('particles');
const foods=['🍅','🫒','🌿','🍋','🧄','🌶️','🍄','🧅','🫙'];
function spawnPar(){
  const p=document.createElement('div');
  p.className='par';
  const size=Math.random()*28+14;
  const x=Math.random()*100;
  const dur=Math.random()*12+8;
  const del=Math.random()*6;
  p.style.cssText=`left:${x}vw;bottom:-40px;width:${size}px;height:${size}px;font-size:${size}px;animation-duration:${dur}s;animation-delay:${del}s;background:transparent;`;
  p.textContent=foods[Math.floor(Math.random()*foods.length)];
  p.style.animation=`parFloat ${dur}s linear ${del}s infinite`;
  pc.appendChild(p);
}
for(let i=0;i<14;i++)spawnPar();

/* ═══ SCROLL REVEAL ═══ */
const rvEls=document.querySelectorAll('.rv,.rv-l,.rv-r');
const rvObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvObs.unobserve(e.target);}});
},{threshold:.1});
rvEls.forEach(el=>rvObs.observe(el));

/* ═══ 3D CARD TILT ═══ */
document.querySelectorAll('.mc').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-.5)*20;
    const y=((e.clientY-r.top)/r.height-.5)*-20;
    card.style.transform=`perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});

/* ═══ PARALLAX HERO ═══ */
document.addEventListener('mousemove',e=>{
  const cx=innerWidth/2,cy=innerHeight/2;
  const dx=(e.clientX-cx)/cx,dy=(e.clientY-cy)/cy;
  document.querySelectorAll('.par').forEach((p,i)=>{
    const d=(i%4+1)*6;
    p.style.transform=`translateX(${dx*d}px) translateY(${dy*d}px)`;
  });
});

/* ═══ CART ═══ */
let cartN=0;
const badge=document.getElementById('cartBadge');
const toast=document.getElementById('toastBox');
const toastMsg=document.getElementById('toastMsg');
function addToCart(name,price){
  cartN++;badge.textContent=cartN;
  toastMsg.textContent=`${name} · ${price}`;
  toast.classList.add('show');
  badge.style.transform='scale(1.6)';
  setTimeout(()=>badge.style.transform='',300);
  setTimeout(()=>toast.classList.remove('show'),3000);
}
document.getElementById('cartFab').addEventListener('click',()=>{
  toastMsg.textContent=cartN>0?`You have ${cartN} item(s) queued.`:'Your order is empty.';
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),3000);
});

/* ═══ MENU FILTER ═══ */
function filterMenu(cat,btn){
  document.querySelectorAll('.menu-tabs .btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-item').forEach(it=>{
    const c=it.dataset.cat;
    const show=cat==='all'||c.includes(cat);
    it.style.opacity=show?'1':'0.2';
    it.style.transform=show?'':'scale(0.95)';
    it.style.pointerEvents=show?'':'none';
    it.style.transition='opacity .35s,transform .35s';
  });
}

/* ═══ STAR RATING ═══ */
const msgs=['','Thank you for your visit.','We appreciate your feedback!','Great, we\'ll keep improving!','Wonderful! We\'re delighted! ✨','Mille Grazie! You made our day! 🥂'];
function rate(n){
  document.querySelectorAll('.star-btn').forEach((s,i)=>s.classList.toggle('active',i<n));
  document.getElementById('ratingMsg').textContent=msgs[n];
}

/* ═══ RESERVATION ═══ */
document.getElementById('resForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('rn').value.trim();
  const em=document.getElementById('re').value.trim();
  const d=document.getElementById('rd').value;
  const t=document.getElementById('rt').value;
  const fb=document.getElementById('resFb');
  if(!n||!em||!d||!t){fb.style.color='#e07070';fb.textContent='⚠ Please fill all required fields.';return;}
  fb.style.color='var(--gold)';
  fb.textContent=`✦ Grazie, ${n}! Your table is confirmed for ${d} at ${t}. A presto! ✦`;
  e.target.reset();
});

/* ═══ ANIMATED COUNTERS ═══ */
function countUp(el,target,suffix){
  let v=0,step=target/60;
  const t=setInterval(()=>{
    v+=step;if(v>=target){v=target;clearInterval(t);}
    el.textContent=(Number.isInteger(target)?Math.round(v):v.toFixed(1))+suffix;
  },22);
}
const cObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.stat-num').forEach(el=>{
        const tgt=parseFloat(el.dataset.target);
        const suf=el.dataset.suffix||'';
        countUp(el,tgt,suf);
      });
      cObs.unobserve(e.target);
    }
  });
},{threshold:.5});
const statRow=document.querySelector('.row.g-3');
if(statRow)cObs.observe(statRow);
