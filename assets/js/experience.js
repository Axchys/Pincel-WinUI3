'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const english=()=>document.documentElement.lang==='en';
 function springIndicator(container,indicator){
  if(!container||!indicator)return ()=>{};
  let target=null,x=0,y=0,w=0,h=0,vx=0,vw=0,raf=0,initialized=false;
  function update(el,instant=false){if(!el)return;target=el;const c=container.getBoundingClientRect(),r=el.getBoundingClientRect();if(!r.width)return;
   const tx=r.left-c.left+container.scrollLeft,ty=r.top-c.top,tw=r.width,th=r.height;
   cancelAnimationFrame(raf);if(!initialized||instant||reduced.matches){x=tx;y=ty;w=tw;h=th;vx=vw=0;initialized=true;paint();return;}
   let previous=performance.now();
   function frame(now){const dt=Math.min(.032,(now-previous)/1000);previous=now;vx+=(tx-x)*380*dt-vx*30*dt;vw+=(tw-w)*380*dt-vw*30*dt;x+=vx*dt;w+=vw*dt;y=ty;h=th;paint();if(Math.abs(x-tx)+Math.abs(w-tw)+Math.abs(vx)+Math.abs(vw)>.3)raf=requestAnimationFrame(frame);else{x=tx;w=tw;paint();}}
   raf=requestAnimationFrame(frame);
  }
  function paint(){indicator.classList.add('ready');indicator.style.transform='translate('+x+'px,'+y+'px)';indicator.style.width=w+'px';indicator.style.height=h+'px'}
  new ResizeObserver(()=>update(target,true)).observe(container);
  return update;
 }
 const nav=$('#nav'),navLinks=$$('#nav a'),navMove=springIndicator(nav,$('.nav-pill'));
 let selectedNav=navLinks[0];function navSelect(a){selectedNav=a;navLinks.forEach(x=>x.classList.toggle('active',x===a));navMove(a)}
 navLinks.forEach(a=>{a.addEventListener('pointerenter',()=>navMove(a));a.addEventListener('focus',()=>navMove(a));a.addEventListener('click',()=>navSelect(a))});
 nav.addEventListener('pointerleave',()=>navMove(selectedNav));nav.addEventListener('focusout',()=>navMove(selectedNav));navSelect(selectedNav);
 const sections=['experiencia','recursos','download'].map(id=>document.getElementById(id)).filter(Boolean);
 let scheduled=false;addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let current=sections[0];sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.36)current=s});const a=navLinks.find(a=>a.getAttribute('href')==='#'+current.id);if(a&&a!==selectedNav)navSelect(a)})},{passive:true});
 const tabs=$$('.workbench-tabs [role=tab]'),tabMove=springIndicator($('.workbench-tabs'),$('.tab-pill'));
 function changeTab(tab,focus=false){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active});tabMove(tab);if(focus)tab.focus();if(tab.dataset.mode!=='animation')stopTimeline();if(tab.dataset.mode==='responsive')updateViewport()}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>changeTab(tab));tab.addEventListener('keydown',e=>{const n=e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;if(n!==null){e.preventDefault();changeTab(tabs[n],true)}})});
 const range=$('#viewport-range'),preview=$('#adaptive-preview');
 function updateViewport(){const n=Number(range.value);$('#viewport-value').textContent=n+' px';preview.style.width=(n/1100*100)+'%';preview.classList.toggle('compact',n<720);$('#breakpoint-msg').textContent=n<720?(english()?'Compact state · below 720 px':'Estado compacto · abaixo de 720 px'):(english()?'Wide state · 720 px or more':'Estado amplo · 720 px ou mais');$$('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.size)===n)))}
 range.addEventListener('input',updateViewport);$$('[data-size]').forEach(b=>b.addEventListener('click',()=>{range.value=b.dataset.size;updateViewport()}));
 const tl=$('#timeline-range'),obj=$('#motion-object'),play=$('#timeline-play'),curve=$('#easing');let timelineFrame=0,playing=false;
 function updateTimeline(){const t=Number(tl.value)/1000,q=curve.value==='out'?1-(1-t)**3:curve.value==='ease'?t*t*(3-2*t):t;obj.style.opacity=.18+.82*q;obj.style.transform='translateY('+((1-q)*55)+'px) scale('+(.88+.12*q)+')';$('#timeline-time').textContent=t.toFixed(2)+' s'}
 function stopTimeline(){cancelAnimationFrame(timelineFrame);playing=false;play.querySelector('span').textContent=english()?'Play':'Reproduzir';play.querySelector('use').setAttribute('href','#play')}
 function beginTimeline(){if(playing){stopTimeline();return}if(Number(tl.value)>=1000)tl.value=0;playing=true;play.querySelector('span').textContent=english()?'Pause':'Pausar';const start=performance.now()-Number(tl.value);function tick(now){tl.value=Math.min(1000,now-start);updateTimeline();if(Number(tl.value)<1000&&playing)timelineFrame=requestAnimationFrame(tick);else stopTimeline()}timelineFrame=requestAnimationFrame(tick)}
 tl.addEventListener('input',()=>{stopTimeline();updateTimeline()});curve.addEventListener('change',updateTimeline);play.addEventListener('click',beginTimeline);
 const aiExample=$('#ai-example'),aiStatus=$('#ai-status');let applied=false;function updateAI(){aiExample.classList.toggle('improved',applied);$('#ai-apply').disabled=applied;$('#ai-reset').disabled=!applied;aiStatus.textContent=applied?(english()?'Example applied. No file was changed.':'Exemplo aplicado. Nenhum arquivo foi alterado.'):(english()?'Review the proposal before applying.':'Revise a proposta antes de aplicar.')}
 $('#ai-apply').addEventListener('click',()=>{applied=true;updateAI()});$('#ai-reset').addEventListener('click',()=>{applied=false;updateAI()});
 const rail=$('#feature-rail'),prev=$('#rail-prev'),next=$('#rail-next');function railState(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2}
 function stepRail(dir){const card=rail.querySelector('.rail-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+16),behavior:reduced.matches?'auto':'smooth'})}
 prev.addEventListener('click',()=>stepRail(-1));next.addEventListener('click',()=>stepRail(1));rail.addEventListener('scroll',railState,{passive:true});new ResizeObserver(railState).observe(rail);railState();
 document.addEventListener('pincel:language',()=>{updateViewport();updateAI();stopTimeline();navMove(selectedNav,true);tabMove(tabs.find(t=>t.getAttribute('aria-selected')==='true'),true)});
 changeTab(tabs[0]);updateViewport();updateTimeline();updateAI();
});
