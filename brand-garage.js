/* CJ Benchmark Brand Garage: read-only navigation over the live catalog. */
'use strict';
const garageNorm=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,'');
const garageBrandAliases={mercedes:'mercedesbenz',mercedesbenz:'mercedesbenz',volkswagen:'volkswagen',vw:'volkswagen',xpengmotors:'xpeng',wulingmotors:'wuling',wuling:'wuling',landrover:'landrover'};
const garageBrandNames={mercedesbenz:'Mercedes-Benz',volkswagen:'Volkswagen',xpeng:'XPeng',wuling:'Wuling',landrover:'Land Rover'};
function garageBrandKey(s){const k=garageNorm(s);return garageBrandAliases[k]||k;}
function garageModelKey(v){
 const b=garageBrandKey(v.brand),raw=garageNorm(v.model),prefix=garageNorm(v.brand);
 let m=raw.startsWith(prefix)&&raw.length>prefix.length?raw.slice(prefix.length):raw;
 // Only explicit aliases for models already intentionally grouped in this catalog.
 if(b==='bmw'&&['7seriesi7','7series','i7'].includes(m))m='7seriesi7';
 if(b==='bentley'&&['baturmulliner','batur'].includes(m))m='batur';
 if(b==='mercedesbenz'&&['eqs','eqssedan'].includes(m)&&!/suv/i.test(v.body||''))m='eqssedan';
 if(b==='wuling'&&m.startsWith('wuling'))m=m.slice(6);
 return m||raw||v.id;
}
function garageData(){
 const photosByVehicle=new Map();
 for(const p of all()){
  if(!p.vehicleId||p.kind==='AI concept')continue;
  if(!photosByVehicle.has(p.vehicleId))photosByVehicle.set(p.vehicleId,[]);
  photosByVehicle.get(p.vehicleId).push(p);
 }
 const brands=new Map();
 for(const v of VEHICLES){
  const bk=garageBrandKey(v.brand),mk=garageModelKey(v);
  if(!bk)continue;
  if(!brands.has(bk))brands.set(bk,{key:bk,name:garageBrandNames[bk]||v.brand,models:new Map()});
  const b=brands.get(bk);
  if(!b.models.has(mk))b.models.set(mk,{key:mk,name:v.model,vehicles:[],refs:[],releases:[]});
  const m=b.models.get(mk);m.vehicles.push(v);
  m.refs.push(...(photosByVehicle.get(v.id)||[]));
  for(const e of v.editions||[])m.releases.push({vehicle:v,edition:e});
 }
 for(const b of brands.values()){
  b.models=[...b.models.values()];
  for(const m of b.models){
   m.refs=[...new Map(m.refs.map(p=>[p.id,p])).values()];
   m.releases.sort((a,b)=>garageYear(b.edition.year)-garageYear(a.edition.year)||String(a.edition.id).localeCompare(b.edition.id));
   const curated=m.vehicles.find(v=>!v.id.startsWith('wd-')&&!v.id.startsWith('ah-'));
   if(curated)m.name=curated.model;
   m.latest=Math.max(0,...m.releases.map(r=>garageYear(r.edition.year)));
  }
  b.models.sort((a,b)=>b.latest-a.latest||a.name.localeCompare(b.name,undefined,{numeric:true}));
  b.photos=b.models.reduce((n,m)=>n+m.refs.length,0);
 }
 return [...brands.values()].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'}));
}
function garageYear(value){return Math.max(0,...(String(value||'').match(/\b\d{4}\b/g)||[]).map(Number));}
function garageCover(m,refs=m.refs){
 const known=m.vehicles.map(v=>refs.find(x=>x.id===v.cover)).filter(Boolean);
 const exterior=p=>(p.categories||[]).includes('Exterior')||categoryMatch(p,'Exterior');
 return known.find(exterior)||refs.find(exterior)||known[0]||refs[0]||null;
}
const garagePath=(...parts)=>'brands'+(parts.length?'/'+parts.map(x=>encodeURIComponent(x)).join('/'):'');
function garageRoute(){
 try{return location.hash.slice(1).split('/').slice(1).map(decodeURIComponent)}catch{return []}
}
const garageButton=(path,label,cls='garage-link')=>'<button type="button" class="'+cls+'" data-bg-path="'+esc(path)+'">'+esc(label)+'</button>';
const garageCount=(n,label)=>'<span class="garage-count"><b>'+n+'</b><span>'+esc(label)+'</span></span>';
const garageMatch=(text)=>!query||query.toLowerCase().split(/\s+/).every(w=>String(text).toLowerCase().includes(w));
function garageNavigate(path,clear=true){
 if(path!=='brands'&&!path.startsWith('brands/'))return;
 page='brands';if(clear){query='';$('#search').value='';}
 location.hash=path;$('#sidebar').classList.remove('open');render();window.scrollTo({top:0,behavior:'instant'});
}
function garageCrumb(b,m,version){return '<div class="garage-crumb">'+garageButton('brands','Brand Garage')+
 (b?'<span>/</span>'+ (m?garageButton(garagePath(b.key),b.name):'<b>'+esc(b.name)+'</b>'):'')+
 (m?'<span>/</span>'+ (version?garageButton(garagePath(b.key,m.key),m.name):'<b>'+esc(m.name)+'</b>'):'')+
 (version?'<span>/</span><b>'+esc(version)+'</b>':'')+'</div>';}
