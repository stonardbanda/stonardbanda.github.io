const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();

// Mobile navigation
const menu=$(".menu-btn"),nav=$(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
$$(".nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));

// Rotating typewriter headline
const roles=["WEB DEVELOPER","DIGITAL CREATOR","PROBLEM SOLVER"];
let roleIndex=0,charIndex=0,deleting=false;
const typed=$("#typedRole");
function typeRole(){
 const word=roles[roleIndex];
 typed.textContent=word.slice(0,charIndex);
 if(!deleting&&charIndex<word.length){charIndex++;setTimeout(typeRole,95);}
 else if(!deleting){deleting=true;setTimeout(typeRole,1250);}
 else if(charIndex>0){charIndex--;setTimeout(typeRole,42);}
 else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,250);}
}
typeRole();

// Reveal sections and animate skill bars only when they enter view
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
}),{threshold:.13});
$$(".reveal,.skill").forEach(el=>observer.observe(el));

// Count-up figures
const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;
 const el=entry.target,target=Number(el.dataset.count);let start=0;
 const duration=1100,begin=performance.now();
 function tick(now){const p=Math.min((now-begin)/duration,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)))+(target===100?"%":"+");if(p<1)requestAnimationFrame(tick);}
 requestAnimationFrame(tick);countObserver.unobserve(el);
}),{threshold:.7});
$$("[data-count]").forEach(el=>countObserver.observe(el));

// Project filters
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 $$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
 const filter=btn.dataset.filter;
 $$(".project-card").forEach(card=>card.classList.toggle("hide",filter!=="all"&&card.dataset.category!==filter));
}));

// Reading progress, active nav and back-to-top
const progress=$("#progress"),toTop=$("#toTop");
function onScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+"%";
 toTop.classList.toggle("show",scrollY>550);
 let current="home";
 $$("main section[id]").forEach(section=>{if(scrollY>=section.offsetTop-170)current=section.id;});
 $$(".nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current));
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
toTop.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));

// Subtle cursor glow and magnetic CTA on pointer devices
const glow=$("#cursorGlow");
if(matchMedia("(pointer:fine)").matches){
 addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
 $$(".magnetic").forEach(el=>{
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.12}px)`;});
  el.addEventListener("pointerleave",()=>el.style.transform="");
 });
}