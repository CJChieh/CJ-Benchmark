(()=>{
'use strict';
const canvas=document.querySelector('#tunnel'), ctx=canvas.getContext('2d',{alpha:false});
const portal=document.querySelector('#portal'), world=document.querySelector('#world'), pile=document.querySelector('#memes'), pauseButton=document.querySelector('#pause');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU=Math.PI*2, INTERVAL=2000, SEG=32, RINGS=28, STEP=.95;
let W=1,H=1,D=1, active=false,paused=false,frame=0,last=0,t=0,next=0,serial=0,deck=[],creatures=[];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,q)=>a+(b-a)*q, smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const hue=(h,s,l,a=1)=>'hsla('+Math.round(h)+','+s+'%,'+l+'%,'+a+')';
function resize(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.4);canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);if(ctx){ctx.setTransform(D,0,0,D,0,0);draw(t)};layout();}
function poly(points,c){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fillStyle=c;ctx.fill();}
function line(points,c,w){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}
function ring(z,tm){
 const q=tm*.24, cx=W*(.5+.185*Math.sin(z*.29+q)+.055*Math.sin(z*.65-q*2)),cy=H*(.5+.145*Math.cos(z*.24-q*.8)+.065*Math.sin(z*.52+q));
 const scale=Math.max(W,H)*(1.04+.13*Math.sin(z*.73+q*3))/(z+.28);
 const twist=z*.25+Math.sin(z*.39+q)*.76+Math.sin(q*.8)*.65, points=[];
 const sides=3.2+.9*Math.sin(z*.18+q);
 for(let j=0;j<=SEG;j++){
 const a=j*TAU/SEG+twist,c=Math.cos(a),s=Math.sin(a);
 const sq=Math.pow(Math.pow(Math.abs(c),sides)+Math.pow(Math.abs(s),sides),-1/sides);
 const ripple=1+.16*Math.sin(j*TAU/SEG*5+z*.55+q*2)+.08*Math.cos(j*TAU/SEG*9-z*.46+q);
 points.push([cx+c*sq*scale*ripple,cy+s*sq*scale*ripple*.86]);
 }
 return points;
}
function draw(tm){
 if(!ctx)return;
 ctx.fillStyle='#060113';ctx.fillRect(0,0,W,H);
 const travel=tm*.88, phase=travel%STEP, base=Math.floor(travel/STEP),shift=tm*11;
 let far=ring((RINGS+1)*STEP-phase,tm);
 for(let i=RINGS;i>=0;i--){
 const z=i*STEP+.36-phase;if(z<=.17)continue;
 const near=ring(z,tm),index=base+i,depth=clamp(1-z/39,.25,1);
 for(let j=0;j<SEG;j++){
 const light=(j+index)%2===0, color=shift+j*11+index*9;
 const rainbow=.5+.5*Math.sin(index*.67+j*.81+tm*.43);
 const tone=light?Math.round(mix(48,83,rainbow)*depth):Math.round(mix(7,20,rainbow)*depth);
 poly([far[j],far[j+1],near[j+1],near[j]],hue(color,light?80:72,tone));
 if(j%4===0){line([far[j],near[j]],hue(color+110,100,59,.84),Math.max(.7,5/(z+.4)));line([far[j],near[j]],'#fff6',Math.max(.3,1.3/(z+.3)));}
 }
 if(index%2===0){line(near,hue(shift+index*26,100,55,.85),Math.max(.8,9/(z+.7)));line(near,'#fff7',Math.max(.3,2/(z+.6)));}
 far=near;
 }
 // Suspended chromatic loops and lobes over the warped tunnel.
 for(let k=0;k<6;k++){
 const p=(k/6+tm*.026)%1, angle=k*2.399+tm*.10, rx=W*(.5+.28*Math.cos(angle)),ry=H*(.5+.32*Math.sin(angle)),radius=(.12+p*.40)*Math.min(W,H);
 const pts=[];for(let j=0;j<=100;j++){const a=j/100*TAU;const r=radius*(.76+.24*Math.sin(a*5+tm*.55+k));pts.push([rx+Math.cos(a+angle)*r,ry+Math.sin(a+angle)*r*.6]);}
 const opacity=Math.sin(p*Math.PI)*.30;line(pts,hue(shift+k*64,100,55,opacity),4+8*p);line(pts,hue(shift+k*64+95,90,78,opacity*.8),1.1);
 }
 const grad=ctx.createRadialGradient(W*.5,H*.5,Math.min(W,H)*.12,W*.5,H*.5,Math.max(W,H)*.72);
 grad.addColorStop(0,'rgba(23,4,62,.17)');grad.addColorStop(.66,'rgba(0,0,0,0)');grad.addColorStop(1,'rgba(10,0,28,.62)');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
}
const descriptions=['Chrome cat eye planet','Impossible cat infinity loop','Stacked cat heads','Cat on rainbow banana','Spaghetti-legged cat','Rainbow cube cat','Cat in liquid spiral','Cat satellite bubble','Fractal-eared cat','Flying sphere cat','Roller coaster cat','Fisheye cat','Exploding rainbow cat','Rainbow portal cat'];
function shuffle(){deck=Array.from({length:14},(_,i)=>i);for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}}
function spawn(){
 if(!deck.length)shuffle();
 let index=deck.pop();if(reduced&&index>=12)index%=12;
 const seed=serial++, e=document.createElement('div'), scene=seed%5;
 e.className='creature'+(index>=12?' gif':'');e.setAttribute('role','img');e.setAttribute('aria-label',descriptions[index]);
 e.style.setProperty('--tile',(index%4)*100/3+'% '+Math.floor(index/4)*50+'%');e.style.setProperty('--offset',(-seed*.37)+'s');e.style.setProperty('--glow',hue(seed*83,100,58));
 if(index<12){for(const c of ['echo','echo second','sprite']){let s=document.createElement('span');s.className=c;e.append(s);}}
 else{let img=document.createElement('img');img.src=index===12?'assets/cat-world/explosion.gif':'assets/cat-world/portal.gif';img.alt='';e.append(img);}
 pile.append(e);
 creatures.push({e,start:t,seed,scene,angle:seed*2.39996,dir:seed%2?1:-1,factor:.65+Math.random()*.6});
 const cap=W<700?6:8;while(creatures.length>cap)creatures.shift().e.remove();
 layout();
}
function layout(){
 for(const c of creatures){
 const age=t-c.start, appear=reduced?1:smooth(age/.8), vanish=reduced?1:1-smooth((age-12)/2.5);const move=reduced?0:age;
 const a=c.angle+move*(.10+c.seed%3*.055)*c.dir, r=.37+.12*Math.sin(move*.38+c.angle);
 let x=W*(.5+Math.cos(a)*r), y=H*(.48+Math.sin(a*1.09)*r*.86);
 let scale=(.45+.92*smooth(age/5))*(1+.18*Math.sin(move*.8+c.seed));let rot=(Math.sin(a)*39+move*12*c.dir);
 let sx=1+.14*Math.sin(move*.7),sy=1+.15*Math.cos(move*.64);
 if(c.scene===0){x=W*(.5+.28*Math.sin(a));y=H*(.5+.30*Math.cos(a));scale*=1.24;}
 if(c.scene===1){x+=W*.13*Math.sin(move*.57+c.seed);sy*=1.18;}
 if(c.scene===2){y+=H*.12*Math.cos(move*.81);rot+=move*16*c.dir;}
 if(c.scene===3){scale*=1.2+.32*Math.sin(move*.9);x=W*(.5+.18*Math.sin(a));}
 if(c.scene===4){sx*=1.27;x=W*(.5+.42*Math.sin(a));y=H*(.48+.22*Math.cos(a));}
 const size=Math.min(W*.43,H*.65,490)*c.factor*(W<700?1.35:1);
 if(reduced){scale=.85;rot=0;sx=sy=1;}
 const zoom=reduced?1:Math.max(.02,appear)*(1+.30*Math.sin(appear*Math.PI));
 c.e.style.setProperty('--size',size+'px');
 c.e.style.transform='translate3d('+(x-size/2)+'px,'+(y-size/2)+'px,0) rotate('+rot+'deg) scale('+(scale*zoom*sx)+','+(scale*zoom*sy)+')';
 c.e.style.opacity=String(appear*vanish);c.e.style.zIndex=String(10+c.seed%30);
 }
}
function loop(now){
 if(!last)last=now;const dt=Math.min(Math.max(now-last,0),100);last=now;
 if(!paused){if(!reduced){t+=dt/1000;draw(t);layout();}if(active&&now>=next){spawn();next=now+INTERVAL;}for(let i=creatures.length-1;i>=0;i--){if(!reduced&&t-creatures[i].start>14.6){creatures[i].e.remove();creatures.splice(i,1);}}}
 frame=requestAnimationFrame(loop);
}
function enter(){if(active)return;active=true;world.hidden=false;pauseButton.hidden=false;portal.classList.add('depart');setTimeout(()=>portal.hidden=true,450);spawn();next=performance.now()+INTERVAL;}
function toggle(){if(!active)return;paused=!paused;document.body.classList.toggle('paused',paused);pauseButton.setAttribute('aria-pressed',String(paused));pauseButton.textContent=paused?'▶ RESUME':'Ⅱ PAUSE';if(!paused)next=performance.now()+INTERVAL;}
pauseButton.addEventListener('click',toggle);window.addEventListener('resize',resize);window.addEventListener('keydown',e=>{if(e.key==='Escape')location.href='index.html#discover';});
window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));window.addEventListener('pageshow',e=>{if(e.persisted){last=0;frame=requestAnimationFrame(loop);}});
resize();frame=requestAnimationFrame(loop);if(reduced){portal.hidden=true;enter();toggle();}else{setTimeout(()=>portal.classList.add('open'),2800);setTimeout(enter,4050);}
})();