function garageBrandIndex(brands){
 const selected=brands.filter(b=>garageMatch(b.name+' '+b.models.map(m=>m.name).join(' ')));
 const byLetter=new Map();
 for(const b of selected){const letter=/^[A-Z]/i.test(b.name)?b.name[0].toUpperCase():'#';if(!byLetter.has(letter))byLetter.set(letter,[]);byLetter.get(letter).push(b);}
 const letters=[...byLetter.keys()].sort((a,b)=>a==='#'?1:b==='#'?-1:a.localeCompare(b));
 const strip='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat('#').map(l=>'<button type="button" data-bg-letter="'+esc(l)+'" '+(byLetter.has(l)?'':'disabled')+'>'+esc(l)+'</button>').join('');
 return '<section class="garage">'+head('Brand Garage','Browse your automotive archive by brand, model and version.')+
 '<div class="garage-overview">'+garageCount(brands.length,'Brands')+garageCount(brands.reduce((n,b)=>n+b.models.length,0),'Models')+garageCount(brands.reduce((n,b)=>n+b.photos,0),'Photos')+'</div>'+
 '<div class="garage-alphabet" aria-label="Brand index">'+strip+'</div>'+
 (letters.length?letters.map(l=>'<section class="garage-letter-section" id="garage-letter-'+esc(l)+'"><h2>'+esc(l)+'</h2><div class="garage-brand-grid">'+byLetter.get(l).map(b=>'<button type="button" class="garage-brand" data-bg-path="'+esc(garagePath(b.key))+'"><div><strong>'+esc(b.name)+'</strong>'+garageCount(b.models.length,'Models')+'</div><span class="garage-arrow" aria-hidden="true">›</span></button>').join('')+'</div></section>').join(''):empty('No matching brands','Try another search.'))+'</section>';
}
function garageModelCard(b,m){
 const cover=garageCover(m);const count=m.releases.reduce((n,r)=>n+(r.edition.variants||[]).length,0);
 return '<button type="button" class="garage-model-card" data-bg-path="'+esc(garagePath(b.key,m.key))+'"><div class="garage-cover">'+(cover?tile(cover):'<span class="garage-no-photo">'+icon('image')+'</span>')+
 (m.latest?'<span class="garage-year">'+m.latest+'</span>':'')+'</div><div class="garage-model-copy"><h3>'+esc(m.name)+'</h3><div class="garage-meta">'+garageCount(count,'Versions')+garageCount(m.refs.length,'Photos')+'<span class="garage-arrow" aria-hidden="true">›</span></div></div></button>';
}
function garageBrandPage(b){
 const models=b.models.filter(m=>garageMatch([b.name,m.name,...m.releases.flatMap(r=>[r.edition.year,r.edition.label,...(r.edition.variants||[]).map(v=>v.name)])].join(' ')));
 return '<section class="garage">'+garageCrumb(b)+head(b.name,'Browse model families.')+'<div class="garage-overview">'+garageCount(b.models.length,'Models')+garageCount(b.photos,'Photos')+'</div>'+
 (models.length?'<div class="garage-model-grid">'+models.map(m=>garageModelCard(b,m)).join('')+'</div>':empty('No matching models','Try another search.'))+'</section>';
}
function garageVersions(m){
 const groups=[];const assigned=new Set();
 for(const {vehicle,edition} of m.releases){
  const versions=[];
  for(const variant of edition.variants||[]){
   if(versions.some(x=>x.variant&&x.variant.id===variant.id))continue;
   const refs=m.refs.filter(p=>p.vehicleId===vehicle.id&&p.editionId===edition.id&&p.variantId===variant.id);
   refs.forEach(p=>assigned.add(p.id));
   versions.push({key:vehicle.id+'~'+edition.id+'~'+variant.id,title:variant.name,subtitle:variant.market||'',refs,variant});
  }
  const unassigned=m.refs.filter(p=>p.vehicleId===vehicle.id&&p.editionId===edition.id&&!assigned.has(p.id));
  unassigned.forEach(p=>assigned.add(p.id));
  if(unassigned.length||(!versions.length&&!m.refs.some(p=>p.vehicleId===vehicle.id&&!p.editionId)))versions.push({key:vehicle.id+'~'+edition.id+'~',title:edition.label||'Documented release',subtitle:'Version not confirmed',refs:unassigned});
  if(versions.length)groups.push({key:vehicle.id+'~'+edition.id,edition,versions});
 }
 const unknown=m.refs.filter(p=>!assigned.has(p.id));
 if(unknown.length)groups.push({key:'unknown',edition:{label:'Unconfirmed',year:''},versions:[{key:'unknown',title:'Version not confirmed',subtitle:'Year or version not documented',refs:unknown}]});
 return groups;
}
function garageVersionCard(b,m,v){
 const p=garageCover(m,v.refs);
 return '<button type="button" class="garage-version-card" data-bg-path="'+esc(garagePath(b.key,m.key,v.key))+'"><div class="garage-version-image">'+(p?tile(p):'<span class="garage-no-photo">'+icon('image')+'</span>')+'</div><div class="garage-version-copy"><h3>'+esc(v.title)+'</h3><p>'+esc(v.subtitle)+'</p>'+garageCount(v.refs.length,'Photos')+'</div><span class="garage-arrow" aria-hidden="true">›</span></button>';
}
function garageModelPage(b,m){
 const groups=garageVersions(m),cover=garageCover(m);
 const releases=groups.filter(g=>g.key!=='unknown').length;
 return '<section class="garage">'+garageCrumb(b,m)+'<div class="garage-model-hero"><div class="garage-cover">'+(cover?tile(cover):'<span class="garage-no-photo">'+icon('image')+'</span>')+'</div><div><p class="garage-brand-caption">'+esc(b.name)+'</p><h1>'+esc(m.name)+'</h1><div class="garage-overview">'+garageCount(releases,'Releases')+garageCount(m.refs.length,'Photos')+'</div>'+garageButton(garagePath(b.key,m.key,'all'),'View all photos','outline')+'</div></div>'+
 '<h2 class="garage-section-title">Versions &amp; configurations</h2>'+
 (groups.length?groups.map(g=>'<section class="garage-release"><div class="garage-release-heading"><h3>'+esc(g.edition.label||'Documented release')+'</h3><span>'+esc(g.edition.year||'')+'</span></div><div class="garage-version-grid">'+g.versions.map(v=>garageVersionCard(b,m,v)).join('')+'</div></section>').join(''):empty('No documented versions','More releases will appear when imported.'))+'</section>';
}
function garageGallery(b,m,v){
 const refs=v.refs.filter(p=>garageMatch([p.brand,p.model,p.detail,...taxTags(p)].join(' ')));
 return '<section class="garage">'+garageCrumb(b,m,v.title)+head(v.title,v.subtitle||m.name,garageButton(garagePath(b.key,m.key),'All versions','outline'))+'<div class="garage-overview">'+garageCount(refs.length,'Photos')+'</div>'+
 (refs.length?grid(refs):empty('No matching photos yet','This version has no confirmed matching images.'))+'</section>';
}
function renderBrandGarage(){
 const brands=garageData(),[bk,mk,vk]=garageRoute(),b=brands.find(x=>x.key===bk),m=b?.models.find(x=>x.key===mk);
 if(!b)return garageBrandIndex(brands);
 if(!m)return garageBrandPage(b);
 if(!vk)return garageModelPage(b,m);
 if(vk==='all')return garageGallery(b,m,{title:'All photos',subtitle:m.name,refs:m.refs});
 const v=garageVersions(m).flatMap(g=>g.versions).find(x=>x.key===vk);
 return v?garageGallery(b,m,v):garageModelPage(b,m);
}
