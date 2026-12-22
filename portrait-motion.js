/* Two-pose, cutout-photo animation. Landmark correspondence and piecewise affine
   triangle warps move the actual jacket, elbows, wrists and hands continuously. */
(function(){
 const virtualW=1000,virtualH=1774,srcOff=56.5,scaleB=1768/1696,targetX=(virtualW-887*scaleB)/2,targetY=-32*scaleB;
 const rawPairs=[
 // Head, neck and shoulders — preserve identity and keep the torso planted.
 [445,4,441,34],[360,53,363,88],[344,115,344,135],[362,192,359,198],[376,237,378,258],[434,285,435,291],[506,280,505,284],[540,220,535,244],[563,147,552,169],[546,69,535,93],
 [394,134,398,168],[483,138,482,169],[440,175,439,200],[441,215,440,244],[440,254,440,276],
 // Eye landmarks: pupils and the surrounding lids remain part of the same mesh.
 [423,157,425,179],[409,157,412,179],[437,157,438,179],[423,149,425,171],[423,165,425,187],
 [490,158,486,179],[477,158,473,179],[503,158,499,179],[490,150,486,171],[490,166,486,187],
 [386,280,390,305],[510,281,509,304],[339,308,345,330],[566,308,556,329],[235,355,249,361],[673,373,654,376],
 [314,387,323,392],[571,389,574,404],[378,400,380,425],[519,402,521,426],
 [444,340,443,355],[447,465,447,469],[444,592,445,578],[445,719,444,700],[444,780,443,750],
 [308,500,313,504],[292,608,296,611],[275,738,274,727],[251,852,258,812],[358,851,358,814],[434,864,436,830],[523,854,526,819],[627,858,638,821],[620,736,620,726],[607,606,607,605],[591,505,594,510],
 // Left sleeve: shoulder, upper arm, elbow, forearm, cuff and open hand.
 [188,454,196,447],[165,544,177,510],[151,626,151,552],[139,704,120,596],[143,775,102,641],[147,831,83,674],[158,908,59,700],[181,960,72,752],
 [193,982,15,729],[206,1009,12,778],[242,1038,27,810],[265,1034,62,809],[270,1001,93,789],[266,961,109,767],
 [253,928,142,752],[248,870,160,711],[261,793,201,668],[270,724,225,634],[277,646,258,592],[277,565,285,545],[296,453,308,443],
 [219,587,227,532],[211,705,173,619],[211,827,125,678],[223,944,102,731],[232,985,62,765],
 // Right sleeve and hand.
 [724,454,697,438],[736,552,717,499],[747,631,747,554],[765,708,773,596],[751,783,792,647],[750,837,816,678],[735,910,835,700],[709,948,824,752],
 [704,974,875,707],[692,1008,873,776],[652,1030,858,817],[626,1024,827,815],[618,995,797,788],[626,959,786,768],
 [630,928,757,752],[641,872,732,712],[629,789,692,672],[620,713,663,633],[611,644,636,586],[611,562,610,546],[595,451,592,442],
 [676,584,674,535],[687,704,720,619],[687,823,767,680],[668,934,789,730],[660,982,821,771],
 // Jeans and shoes remain close to their original coordinates.
 [240,910,257,856],[218,1100,229,1085],[221,1295,223,1297],[218,1486,224,1485],[234,1635,240,1611],
 [211,1758,222,1722],[317,1762,317,1729],[382,1729,386,1701],[398,1628,406,1597],[415,1454,418,1431],[425,1195,422,1185],[438,1026,435,994],
 [453,1215,457,1192],[452,1468,447,1450],[448,1635,462,1610],[470,1738,469,1715],[563,1764,562,1729],[648,1756,647,1722],[628,1618,626,1597],[653,1458,655,1435],[653,1270,652,1259],[648,1089,652,1081],[644,915,645,858],
 [449,883,442,831],[385,990,383,961],[330,1175,327,1165],[338,1475,336,1456],[318,1667,323,1638],[539,980,539,958],[550,1195,550,1176],[548,1479,549,1456],[559,1667,555,1640]
 ];
 // Add common stationary background boundary vertices to prevent loose edges.
 const border=[[0,0],[500,0],[1000,0],[0,443],[1000,443],[0,887],[1000,887],[0,1330],[1000,1330],[0,1774],[500,1774],[1000,1774]];
 const pairs=rawPairs.map(q=>({sa:[q[0],q[1]],sb:[q[2],q[3]],a:[q[0]+srcOff,q[1]],b:[q[2]*scaleB+targetX,q[3]*scaleB+targetY]})).concat(border.map(([x,y])=>({sa:[x-srcOff,y],sb:[(x-targetX)/scaleB,(y-targetY)/scaleB],a:[x,y],b:[x,y]})));
 function triangulate(points){
  const p=points.slice(),n=p.length;p.push([-5000,-4000],[6000,-4000],[500,7000]);
  let tris=[[n,n+1,n+2]];
  function contains(tri,v){
   const a=p[tri[0]],b=p[tri[1]],c=p[tri[2]],ax=a[0]-v[0],ay=a[1]-v[1],bx=b[0]-v[0],by=b[1]-v[1],cx=c[0]-v[0],cy=c[1]-v[1];
   const det=(ax*ax+ay*ay)*(bx*cy-by*cx)-(bx*bx+by*by)*(ax*cy-ay*cx)+(cx*cx+cy*cy)*(ax*by-ay*bx);
   const orient=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
   return orient>0?det>1e-5:det<-1e-5;
  }
  for(let i=0;i<n;i++){
   let bad=tris.filter(t=>contains(t,p[i])),edges=new Map();
   for(const t of bad)for(let j=0;j<3;j++){
    const u=t[j],v=t[(j+1)%3],key=Math.min(u,v)+':'+Math.max(u,v);
    if(edges.has(key))edges.delete(key);else edges.set(key,[u,v]);
   }
   tris=tris.filter(t=>!bad.includes(t));for(const e of edges.values())tris.push([e[0],e[1],i]);
  }
  return tris.filter(t=>t.every(i=>i<n));
 }
 const mesh=triangulate(pairs.map(x=>[(x.a[0]+x.b[0])/2,(x.a[1]+x.b[1])/2]));
 const mix=(a,b,t)=>a+(b-a)*t;
 function triangle(ctx,img,src,dst){
  const [a,b,c]=src,[d,e,f]=dst,ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],det=ux*vy-uy*vx;
  if(Math.abs(det)<.1)return;
  const X=e[0]-d[0],Y=e[1]-d[1],U=f[0]-d[0],V=f[1]-d[1];
  const aa=(X*vy-U*uy)/det,cc=(U*ux-X*vx)/det,bb=(Y*vy-V*uy)/det,dd=(V*ux-Y*vx)/det;
  const tx=d[0]-aa*a[0]-cc*a[1],ty=d[1]-bb*a[0]-dd*a[1];
  // Expand the clip by a fraction of a pixel to eliminate antialias seams.
  const center=[(d[0]+e[0]+f[0])/3,(d[1]+e[1]+f[1])/3];
  const clip=dst.map(q=>{let dx=q[0]-center[0],dy=q[1]-center[1],len=Math.hypot(dx,dy)||1;return [q[0]+dx/len*.55,q[1]+dy/len*.55]});
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.moveTo(...clip[0]);ctx.lineTo(...clip[1]);ctx.lineTo(...clip[2]);ctx.closePath();ctx.clip();ctx.setTransform(aa,bb,cc,dd,tx,ty);const minX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])-2)),minY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])-2)),maxX=Math.min(img.naturalWidth||img.width,Math.ceil(Math.max(a[0],b[0],c[0])+2)),maxY=Math.min(img.naturalHeight||img.height,Math.ceil(Math.max(a[1],b[1],c[1])+2));
  if(maxX>minX&&maxY>minY)ctx.drawImage(img,minX,minY,maxX-minX,maxY-minY,minX,minY,maxX-minX,maxY-minY);ctx.restore();
 }
 function animatePortrait(img,canvas,openImage,duration=760){
  if(!img.naturalWidth||!openImage.complete||!openImage.naturalWidth)return false;
  const factor=Math.min(1,Math.max(.42,canvas.getBoundingClientRect().height*devicePixelRatio/virtualH));
  canvas.width=Math.round(virtualW*factor);canvas.height=Math.round(virtualH*factor);
  const workA=document.createElement('canvas'),workB=document.createElement('canvas');
  for(const c of [workA,workB]){c.width=canvas.width;c.height=canvas.height}
  const out=canvas.getContext('2d'),ca=workA.getContext('2d'),cb=workB.getContext('2d'),t0=performance.now();
  function render(t){
   const w=canvas.width,h=canvas.height;
   out.clearRect(0,0,w,h);
   if(t<=.001){out.drawImage(img,srcOff*factor,0,887*factor,1774*factor);return}
   if(t>=.999){out.drawImage(openImage,targetX*factor,targetY*factor,887*scaleB*factor,1774*scaleB*factor);return}
   ca.clearRect(0,0,w,h);cb.clearRect(0,0,w,h);
   const dst=pairs.map(({a,b})=>[mix(a[0],b[0],t)*factor,mix(a[1],b[1],t)*factor]);
   for(const tri of mesh){
    let d=tri.map(i=>dst[i]);triangle(ca,img,tri.map(i=>pairs[i].sa),d);triangle(cb,openImage,tri.map(i=>pairs[i].sb),d);
   }
   out.globalCompositeOperation='source-over';out.globalAlpha=1-t;out.drawImage(workA,0,0);
   out.globalCompositeOperation='lighter';out.globalAlpha=t;out.drawImage(workB,0,0);
   out.globalAlpha=1;out.globalCompositeOperation='source-over';
  }
  render(0);
  function frame(now){let t=Math.min(1,(now-t0)/duration),e=t*t*(3-2*t);render(e);if(t<1)requestAnimationFrame(frame)}
  requestAnimationFrame(frame);return true;
 }
 // GPU mesh is used for both idle and entry. It keeps the source and open
 // pose in one continuous rig instead of rebuilding hundreds of canvas clips.
 function createRig(img,canvas,openImage){
  if(!img.naturalWidth||!openImage.complete||!openImage.naturalWidth)return null;
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false});
  if(!gl)return null;
  const vertex=`
    attribute vec2 aClosed,aOpen,aUV0,aUV1;
    uniform vec2 uArms;
    uniform float uLean,uNod,uBounce,uReveal;
    varying vec2 vUV0,vUV1;
    varying float vBlend;
    void main(){
      float side=smoothstep(.40,.60,aClosed.x);
      float t=mix(uArms.x,uArms.y,side);
      vec2 p=mix(aClosed,aOpen,t);
      // Feet are anchored; a gentle curve through pelvis, chest and neck
      // gives a weight shift rather than moving a rigid flat photograph.
      float upper=1.0-smoothstep(.32,.98,p.y);
      float head=1.0-smoothstep(.14,.26,p.y);
      p.x+=uLean*upper;
      p.y-=uBounce*upper*(.55+.45*head);
      vec2 h=p-vec2(.5+uLean,.18);
      float a=uNod*head;
      p+=vec2(-h.y*sin(a)*1.774,h.x*sin(a)/1.774);
      // Keep a real safety margin above the hair and below the footwear.
      p=vec2(.025+.95*p.x,.058+.885*p.y);
      float armMask=(1.-smoothstep(.34,.405,aClosed.x)+smoothstep(.595,.66,aClosed.x))*smoothstep(.19,.25,aClosed.y)*(1.-smoothstep(.58,.66,aClosed.y));
      vUV0=aUV0;vUV1=aUV1;vBlend=max(t*armMask, uReveal*.98);
      gl_Position=vec4(p.x*2.0-1.0,1.0-p.y*2.0,0.,1.);
    }`;
  const fragment=`
    precision mediump float;
    uniform sampler2D uClosed,uOpen;
    varying vec2 vUV0,vUV1;
    varying float vBlend;
    vec4 sampleImage(sampler2D tex,vec2 uv){
      if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return vec4(0.);
      vec4 c=texture2D(tex,uv);return vec4(c.rgb*c.a,c.a);
    }
    void main(){
      vec4 a=sampleImage(uClosed,vUV0),b=sampleImage(uOpen,vUV1);
      // One silhouette only. Blend color only on common opaque pixels, never
      // cross-dissolve separate anatomical outlines.
      float t=smoothstep(.43,.66,vBlend);
      vec4 dominant=vBlend>.55?b:a;
      if(a.a>.92&&b.a>.92)gl_FragColor=vec4(mix(a.rgb,b.rgb,t),dominant.a);
      else gl_FragColor=dominant;
    }`;
  function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
  try{
   let prog=gl.createProgram(),vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);
   if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
   gl.useProgram(prog);
   const verts=[];
   for(const tri of mesh)for(const index of tri){const q=pairs[index];verts.push(q.a[0]/virtualW,q.a[1]/virtualH,q.b[0]/virtualW,q.b[1]/virtualH,q.sa[0]/img.naturalWidth,q.sa[1]/img.naturalHeight,q.sb[0]/openImage.naturalWidth,q.sb[1]/openImage.naturalHeight)}
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
   ['aClosed','aOpen','aUV0','aUV1'].forEach((name,i)=>{let loc=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,32,i*8)});
   const texs=[img,openImage].map((im,i)=>{let t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);return t});
   const uniform=name=>gl.getUniformLocation(prog,name);
   gl.uniform1i(uniform('uClosed'),0);gl.uniform1i(uniform('uOpen'),1);
   const arms=uniform('uArms'),lean=uniform('uLean'),nod=uniform('uNod'),bounce=uniform('uBounce'),reveal=uniform('uReveal');
   gl.clearColor(0,0,0,0);
   let lastH=0;
   function render(pose){
    const h=Math.round(Math.min(1774,Math.max(480,canvas.parentElement.clientHeight*Math.min(devicePixelRatio,1.8))));
    if(h!==lastH){lastH=h;canvas.height=h;canvas.width=Math.round(h*virtualW/virtualH);gl.viewport(0,0,canvas.width,canvas.height)}
    gl.uniform2f(arms,pose.left,pose.right);gl.uniform1f(lean,pose.lean);gl.uniform1f(nod,pose.rigidHead?0:pose.nod);gl.uniform1f(bounce,pose.bounce);gl.uniform1f(reveal,Math.max(0,((pose.phase||0)-.62)/.38));
    gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,verts.length/8);
   }
   return {render,destroy(){texs.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buf);gl.deleteProgram(prog);gl.deleteShader(vs);gl.deleteShader(fs)}};
  }catch(e){console.warn('Portrait rig unavailable; using simple motion.',e);return null}
 }
 // Portable canvas fallback, same pose and same clock, limited to 30fps.
 // Low-resolution texture cache and triangle bounding boxes avoid costly
 // full-image draws on machines without hardware WebGL.
 function createSoftwareRig(img,canvas,openImage){
  const out=canvas.getContext('2d',{alpha:true});if(!out)return null;

  const scale=.55;
  function cache(im){let c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*scale);c.height=Math.round(im.naturalHeight*scale);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
  const imgs=[cache(img),cache(openImage)];
  const triData=mesh.map(tri=>{
    const x=tri.reduce((sum,i)=>sum+pairs[i].a[0]/virtualW,0)/3;
    const y=tri.reduce((sum,i)=>sum+pairs[i].a[1]/virtualH,0)/3;
    const arm=y>.19&&y<.65&&(x<.40||x>.60);
    return {tri,sa:tri.map(i=>pairs[i].sa.map(n=>n*scale)),sb:tri.map(i=>pairs[i].sb.map(n=>n*scale)),arm,side:x<.5?'left':'right'};
  });
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  let last=0,h=0;
  function render(pose,force=false){
   const now=performance.now();if(!force&&now-last<30)return;last=now;
   const height=Math.round(Math.max(420,Math.min(800,canvas.parentElement.clientHeight)));
   if(h!==height){h=height;canvas.height=h;canvas.width=Math.round(h*virtualW/virtualH)}
   const w=canvas.width;
   const dst=pairs.map(({a,b})=>{
     const local=mix(pose.left,pose.right,ease((a[0]/virtualW-.40)/.20));
     let x=mix(a[0],b[0],local)/virtualW,y=mix(a[1],b[1],local)/virtualH;
     const upper=1-ease((y-.32)/.66),head=1-ease((y-.14)/.12);
     x+=pose.lean*upper;y-=pose.bounce*upper*(.55+.45*head);
     const tilt=pose.rigidHead?0:pose.nod*head,dx=x-.5-pose.lean,dy=y-.18;
     x-=dy*Math.sin(tilt)*1.774;y+=dx*Math.sin(tilt)/1.774;
     return [(.025+.95*x)*w,(.058+.885*y)*h];
   });
   out.clearRect(0,0,w,h);out.globalAlpha=1;out.globalCompositeOperation='source-over';
   for(const {tri,sa,sb,arm,side} of triData){
    // Never stack the two photographs. Select exactly one texture per
    // piece of the articulated mesh; all other parts retain original skin.
    const useOpen=(pose.phase||0)>.83||(arm&&pose[side]>.55);
    triangle(out,imgs[useOpen?1:0],useOpen?sb:sa,tri.map(i=>dst[i]));
   }
  }
  return {render,destroy(){}};
 }
 function handAnchor(side,pose){
   const q=side==='left'?rawPairs.find(q=>q[0]===232&&q[1]===985):rawPairs.find(q=>q[0]===660&&q[1]===982);
   const a=[(q[0]+srcOff)/virtualW,q[1]/virtualH],b=[(q[2]*scaleB+targetX)/virtualW,(q[3]*scaleB+targetY)/virtualH],t=pose[side];
   let x=mix(a[0],b[0],t),y=mix(a[1],b[1],t);
   const e=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)};
   const upper=1-e((y-.32)/.66);x+=pose.lean*upper;y-=pose.bounce*upper*.55;
   return {x:.025+.95*x,y:.058+.885*y};
 }
 window.cjHandAnchor=handAnchor;
 window.createCJPortraitRig=createRig;
 window.createCJSoftwareRig=createSoftwareRig;
 window.animateCJPortrait=animatePortrait;
})();
