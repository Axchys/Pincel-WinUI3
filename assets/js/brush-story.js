'use strict';
(() => {
 const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
 const out=t=>1-(1-clamp(t))**3;
 // Path is computed in viewport coordinates from the actual two docks.
 // No guessed hard-coded coordinates for the hero artwork or footer.
 function computePose(scroll,W,H,extent,hero,footer,edge,chapter=0){
   const home={x:hero.x,y:hero.y-scroll,size:hero.size,rotation:0,squash:0};
   const end={x:footer.x,y:footer.y-scroll,size:footer.size,rotation:0,squash:0};
   // On phones the starting box is below the headline; let it enter view
   // before the brush leaps. Desktop starts as soon as the page moves.
   const launchStart=Math.max(12,hero.y-H*.63);
   const launchEnd=launchStart+clamp(H*.46,230,440);
   const max= Math.max(0,extent-H);
   const landingStart=Math.max(launchEnd+1,Math.min(max-1,footer.y-H*1.05));
   const landingEnd=Math.max(landingStart+1,Math.min(max,footer.y-H*.43));
   const journey=clamp((scroll-launchEnd)/Math.max(1,landingStart-launchEnd));
   const mobile=W<761;
   // Keep the cruising brush in a right-hand corridor. On wide displays
   // the actual free gutter takes priority; on narrow screens the actor
   // stays mostly on the edge instead of crossing the reading column.
   const pulse=clamp(chapter);
   const baseSize=mobile?clamp(W*.34,108,158):clamp(W*.245,245,390);
   const cruiseSize=baseSize*(1+.035*pulse);
   const theta=journey*Math.PI*6;
   // The actual painted mark occupies about .8 of the SVG box at a tilt.
   const margin=cruiseSize*.43+12;
   const gutterSweep=Math.max(0,edge-2*margin);
   const sweep=Math.min(W/3,520,gutterSweep>=40?gutterSweep:W*(mobile?.14:.17),Math.max(0,W-2*margin));
   const middle=W-margin-sweep/2,amplitude=sweep/2;
   const cruise={
    x:middle+amplitude*Math.cos(theta),
    y:clamp(H*(.47+.076*Math.sin(theta-.45)+.04*pulse),H*.30,H*.72),
    size:cruiseSize,rotation:16*Math.sin(theta)-4*Math.cos(theta),squash:.035*pulse
   };
   if(scroll<=launchStart)return{...home,phase:'home',launchStart,launchEnd,landingStart,landingEnd};
   if(scroll<launchEnd){
     const p=clamp((scroll-launchStart)/(launchEnd-launchStart));
     // Compression, launch, arc, and easing into the cruise pose.
     const time=clamp((p-.10)/.90),move=smooth(time),arc=4*time*(1-time);
     const coil=Math.sin(Math.PI*clamp(p/.16))*(p<.16?1:0);
     return{
      x:mix(home.x,cruise.x,move)+arc*Math.min(W*.035,42),
      y:mix(home.y,cruise.y,move)-arc*Math.min(H*.24,166)+coil*15,
      size:mix(home.size,cruise.size,move)*(1+.11*arc+.065*coil),
      rotation:mix(0,cruise.rotation,move)-arc*36+coil*7,
      squash:coil*.13-arc*.055,phase:'launch',launchStart,launchEnd,landingStart,landingEnd
     };
   }
   if(scroll<landingStart)return{...cruise,phase:'cruise',launchStart,launchEnd,landingStart,landingEnd};
   if(scroll<landingEnd){
     const p=clamp((scroll-landingStart)/(landingEnd-landingStart));
     // A downward-accelerating fall reaches the dock, compresses once and
     // rebounds by a few pixels. The final position uses the live dock.
     const contact=.84,flight=clamp(p/contact),t=smooth(flight);
     const arc=4*flight*(1-flight),fall=flight*flight;
     const rebound=clamp((p-contact)/(1-contact)),bounce=4*rebound*(1-rebound);
     const impact=smooth((flight-.78)/.22)*(1-smooth(rebound/.72));
     return{x:mix(cruise.x,end.x,t),y:mix(cruise.y,end.y,fall)-arc*Math.min(125,H*.18)-bounce*9,size:mix(cruise.size,end.size,t),rotation:mix(cruise.rotation,0,t)+arc*19-bounce*4,squash:-arc*.045+impact*.13,phase:'landing',launchStart,launchEnd,landingStart,landingEnd};
   }
   return{...end,phase:'footer',launchStart,launchEnd,landingStart,landingEnd};
 }
 const TRAIL_LIFE=540;
 function trailOutline(samples,now){
   if(samples.length<2)return null;
   const length=[0];
   for(let i=1;i<samples.length;i++)length.push(length[i-1]+Math.hypot(samples[i].x-samples[i-1].x,samples[i].y-samples[i-1].y));
   if(length.at(-1)<1)return null;
   const left=[],right=[];
   for(let i=0;i<samples.length;i++){
    const p=samples[i],a=samples[Math.max(0,i-1)],b=samples[Math.min(samples.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,magnitude=Math.hypot(dx,dy);
    // At a reversal the central difference may vanish. Fall back to
    // an adjacent segment rather than introducing a discontinuous normal.
    const incoming=Math.hypot(p.x-a.x,p.y-a.y)>.01;
    const fx=incoming?p.x-a.x:b.x-p.x,fy=incoming?p.y-a.y:b.y-p.y;
    const d=magnitude>0.01?magnitude:Math.hypot(fx,fy)||1;
    const nx=-(magnitude>0.01?dy:fy)/d,ny=(magnitude>0.01?dx:fx)/d;
    const age=smooth(1-(now-p.t)/TRAIL_LIFE);
    const taper=smooth(length[i]/Math.min(86,Math.max(12,length.at(-1)*.55)));
    const radius=clamp(p.size*.018,2.2,7)*age*taper;
    left.push({x:p.x+nx*radius,y:p.y+ny*radius});
    right.push({x:p.x-nx*radius,y:p.y-ny*radius});
   }
   return{left,right,alpha:.26*smooth(1-(now-samples.at(-1).t)/TRAIL_LIFE)};
 }
 // Exact critically damped spring for a fixed target over this frame.
 // Its vertical momentum is retained, independent of screen refresh rate.
 function verticalSpring(y,v,target,dt,omega=17){
   const t=clamp(dt,0,40)/1000,d=y-target,c=v+omega*d,e=Math.exp(-omega*t);
   return{y:target+(d+c*t)*e,v:(v-omega*c*t)*e};
 }
 function readability(p,rects,resting){
   const rx=p.size*.40+8,ry=p.size*.45+8;
   const area=4*rx*ry;
   let coverage=0;
   for(const r of rects){
    if(r.width<=0||r.height<=0)continue;
    const w=Math.max(0,Math.min(p.x+rx,r.right)-Math.max(p.x-rx,r.left));
    const h=Math.max(0,Math.min(p.y+ry,r.bottom)-Math.max(p.y-ry,r.top));
    if(w&&h)coverage=Math.max(coverage,w*h/Math.min(area,r.width*r.height));
   }
   const overlap=smooth(coverage*1.65);
   return mix(1,.24,overlap)*mix(1,.55,clamp(resting)*overlap);
 }
 if(typeof module==='object'&&module.exports){module.exports={computePose,trailOutline,verticalSpring,readability,clamp,smooth};return}
 const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
 const root=document.documentElement,scene=$('#brush-scene'),actor=$('#brush-actor'),canvas=$('#brush-trail'),homeDock=$('#hero-brush-dock'),footerDock=$('#footer-brush-dock'),signature=$('#brush-signature'),heroReplay=$('#replay-hero'),footerReplay=$('#signature-replay');
 const model=window.PincelActor;
 if(!scene||!actor||!homeDock||!footerDock||!model)return;
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const ctx=canvas.getContext('2d');
 const chapters=['#experiencia','#recursos','#ferramentas','#inteligencia','.learning-banner','#download'].map($).filter(Boolean);
 const targets=$$('[data-brush-reveal],[data-brush-heading]').map(el=>({el,progress:0}));
 const readingNodes=$$('main h1,main h2,main h3,main h4,main p,main li,main summary,main a,main button,main input,main select,main .editor,main .feature-visual,main .lab-demo,main .learning-preview,main .rail-card,.footer .paint-studio');
 let raf=0,current=null,lastTime=0,previousScroll=scrollY,velocity=0,introTime=0,introStarted=false,assembled=false,mode='home',replayMode=null,points=[],canvasW=0,canvasH=0,ratio=1,lastFrame=0,lastBend=0,paintPose=null,verticalSpeed=0,opacity=1,lastScrollAt=0,readingRects=[],readingScroll=NaN,readingWidth=0,readingHeight=0;
 const dock=(el,size)=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+scrollY+r.height/2,size:Math.min(size,r.width*.95,r.height*.95),rect:r}};
 function getLayout(){
   const W=root.clientWidth||innerWidth,H=innerHeight,hr=homeDock.getBoundingClientRect(),fr=footerDock.getBoundingClientRect();
   const homeSize=clamp(Math.min(hr.width,hr.height)*.68,130,315);
   const footerSize=clamp(W*.17,112,220);
   const wrap=$('.hero.wrap'),wr=wrap.getBoundingClientRect(),pad=parseFloat(getComputedStyle(wrap).paddingRight)||20;
   const edge=Math.max(13,W-wr.right+pad);
   return{W,H,hero:dock(homeDock,homeSize),footer:dock(footerDock,footerSize),edge,extent:root.scrollHeight};
 }
 function resizeCanvas(W,H){if(canvasW===W&&canvasH===H)return;canvasW=W;canvasH=H;ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);if(ctx)ctx.setTransform(ratio,0,0,ratio,0,0);points=[]}
 function request(){if(!raf&&!media.matches)raf=requestAnimationFrame(update)}
 function paintActor(p){
   const squash=clamp(p.squash,-.18,.2);
   actor.style.transform='translate3d('+(p.x-256).toFixed(3)+'px,'+(p.y-256).toFixed(3)+'px,0) rotate('+p.rotation.toFixed(3)+'deg) scale('+(p.size/512*(1+squash*.65)).toFixed(6)+','+(p.size/512*(1-squash)).toFixed(6)+')';
 }
 function tip(p){const r=p.rotation*Math.PI/180,dx=-60/512*p.size,dy=215/512*p.size;return{x:p.x+dx*Math.cos(r)-dy*Math.sin(r),y:p.y+dx*Math.sin(r)+dy*Math.cos(r)}}
 function paintTrail(now,p,moving){
   if(!ctx)return;
   const q=tip(p),last=points.at(-1);
   if(moving&&(!last||Math.hypot(q.x-last.x,q.y-last.y)>1.5)){
     if(last&&Math.hypot(q.x-last.x,q.y-last.y)>200)points=[];
     points.push({...q,t:now,size:p.size});
   }
   points=points.filter(q=>now-q.t<TRAIL_LIFE).slice(-96);
   ctx.clearRect(0,0,canvasW,canvasH);
   const ribbon=trailOutline(points,now);
   if(!ribbon)return;
   const {left,right,alpha}=ribbon;
   // Draw a single, tapered shape using midpoint Béziers, instead of many
   // translucent line segments that overlap into visible dots at low speed.
   const side=vertices=>{
    for(let i=1;i<vertices.length-1;i++){
     const a=vertices[i],b=vertices[i+1];
     ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);
    }
    const end=vertices.at(-1);ctx.lineTo(end.x,end.y);
   };
   ctx.fillStyle=root.dataset.theme==='light'?'#8b6cdd':'#b69bff';
   ctx.globalAlpha=alpha;
   ctx.beginPath();ctx.moveTo(left[0].x,left[0].y);side(left);
   const head=points.at(-1),prev=points.at(-2),dx=head.x-prev.x,dy=head.y-prev.y,d=Math.hypot(dx,dy)||1;
   const radius=Math.hypot(left.at(-1).x-head.x,left.at(-1).y-head.y);
   const cap=right.at(-1);
   ctx.quadraticCurveTo(head.x+dx/d*radius*1.6,head.y+dy/d*radius*1.6,cap.x,cap.y);
   side(right.slice().reverse());ctx.closePath();ctx.fill();ctx.globalAlpha=1;
 }
 function resetTrail(){points=[];ctx?.clearRect(0,0,canvasW,canvasH)}
 function revealTargets(H){
   targets.forEach(item=>{
    if(item.progress>=1)return;
    const r=item.el.getBoundingClientRect(),distance=Math.min(Math.max(r.height*.62,130),H*.58);
    item.progress=Math.max(item.progress,smooth((H*.94-r.top)/distance));
    item.el.style.setProperty('--ink-hidden',((1-item.progress)*100).toFixed(2)+'%');
    item.el.classList.toggle('brush-pending',item.progress<.999);
    if(item.progress>=.999){item.progress=1;item.el.classList.remove('brush-pending')}
   });
 }
 function setReduced(){
   if(media.matches){
    cancelAnimationFrame(raf);raf=0;paintPose=null;verticalSpeed=0;opacity=1;actor.style.opacity="1";canvas.style.opacity="1";root.classList.remove('brush-story-active');resetTrail();
    targets.forEach(({el})=>{el.classList.remove('brush-pending');el.style.removeProperty('--ink-hidden')});
   }else{root.classList.add('brush-story-active');current=null;lastTime=0;request()}
 }
 window.PincelFlight={
  hold(x,y,pressure=.5){paintPose={x,y,pressure};request()},
  release(){paintPose=null;request()}
 };
 function replay(which){
   if(media.matches||which!==mode)return;
   introTime=0;introStarted=true;assembled=false;replayMode=which;lastTime=performance.now();request();
 }
 function update(now=performance.now()){
   raf=0;if(media.matches)return;
   const dt=lastTime?clamp(now-lastTime,1,40):16;lastTime=now;
   const {W,H,hero,footer,edge,extent}=getLayout(),scroll=Math.max(0,scrollY),delta=scroll-previousScroll;previousScroll=scroll;
   // Chapters are approached with a gentle shift and spring-like bristle motion.
   let pulse=0;chapters.forEach(el=>{const offset=(el.getBoundingClientRect().top-H*.48)/Math.max(85,H*.15);pulse=Math.max(pulse,Math.exp(-offset*offset)*.9)});
   const target=computePose(scroll,W,H,extent,hero,footer,edge,pulse);
   if(paintPose){
    const size=clamp(W*.12,105,150),rotation=24,r=rotation*Math.PI/180,dx=-60/512*size,dy=215/512*size;
    Object.assign(target,{x:paintPose.x-dx*Math.cos(r)+dy*Math.sin(r),y:paintPose.y-dx*Math.sin(r)-dy*Math.cos(r),size,rotation,squash:paintPose.pressure*.06,phase:'painting'});
   }
   const oldMode=mode;mode=target.phase;const airborne=mode==='launch'||mode==='cruise'||mode==='landing';
   scene.classList.toggle('is-airborne',airborne);
   scene.classList.toggle('is-painting',mode==='painting');
   scene.classList.toggle('is-cruising',mode==='cruise');
   heroReplay.disabled=mode!=='home';footerReplay.disabled=mode!=='footer';
   resizeCanvas(W,H);
   if(!current||Math.abs(delta)>H*1.4){current={...target};verticalSpeed=0;resetTrail()}
   // No position lag inside either docking box. While flying, soften the
   // camera-relative route using a refresh-rate independent exponential.
   const homeOrFooter=mode==='home'||mode==='footer';
   const transitioned=oldMode!==mode;
   const alpha=mode==='painting'?1:homeOrFooter?(transitioned?.32:Math.min(1,1-Math.exp(-dt/34))):1-Math.exp(-dt/90);
   velocity=mix(velocity,clamp(delta/dt,-4,4),1-Math.exp(-dt/95));
   if(Math.abs(delta)>.4)lastScrollAt=now;
   for(const key of ['x','size','rotation','squash'])current[key]=mix(current[key],target[key],alpha);
   if(airborne){
    const gravity=clamp(velocity,0,4)*(mode==='cruise'?6:2);
    const spring=verticalSpring(current.y,verticalSpeed,target.y+gravity,dt,mode==='landing'?22:17);
    current.y=spring.y;verticalSpeed=spring.v;
    current.rotation+=clamp(velocity*-2,-9,9)*(1-alpha);
   }else{
    current.y=mix(current.y,target.y,alpha);verticalSpeed=0;
   }
   if(homeOrFooter&&Math.abs(current.x-target.x)+Math.abs(current.y-target.y)<.6){current.x=target.x;current.y=target.y}
   paintActor(current);
   // Respect text and controls without moving or restyling the page.
   // Measure only once per changed viewport/scroll position and reuse
   // visible rectangles while inertia settles.
   if(airborne&&(readingScroll!==scroll||readingWidth!==W||readingHeight!==H)){
    readingRects=readingNodes.map(el=>el.getBoundingClientRect()).filter(r=>r.bottom>0&&r.top<H&&r.right>0&&r.left<W);
    readingScroll=scroll;readingWidth=W;readingHeight=H;
   }
   const resting=smooth((now-lastScrollAt-130)/350);
   const desiredOpacity=airborne?readability(current,readingRects,resting):1;
   opacity=mode==='painting'?1:mix(opacity,desiredOpacity,1-Math.exp(-dt/(desiredOpacity<opacity?65:130)));
   actor.style.opacity=opacity.toFixed(3);
   canvas.style.opacity=Math.max(.12,opacity).toFixed(3);
   const visible=hero.rect.bottom>0&&hero.rect.top<H;
   if(!introStarted&&(visible||mode!=='home')){introStarted=true;introTime=mode==='home'?0:model.STILL;assembled=mode!=='home';if(assembled)model.render(model.STILL)}
   if(replayMode&&mode!==replayMode){replayMode=null;introTime=model.STILL;assembled=true;model.render(model.STILL)}
   if(introStarted&&!assembled){
    introTime=Math.min(model.STILL,introTime+dt/1000*(airborne?12:1));
    if(mode==='cruise'||mode==='landing'||(mode==='launch'&&scroll>target.launchStart+(target.launchEnd-target.launchStart)*.24))introTime=model.STILL;
    model.render(introTime);
    if(introTime>=model.STILL){assembled=true;replayMode=null}
   }
   if(assembled){
    const desired=airborne?clamp(velocity*11 + current.rotation*.7,-54,54):0;
    lastBend=mix(lastBend,mode==='painting'?14*paintPose.pressure:desired,1-Math.exp(-dt/85));
    model.fly(lastBend,Math.max(0,current.squash)*.25,Math.max(0,current.squash)*15);
   }
   // While assembling, clip to the original card. Once it launches, the
   // very same SVG is no longer clipped and may travel across the page.
   if(mode==='home'){
    const r=hero.rect;
    scene.style.clipPath='inset('+Math.max(0,r.top)+'px '+Math.max(0,W-r.right)+'px '+Math.max(0,H-r.bottom)+'px '+Math.max(0,r.left)+'px round 14px)';
   }else scene.style.clipPath='none';
   paintTrail(now,current,airborne&&(Math.abs(delta)>.4||Math.abs(velocity)>.035));
   revealTargets(H);
   const fp=smooth(clamp((scroll-target.landingStart)/Math.max(1,target.landingEnd-target.landingStart)));
   signature.style.setProperty('--signature-word-offset',((1-fp)*24).toFixed(2)+'px');
   signature.style.setProperty('--signature-word-opacity',(.48+.52*fp).toFixed(3));
   const remaining=Math.abs(current.x-target.x)+Math.abs(current.y-target.y)+Math.abs(current.size-target.size)+Math.abs(current.rotation-target.rotation)+Math.abs(current.squash-target.squash);
   if((introStarted&&!assembled)||(remaining>.35)||Math.abs(verticalSpeed)>1||Math.abs(opacity-desiredOpacity)>.008||(airborne&&now-lastScrollAt<480)||Math.abs(velocity)>.025||Math.abs(lastBend)>.12&&!airborne&&mode!=='painting'||points.length)request();
 }
 heroReplay.addEventListener('click',()=>replay('home'));footerReplay.addEventListener('click',()=>replay('footer'));
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',()=>{current=null;readingScroll=NaN;request()},{passive:true});window.addEventListener('pageshow',request);
 media.addEventListener('change',setReduced);
 if('ResizeObserver'in window)new ResizeObserver(()=>{readingScroll=NaN;request()}).observe(document.body);
 // Initialize the assembled geometry before the first visible frame.
 model.render(0);setReduced();
})();
