/* © 2026 Gustavo Bitencourt (Axchys). Licença Pincel de Uso Pessoal e Não Comercial. */
/* Tema, idioma e menu da página 404 (mesmas chaves de armazenamento do site). */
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
  language.innerHTML=(lang==='en'?'PT':'EN')+' <span>↗</span>';
  language.setAttribute('aria-label',lang==='en'?'Mudar para português':'Switch to English');
  nav.setAttribute('aria-label',lang==='en'?'Navigation':'Navegação');
  $('#nf-art').setAttribute('aria-label',lang==='en'?'404 — page not found':'404 — página não encontrada');
  document.title=lang==='en'?'404 — Page not found · Pincel':'404 — Página não encontrada · Pincel';
  setTheme(root.dataset.theme,false);setMenu(false);write('pincel-lang',lang);
 }
 function setTheme(value,persist=true){
  root.dataset.theme=value==='light'?'light':'dark';
  const dark=root.dataset.theme==='dark';
  $('meta[name="theme-color"]').content=dark?'#111112':'#f5f4f2';
  $('use',theme).setAttribute('href',dark?'#sun':'#moon');
  theme.setAttribute('aria-label',lang==='en'?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'Ativar tema claro':'Ativar tema escuro'));
  if(persist)write('pincel-theme',root.dataset.theme);
 }
 function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));$('use',menu).setAttribute('href',open?'#close':'#menu');menu.setAttribute('aria-label',lang==='en'?(open?'Close menu':'Open menu'):(open?'Fechar menu':'Abrir menu'))}
 language.addEventListener('click',()=>setLanguage(lang==='pt'?'en':'pt'));
 theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
 menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
 $$('#nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 matchMedia('(min-width: 761px)').addEventListener('change',()=>setMenu(false));
 setLanguage(read('pincel-lang','pt'));setTheme(root.dataset.theme,false);
})();
