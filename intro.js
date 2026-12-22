/* Three-dimensional orbital entry. All cards are derived from actual catalog records. */
(function(){
 const intro=document.querySelector('#intro-gate');if(!intro)return;
 const isHome=!location.hash||location.hash==='#discover';
 if(!isHome){intro.hidden=true;return}
 const group=intro.querySelector('.intro-orbit'),portrait=intro.querySelector('.intro-portrait'),person=intro.querySelector('.intro-person'),status=intro.querySelector('.intro-status'),file=intro.querySelector('.intro-file');
 const defaultPortrait=intro.dataset.portrait||'';
 let motionCanvas=portrait.querySelector('.intro-person-motion');const openPose=new Image();let usingDefault=false,rig=null,headTurn=null;
 let own='';try{own=localStorage.getItem('cj-benchmark-portrait')||''}catch{}
 function setPortrait(src){if(!src)return;if(rig){headTurn?.destroy();headTurn=null;rig.destroy();rig=null;const fresh=motionCanvas.cloneNode(false);motionCanvas.replaceWith(fresh);motionCanvas=fresh}portrait.classList.remove('rigged','morphing');person.src=src;usingDefault=src===defaultPortrait;portrait.classList.add('has-portrait')}
 function readyRig(){
  if(!usingDefault||reduced||closing||rig||!person.complete||!person.naturalWidth||!openPose.complete||!openPose.naturalWidth)return;
  rig=window.createCJPortraitRig?.(person,motionCanvas,openPose)||null;
  if(!rig){const fresh=motionCanvas.cloneNode(false);motionCanvas.replaceWith(fresh);motionCanvas=fresh;rig=window.createCJSoftwareRig?.(person,motionCanvas,openPose)||null}
  if(rig){headTurn=window.createCJHeadTurn?.(motionCanvas,person)||null;portrait.classList.add('rigged');renderPose(idleState(performance.now()),true)}
 }
 function renderPose(pose,force=false){
  if(!rig)return;
  rig.render({...pose,rigidHead:!!headTurn},force);
  if(headTurn)headTurn.render(pose);
 }
 if(own||defaultPortrait)setPortrait(own||defaultPortrait);
 const lookup=[...CATALOG_PHOTOS,...LINKED_SEED];
 const refs=['bmw-m70-ext','bmw-i7-cockpit','eqs450-door','lm-exec-rear','taycan-sport-ext2','kia-gt-ext','volvo-perf-int','range-suite','batur-coupe-ext','bentley','009-2024-ext','009-grand-cabin','x9-2025-ext','x9-702-door','door','range-detail','hyundai','genesis','polestar','lucid','eqs450-cockpit','taycan-cross-ext','lm-exec-ext','volvo-ext','batur-one-int','009-original-cabin','x9-long-seats','range-auto-ext','eqs-amg-interior','kia-front','polestar-rear','taycan-turbos-door','batur-conv-ext','lm-exec-front','volvo-rear','bmw-m70-ext2','range-table','009-grand-collector-ext','x9-2025-cabin','eqs450-rear'];
 const chosen=[...refs.map(id=>lookup.find(x=>x.id===id)).filter(Boolean),...lookup.filter(x=>!refs.includes(x.id))];
 const mobile=innerWidth<750,count=mobile?44:64;
 const wires=document.createElement('canvas');wires.className='sphere-wires';wires.setAttribute('aria-hidden','true');intro.querySelector('.intro-world').prepend(wires);
 const ctx=wires.getContext('2d');const ping=document.createElement('div');ping.className='contact-ping';ping.setAttribute('aria-hidden','true');intro.append(ping);
 let activeTouch=null,lastCycle=-1;
 let gaze={x:0,y:0},lastPose=null,lastLookTime=0,pointer=null;
 function lookAt(target){
  if(!target)return {x:0,y:0};
  const b=portrait.getBoundingClientRect(),cw=Math.min(b.width,b.height*1000/1774),ch=cw*1774/1000;
  const eyeX=b.left+b.width*.5,eyeY=b.top+(b.height-ch)*.5+ch*(.058+.885*.089);
  return {x:Math.tanh((target.x-eyeX)/Math.max(60,cw*.52)),y:Math.tanh((target.y-eyeY)/Math.max(60,ch*.38))};
 }
 function easeGaze(target,time){
  const dt=lastLookTime?Math.min(50,Math.max(0,time-lastLookTime)):16;lastLookTime=time;
  const k=1-Math.exp(-dt/115);
  gaze.x+=(target.x-gaze.x)*k;gaze.y+=(target.y-gaze.y)*k;
  return gaze;
 }

 const cards=chosen.slice(0,count).map((item,index)=>{
   // Equal-area Fibonacci lattice covers the entire sphere, not just three rings.
   const uy=1-2*(index+.5)/count,rad=Math.sqrt(1-uy*uy),angle=index*Math.PI*(3-Math.sqrt(5));
   const point=[rad*Math.cos(angle),uy,rad*Math.sin(angle)];
   const v=item.vehicleId?VEHICLES.find(v=>v.id===item.vehicleId):null;
   const model=v?.model||item.model,part=item.categories[0],element=document.createElement('div');
   const isData=index%7===3||index%11===5;
   element.className='orbit-card '+(isData?'orbit-data ':index%5===1?'orbit-dark ':'')+'sphere-card';
   if(isData){let meta=document.createElement('div');meta.className='orbit-data-content';
     let brand=document.createElement('small');brand.textContent=item.brand.toUpperCase();
     let title=document.createElement('b');title.textContent=model;
     let detail=document.createElement('span');detail.textContent=item.detail;
     let line=document.createElement('i');line.textContent=(item.year||'')+' / '+part;
     meta.append(brand,title,detail,line);element.append(meta);
   }else{let im=document.createElement('img');im.src=refs.includes(item.id)?'assets/orbit/'+item.id+'.jpg':item.image;im.alt='';im.decoding='sync';element.append(im);
    let copy=document.createElement('div');copy.className='orbit-copy';let b=document.createElement('strong');b.textContent=item.brand+' '+model;let tag=document.createElement('span');tag.textContent=part;copy.append(b,tag);element.append(copy)}
   group.append(element);
   return {element,point,index,x:0,y:0,z:0,roll:0,yaw:0,pitch:0,scale:1};
 });
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let closing=false,raf=0,start=performance.now(),oldOverflow=document.body.style.overflow;
 const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
 function idleState(time){
  const t=(time-start)/1000,cycle=Math.floor(t/3.8),p=(t%3.8)/3.8;
  const side=cycle%2?'right':'left',dir=side==='left'?-1:1;
  const reach=smooth((p-.075)/.34)*(1-smooth((p-.64)/.30));
  const wave=Math.sin(t*Math.PI/3.8);
  return {left:.025+(side==='left'?.90*reach:0),right:.025+(side==='right'?.90*reach:0),
   lean:.013*wave+.025*dir*reach,nod:.035*wave+.075*dir*reach,bounce:.004+.005*Math.sin(t*2)**2,
   side,cycle,reach};
 }
 function rotate(point,clock){
  const [x,y,z]=point,cs=Math.cos(clock),sn=Math.sin(clock),x1=x*cs-z*sn,z1=x*sn+z*cs;
  const tilt=.23,tx=y*Math.cos(tilt)-z1*Math.sin(tilt),tz=y*Math.sin(tilt)+z1*Math.cos(tilt);
  const roll=-.12;return [x1*Math.cos(roll)-tx*Math.sin(roll),x1*Math.sin(roll)+tx*Math.cos(roll),tz];
 }
 const perspective=1300;
 function project(x,y,z,w,h){const f=perspective/(perspective-z);return [w/2+x*f,h*.48+(h*.50+y-h*.48)*f]}
 function globe(clock,r,w,h){
  if(wires.width!==w||wires.height!==h){wires.width=w;wires.height=h}
  ctx.clearRect(0,0,w,h);ctx.lineWidth=.75;
  function line(fn){let last=null;
   for(let i=0;i<=72;i++){const q=rotate(fn(i/72*Math.PI*2),clock),v=project(q[0]*r,q[1]*r,q[2]*r,w,h);if(last){ctx.strokeStyle='rgba(226,240,245,'+(q[2]>0?.095:.035)+')';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...v);ctx.stroke()}last=v}
  }
  for(const y of [-.76,-.39,0,.39,.76]){const d=Math.sqrt(1-y*y);line(a=>[d*Math.cos(a),y,d*Math.sin(a)])}
  for(let i=0;i<6;i++){const phi=i*Math.PI/6;line(a=>[Math.sin(a)*Math.cos(phi),Math.cos(a),Math.sin(a)*Math.sin(phi)])}
 }
 function handScreen(pose){
  if(!rig||!window.cjHandAnchor)return null;
  const b=portrait.getBoundingClientRect(),width=Math.min(b.width,b.height*1000/1774),height=width*1774/1000;
  const anchor=window.cjHandAnchor(pose.side,pose);
  return {x:b.left+(b.width-width)/2+anchor.x*width,y:b.bottom-(b.height-height)/2-height+anchor.y*height};
 }

 person.addEventListener('load',readyRig);openPose.addEventListener('load',readyRig);openPose.src='assets/cj-portrait-open.png';

 document.body.style.overflow='hidden';
 function draw(time){
  if(closing)return;
  const w=innerWidth,h=innerHeight,small=w<750,clock=reduced?0:(time-start)*.00031;
  const r=Math.min(w*(small?.435:.43),h*.395),pose=idleState(time),hand=handScreen(pose);
  // The globe is mathematically spherical, including its rear hemisphere.
  for(const c of cards){
   const [xx,yy,zz]=rotate(c.point,clock);
   const x=xx*r,y=yy*r,z=zz*r;
   const roll=xx*15+((c.index%5)-2)*3,yaw=-xx*31,pitch=yy*19;
   const scale=small?.91:1;
   Object.assign(c,{x,y,z,roll,yaw,pitch,scale});
  }
  const dir=pose.side==='left'?-1:1;
  if(lastCycle!==pose.cycle){if(activeTouch)activeTouch.element.classList.remove('touch-card');activeTouch=null;lastCycle=pose.cycle}
  if(hand&&pose.reach>.025&&!activeTouch){
    // Select a passing card on the correct hemisphere and align its near
    // edge with the real animated palm, without touching the face.
    const reachPose={...pose,[pose.side]:.925},target=handScreen(reachPose);
    let score=Infinity;
    for(const c of cards){
     if(c.x*dir<0||c.z<-.10*r)continue;
     const v=project(c.x,c.y,c.z,w,h),d=Math.hypot(v[0]-target.x-dir*36,v[1]-target.y)+Math.abs(c.z-75)*.20;
     if(d<score){score=d;activeTouch=c}
    }
  }
  const contact=hand&&activeTouch?smooth((pose.reach-.18)/.64):0;
  if(activeTouch&&!hand){activeTouch.element.classList.remove('touch-card');activeTouch=null}
  if(activeTouch&&hand){
    const c=activeTouch,f=perspective/(perspective-65),cardW=Math.min(small?w*.12:w*.064,96),edge=cardW*.51;
    const targetX=(hand.x-w/2)/f+dir*edge,targetY=(hand.y-h*.48)/f-h*.02;
    Object.assign(c,{x:lerp(c.x,targetX,contact),y:lerp(c.y,targetY,contact),z:lerp(c.z,65,contact),yaw:lerp(c.yaw,0,contact),pitch:lerp(c.pitch,0,contact),roll:lerp(c.roll,dir*3,contact),scale:lerp(c.scale,1.16,contact)});
    c.element.classList.toggle('touch-card',contact>.64);
    c.element.style.setProperty('--contact',String(contact));
  }
  for(const c of cards){
    const depth=c.z/r,screen=project(c.x,c.y,c.z,w,h);
    // Keep a clear view of CJ's face and the full hairline; suppress only
    // foreground cards that pass directly across the head.
    const face=depth>0&&Math.abs(screen[0]-w*.5)<Math.min(80,w*.1)&&screen[1]<h*.29&&screen[1]>h*.085;
    c.opacity=face?.16:depth<0?.37+.27*(depth+1):.78+.22*depth;
    if(c===activeTouch)c.opacity=lerp(c.opacity,1,contact);
    c.element.style.zIndex=String(Math.round(500+c.z));
    c.element.style.opacity=String(c.opacity);
    c.element.style.transform='translate(-50%,-50%) translate3d('+c.x+'px,'+c.y+'px,'+c.z+'px) rotateY('+c.yaw+'deg) rotateX('+c.pitch+'deg) rotateZ('+c.roll+'deg) scale('+c.scale+')';
  }
  if(hand&&contact>.72){ping.style.opacity=String(smooth((contact-.72)/.28));ping.style.left=hand.x+'px';ping.style.top=hand.y+'px';ping.style.transform='translate(-50%,-50%) scale('+(.8+.25*Math.sin((time-start)*.008))+')'}else ping.style.opacity='0';
  // Look directly at the active orbit card, leading the hand movement.
  // While there is no active reach, a moving pointer can attract attention.
  let target=null,weight=1;
  if(activeTouch&&hand){const point=project(activeTouch.x,activeTouch.y,activeTouch.z,w,h);target={x:point[0],y:point[1]};weight=1-smooth((.20-pose.reach)/.20)}
  else if(pointer&&time-pointer.at<1100){target=pointer;weight=.52}
  const aimed=lookAt(target),look=easeGaze({x:aimed.x*weight,y:aimed.y*weight},time);
  pose.lookX=look.x;pose.lookY=look.y;
  pose.nod+=look.x*.10;
  lastPose={...pose};
  renderPose(pose);
  // Wireframe is intentionally understated; it explains the 3D volume.
  if(!draw.lastWire||time-draw.lastWire>42){globe(clock,r,w,h);draw.lastWire=time}
  if(!reduced)raf=requestAnimationFrame(draw);
 }

 raf=requestAnimationFrame(draw);
 function finish(skip=false,clickPoint=null){
  if(closing)return;closing=true;cancelAnimationFrame(raf);
  try{sessionStorage.setItem('cj-intro-shown','1')}catch{}
  function done(){intro.hidden=true;document.body.style.overflow=oldOverflow;if(rig){headTurn?.destroy();headTurn=null;rig.destroy();rig=null}}
  if(reduced||skip){done();return}
  // Single master clock: all three actions begin together on the click.
  const duration=820,t0=performance.now(),from=lastPose||idleState(t0),clicked=clickPoint?lookAt(clickPoint):{x:from.lookX||0,y:from.lookY||0};
  intro.classList.add('gesturing','exploding','entering');ping.style.opacity='0';if(activeTouch)activeTouch.element.classList.remove('touch-card');
  if(!rig&&usingDefault&&motionCanvas&&window.animateCJPortrait&&openPose.complete&&openPose.naturalWidth){
    portrait.classList.add('morphing');
    if(!window.animateCJPortrait(person,motionCanvas,openPose,570))portrait.classList.remove('morphing');
  }
  const paths=cards.map((c,i)=>{
    const a=Math.atan2(c.y,c.x)+(i%2===0?.105:-.105),r=Math.hypot(innerWidth,innerHeight)*1.05;
    return {c,x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r,z:c.z+450,roll:c.roll+(i%2===0?105:-115)};
  });
  function frame(now){
    const t=clamp((now-t0)/duration),opening=1-Math.pow(1-t,2.65),travel=1-Math.pow(1-t,2.35);
    // The eyes/head acknowledge the clicked position immediately while both
    // hands open and the data flies out; then relax as the scene dissolves.
    const glance=smooth(t/.20),release=1-smooth((t-.35)/.65);
    const lookX=lerp(from.lookX||0,clicked.x,glance)*release,lookY=lerp(from.lookY||0,clicked.y,glance)*release;
    renderPose({left:lerp(from.left,1,opening),right:lerp(from.right,1,opening),lean:from.lean*(1-opening),nod:lerp(from.nod,lookX*.12,glance)*release,bounce:from.bounce*(1-opening),lookX,lookY,phase:t});
    for(const {c,x,y,z,roll} of paths){
      c.element.style.opacity=String((c.opacity??1)*(1-smooth(t)));
      c.element.style.transform='translate(-50%,-50%) translate3d('+lerp(c.x,x,travel)+'px,'+lerp(c.y,y,travel)+'px,'+lerp(c.z,z,travel)+'px) rotateY('+lerp(c.yaw,c.yaw+35,travel)+'deg) rotateX('+c.pitch+'deg) rotateZ('+lerp(c.roll,roll,travel)+'deg) scale('+lerp(c.scale,1.05,travel)+')';
    }
    // Blend through the opening gesture, not after it; no hold, no cut.
    intro.style.opacity=String(1-Math.pow(t,1.6));wires.style.opacity=String(1-travel);
    if(t<1)raf=requestAnimationFrame(frame);else done();
  }
  raf=requestAnimationFrame(frame);
 }

 intro.addEventListener('pointermove',event=>{if(event.pointerType==='mouse'&&!event.target.closest('[data-portrait-control], [data-language-control]'))pointer={x:event.clientX,y:event.clientY,at:performance.now()}});
 intro.addEventListener('pointerleave',()=>{pointer=null});
 intro.addEventListener('click',event=>{if(event.target.closest('[data-portrait-control], [data-language-control]'))return;finish(!!event.target.closest('.intro-skip'),event.detail?{x:event.clientX,y:event.clientY}:null)});
 intro.querySelector('.intro-enter').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();finish()}});
 document.addEventListener('keydown',event=>{if(!intro.hidden&&event.key==='Escape')finish(true)});
 intro.querySelector('.intro-tool').addEventListener('click',event=>{event.stopPropagation();file.click()});
 file.addEventListener('change',()=>{let f=file.files?.[0];if(!f)return;if(!f.type.startsWith('image/')||f.size>3*1024*1024){status.textContent='Choose a PNG, JPG or WebP under 3 MB.';status.hidden=false;return}let r=new FileReader();r.onload=()=>{setPortrait(r.result);try{localStorage.setItem('cj-benchmark-portrait',r.result);status.textContent='Portrait added to this browser.'}catch{status.textContent='Portrait displayed for this visit.'}status.hidden=false;setTimeout(()=>status.hidden=true,3000)};r.readAsDataURL(f)});
 intro.hidden=false;
})();
