#!/usr/bin/env python3
"""Bounded, fail-closed Wikimedia import. No credentials or paid APIs."""
import argparse, hashlib, html, json, os, re, subprocess, time, unicodedata
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlencode, urlparse, unquote, quote
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT/'automation/state.json'
JS = ROOT/'auto-data.js'
ASSETS = ROOT/'assets/auto'
WD = 'https://www.wikidata.org/w/api.php'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
QUERY = 'https://query.wikidata.org/sparql'
UA = 'CJBenchmarkCollector/1.4.2.1 (https://github.com/CJChieh/CJ-Benchmark; Wikimedia licensed reference archive)'
LIMIT = 10
MAX_BYTES = 150_000_000
MAX_PHOTOS = 3000
MODERN_MIN_YEAR = 2015
PER_MODEL_TARGET = 30
PER_BATCH_PHOTOS = 12
LICENSES = {'cc0':'https://creativecommons.org/publicdomain/zero/1.0/'}
for family in ('by','by-sa'):
    for version in ('2.0','2.5','3.0','4.0'):
        LICENSES[f'cc-{family}-{version}'] = f'https://creativecommons.org/licenses/{family}/{version}/'

class Plain(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.parts=[]
    def handle_data(self,data): self.parts.append(data)

def clean(value):
    p=Plain(); p.feed(str(value or '')); return ' '.join(' '.join(p.parts).split())[:500]

def get(url, params=None, binary=False, maxsize=8_000_000):
    if params: url += '?' + urlencode(params)
    for attempt in range(3):
        try:
            req=Request(url,headers={'User-Agent':UA,'Accept':'image/jpeg,image/png,image/webp' if binary else 'application/json'})
            with urlopen(req, timeout=35) as r:
                data=r.read(maxsize+1)
                if len(data)>maxsize: raise ValueError('Response exceeds size limit')
                if binary and (urlparse(r.geturl()).scheme!='https' or urlparse(r.geturl()).hostname not in ('upload.wikimedia.org','thumb.wikimedia.org')): raise ValueError('Unexpected image host')
                time.sleep(.35)
                if binary: return data
                decoded=json.loads(data)
                if isinstance(decoded,dict) and decoded.get('error'):
                    retry=r.headers.get('Retry-After','')
                    if retry.isdigit(): decoded['_retry_after']=int(retry)
                return decoded
        except HTTPError as e:
            if e.code not in (429,500,502,503,504) or attempt==2: raise
            delay=e.headers.get('Retry-After','')
            time.sleep(max(5,int(delay)) if delay.isdigit() else 5*(2**attempt))
        except (TimeoutError, URLError):
            if attempt==2: raise
            time.sleep(3*(attempt+1))

class SourceUnavailable(RuntimeError): pass

def api(url, **params):
    # Respect maxlag and Retry-After; never bypass the server's load protection.
    for attempt in range(4):
        data=get(url,{'format':'json','formatversion':2,'maxlag':5,**params})
        error=data.get('error')
        if not error: return data
        if error.get('code') not in ('maxlag','ratelimited','readonly'):
            raise RuntimeError(str(error))
        if attempt==3: raise SourceUnavailable(str(error))
        try: lag=float(error.get('lag',0))
        except (ValueError,TypeError): lag=0
        wait=max(15*(2**attempt),min(120,lag),data.get('_retry_after',0))
        print(f"Source busy ({error.get('code')}); waiting {wait:.0f}s before retry",flush=True)
        time.sleep(wait)


def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',s).casefold() if c.isalnum() and not unicodedata.combining(c))
def key(brand,model):
    b=norm(brand); m=norm(model)
    return (b,m[len(b):] if m.startswith(b) else m)

def base():
    # Evaluate only locally supplied, unchanged original data files, not downloaded JavaScript.
    script="const fs=require('fs'),vm=require('vm'); const c=vm.createContext({}); for(const f of ['data.js','catalog-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c); console.log(vm.runInContext('JSON.stringify({vehicles:VEHICLES,photos:[...CATALOG_PHOTOS,...LINKED_SEED,...CONCEPTS]})',c));"
    return json.loads(subprocess.check_output(['node','-e',script],cwd=ROOT,text=True))

def claims(entity,p):
    return [s['mainsnak']['datavalue']['value'] for s in entity.get('claims',{}).get(p,[]) if s.get('rank')!='deprecated' and 'datavalue' in s.get('mainsnak',{})]
def label(e):
    return clean(e.get('labels',{}).get('en',{}).get('value',''))
def ids(e,p):
    return [v['id'] for v in claims(e,p) if isinstance(v,dict) and re.fullmatch(r'Q\d+',v.get('id',''))]
def entities(qids, props='labels|claims'):
    result = {}

    def collect(batch):
        if not batch:
            return
        try:
            data = api(WD, action='wbgetentities', ids='|'.join(batch),
                       props=props, languages='en')
            result.update(data.get('entities', {}))
        except ValueError as exc:
            if 'Response exceeds size limit' not in str(exc) or len(batch) == 1:
                raise
            middle = len(batch) // 2
            print(f'Wikidata response too large; splitting {len(batch)} entities',
                  flush=True)
            collect(batch[:middle])
            collect(batch[middle:])

    for i in range(0, len(qids), 10):
        collect(qids[i:i+10])
    return result


def discover(cursor):
    if cursor and not re.fullmatch(r'Q\d+',cursor): raise ValueError('Bad cursor')
    filt=f'FILTER(STR(?item) > "http://www.wikidata.org/entity/{cursor}")' if cursor else ''
    q=f'SELECT DISTINCT ?item WHERE {{ ?item wdt:P31 wd:Q3231690; wdt:P18 ?image. ?item (wdt:P571|wdt:P5204) ?start. FILTER(YEAR(?start) >= {MODERN_MIN_YEAR}) {filt} }} ORDER BY STR(?item) LIMIT 60'
    data=get(QUERY,{'query':q,'format':'json'})
    return [r['item']['value'].rsplit('/',1)[-1] for r in data['results']['bindings']]

def meta(info,k): return clean(info.get('extmetadata',{}).get(k,{}).get('value',''))
def classify(title):
    # Classify only explicit file-name evidence; do not infer CMF or trim from appearance.
    title=title.lower().replace('_',' ')
    patterns=[(r'\b(steering wheel)\b',['Interior','Steering wheel']),
      (r'\b(dashboard|cockpit|instrument panel)\b',['Interior','Dashboard']),
      (r'\b(door panel|door trim)\b',['Interior','Door panel']),
      (r'\b(center console|centre console)\b',['Interior','Center console']),
      (r'\b(seats?|seating)\b',['Interior','Seats']),
      (r'\b(ambient lighting|ambient light)\b',['Interior','Lighting','Ambient lighting']),
      (r'\b(headliner|roof lining)\b',['Interior','Headliner']),
      (r'\b(central screen|center display|infotainment|instrument cluster|head.up display)\b',['Interior','HMI']),
      (r'\b(upholstery|stitching)\b',['Interior','CMF']),
      (r'\b(interior|cabin)\b',['Interior']),
      (r'\b(exterior|front view|rear view|side view|three.quarter|front|rear|side)\b',['Exterior'])]
    for pattern,tags in patterns:
        if re.search(pattern,title): return tags
    return []

def depicted_titles(qid):
    try:
        data=api(COMMONS,action='query',list='search',srsearch='haswbstatement:P180='+qid,srnamespace=6,srlimit=20,srprop='')
        return [r['title'].removeprefix('File:') for r in data.get('query',{}).get('search',[]) if '|' not in r['title']]
    except RuntimeError as error:
        if isinstance(error,SourceUnavailable) or 'cirrussearch-too-busy-error' in str(error) or 'maxlag' in str(error) or 'ratelimited' in str(error):
            print('Supplementary search unavailable; continuing with known images.',flush=True)
            return []
        raise

def info_for(titles):
    if not titles:return []
    result=api(COMMONS,action='query',titles='|'.join('File:'+t.removeprefix('File:') for t in titles),redirects=1,prop='imageinfo',iiprop='url|mime|sha1|size|extmetadata',iiurlwidth=960)
    return result.get('query',{}).get('pages',[])

def photo_candidate(page):
    def reject(reason):
        print('Skip file:',page.get('title','Unknown'),'-',reason,flush=True)
        return None
    if page.get('missing') or not page.get('imageinfo'):return reject('no image metadata')
    i=page['imageinfo'][0]; lic=meta(i,'License').lower()
    if lic not in LICENSES:return reject('unsupported or missing license: '+lic)
    if meta(i,'Restrictions') not in ('','None'):return reject('additional restrictions')
    if meta(i,'NonFree').lower() in ('true','yes','1'):return reject('non-free file')
    author=meta(i,'Artist')
    if not author or author.lower() in ('unknown','unknown author','not provided'):return reject('missing author')
    credit=' | '.join(filter(None,[meta(i,'Credit'),meta(i,'Attribution')]))
    declared=meta(i,'LicenseUrl')
    if declared and declared.replace('http://','https://',1).rstrip('/')!=LICENSES[lic].rstrip('/'):return reject('license URL mismatch')
    title=page.get('title','')
    thumb=i.get('thumburl',''); original=i.get('url',''); source=i.get('descriptionurl','')
    if not all(urlparse(u).scheme=='https' and urlparse(u).hostname in hosts for u,hosts in [(thumb,('thumb.wikimedia.org','upload.wikimedia.org')),(original,('upload.wikimedia.org',)),(source,('commons.wikimedia.org',))]):
        return reject('missing or unapproved image/source host: '+str(urlparse(thumb).hostname))
    if i.get('mime') not in ('image/jpeg','image/png','image/webp') or not re.fullmatch(r'[a-z0-9]{20,64}',i.get('sha1','')):return reject('unsupported MIME or missing checksum')
    if i.get('width',0)<400 or i.get('height',0)<250:return reject('dimensions too small')
    return dict(title=title,thumb=thumb,original=original,source=source,author=author,credit=credit,license=meta(i,'LicenseShortName') or lic,licenseKey=lic,licenseUrl=LICENSES[lic],commonsSha=i['sha1'],categories=classify(title))

def ext_for(data):
    if data.startswith(b'\xff\xd8\xff') and data.endswith(b'\xff\xd9'):return 'jpg'
    if data.startswith(b'\x89PNG\r\n\x1a\n') and data.endswith(b'IEND\xaeB\x60\x82'):return 'png'
    if data.startswith(b'RIFF') and data[8:12]==b'WEBP' and int.from_bytes(data[4:8],'little')+8==len(data):return 'webp'
    raise ValueError('Unsupported or truncated image')

def make_vehicle(qid,e,related):
    mid=ids(e,'P1716') or ids(e,'P176')
    model=label(e); brand=label(related.get(mid[0],{})) if len(mid)==1 else ''
    if not brand or not model or not claims(e,'P18'):return None
    originids=ids(e,'P495')
    origin=label(related.get(originids[0],{})) if len(originids)==1 else ''
    dates=claims(e,'P5204')
    years={v['time'][1:5] for v in dates if isinstance(v,dict) and v.get('precision',0)>=9 and re.match(r'^\+\d{4}-',v.get('time',''))}
    year=next(iter(years)) if len(years)==1 else 'Unspecified'
    source='https://www.wikidata.org/wiki/'+qid
    vid='wd-'+qid.lower()
    return dict(id=vid,qid=qid,brand=brand,model=model,origin=origin or 'Unspecified',body='Unspecified',cover='',description='Wikidata model reference. Generation, market and trim are not confirmed; launch year is shown only if documented.',editions=[dict(id=vid+'-unknown',label='Model reference',year=year,generation='Unassigned',source=source,variants=[])])

def render_state(state):
    data={k:state[k] for k in ('vehicles','photos')}
    return '// Generated by automation/collector.py. Do not edit by hand.\nconst AUTO_DATA = '+json.dumps(data,ensure_ascii=True,separators=(',',':'))+';\nVEHICLES.push(...AUTO_DATA.vehicles);\nCATALOG_PHOTOS.push(...AUTO_DATA.photos);\n'

def verify(state, original, assets=ASSETS, pending=None):
    pending=pending or {}
    vids={v['id'] for v in original['vehicles']}; pids={p['id'] for p in original['photos']}
    vmap={v['id']:v for v in original['vehicles']}; keys={key(v['brand'],v['model']) for v in original['vehicles']}
    hashes=set(); commons=set()
    for v in state['vehicles']:
        assert re.fullmatch(r'wd-q\d+',v['id']) and v['id'] not in vids and key(v['brand'],v['model']) not in keys
        vids.add(v['id']); keys.add(key(v['brand'],v['model'])); vmap[v['id']]=v
        assert v['editions'] and not v['editions'][0]['variants']
    for p in state['photos']:
        assert p['id'] not in pids and re.fullmatch(r'wc-[a-z0-9]+',p['id'])
        pids.add(p['id'])
        assert p['vehicleId'] in vmap and p['editionId'] is None and p['variantId'] is None
        assert p['licenseKey'] in LICENSES and p['licenseUrl']==LICENSES[p['licenseKey']] and p['credit']
        assert urlparse(p['source']).hostname=='commons.wikimedia.org' and urlparse(p['source']).scheme=='https'
        assert p['commonsSha'] not in commons and p['sha256'] not in hashes
        commons.add(p['commonsSha']);hashes.add(p['sha256'])
        assert re.fullmatch(r'assets/auto/[a-f0-9]{64}\.(jpg|png|webp)',p['image'])
        path=assets/Path(p['image']).name
        data=pending[path.name] if path.name in pending else path.read_bytes()
        assert hashlib.sha256(data).hexdigest()==p['sha256'] and ext_for(data)==path.suffix[1:]
        assert (p['brand'],p['model'])==(vmap[p['vehicleId']]['brand'],vmap[p['vehicleId']]['model'])
    assert all(any(p['id']==v['cover'] and p['vehicleId']==v['id'] for p in state['photos']) for v in state['vehicles'])
    assert len(state['photos'])<=MAX_PHOTOS
    assert sum(len(pending.get(Path(p['image']).name,b'')) if Path(p['image']).name in pending else (assets/Path(p['image']).name).stat().st_size for p in state['photos'])<=MAX_BYTES

# Checked model identities and exact Commons categories; no live Wikidata lookup
# required during the seed pass. Categories are model-level, never trim assertions.
SEEDS = [
 ('Q123498159','XPeng','X9',('XPeng X9','XPeng X9 (2025)','XPeng X9 (2026)'),()),
 ('Q114608144','Zeekr','009',('Zeekr 009',),()),
 ('Q65147581','Lexus','LM',('Lexus LM','Lexus LM (AH30)','Lexus LM (AW10)'),()),
 ('Q56307011','Porsche','Taycan',('Porsche Taycan',),()),
 ('Q101479666','Wuling Motors','Wuling Hongguang Mini EV',('Wuling Hongguang Mini EV','Wuling Hongguang Mini EV (2nd generation)'),()),
 ('Q127874036','Zeekr','7X',('Zeekr 7X',),()),
 ('Q113288890','Li Auto','L9',('Li L9',),()),
 ('Q112577811','Hyundai','Ioniq 6',('Hyundai Ioniq 6 (2022)','Hyundai Ioniq 6 (2025)'),()),
 ('Q106481505','Toyota','bZ4X',('Toyota bZ4X','Toyota bZ4X (2025)'),('2022 Toyota bZ4X AWD (Cockpit).jpg','Toyota bZ4X.jpg')),
 ('Q114344844','Polestar','3',('Polestar 3',),()),
 ('Q105975708','Kia','EV6',('Kia EV6','Kia EV6 (2021–2024)','Kia EV6 (2024–)'),()),
 ('Q113380367','Hyundai','N Vision 74',('Hyundai N Vision 74 Concept',),('Hyundai N Vision 74 Concept (1).jpg',)),
 ('Q107140450','Lexus','LF-Z Electrified',('Lexus LF-Z',),('Lexus LF-Z at Taipei, front 1.jpg',)),
 ('Q123470261','Xiaomi','SU7',('Xiaomi SU7',),()),
 ('Q110114350','Kia','EV9',('Kia EV9',),('Kia EV9 MV1 Dark Gray Black Interior (2).jpg','Kia EV9 MV1 Dark Gray Black Interior (3).jpg')),
 ('Q111210349','Lotus','Eletre',('Lotus Eletre',),('Lotus Eletre interior.jpg',)),
 ('Q118120953','Toyota','Crown Sport',('Toyota Crown Sport',),('Toyota Crown Sport Z interior.jpg',)),
 ('Q99342695','Hyundai','Ioniq 5',('Hyundai Ioniq 5',),('Hyundai IONIQ5 interior in Japan.jpg',)),
 ('Q86663388','BMW','iX',('BMW iX','BMW iX interiors'),('BMW iX Dashboard CRI 04 2022 5612.jpg','BMW iX hex steering wheel CRI 12 2021 2731.jpg')),
 ('Q64151961','Honda','e',('Honda e',),('Dashboard Honda e.jpg','Honda e.jpg')),
 ('Q110184725','NIO','ET5',('NIO ET5 (fastback)','NIO ET5 Touring'),('NIO ET5.jpg',)),
 ('Q114414285','BYD','Seal',('BYD Seal (BEV)',),('BYD Seal.jpg',)),
]

CONCEPT_QIDS={'Q113380367','Q107140450'}

def seed_vehicle(seed):
    q,brand,model,cats,preferred=seed
    vid='wd-'+q.lower()
    source='https://commons.wikimedia.org/wiki/Category:'+quote(cats[0].replace(' ','_'),safe='():')
    return dict(id=vid,qid=q,brand=brand,model=model,origin='Unspecified',body='Unspecified',cover='',
      description='Curated model family from Commons category; exact year, generation and trim unconfirmed.',
      editions=[dict(id=vid+'-unknown',label='Model reference',year='Unspecified',generation='Unassigned',source=source,variants=[])])

def seed_titles(seed):
    q,brand,model,cats,preferred=seed
    titles=list(preferred)
    # Use exact, checked Commons categories. Search is optional, so a busy
    # CirrusSearch endpoint is not required to collect the known model.
    for cat in cats:
        try:
            data=api(COMMONS,action='query',list='search',srsearch='incategory:"'+cat+'" (interior OR dashboard OR cockpit OR steering OR seats)',srnamespace=6,srlimit=30,srprop='')
            titles.extend(r['title'].removeprefix('File:') for r in data.get('query',{}).get('search',[]))
        except RuntimeError as exc:
            if isinstance(exc,SourceUnavailable): raise
            if 'cirrussearch-too-busy-error' not in str(exc): raise
            print('Interior search unavailable; using exact category listing',flush=True)
        # Category pages can have hundreds of photos. Read up to three pages
        # with the API-provided continuation, without traversing arbitrary subcategories.
        continuation={}
        for _ in range(3):
            data=api(COMMONS,action='query',list='categorymembers',cmtitle='Category:'+cat,cmtype='file',cmlimit=100,**continuation)
            rows=data.get('query',{}).get('categorymembers',[])
            titles.extend(r['title'].removeprefix('File:') for r in rows if r.get('ns')==6)
            continuation=data.get('continue',{})
            if not continuation:break
    reject=r'\b(logo|diagram|drawing|rendering|comparison|prototype|versus|vs)\b'
    if q not in CONCEPT_QIDS: reject=r'\b(logo|diagram|drawing|rendering|comparison|prototype|concept|versus|vs)\b'
    titles=[t for t in dict.fromkeys(titles) if '|' not in t and re.search(r'\.(jpe?g|png|webp)$',t,re.I)
            and not re.search(reject,t,re.I)]
    return sorted(titles,key=lambda t: (0 if 'Interior' in classify(t) else 1,0 if t in preferred else 1))

def seed_candidate_pages(titles,used_names):
    # Already downloaded filenames are excluded BEFORE requesting metadata.
    # Sample from interior and exterior separately so each model gets variety.
    fresh=[t for t in titles if t.removeprefix('File:').casefold() not in used_names]
    interior=[t for t in fresh if 'Interior' in classify(t)]
    other=[t for t in fresh if 'Interior' not in classify(t)]
    selection=interior[:36]+other[:24]
    if len(selection)<60: selection+= [t for t in fresh if t not in selection][:60-len(selection)]
    pages=[]
    for i in range(0,len(selection),20): pages+=info_for(selection[i:i+20])
    return pages

def run(limit,dry=False,seed_mode=False):
    print('Collector V14.2.1 | Modern-first 2015+ | Photo enrichment',flush=True)
    state=json.loads(STATE.read_text()); original=base(); verify(state,original)
    known={key(v['brand'],v['model']) for v in original['vehicles']+state['vehicles']}
    # Existing named variants are also protected from exact duplicate families.
    known.update(key(v['brand'],t['name']) for v in original['vehicles'] for e in v['editions'] for t in e['variants'])
    known.update(key(p['brand'],p['model']) for p in original['photos'])
    # Editorial families have combined or alternate names.
    known.update(key(b,m) for b,m in [('BMW','7 Series'),('BMW','i7'),('Mercedes-Benz','EQS'),('Zeekr','009'),('XPeng','X9'),('Bentley','Batur'),('Land Rover','Range Rover'),('Range Rover','Range Rover')])
    if len(state['photos'])>=MAX_PHOTOS or sum((ASSETS/Path(p['image']).name).stat().st_size for p in state['photos'])>=MAX_BYTES:
        print('Storage cap reached; no changes');return
    all_vehicles=original['vehicles']+state['vehicles']
    by_key={key(v['brand'],v['model']):v for v in all_vehicles}
    by_qid={v.get('qid'):v for v in state['vehicles'] if v.get('qid')}
    all_photos=original['photos']+state['photos']
    def existing(seed):
        return by_qid.get(seed[0]) or by_key.get(key(seed[1],seed[2]))
    def photo_count(v):
        return sum(p.get('vehicleId')==v['id'] for p in all_photos) if v else 0
    seed_map={}
    for seed in SEEDS:
        v=existing(seed)
        if v and photo_count(v)>=PER_MODEL_TARGET: continue
        if not v and key(seed[1],seed[2]) in known:continue
        seed_map[seed[0]]=seed
    if seed_mode:
        # Alternate new model discovery and enrichment after successful seed batches.
        # On an unavailable candidate, the other queue remains eligible.
        prefer_existing=state.get('modern_last_action')=='new'
        qids=sorted(seed_map,key=lambda q:(bool(existing(seed_map[q]))!=prefer_existing,photo_count(existing(seed_map[q]))))
        print('Seed queue:', ', '.join(x[1]+' '+x[2] for x in seed_map.values()),flush=True)
        ents={};related={}
        if not qids: print('Seed queue exhausted');return 0
    else:
        qids=discover(state['cursor'])
        if not qids: state['cursor']=''
        ents=entities(qids)
        mids=list(dict.fromkeys(q for e in ents.values() for p in ('P1716','P176','P495') for q in ids(e,p)))
        related=entities(mids, props='labels')
    seen={p['commonsSha'] for p in state['photos']}; hashes={p['sha256'] for p in state['photos']}
    for p in original['photos']:
        if p.get('image','').startswith('assets/') and (ROOT/p['image']).is_file(): hashes.add(hashlib.sha256((ROOT/p['image']).read_bytes()).hexdigest())
    pending={}; added=0; enriched=0
    used_names={p.get('sourceName','').removeprefix('File:').casefold() for p in state['photos']}
    total=sum((ASSETS/Path(p['image']).name).stat().st_size for p in state['photos'])
    known_qids={v['qid'] for v in state['vehicles']}
    for q in qids:
        if added+enriched>=limit or (seed_mode and added+enriched>=1) or len(state['photos'])>=MAX_PHOTOS or total>=MAX_BYTES: break
        if not seed_mode: state['cursor']=q
        e=ents.get(q,{})
        prior=existing(seed_map[q]) if seed_mode else None
        v=(prior or seed_vehicle(seed_map[q])) if seed_mode else make_vehicle(q,e,related)
        if not v:continue
        if not prior and (q in known_qids or key(v['brand'],v['model']) in known):continue
        budget=min(PER_BATCH_PHOTOS,PER_MODEL_TARGET-photo_count(prior)) if seed_mode else PER_BATCH_PHOTOS
        if budget<=0:continue
        if seed_mode:
            titles=seed_titles(seed_map[q])
        else:
            titles=[t for prop in ('P5775','P18') for t in claims(e,prop) if isinstance(t,str) and '|' not in t][:5]
            titles=list(dict.fromkeys(titles+depicted_titles(q)))[:24]
        pages=seed_candidate_pages(titles,used_names) if seed_mode else info_for(titles)
        print(f'{v["brand"]} {v["model"]}: {len(titles)} candidate titles; {len(pages)} metadata results',flush=True)
        pages.sort(key=lambda page: ('Interior' not in classify(page.get('title','')), not bool(classify(page.get('title','')))))
        photos=[]
        if seed_mode:
            interior_pages=[p for p in pages if 'Interior' in classify(p.get('title',''))]
            exterior_pages=[p for p in pages if 'Interior' not in classify(p.get('title',''))]
            # Reserve two early slots for non-interior candidates where available.
            pages=interior_pages[:max(0,budget-2)]+exterior_pages[:2]+interior_pages[max(0,budget-2):]+exterior_pages[2:]
        for page in pages:
            c=photo_candidate(page)
            if len(photos)>=budget:break
            if not c:continue
            if c['commonsSha'] in seen: print('Skip duplicate:',c['title']);continue
            if len(state['photos'])+len(photos)>=MAX_PHOTOS:break
            try: data=get(c['thumb'],binary=True,maxsize=650_000); ext=ext_for(data)
            except (ValueError,HTTPError) as ex:
                if isinstance(ex,HTTPError) and ex.code!=404:raise
                print('Image skipped:',c['title'],str(ex),flush=True);continue
            sha=hashlib.sha256(data).hexdigest()
            if sha in hashes or total+len(data)>MAX_BYTES:continue
            fn=sha+'.'+ext; pending[fn]=data; total+=len(data); hashes.add(sha);seen.add(c['commonsSha'])
            categories=c['categories']
            credit=f"{c['title']} — {c['author']}" + (f" | {c['credit']}" if c['credit'] else '') + ' | Wikimedia Commons; thumbnail resized'
            p=dict(id='wc-'+c['commonsSha'],vehicleId=v['id'],editionId=None,variantId=None,brand=v['brand'],model=v['model'],year='Unspecified' if prior else v['editions'][0]['year'],kind='Concept' if q in CONCEPT_QIDS else 'Reference',type=v['body'],categories=categories,detail=categories[-1] if categories else 'Reference photograph',description='Model-level image linked by verified Commons category or Wikidata/Commons metadata. Component tags use explicit file-title evidence only; exact generation, trim and photo year are unconfirmed.',image='assets/auto/'+fn,source=c['source'],sourceName=c['title'],imageSource=c['original'],credit=credit,license=c['license'],licenseKey=c['licenseKey'],licenseUrl=c['licenseUrl'],commonsSha=c['commonsSha'],sha256=sha)
            photos.append(p); used_names.add(c['title'].removeprefix('File:').casefold())
        print(f'{v["brand"]} {v["model"]}: accepted {len(photos)} photos',flush=True)
        if photos:
            state['photos'].extend(photos)
            if prior:
                enriched+=1
                if seed_mode: state['modern_last_action']='enrich'
            else:
                v['cover']=photos[0]['id'];state['vehicles'].append(v);known.add(key(v['brand'],v['model']));known_qids.add(q);added+=1
                if seed_mode: state['modern_last_action']='new'
    verify(state,original,pending=pending)
    print(f'Added {added} vehicle families / {len(pending)} photos; enriched {enriched} existing families; total {len(state["vehicles"])} families, {total:,} bytes; cursor {state["cursor"]}')
    if dry:return added+enriched
    ASSETS.mkdir(parents=True,exist_ok=True)
    for name,data in pending.items(): (ASSETS/name).write_bytes(data)
    for path,content in [(STATE,json.dumps(state,ensure_ascii=True,indent=2)+'\n'),(JS,render_state(state))]:
        tmp=path.with_suffix(path.suffix+'.tmp');tmp.write_text(content,encoding='utf-8');os.replace(tmp,path)
    return added+enriched

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--limit',type=int,default=LIMIT);parser.add_argument('--dry-run',action='store_true');parser.add_argument('--validate',action='store_true');args=parser.parse_args()
    if not 1<=args.limit<=20:parser.error('limit must be 1–20')
    if args.validate:
        state=json.loads(STATE.read_text());verify(state,base());assert JS.read_text()==render_state(state);print('Database validated')
    else:
        # Seed pass is independent of the Wikidata API. Persist success before
        # attempting any other source in a later batch.
        try:
            seeded=run(args.limit,args.dry_run,seed_mode=True)
        except (SourceUnavailable,HTTPError,URLError,TimeoutError) as exc:
            print('Commons seed source unavailable:',exc,flush=True)
            seeded=0
        if not seeded: run(args.limit,args.dry_run)
