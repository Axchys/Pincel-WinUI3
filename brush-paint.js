'use strict';
(() => {
 const $=q=>document.querySelector(q), canvas=$('#paint-canvas'),grab=$('#paint-grab');
 if(!canvas||!grab)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const paper=canvas.parentElement,undo=$('#paint-undo'),clear=$('#paint-clear'),save=$('#paint-save'),size=$('#paint-size'),cursor=$('.paint-keyboard-cursor');
 const colors=[...document.querySelectorAll('.paint-color')],W=canvas.width,H=canvas.height;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let color=colors[0].dataset.paintColor,strokes=[],active=null,drag=null,keyboard=false,keyPoint={x:W/2,y:H/2,p:.5};
 const pressure=e=>e.pointerType==='pen'&&e.pressure>0?e.pressure:.5;
 const flight=()=>window.PincelFlight;
 function sync(){
  const has=strokes.length>0;paper.classList.toggle('has-ink',has);
  undo.disabled=clear.disabled=save.disabled=!has;
 }
 function width(stroke,p){return stroke.size*(.52+.96*p)}
 function dot(stroke,p){
  ctx.fillStyle=stroke.color;ctx.beginPath();ctx.arc(p.x,p.y,width(stroke,p.p)/2,0,Math.PI*2);ctx.fill();
 }
 function segment(stroke,a,b){
  ctx.strokeStyle=stroke.color;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=width(stroke,(a.p+b.p)/2);
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
 }
 function redraw(){
  ctx.clearRect(0,0,W,H);
  for(const stroke of strokes){
   dot(stroke,stroke.points[0]);
   for(let i=1;i<stroke.points.length;i++)segment(stroke,stroke.points[i-1],stroke.points[i]);
  }
  sync();
 }
 function add(p){
  if(!active){active={color,size:Number(size.value),points:[p]};strokes.push(active);dot(active,p);sync();return}
  const last=active.points.at(-1);
  if(Math.hypot(p.x-last.x,p.y-last.y)<.25)return;
  active.points.push(p);segment(active,last,p);
 }
 function sample(e){
  const rect=canvas.getBoundingClientRect(),x=e.clientX,y=e.clientY;
  if(x<rect.left||x>rect.right||y<rect.top||y>rect.bottom){active=null;return}
  add({x:(x-rect.left)/rect.width*W,y:(y-rect.top)/rect.height*H,p:pressure(e)});
 }
 function stopKeyboard(){keyboard=false;active=null;flight()?.release()}
 function start(e){
  if(e.button!==0||!e.isPrimary||drag)return;
  stopKeyboard();
  drag={id:e.pointerId,target:e.currentTarget};
  e.currentTarget.setPointerCapture(e.pointerId);
  flight()?.hold(e.clientX,e.clientY,pressure(e));
  sample(e);e.preventDefault();
 }
 function move(e){
  if(!drag||drag.id!==e.pointerId)return;
  const samples=e.getCoalescedEvents?.()||[];
  for(const point of samples.length?samples:[e])sample(point);
  flight()?.hold(e.clientX,e.clientY,pressure(e));
 }
 function stop(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(e.type==='pointerup')sample(e);
  const {target,id}=drag;drag=null;active=null;
  if(target.hasPointerCapture(id))target.releasePointerCapture(id);
  flight()?.release();
 }
 for(const el of [canvas,grab]){
  el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,stop);
 }
 grab.addEventListener('click',e=>{if(e.detail===0)canvas.focus()});
 function keyCursor(){
  cursor.style.left=(keyPoint.x/W*100)+'%';cursor.style.top=(keyPoint.y/H*100)+'%';
 }
 keyCursor();
 canvas.addEventListener('keydown',e=>{
  if(drag)return;
  if(e.key===' '||e.key==='Enter'){
   e.preventDefault();keyboard=!keyboard;
   if(keyboard){active=null;add({...keyPoint})}else stopKeyboard();
   return;
  }
  if(e.key==='Escape'){stopKeyboard();return}
  const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!dir)return;
  e.preventDefault();const step=e.shiftKey?32:12;
  keyPoint={x:clamp(keyPoint.x+dir[0]*step,0,W),y:clamp(keyPoint.y+dir[1]*step,0,H),p:.5};
  keyCursor();if(keyboard)add({...keyPoint});
 });
 canvas.addEventListener('blur',()=>{if(keyboard)stopKeyboard()});
 colors.forEach(btn=>btn.addEventListener('click',()=>{
  color=btn.dataset.paintColor;colors.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 }));
 undo.addEventListener('click',()=>{if(drag)return;stopKeyboard();strokes.pop();redraw()});
 clear.addEventListener('click',()=>{if(drag)return;stopKeyboard();strokes=[];redraw()});
 save.addEventListener('click',()=>{
  if(!strokes.length)return;
  const output=document.createElement('canvas');output.width=W;output.height=H;
  const out=output.getContext('2d');out.fillStyle='#f9f8f4';out.fillRect(0,0,W,H);out.drawImage(canvas,0,0);
  output.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Pincel-art.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)},'image/png');
 });
 function translate(){
  const en=document.documentElement.lang==='en';
  grab.setAttribute('aria-label',en?'Grab the brush':'Segurar o pincel');
  canvas.setAttribute('aria-label',en?'Painting canvas':'Tela de pintura');
  size.setAttribute('aria-label',en?'Brush size':'Espessura do pincel');
  $('.paint-colors').setAttribute('aria-label',en?'Colors':'Cores');
  colors.forEach((b,i)=>b.setAttribute('aria-label',(en?['Purple','Pink','Orange','Black','Green']:['Roxo','Rosa','Laranja','Preto','Verde'])[i]));
 }
 document.addEventListener('pincel:language',translate);translate();sync();
})();
