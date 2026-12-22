(() => {
  'use strict';
  const canvas = document.querySelector('#tunnel'), ctx = canvas.getContext('2d', {alpha:false});
  const portal = document.querySelector('#portal'), world = document.querySelector('#world');
  const pile = document.querySelector('#memes'), pauseButton = document.querySelector('#pause');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const palette = ['#ff19e9','#42faff','#edff00','#ff7700','#66ff25','#9325ff'];
  let width, height, dpr, active = false, paused = false, frame = 0, last = 0, flight = 0, nextPop = 0;
  const INTERVAL = 2000;
  const SEG = 32, DEPTH = 25, STEP = 1.12;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    width = innerWidth; height = innerHeight;
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    if(ctx) {ctx.setTransform(dpr,0,0,dpr,0,0); draw(flight);}
  }
  function polygon(points, color) {
    ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function ring(z,t){
    const cx=width*.5+Math.sin(t*.32+z*.10)*width*.09;
    const cy=height*.5+Math.cos(t*.23+z*.13)*height*.065;
    const radius=Math.max(width,height)*1.11/(z+.18);
    const twist=z*.16+Math.sin(t*.31+z*.14)*.43+t*.11;
    const points=[];
    for(let j=0;j<=SEG;j++){
      const a=j*Math.PI*2/SEG+twist;
      const c=Math.cos(a),s=Math.sin(a);
      const squircle=Math.pow(Math.pow(Math.abs(c),3.5)+Math.pow(Math.abs(s),3.5),-1/3.5);
      points.push([cx+c*squircle*radius,cy+s*squircle*radius]);
    }
    return points;
  }
  function draw(t){
    if(!ctx)return;
    ctx.fillStyle='#090414';ctx.fillRect(0,0,width,height);
    const phase=(t*2.5)%STEP, base=Math.floor(t*2.5/STEP);
    let far=ring((DEPTH+1)*STEP-phase,t);
    for(let i=DEPTH;i>=0;i--){
      const z=i*STEP+0.24-phase;
      if(z<=.13)continue;
      const near=ring(z,t), index=base+i;
      const light=Math.max(.27,1-z/44);
      for(let j=0;j<SEG;j++){
        const white=(j+index)%2===0;
        const tint=white?Math.round(235*light):Math.round(28*light);
        polygon([far[j],far[j+1],near[j+1],near[j]],white?'rgb('+tint+','+Math.round(tint*.95)+','+Math.round(tint*.97)+')':'rgb('+tint+','+Math.round(tint*.9)+','+Math.round(tint*1.25)+')');
        if(j%4===0){
          const a=near[j],b=far[j];
          ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
          ctx.lineWidth=Math.max(1,5/(z+.4));ctx.strokeStyle=palette[(j/4+Math.floor(index/4))%palette.length];ctx.stroke();
        }
      }
      if(index%3===0){
        ctx.beginPath();ctx.moveTo(near[0][0],near[0][1]);for(let j=1;j<=SEG;j++)ctx.lineTo(near[j][0],near[j][1]);
        ctx.closePath();ctx.strokeStyle=palette[Math.floor(index/3)%palette.length];ctx.lineWidth=Math.max(1,7/(z+.6));ctx.stroke();
        ctx.lineWidth=Math.max(.7,1.8/(z+.4));ctx.strokeStyle='#fff9';ctx.stroke();
      }
      far=near;
    }
    // A second set of neon guide rails gives the corridor an optical depth cue.
    const vignette=ctx.createRadialGradient(width*.5,height*.5,Math.min(width,height)*.08,width*.5,height*.5,Math.max(width,height)*.75);
    vignette.addColorStop(0,'#b400ff18');vignette.addColorStop(.67,'#0000');vignette.addColorStop(1,'#0009');
    ctx.fillStyle=vignette;ctx.fillRect(0,0,width,height);
  }
  const captions=['NO THOUGHTS. ONLY ORBIT.','WHY IS IT SO LONG','THIS MEETING COULD HAVE BEEN A MEOW','THE WALL HAS EYES','ABSOLUTE UNIT','NO THOUGHTS. ONLY DOWNFORCE.','I HAVE ASCENDED','BREAKFAST IS SENTIENT','THE CITY BELONGS TO ME','I TOUCHED THE DATABASE','PLEASE DO NOT TAP THE GLASS','I KNOW WHAT YOU DID','DAY 999 OF AUTOMATIC UPDATES','THE DATABASE IS NOW A CAT'];
  const cards = captions.map((caption,i)=>({caption,tile:i<12?i:null,src:i===12?'assets/cat-world/explosion.gif':'assets/cat-world/portal.gif'}));
  // Successive collages fill opposite regions. Mobile positions stay inside the viewport.
  const slots=[[22,26,-14,25],[75,25,11,29],[48,67,-8,28],[19,72,15,24],[82,67,-17,26],[51,29,7,23],[32,47,-19,25],[69,48,16,24]];
  let sequence=0, deck=[];
  function shuffle(){
    deck=cards.map((_,i)=>i);
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
  }
  function spawn(){
    if(!deck.length)shuffle();
    const data=cards[deck.pop()], slot=slots[sequence%slots.length], n=sequence++;
    const card=document.createElement('article');card.className='meme variant-'+(n%7);
    [['--x',slot[0]+'%'],['--y',slot[1]+'%'],['--r',slot[2]+'deg'],['--w','clamp(155px,'+slot[3]+'vw,360px)'],['--mobile-w','44vw'],['--halo',palette[n%palette.length]],['--border',palette[(n+2)%palette.length]]].forEach(([k,v])=>card.style.setProperty(k,v));
    const figure=document.createElement('figure');
    if(data.tile!==null||reduced){
      const tile=document.createElement('div');tile.className='sheet-tile';tile.setAttribute('role','img');tile.setAttribute('aria-label',data.caption);const tileIndex=data.tile??(sequence%12);tile.style.backgroundPosition=(tileIndex%4)*100/3+'% '+Math.floor(tileIndex/4)*50+'%';figure.append(tile);
    } else{
      const img=document.createElement('img');img.src=data.src;img.alt=data.caption;figure.append(img);
    }
    const caption=document.createElement('figcaption');caption.textContent=data.caption;figure.append(caption);card.append(figure);pile.append(card);
    const max=width<650?5:8;
    let visible=[...pile.children].filter(el=>!el.classList.contains('retiring'));
    while(visible.length>max){const old=visible.shift();old.classList.add('retiring');setTimeout(()=>old.remove(),500);}
  }
  function loop(now){
    if(!last)last=now;
    const elapsed=Math.min(now-last,100);last=now;
    if(!paused&&!reduced){flight+=elapsed/1000;draw(flight);}
    if(active&&!paused&&now>=nextPop){spawn();nextPop=now+INTERVAL;}
    frame=requestAnimationFrame(loop);
  }
  function enter(){
    if(active)return;active=true;world.hidden=false;pauseButton.hidden=false;
    portal.classList.add('depart');setTimeout(()=>portal.hidden=true,450);
    spawn();nextPop=performance.now()+INTERVAL;
  }
  function toggle(){
    if(!active)return;
    paused=!paused;document.body.classList.toggle('paused',paused);pauseButton.setAttribute('aria-pressed',String(paused));pauseButton.textContent=paused?'▶ RESUME':'Ⅱ PAUSE';
    if(!paused)nextPop=performance.now()+INTERVAL;
  }
  pauseButton.addEventListener('click',toggle);
  window.addEventListener('resize',resize);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')location.href='index.html#discover';});
  window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));
  window.addEventListener('pageshow',e=>{if(e.persisted){last=0;frame=requestAnimationFrame(loop);}});
  resize();frame=requestAnimationFrame(loop);
  if(reduced){portal.hidden=true;enter();toggle();}
  else {setTimeout(()=>portal.classList.add('open'),2800);setTimeout(enter,4050);}
})();
