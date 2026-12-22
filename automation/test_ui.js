// Offline integration tests using the actual catalog rendering functions.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path');
process.chdir(path.resolve(__dirname,'..'));
const c=vm.createContext({location:{hash:'#benchmark'},localStorage:{getItem:()=>null},console});
function run(s){return vm.runInContext(s,c)}
for(const f of ['data.js','catalog-data.js','auto-data.js','component-icons.js','taxonomy.js','catalog-ui.js'])run(fs.readFileSync(f,'utf8'));
const app=fs.readFileSync('app.js','utf8');
run(app.split('function render(){')[0]);
const baseVehicleCount=run('VEHICLES.length');
const basePhotoCount=run('all().filter(x=>x.kind!=="AI concept").length');
assert.equal(baseVehicleCount-run('AUTO_DATA.vehicles.length'),10);
assert.equal(basePhotoCount-run('AUTO_DATA.photos.length'),85);
const fixture={
 id:'wd-q9999999',brand:'Fixture Test',model:'Fixture Sedan',origin:'Unspecified',body:'Unspecified',cover:'wc-fixture',description:'Fixture only',
 editions:[{id:'fixture-unknown',label:'Model reference',year:'2012',generation:'Unassigned',source:'https://www.wikidata.org/wiki/Q9999999',variants:[]}]
};
const photo={id:'wc-fixture',vehicleId:fixture.id,editionId:null,variantId:null,brand:fixture.brand,model:fixture.model,year:'2012',kind:'Reference',type:'Unspecified',categories:['Interior','Dashboard'],detail:'Dashboard',description:'Fixture only',image:'assets/bmw.jpg',source:'https://commons.wikimedia.org/wiki/File:Fixture.jpg',sourceName:'Fixture photo',credit:'Fixture author',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'};
run('VEHICLES.push('+JSON.stringify(fixture)+');CATALOG_PHOTOS.push('+JSON.stringify(photo)+');');
assert.equal(run('VEHICLES.length'),baseVehicleCount+1);
assert.equal(run('all().filter(x=>x.kind!=="AI concept").length'),basePhotoCount+1);
assert(run('catalogBrowser()').includes('Fixture Sedan'));
assert(run('catalogBrowser()').includes('value="2012"'));
assert(run('vehiclePage(catalogVehicle("wd-q9999999"))').includes('wc-fixture'));
assert(run('photoGrouping(by("wc-fixture"))').includes('Version not confirmed'));
assert(run('categoryMatch(by("wc-fixture"),"Interior")'));
assert(run('!categoryMatch(by("wc-fixture"),"Exterior")'));
assert(run('query="Fixture Sedan";getList(all()).length===1'));
assert(run('catalogBrowser()').includes('1 vehicle families'));
assert(run('saved.push("wc-fixture"); saved.map(by)[0].id==="wc-fixture"'));
assert(run('compared.push("wc-fixture"); compared.map(by)[0].id==="wc-fixture"'));
assert(app.includes('esc(x.credit)')&&app.includes('safeUrl(x.licenseUrl)'));
for(const lang of ['zh-Hant','ja','ko','en']) assert(fs.readFileSync('i18n.js','utf8').includes(lang));
assert(fs.readFileSync('index.html','utf8').indexOf('auto-data.js')<fs.readFileSync('index.html','utf8').indexOf('app.js'));
console.log('PASS: V12 counts, generated records, catalog cards, dynamic year, vehicle gallery, taxonomy, search, stable save/compare IDs, attribution markup and language definitions.');
