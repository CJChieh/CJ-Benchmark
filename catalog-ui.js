/* Vehicle model browser. Editorial photo IDs remain stable for saved references. */
const CATALOG_STATE={view:'vehicles',vehicle:null,edition:'All',variant:'All',component:'All',region:'All',body:'All',brand:'All',year:'All'};
const catalogVehicle=id=>VEHICLES.find(v=>v.id===id);
const findEdition=(v,id)=>v?.editions.find(e=>e.id===id);
const findVariant=(v,id)=>v?.editions.flatMap(e=>e.variants).find(t=>t.id===id);
const vehicleRefs=v=>all().filter(x=>x.vehicleId===v.id&&x.kind!=='AI concept');
const vcover=v=>by(v.cover)||vehicleRefs(v).find(x=>x.categories.includes('Exterior'))||vehicleRefs(v)[0];
const vcount=v=>v.editions.reduce((n,e)=>n+e.variants.length,0);
const vyears=v=>v.editions.map(e=>e.year).join(' · ');
const selectOptions=(arr,selected,label)=>'<option value="All">'+esc(label)+'</option>'+arr.map(t=>'<option value="'+esc(t)+'" '+(t===selected?'selected':'')+'>'+esc(t)+'</option>').join('');
const vfilter=(id,arr,selected,label)=>'<select id="'+id+'" class="select" aria-label="'+label+'">'+selectOptions(arr,selected,label)+'</select>';
const modeSwitch=()=>'<div class="catalog-switch" aria-label="Browse mode"><button data-benchmark-mode="vehicles" class="'+(CATALOG_STATE.view==='vehicles'?'active':'')+'">'+icon('grid')+' Vehicles</button><button data-benchmark-mode="components" class="'+(CATALOG_STATE.view==='components'?'active':'')+'">'+icon('image')+' Components</button></div>';
const catalogStats=()=>{let photos=VEHICLES.reduce((n,v)=>n+vehicleRefs(v).length,0);let variants=VEHICLES.reduce((n,v)=>n+vcount(v),0);return '<div class="catalog-stats"><div><span>Vehicle families</span><strong>'+VEHICLES.length+'</strong></div><div><span>Documented versions</span><strong>'+variants+'</strong></div><div><span>Reference photographs</span><strong>'+photos+'</strong></div><div><span>Brand origins</span><strong>'+new Set(VEHICLES.map(v=>v.origin)).size+'</strong></div></div>'};
const renderVehicleCard=v=>{
 const p=vcover(v), refs=vehicleRefs(v), releases=v.editions.length;
 return '<button class="vehicle-card" data-vehicle="'+esc(v.id)+'"><div class="vehicle-cover">'+(p?tile(p):'')+'<span class="vehicle-country">'+esc(v.origin)+'</span><span class="photo-label">'+icon('image')+' '+refs.length+' photos</span></div><div class="vehicle-card-body"><div class="brand-line">'+esc(v.brand.toUpperCase())+' · '+esc(v.body)+'</div><h3>'+esc(v.model)+'</h3><p class="vehicle-sub">'+esc(v.editions[0].generation)+' · '+esc(vyears(v))+'</p><div class="vehicle-card-foot"><span>'+releases+' release'+(releases===1?'':'s')+'</span><span>'+vcount(v)+' versions</span><span class="vehicle-open">View vehicle</span></div></div></button>'
};
function catalogBrowser(){
 const s=CATALOG_STATE;let rows=VEHICLES.filter(v=>{
 const hay=[v.brand,v.model,v.origin,v.body,v.description,...v.editions.flatMap(e=>[e.generation,e.year,e.label,...e.variants.map(t=>t.name)]),...vehicleRefs(v).flatMap(x=>[x.detail,...taxTags(x)])].join(' ').toLowerCase();
 return (!query||query.toLowerCase().split(/\s+/).every(w=>hay.includes(w)))&&(s.brand==='All'||s.brand===v.brand)&&(s.region==='All'||s.region===v.origin)&&(s.body==='All'||s.body===v.body)&&(s.year==='All'||v.editions.some(e=>e.year.includes(s.year)))&&(s.component==='All'||vehicleRefs(v).some(x=>categoryMatch(x,s.component)))
 });
 return head('Benchmark Library','Find a vehicle by series, generation, model-year update and market-specific version.','<button class="outline" data-upload>'+icon('plus')+' Add reference</button>')+
 '<div class="catalog-toolbar">'+modeSwitch()+'<span class="catalog-meta">First structured collection</span></div>'+catalogStats()+
 '<div class="filter-panel catalog-filter">'+[vfilter('catalog-brand',[...new Set(VEHICLES.map(v=>v.brand))].sort(),s.brand,'All brands'),vfilter('catalog-region',[...new Set(VEHICLES.map(v=>v.origin))].sort(),s.region,'All origins'),vfilter('catalog-body',[...new Set(VEHICLES.map(v=>v.body))].sort(),s.body,'All body types'),vfilter('catalog-year',[...new Set(VEHICLES.flatMap(v=>v.editions.flatMap(e=>e.year.match(/\b\d{4}\b/g)||[])))].sort().reverse(),s.year,'All release years'),'<select id="catalog-component" class="select" aria-label="Component">'+taxonomyOptions(s.component)+'</select>'].join('')+'<button class="text-button" data-catalog-reset>Clear filters</button></div>'+
 '<div class="count-row"><span>'+rows.length+' vehicle families'+(query?' matching “'+esc(query)+'”':'')+'</span></div>'+
 (rows.length?'<div class="vehicle-grid">'+rows.map(renderVehicleCard).join('')+'</div>':empty('No matching vehicle families','Try a different brand, market or component.','<button class="outline" data-catalog-reset>Clear filters</button>'))+
 '<p class="disclaimer">This pilot catalog contains selected releases and sourced versions; it is not a complete list of every global trim. Photos are linked to a version only when the source identifies it.</p>';
}
function photoGrouping(x){
 if(!x.vehicleId)return '';
 const v=catalogVehicle(x.vehicleId), e=findEdition(v,x.editionId), t=findVariant(v,x.variantId);
 if(!v)return '';
 return '<div class="photo-classification"><div><small>Vehicle family</small><button class="text-button" data-vehicle="'+esc(v.id)+'" data-from-detail>'+esc(v.brand+' '+v.model)+'</button></div><div><small>Generation / release</small><b>'+esc(e?e.generation+' · '+e.label:'Unassigned')+'</b></div><div><small>Version</small><b>'+esc(t?t.name:'Version not confirmed')+'</b></div><div><small>Market</small><b>'+esc(t?t.market:'Not confirmed')+'</b></div></div>';
}
function vehiclePage(v){
 const s=CATALOG_STATE,refs=vehicleRefs(v),e=s.edition==='All'?null:findEdition(v,s.edition),variants=(e?[e]:v.editions).flatMap(e=>e.variants),t=s.variant==='All'?null:findVariant(v,s.variant),cover=vcover(v);
 const byRelease=refs.filter(x=>s.edition==='All'||x.editionId===s.edition);
 const byVariant=byRelease.filter(x=>s.variant==='All'||(s.variant==='unconfirmed'?!x.variantId:x.variantId===s.variant));
 const filtered=byVariant.filter(x=>(s.component==='All'||categoryMatch(x,s.component))&&(!query||[x.detail,x.model,x.description,...taxTags(x),x.brand].join(' ').toLowerCase().includes(query.toLowerCase())));
 const tab=(name,value,count,type)=>'<button class="catalog-tab '+(s[type]===value?'active':'')+'" data-'+type+'="'+esc(value)+'">'+esc(name)+'<span>'+count+'</span></button>';
 const variantCard=(x)=>{let n=refs.filter(p=>p.variantId===x.id).length;return '<div class="variant-row '+(s.variant===x.id?'chosen':'')+'"><button class="variant-main" data-variant="'+esc(x.id)+'"><strong>'+esc(x.name)+'</strong><span>'+esc(x.market)+' · '+esc(x.body)+'</span></button><span class="variant-count '+(!n?'missing':'')+'">'+(n?n+' photo'+(n===1?'':'s'):'No matched photos')+'</span><a href="'+esc(safeUrl(x.source))+'" target="_blank" rel="noopener noreferrer" class="variant-source">Source</a></div>'};
 const groupRows=()=> (e?[e]:v.editions).map(ed=>'<div class="edition-list"><div class="edition-title"><div><small>'+esc(ed.generation)+'</small><h3>'+esc(ed.label)+'</h3></div><a class="source-link" href="'+esc(safeUrl(ed.source))+'" target="_blank" rel="noopener noreferrer">Release source</a></div>'+ed.variants.map(variantCard).join('')+'</div>').join('');
 return '<div class="vehicle-breadcrumb"><button class="text-button" data-catalog-back>All vehicles</button><span>/</span>'+esc(v.brand)+'<span>/</span><b>'+esc(v.model)+'</b></div>'+
 '<section class="vehicle-header"><div class="vehicle-hero-img">'+(cover?tile(cover):'')+'</div><div class="vehicle-intro"><div class="brand-line">'+esc(v.brand)+' · '+esc(v.origin)+'</div><h1>'+esc(v.model)+'</h1><p>'+esc(v.description)+'</p><div class="vehicle-meta-tags"><span>'+esc(v.body)+'</span><span>'+v.editions.length+' releases</span><span>'+vcount(v)+' versions</span><span>'+refs.length+' photos</span></div></div></section>'+
 '<div class="section-head"><h2>Generation & model-year release</h2></div>'+
 '<div class="catalog-tabs">'+tab('All releases','All',refs.length,'edition')+v.editions.map(ed=>tab(ed.label,ed.id,refs.filter(x=>x.editionId===ed.id).length,'edition')).join('')+'</div>'+
 '<section class="variant-panel"><div class="section-head"><div><h2>Versions & configurations</h2><p class="subtitle">Choose a version to see only its identified photos.</p></div><button class="outline '+(s.variant==='All'?'active':'')+'" data-variant="All">All versions</button></div><div class="variant-groups">'+groupRows()+'</div></section>'+
 '<div class="section-head gallery-heading"><div><h2>Component gallery</h2><p class="subtitle">'+esc(t?t.name:s.variant==='unconfirmed'?'Unconfirmed versions':'All versions')+' · '+esc(e?e.label:'All releases')+'</p></div><button class="outline '+(s.variant==='unconfirmed'?'active':'')+'" data-variant="unconfirmed">Unconfirmed ('+byRelease.filter(x=>!x.variantId).length+')</button></div>'+
 '<div class="catalog-tabs component-tabs">'+tab('All photos','All',byVariant.length,'component')+'<select id="catalog-component" class="select" aria-label="Vehicle component">'+taxonomyOptions(s.component)+'</select>'+'</div>'+
 '<div class="count-row"><span>'+filtered.length+' matching reference'+(filtered.length===1?'':'s')+'</span><button class="text-button" data-variant="All">Show all versions</button></div>'+
 (filtered.length?grid(filtered):empty('No matching photos yet','The version is documented, but an image with a confirmed match has not been added. Try all versions.','<button class="outline" data-variant="All">Show all versions</button>'))+
 '<p class="disclaimer">Version matching reflects the original image source, not visual similarity. Unconfirmed images remain at the vehicle / release level. Source years may refer to show or model-year coverage.</p>';
}
function renderCatalog(items){
 const s=CATALOG_STATE;
 if(s.vehicle){const v=catalogVehicle(s.vehicle);if(v)return vehiclePage(v);s.vehicle=null}
 if(s.view==='components'){
   return head('Benchmark Library','Explore component-level references across all existing vehicles.','<button class="outline" data-upload>'+icon('plus')+' Add reference</button>')+'<div class="catalog-toolbar">'+modeSwitch()+'</div>'+taxonomyPanel(items)+taxonomyResults(items);
 }
 return catalogBrowser();
}
function enterVehicle(id){
 if(!catalogVehicle(id))return;
 closeModal();page='benchmark';CATALOG_STATE.vehicle=id;CATALOG_STATE.view='vehicles';CATALOG_STATE.edition=CATALOG_STATE.variant=CATALOG_STATE.component='All';query='';$('#search').value='';location.hash='benchmark/'+id;render();window.scrollTo({top:0,behavior:'instant'});
}
function catalogBack(){
 CATALOG_STATE.vehicle=null;CATALOG_STATE.edition=CATALOG_STATE.variant=CATALOG_STATE.component='All';location.hash='benchmark';render();window.scrollTo({top:0,behavior:'instant'});
}
function catalogClick(d){
 const s=CATALOG_STATE;
 if(d.vehicle){enterVehicle(d.vehicle);return true}
 if(d.catalogBack!==undefined){catalogBack();return true}
 if(d.benchmarkMode){s.view=d.benchmarkMode;s.vehicle=null;reset();s.component='All';if(s.view==='components')taxDomain('Interior');render();return true}
 if(d.catalogReset!==undefined){s.brand=s.body=s.region=s.year=s.component='All';query='';$('#search').value='';render();return true}
 if(d.edition){s.edition=d.edition;s.variant=s.component='All';render();return true}
 if(d.variant){s.variant=d.variant;s.component='All';render();const y=$('.gallery-heading');if(y)y.scrollIntoView({block:'start',behavior:'smooth'});return true}
 if(d.component){s.component=d.component;render();return true}
 return false;
}
function catalogChange(t){
 const fields={'catalog-brand':'brand','catalog-region':'region','catalog-body':'body','catalog-year':'year','catalog-component':'component'};
 if(fields[t.id]){CATALOG_STATE[fields[t.id]]=t.value;render();return true}
 return false;
}
