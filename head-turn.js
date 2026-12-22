/* Nine individually rendered head angles. The face is never warped,
   interpolated or layered: one complete photographic pose per frame. */
(function(){
 const atlas=new Image();
 atlas.src='assets/cj-head-turns.png';
 // The source rectangles and neck anchors were measured on the 1254px atlas.
 // Labels not shown on the website; indexes go from image-left to image-right.
 const frames=[
  [80,5,290,407,224.7],[490,5,284,407,631.9],[903,5,279,407,1042.6],
  [79,419,282,410,222.2],[484,419,286,410,629.4],[896,419,285,410,1042.4],
  [70,834,290,414,221.7],[478,834,303,414,631.7],[885,834,325,414,1043.9]
 ];
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function createHead(body,original){
  const layer=document.createElement('canvas');layer.className='intro-person-motion intro-head-layer';layer.setAttribute('aria-hidden','true');
  body.insertAdjacentElement('afterend',layer);
  const context=layer.getContext('2d',{alpha:true});
  if(!context){layer.remove();return null}
  let current=4,ready=false,angle=4,velocity=0,roll=0,lastTime=0,lastSwitch=-Infinity;
  // Prepare a neutral rigid crop from the original portrait as a fallback,
  // but only use a single actual pose at once; no cross-dissolved facial features.
  const unitW=1000,unitH=1774;
  function render(pose){
   const w=body.width,h=body.height;if(!w||!h)return;
   if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}
   const sx=w/unitW,sy=h/unitH;
   // The collar is the stationary head pivot. The cut is within the high
   // black collar, so lighting and neckline remain coherent with the body.
   const bounce=(pose.bounce||0)*.76;
   const neckX=(.025+.95*(.5085+(pose.lean||0)))*w;
   const baseY=(.058+.885*(310/unitH-bounce))*h;
   const cutY=(.058+.885*(282/unitH-bounce))*h;
   // Clip only the old photo head. The whole jacket, hands and shoulders
   // remain in the original body avatar.
   body.style.clipPath='inset('+((cutY/h)*100).toFixed(4)+'% 0 0 0)';
   const lx=clamp(pose.lookX||0,-1,1),ly=clamp(pose.lookY||0,-1,1);
   // Move through the photographed angles in order. A critically damped
   // motion curve absorbs abrupt target changes, with a limit on speed.
   // Never cross-fade or distort the two neighboring facial photographs.
   const now=performance.now(),dt=lastTime?clamp((now-lastTime)/1000,0,.05):1/60;
   lastTime=now;
   const desired=4+lx*4,omega=17;
   const decay=Math.exp(-omega*dt),offset=angle-desired,j=velocity+omega*offset;
   const next=desired+(offset+j*dt)*decay;
   velocity=(velocity-omega*j*dt)*decay;
   angle=clamp(angle+clamp(next-angle,-dt*15,dt*15),0,8);
   // One real head view per animation frame: no skipped angles on click.
   // A small deadband prevents flickering when the eye target hovers near a boundary.
   if(now-lastSwitch>=40){
     if(angle>current+.58&&current<8){current++;lastSwitch=now}
     else if(angle<current-.58&&current>0){current--;lastSwitch=now}
   }
   const look=(angle-4)/4;
   // Continuous rigid neck rotation follows the same damped motion.
   const targetRoll=clamp((pose.nod||0)*.32+look*.045,-.09,.09);
   roll+=(targetRoll-roll)*(1-Math.exp(-dt*18));
   if(atlas.complete&&atlas.naturalWidth===1254)ready=true;
   context.clearRect(0,0,w,h);
   const targetH=310*.885*sy;
   context.save();
   // Subtle continuous neck/upper-body roll between photographic poses.
   // Rotation is rigid and uniform, never a per-feature mesh deformation.
   context.translate(neckX,baseY);
   context.rotate(roll);
   const uniformScale=targetH/(ready?frames[current][3]:310);
   context.scale(uniformScale,uniformScale);
   if(ready){
     const [ax,ay,aw,ah,neck]=frames[current];
     // Keep the same neck anchor and identical uniform scale for each view.
     context.drawImage(atlas,ax,ay,aw,ah,-(neck-ax),-ah,aw,ah);
   }else{
     // Loading/mobile network fallback uses the untouched original head.
     context.drawImage(original,326,0,252,310,-126,-310,252,310);
   }
   context.restore();
   // Merge only the bottom of the black turtleneck into the body collar.
   // The entire face and hair remain a fully opaque, unmodified photograph.
   context.save();context.globalCompositeOperation='destination-in';
   const g=context.createLinearGradient(0,baseY-15*sy,0,baseY+2*sy);
   g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');
   context.fillStyle=g;context.fillRect(0,0,w,h);context.restore();
   layer.dataset.angle=String((current-4)*10);
   layer.dataset.atlas=ready?'ready':'fallback';
  }
  return {render,destroy(){body.style.clipPath='';layer.remove()}};
 }
 window.createCJHeadTurn=createHead;
})();
