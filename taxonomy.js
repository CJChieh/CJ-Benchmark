/* Design taxonomy: three domains, grouped components, conservative detail tags.
   Existing photo metadata and saved IDs are retained. */
const TAXONOMY = {
  Interior: [
    {key:'IP',name:'Instrument panel (IP)',base:['Dashboard','Steering wheel','HMI'],parts:['IP & center console','IP air vents','Defroster vents','IP side covers','Center display & UI','Instrument cluster & UI','Steering wheel','Glove box','Glove box handle']},
    {key:'Door & trim',name:'Door & trim panels',base:['Door panel'],parts:['Front door panel','Rear door panel','Liftgate trim panel','Sidewall & third-row trim','Speaker grille','Door pull handle','Interior door release','Door pocket','Door panel display']},
    {key:'General interior',name:'General interior',base:[],parts:['Headliner','A-pillar trim','B-pillar trim','C-pillar trim','Overhead light','Overhead grab handle','Sun visor','Door sill / scuff plate','Interior rearview mirror']},
    {key:'Interior features',name:'Other interior features',base:['Rear cabin','Lighting'],parts:['Front compartment / frunk','Luggage compartment','Parcel shelf','Full cabin interior','Rear cabin','Vehicle key','Quarter window','Pedals','Ambient lighting','Interior brightwork','Interior fit & finish']},
    {key:'Console',name:'Center console',base:['Center console'],parts:['Console panel','Console side view','Rear console','Console rear end cover','Handbrake','Gear selector','Center armrest / storage','Storage net','Cup holder','Phone tray','Storage compartment','Rotary infotainment controller']},
    {key:'Seating',name:'Seats',base:['Seats'],parts:['Front seats','Second-row seats','Third-row seats','Seatback panel','Seat adjustment','Seatback display','Seat belt','Seat belt height adjuster']},
    {key:'Controls',name:'Switches, buttons & knobs',base:[],parts:['Window switch','Headlight switch','Hazard switch','Push-start button','Steering wheel buttons','Center control panel buttons','EPB switch','Combination switch / stalk','Knob']}
  ],
  Exterior: [
    {key:'Body & views',name:'Body & vehicle views',base:['Exterior'],parts:['Overall exterior','Front view','Rear view','Side profile','Front three-quarter view','Rear three-quarter view','Roofline','Body side','Hood','Fender','Bumper','Grille','Tailgate']},
    {key:'Exterior lighting',name:'Exterior lighting',base:[],parts:['Headlights','Daytime running lights','Taillights','Exterior signature lighting','Turn signals']},
    {key:'Exterior details',name:'Exterior components',base:[],parts:['Wheels & rims','Exterior mirrors','Exterior door handles','Charging / fuel door','Air intakes','Roof rails','Spoiler','Exterior brightwork','Exterior fit & finish']}
  ],
  CMF: [
    {key:'CMF application',name:'Color, material & finish',base:['CMF'],parts:['Color combinations','Upholstery & materials','Stitching']}
  ]
};
const DETAIL_TAGS = {
  "bmw-m70-cockpit": [
    "IP & center console",
    "Center display & UI",
    "Instrument cluster & UI",
    "Console panel",
    "Steering wheel buttons",
    "Gear selector"
  ],
  "bmw-i7-cockpit": [
    "IP & center console",
    "Center display & UI",
    "Instrument cluster & UI",
    "Console panel",
    "Front seats"
  ],
  "eqs450-cockpit": [
    "IP & center console",
    "Center display & UI",
    "Instrument cluster & UI",
    "Front seats",
    "Console panel"
  ],
  "eqs-amg-interior": [
    "IP & center console",
    "Center display & UI",
    "Steering wheel",
    "Instrument cluster & UI",
    "Front seats",
    "Console panel"
  ],
  "eqs450-door": [
    "Front door panel",
    "Speaker grille",
    "Door pull handle",
    "Interior door release",
    "Seat adjustment",
    "Color combinations",
    "Upholstery & materials"
  ],
  "eqs-amg-cockpit": [
    "IP & center console",
    "Center display & UI",
    "Steering wheel",
    "Front seats",
    "Ambient lighting",
    "Instrument cluster & UI"
  ],
  "eqs450-rear": [
    "Rear three-quarter view"
  ],
  "taycan-cross-ext": [
    "Rear three-quarter view"
  ],
  "taycan-sport-ext": [
    "Rear three-quarter view",
    "Roofline"
  ],
  "taycan-4s-int": [
    "IP & center console",
    "Front seats"
  ],
  "lm-exec-rear": [
    "Second-row seats",
    "Rear cabin",
    "Rear console"
  ],
  "lm-l-six": [
    "Rear cabin",
    "Third-row seats"
  ],
  "lm-exec-front": [
    "IP & center console",
    "Center display & UI",
    "Instrument cluster & UI",
    "Overhead light",
    "Headliner",
    "Interior rearview mirror",
    "Console panel"
  ],
  "lm-exec-rear2": [
    "Second-row seats",
    "Headliner"
  ],
  "kia-wind": [
    "IP & center console",
    "Center display & UI",
    "IP air vents",
    "Console panel",
    "Front seats"
  ],
  "range-suite": [
    "Second-row seats",
    "Rear console",
    "Color combinations",
    "Upholstery & materials"
  ],
  "range-rear": [
    "Second-row seats",
    "Rear console"
  ],
  "range-table": [
    "Rear console"
  ],
  "batur-conv-int": [
    "Upholstery & materials",
    "Front seats",
    "Steering wheel",
    "IP & center console",
    "Color combinations"
  ],
  "batur-one-int": [
    "Upholstery & materials",
    "Color combinations",
    "Front seats",
    "Stitching"
  ],
  "batur-coupe-int": [
    "IP & center console",
    "Ambient lighting",
    "Center display & UI",
    "Console panel"
  ],
  "x9-long-seats": [
    "Second-row seats",
    "Ambient lighting"
  ],
  "x9-702-door": [
    "Rear door panel",
    "Seat adjustment"
  ],
  "x9-2025-door": [
    "Rear door panel",
    "Second-row seats",
    "Seat adjustment",
    "Seatback display"
  ],
  "009-grand-int": [
    "Second-row seats",
    "Headliner",
    "Rear console"
  ],
  "009-grand-cabin": [
    "Second-row seats",
    "Rear console"
  ],
  "009-rhd-table": [
    "Rear console",
    "Second-row seats"
  ],
  "volvo-rear": [
    "Second-row seats"
  ],
  "eqs": [
    "IP & center console",
    "Center display & UI",
    "Ambient lighting",
    "Console panel",
    "Instrument cluster & UI",
    "Steering wheel"
  ],
  "bmw": [
    "Rear cabin",
    "Second-row seats",
    "Rear console"
  ],
  "bentley": [
    "Color combinations",
    "Upholstery & materials",
    "Stitching"
  ],
  "door": [
    "Upholstery & materials",
    "Stitching",
    "Door pull handle",
    "Color combinations"
  ],
  "volvo": [
    "IP & center console",
    "Upholstery & materials",
    "Steering wheel",
    "Center display & UI"
  ],
  "taycan": [
    "IP & center console",
    "Instrument cluster & UI",
    "Center display & UI",
    "Steering wheel",
    "Console panel"
  ],
  "range": [
    "Rear console",
    "Upholstery & materials"
  ],
  "hyundai": [
    "Steering wheel buttons",
    "Instrument cluster & UI",
    "Center display & UI"
  ],
  "genesis": [
    "Side profile",
    "Roofline",
    "Body side"
  ],
  "polestar": [
    "Ambient lighting",
    "Steering wheel",
    "Center display & UI"
  ],
  "lucid": [
    "Instrument cluster & UI",
    "Center display & UI",
    "Steering wheel",
    "Console panel"
  ],
  "kia": [
    "Color combinations",
    "Upholstery & materials",
    "Front seats"
  ],
  "range-detail": [
    "Upholstery & materials",
    "Console panel",
    "Gear selector",
    "Knob",
    "Center control panel buttons"
  ],
  "polestar-rear": [
    "Ambient lighting",
    "Rear cabin",
    "Second-row seats"
  ],
  "kia-front": [
    "IP & center console",
    "Center display & UI",
    "Steering wheel",
    "Console panel"
  ],
  "bmw-m70-ext": [
    "Front three-quarter view"
  ],
  "bmw-m70-ext2": [
    "Rear three-quarter view"
  ],
  "bmw-i7-exterior": [
    "Front three-quarter view"
  ],
  "eqs450-ext": [
    "Front three-quarter view"
  ],
  "eqs450-pioneer-ext": [
    "Front view",
    "Rear view"
  ],
  "taycan-sport-ext2": [
    "Front three-quarter view"
  ],
  "lm-l-ext": [
    "Front three-quarter view"
  ],
  "lm-exec-ext": [
    "Front three-quarter view"
  ],
  "kia-gt-ext": [
    "Front three-quarter view"
  ],
  "kia-gt-ext2": [
    "Front three-quarter view"
  ],
  "volvo-ext": [
    "Front three-quarter view"
  ],
  "range-ext": [
    "Front three-quarter view"
  ],
  "batur-conv-ext": [
    "Rear three-quarter view"
  ],
  "x9-2025-ext": [
    "Front three-quarter view"
  ],
  "x9-malaysia-ext": [
    "Front three-quarter view"
  ],
  "x9-2025-ext2": [
    "Front three-quarter view"
  ],
  "009-grand-collector-ext": [
    "Front three-quarter view",
    "Body side"
  ],
  "009-2024-ext": [
    "Front three-quarter view"
  ],
  "009-rhd-ext": [
    "Front three-quarter view"
  ],
  "batur-coupe-ext": [
    "Rear three-quarter view"
  ],
  "batur-coupe-ext2": [
    "Front three-quarter view"
  ],
  "range-auto-ext": [
    "Rear three-quarter view"
  ],
  "eqs450-seats": [
    "IP & center console",
    "Steering wheel",
    "Center display & UI",
    "Console panel",
    "Front seats"
  ],
  "eqs580-door": [
    "Speaker grille",
    "Seat adjustment"
  ],
  "eqs450-int2": [
    "Console panel",
    "Center armrest / storage"
  ],
  "taycan-turbos-door": [
    "Front door panel",
    "Door pull handle",
    "Door pocket",
    "Speaker grille",
    "Color combinations",
    "Upholstery & materials"
  ],
  "taycan-4s-int2": [
    "Front seats"
  ],
  "lm-l-int": [
    "Second-row seats",
    "Headliner"
  ],
  "lm-l-int2": [
    "Second-row seats"
  ],
  "kia-light": [
    "Front seats",
    "Second-row seats",
    "Full cabin interior"
  ],
  "kia-int-hk": [
    "Front seats",
    "Second-row seats",
    "Full cabin interior"
  ],
  "volvo-int": [
    "Front seats",
    "Steering wheel"
  ],
  "x9-2025-cabin": [
    "Second-row seats"
  ],
  "x9-2024-cabin": [
    "Full cabin interior",
    "Front seats",
    "Second-row seats",
    "Third-row seats"
  ],
  "009-original-cabin": [
    "Full cabin interior",
    "Front seats",
    "Second-row seats",
    "Third-row seats"
  ],
  "009-original-int": [
    "Rear cabin",
    "Second-row seats",
    "Rear console"
  ],
  "009-original-ext": [
    "Rear cabin",
    "Second-row seats",
    "Rear console"
  ],
  "009-updated-int": [
    "Rear cabin",
    "Second-row seats"
  ],
  "volvo-perf-int": [
    "Second-row seats"
  ],
  "volvo-twin-rear": [
    "Second-row seats"
  ],
  "range-auto-int": [
    "Front seats",
    "Steering wheel",
    "Color combinations",
    "Upholstery & materials"
  ],
  "lexus": [
    "Second-row seats",
    "Rear console"
  ]
};
const TAX_DOMAINS=Object.keys(TAXONOMY);
const TAX_GROUPS=Object.values(TAXONOMY).flat();
const TAX_PARTS=[...new Set(TAX_GROUPS.flatMap(g=>g.parts))];
const TAX_LEGACY=['Dashboard','Door panel','Seats','Center console','Lighting','HMI','Rear cabin'];
const taxTags=x=>[...new Set([...(x.categories||[]),...(DETAIL_TAGS[x.id]||[])])];
function taxLeafMatch(x,leaf){
 const tags=taxTags(x);
 if(tags.includes(leaf))return true;
 switch(leaf){
   case 'Ambient lighting':return tags.includes('Lighting');
   case 'Overall exterior':return tags.includes('Exterior');
   default:return false;
 }
}
function taxGroupMatch(x,g){return g.base.some(b=>taxTags(x).includes(b))||g.parts.some(p=>taxLeafMatch(x,p))}
function categoryMatch(x,c){
 if(c==='All')return true;
 if(TAX_DOMAINS.includes(c)){
  if(c==='Exterior')return taxTags(x).includes('Exterior')||TAXONOMY.Exterior.some(g=>taxGroupMatch(x,g));
  if(c==='CMF')return taxTags(x).includes('CMF')||TAXONOMY.CMF.some(g=>taxGroupMatch(x,g));
  return taxTags(x).includes('Interior')||TAXONOMY.Interior.some(g=>taxGroupMatch(x,g));
 }
 const group=TAX_GROUPS.find(g=>g.key===c);
 return group?taxGroupMatch(x,group):taxLeafMatch(x,c);
}
const taxonomyState={domain:'Interior',group:'IP'};
function taxDomain(d){taxonomyState.domain=d;taxonomyState.group=TAXONOMY[d][0].key;cat=d;}
function taxPick(c){
 if(TAX_DOMAINS.includes(c)){taxDomain(c);return}
 let domain=TAX_DOMAINS.find(d=>TAXONOMY[d].some(g=>g.key===c||g.parts.includes(c)));
 if(domain){taxonomyState.domain=domain;taxonomyState.group=TAXONOMY[domain].find(g=>g.key===c||g.parts.includes(c)).key}
 cat=c;
}
function taxonomyOptions(selected){
 return '<option value="All">All components</option>'+TAX_DOMAINS.map(d=>'<optgroup label="'+esc(d)+'"><option value="'+esc(d)+'" '+(d===selected?'selected':'')+'>All '+esc(d)+'</option>'+TAXONOMY[d].map(g=>'<option value="'+esc(g.key)+'" '+(g.key===selected?'selected':'')+'>'+esc(g.name)+'</option>'+g.parts.map(p=>'<option value="'+esc(p)+'" '+(p===selected?'selected':'')+'>　'+esc(p)+'</option>').join('')).join('')+'</optgroup>').join('');
}
function taxonomyPanel(items){
 const domain=taxonomyState.domain,groups=TAXONOMY[domain],g=groups.find(g=>g.key===taxonomyState.group)||groups[0],n=c=>items.filter(x=>categoryMatch(x,c)).length;
 const count=(c)=>'<span class="tax-count">'+n(c)+'</span>';
 const tab=(d)=>'<button class="tax-domain '+(d===domain?'active':'')+'" data-tax-domain="'+esc(d)+'" aria-pressed="'+(d===domain)+'">'+componentIcon(d,'domain-icon')+'<span>'+esc(d)+'</span>'+count(d)+'</button>';
 return '<section class="taxonomy-panel" aria-label="Component taxonomy"><div class="tax-domains">'+TAX_DOMAINS.map(tab).join('')+'</div><div class="tax-body"><div class="tax-groups"><button class="tax-group '+(cat===domain?'selected':'')+'" data-tax-domain="'+esc(domain)+'">'+componentIcon(domain,'group-icon')+'<span>All '+esc(domain)+'</span>'+count(domain)+'</button>'+groups.map(t=>'<button class="tax-group '+(g.key===t.key?'active':'')+'" data-tax-group="'+esc(t.key)+'">'+componentIcon(t.key,'group-icon')+'<span>'+esc(t.name)+'</span>'+count(t.key)+'</button>').join('')+'</div><div class="tax-content"><div class="tax-heading"><h2>'+esc(g.name)+'</h2><button class="text-button" data-tax-group="'+esc(g.key)+'">All '+esc(g.name.toLowerCase())+'</button></div><div class="tax-parts">'+g.parts.map(p=>'<button class="tax-part '+(cat===p?'chosen':'')+(n(p)?'':' zero')+'" data-tax-part="'+esc(p)+'" aria-pressed="'+(cat===p)+'">'+componentIcon(p,'part-icon')+'<span class="part-name">'+esc(p)+'</span>'+count(p)+'</button>').join('')+'</div></div></div></section>';
}
function taxonomyResults(items){
 const filtered=getList(items);
 return '<div class="section-head tax-results-header"><div><h2>'+esc(cat==='All'?'All references':cat)+'</h2><p class="subtitle">Explore matching photographs across vehicle versions.</p></div>'+(cat!=='All'?'<button class="outline" data-tax-domain="'+esc(taxonomyState.domain)+'">All '+esc(taxonomyState.domain)+'</button>':'')+'</div>'+filters(items,false)+countRow(filtered)+(filtered.length?grid(filtered):empty('No matching references yet','This component category is ready. No photograph has been classified here yet, or current filters exclude it.','<button class="outline" data-upload>Add reference</button>'));
}
