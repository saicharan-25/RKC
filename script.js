(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Mobile menu
const nav=$('#nav'),mb=$('#menuBtn');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false);}));
// Slider
const sl=$$('.slide'),dots=$('.dots');let i=0,timer;
sl.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(k+1));b.onclick=()=>{go(k);reset();};dots.appendChild(b);});
function go(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===i));$$('button',dots).forEach((d,k)=>d.classList.toggle('on',k===i));}
function reset(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(i+1),5500);}
$('.prev').onclick=()=>{go(i-1);reset();};$('.next').onclick=()=>{go(i+1);reset();};go(0);reset();
// Counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const t=+e.target.dataset.n,p=e.target.dataset.plain;let s=null;
const f=ts=>{s=s||ts;const x=Math.min((ts-s)/1200,1);e.target.textContent=Math.round(t*x);if(x<1)requestAnimationFrame(f);};requestAnimationFrame(f);}),{threshold:.6});
$$('[data-n]').forEach(n=>io.observe(n));
// Tabs
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t));});
// Lightbox
const lb=$('#lb');
$$('.tile').forEach(t=>t.onclick=()=>{$('.big span',lb).textContent=$('span',t).textContent;$('.big p',lb).textContent=t.dataset.c;lb.hidden=false;$('button',lb).focus();});
lb.onclick=e=>{if(e.target===lb||e.target.tagName==='BUTTON')lb.hidden=true;};
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true;});
// Enquiry form (client-side validation; connect to a backend or email service before real use)
$('#enq').addEventListener('submit',e=>{e.preventDefault();const f=e.target,out=$('#out');let ok=true;
$$('input,select',f).forEach(x=>{const v=x.checkValidity()&&x.value.trim()!=='';x.classList.toggle('bad',!v);if(!v)ok=false;});
if(!ok){out.className='err';out.textContent='Please fill in all required fields correctly.';return;}
out.className='ok';out.textContent='Thank you, '+f.parent.value.trim()+'. Your enquiry has been recorded (demo). The school office will contact you.';f.reset();});
// Highlight current section in nav
const secs=$$('main section[id]'),links=$$('#nav a');
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-45% 0px -50% 0px'}).observe&&secs.forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-45% 0px -50% 0px'}).observe(s));
})();
