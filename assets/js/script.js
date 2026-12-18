'use strict';
(() => {
 const $=(q,scope=document)=>scope.querySelector(q);
 const $$=(q,scope=document)=>[...scope.querySelectorAll(q)];
 const root=document.documentElement;
 const language=$('#language'),theme=$('#theme'),menu=$('#mobile-menu'),nav=$('#nav');
 const translated=$$('[data-en]').map(el=>({el,pt:el.innerHTML,en:el.dataset.en}));
 const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
 const write=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
 let lang='pt';
 function setLanguage(value){
  lang=value==='en'?'en':'pt';
  root.lang=lang==='en'?'en':'pt-BR';
  translated.forEach(({el,pt,en})=>{el.innerHTML=lang==='en'?en:pt});
  if(lang==='en')$('h1').innerHTML='Design.<br>Code.<br>Create<span class="brand-dot">.</span>';
  language.innerHTML=(lang==='en'?'PT':'EN')+' <span>↗</span>';
  language.setAttribute('aria-label',lang==='en'?'Mudar para português':'Switch to English');
  nav.setAttribute('aria-label',lang==='en'?'Navigation':'Navegação');
  $('#resize-handle').setAttribute('aria-label',lang==='en'?'Resize button width':'Redimensionar largura do botão');
  $('#motion-close').setAttribute('aria-label',lang==='en'?'Close':'Fechar');
  $('#motion-frame').title=lang==='en'?'Pincel animation':'Animação do Pincel';
  document.title=lang==='en'?'Pincel — Design. Code. Create.':'Pincel — Desenhe. Programe. Crie.';
  setTheme(root.dataset.theme,false); setMenu(false); write('pincel-lang',lang); document.dispatchEvent(new CustomEvent('pincel:language',{detail:lang}));
 }
 function setTheme(value,persist=true){
  root.dataset.theme=value==='light'?'light':'dark';
  const dark=root.dataset.theme==='dark';
  $('meta[name="theme-color"]').content=dark?'#111112':'#f5f4f2';
  $('use',theme).setAttribute('href',dark?'#sun':'#moon');
  theme.setAttribute('aria-label',lang==='en'?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'Ativar tema claro':'Ativar tema escuro'));
  $$('.theme-image').forEach(image=>{const src=lang==='en'?(dark?image.dataset.darkEn:image.dataset.lightEn):(dark?image.dataset.dark:image.dataset.light);if(image.getAttribute('src')!==src)image.src=src});
  if(persist)write('pincel-theme',root.dataset.theme);
 }
 function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));$('use',menu).setAttribute('href',open?'#close':'#menu');menu.setAttribute('aria-label',lang==='en'?(open?'Close menu':'Open menu'):(open?'Fechar menu':'Abrir menu'))}
 language.addEventListener('click',()=>setLanguage(lang==='pt'?'en':'pt'));
 theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
 menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
 $$('#nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 window.matchMedia('(min-width: 761px)').addEventListener('change',()=>setMenu(false));

 const selection=$('#selection'),sample=$('#sample-button'),widthInput=$('#width-input'),codeWidth=$('#code-width'),radiusInput=$('#radius-input'),handle=$('#resize-handle'),dimension=$('#dimension');
 const state={width:168,radius:8,color:'#7555dc'};
 const clamp=(value,min,max)=>Math.min(max,Math.max(min,Math.round(value)));
 const maxWidth=()=>Math.max(100,Math.min(240,Math.floor($('.artboard-content').clientWidth-9)));
 function setWidth(value){if(!Number.isFinite(value))return;state.width=clamp(value,100,maxWidth());selection.style.width=state.width+'px';widthInput.value=String(state.width);codeWidth.value=String(state.width);dimension.textContent=state.width+' × 38';handle.setAttribute('aria-valuenow',String(state.width));handle.setAttribute('aria-valuemax',String(maxWidth()))}
 function setRadius(value){if(!Number.isFinite(value))return;state.radius=clamp(value,0,19);radiusInput.value=String(state.radius);sample.style.borderRadius=state.radius+'px';$('#code-radius').textContent='"'+state.radius+'"'}
 function setColor(value){if(!$$('.swatch').some(btn=>btn.dataset.color===value))return;state.color=value;sample.style.backgroundColor=value;$('#code-color').textContent='"'+value+'"';$$('.swatch').forEach(btn=>{const active=btn.dataset.color===value;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active))})}
 [widthInput,codeWidth].forEach(input=>{input.addEventListener('input',()=>{if(input.value!==''&&Number.isFinite(input.valueAsNumber)){const val=input.valueAsNumber;if(val>=100&&val<=maxWidth())setWidth(val)}});input.addEventListener('change',()=>setWidth(input.value===''?state.width:input.valueAsNumber));input.addEventListener('blur',()=>{input.value=String(state.width)})});
 radiusInput.addEventListener('input',()=>{if(radiusInput.value!==''&&radiusInput.valueAsNumber>=0&&radiusInput.valueAsNumber<=19)setRadius(radiusInput.valueAsNumber)});
 radiusInput.addEventListener('change',()=>setRadius(radiusInput.value===''?state.radius:radiusInput.valueAsNumber));
 radiusInput.addEventListener('blur',()=>{radiusInput.value=String(state.radius)});
 $$('.swatch').forEach(btn=>btn.addEventListener('click',()=>setColor(btn.dataset.color)));
 handle.setAttribute('role','slider');handle.setAttribute('aria-valuemin','100');handle.setAttribute('aria-orientation','horizontal');
 let drag=null;
 handle.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;drag={x:e.clientX,width:state.width,id:e.pointerId};handle.setPointerCapture(e.pointerId);e.preventDefault()});
 handle.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId)setWidth(drag.width+e.clientX-drag.x)});
 function stop(e){if(drag?.id===e.pointerId)drag=null}
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>handle.addEventListener(type,stop));
 handle.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setWidth(e.key==='Home'?100:e.key==='End'?maxWidth():state.width+(e.key==='ArrowRight'?1:-1)*(e.shiftKey?10:1))}});
 $('#reset-demo').addEventListener('click',()=>{setWidth(168);setRadius(8);setColor('#7555dc')});
 const observer=new ResizeObserver(()=>{if(!$('.artboard-content').clientWidth)return;widthInput.max=codeWidth.max=String(maxWidth());setWidth(state.width)});observer.observe($('.artboard-content'));
 setWidth(168);setRadius(8);setColor('#7555dc');
 const dialog=$('#motion-dialog'),frame=$('#motion-frame');
 $('#motion-open').addEventListener('click',()=>{frame.src='assets/brand-motion.html';dialog.showModal()});
 $('#motion-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{frame.removeAttribute('src');$('#motion-open').focus()});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
  const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('visible');reveal.unobserve(entry.target)}})},{threshold:.06});
  $$('.reveal').forEach(el=>{el.classList.add('pending');reveal.observe(el)});
 }
 setLanguage(read('pincel-lang','pt'));setTheme(root.dataset.theme,false);
})();
