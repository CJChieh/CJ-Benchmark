#!/usr/bin/env python3
"""Bounded, fail-closed Wikimedia import. No credentials or paid APIs."""
import argparse, hashlib, html, io, json, os, re, subprocess, sys, time, unicodedata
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
UA = 'CJBenchmarkCollector/1.4.2 (https://github.com/CJChieh/CJ-Benchmark; Wikimedia licensed reference archive)'
LIMIT = 10
MAX_BYTES = 3_000_000_000
MAX_PHOTOS = 19_000
WEBP_QUALITY = 88
MAX_PIXELS = 12_000_000
PILLOW_VERSION = "13.0.0"
MODERN_MIN_YEAR = 2015
PRIORITY_YEAR = 2020
PRIORITY_CYCLE = 4
SEARCH_BACKOFF_SECONDS = 1800
_search_until = 0
MAX_CATEGORY_NODES = 8
PER_MODEL_TARGET = 12
PER_SIDE_TARGET = 6
MAX_CATCHUP_SIDE = 30
MAX_UNPAIRED = 3
PER_BATCH_PHOTOS = 6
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
def entities(qids):
    result={}
    for i in range(0,len(qids),8):
        batch=qids[i:i+8]
        try:
            result.update(api(WD,action='wbgetentities',ids='|'.join(batch),props='labels|claims',languages='en').get('entities',{}))
        except ValueError as exc:
            if 'Response exceeds size limit' not in str(exc) or len(batch)==1: raise
            for q in batch: result.update(api(WD,action='wbgetentities',ids=q,props='labels|claims',languages='en').get('entities',{}))
    return result

def discover(cursor, recent=True, route='direct'):
    scope={
        'direct':'?item wdt:P31 wd:Q3231690 .',
        'nested':'?item wdt:P31/wdt:P279/wdt:P279 wd:Q3231690 .',
        'subclass':'?item wdt:P279 wd:Q3231690 . ?item (wdt:P1716|wdt:P176) ?maker .',
        'subtype':'?class wdt:P279 wd:Q3231690 . ?item wdt:P31 ?class .',
        'china':'?item wdt:P31 wd:Q3231690 . ?item wdt:P495 wd:Q148 .',
        'category':'?item wdt:P31 wd:Q3231690 . ?item wdt:P373 ?category . FILTER NOT EXISTS { ?item wdt:P18 ?photo }',
        'brand':'?item wdt:P31 wd:Q3231690 . ?item wdt:P1716 ?brand . FILTER NOT EXISTS { ?item wdt:P18 ?photo } FILTER NOT EXISTS { ?item wdt:P373 ?cat }'
    }[route]
    if route=='direct':scope+=' ?item wdt:P18 ?image .'

    if cursor and not re.fullmatch(r'Q\d+',cursor): raise ValueError('Bad cursor')
    floor=PRIORITY_YEAR if recent else MODERN_MIN_YEAR
    # Earlier cohort must have a known earliest launch year from 2015 through 2019.
    # The NOT EXISTS excludes classic families with newer secondary dates.
    ceil='' if recent else f'FILTER(YEAR(?start) < {PRIORITY_YEAR})'
    filt=f'FILTER(STR(?item) > "http://www.wikidata.org/entity/{cursor}")' if cursor else ''
    q=f'SELECT DISTINCT ?item WHERE {{ {scope} ?item (wdt:P571|wdt:P5204) ?start. FILTER(YEAR(?start) >= {floor}) {ceil} FILTER NOT EXISTS {{ ?item (wdt:P571|wdt:P5204) ?old. FILTER(YEAR(?old) < {floor}) }} {filt} }} ORDER BY STR(?item) LIMIT 36'
    data=get(QUERY,{'query':q,'format':'json'})
    return [r['item']['value'].rsplit('/',1)[-1] for r in data['results']['bindings']]

def recent_turn(cycle):
    # Three of every four scheduled discovery/repair passes favor 2020+.
    return cycle%PRIORITY_CYCLE!=PRIORITY_CYCLE-1

def age_tier(year, curated=False):
    if year is None:return 'recent' if curated else 'unknown'
    if year<MODERN_MIN_YEAR:return 'ineligible'
    return 'recent' if year>=PRIORITY_YEAR else 'earlier'

def ordered_tiers(groups,cycle,offset):
    first=('recent','unknown','earlier') if recent_turn(cycle) else ('earlier','recent','unknown')
    result=[]
    for tier in first:
        items=groups.get(tier,[])
        if items:
            n=offset%len(items)
            result.extend(items[n:]+items[:n])
    return result

def launch_year(entity):
    # Earliest reliable inception/commercialization date, not a newer marketing date.
    years=[]
    for prop in ('P571','P5204'):
        for value in claims(entity,prop):
            if isinstance(value,dict) and value.get('precision',0)>=9:
                match=re.match(r'^\+(\d{4})-',value.get('time',''))
                if match:
                    year=int(match.group(1))
                    if year:years.append(year)
    return min(years) if years else None

def documented_year(vehicle):
    years=[]
    for e in vehicle.get('editions',[]):
        # Only a single explicit year counts; never infer from QID or image upload date.
        year=str(e.get('year',''))
        if re.fullmatch(r'\d{4}',year):years.append(int(year))
    return min(years) if years else None

def meta(info,k): return clean(info.get('extmetadata',{}).get(k,{}).get('value',''))
def classify(title):
    # Classify only explicit file-name evidence; do not infer CMF or trim from appearance.
    title=title.lower().replace('_',' ')
    patterns=[(r'\b(steering wheel)\b',['Interior','Steering wheel']),
      (r'\b(dashboard|cockpit|instrument panel)\b',['Interior','Dashboard']),
      (r'\b(door panel|door trim)\b',['Interior','Door panel']),
      (r'\b(center console|centre console)\b',['Interior','Center console']),
      (r'\b(seats|seating|front seat|rear seat|seat upholstery|seat cushion|seat backrest)\b',['Interior','Seats']),
      (r'\b(ambient lighting|ambient light)\b',['Interior','Lighting','Ambient lighting']),
      (r'\b(headliner|roof lining)\b',['Interior','Headliner']),
      (r'\b(central screen|center display|infotainment|instrument cluster|head.up display)\b',['Interior','HMI']),
      (r'\b(upholstery|stitching|leather|fabric texture|seat material)\b',['Interior','CMF']),
      (r'\b(interiors?|cabin|innenraum|innenansicht|interieur|intérieur|habitáculo|habitaculo)\b|内装|內裝|内饰|內飾',['Interior']),
      (r'\b(exterior|front view|rear view|side view|three.quarter|front|rear|side)\b',['Exterior'])]
    for pattern,tags in patterns:
        if re.search(pattern,title): return tags
    return []

def depicted_titles(qid):
    return model_search('haswbstatement:P180='+qid)

# Search results remain restricted to a verified model QID or exact model category.
INTERIOR_TERMS='interior OR dashboard OR cockpit OR steering OR seats OR cabin OR upholstery OR stitching OR innenraum OR intérieur'
EXTERIOR_TERMS='exterior OR front OR rear OR side OR profile'
def model_search(query):
    global _search_until
    if time.time()<_search_until:return []
    try:
        data=api(COMMONS,action='query',list='search',srsearch=query,srnamespace=6,srlimit=40,srprop='')
        return [r['title'].removeprefix('File:') for r in data.get('query',{}).get('search',[]) if '|' not in r['title']]
    except RuntimeError as exc:
        if isinstance(exc,SourceUnavailable):raise
        if 'cirrussearch-too-busy-error' not in str(exc):raise
        _search_until=int(time.time())+SEARCH_BACKOFF_SECONDS
        print('Search temporarily busy; pausing targeted search for 30 minutes. Using model categories and known files.',flush=True)
        return []

def paired_search(scope):
    # Always ask separately for both domains; never use only general photos.
    return model_search(scope+' ('+INTERIOR_TERMS+')')+model_search(scope+' ('+EXTERIOR_TERMS+')')

class TitleList(list):
    def __init__(self,items=(),hints=None):
        super().__init__(items); self.hints=hints or {}

def title_tags(title,hints=None):
    tags=classify(title)
    hint=(hints or {}).get(title.removeprefix('File:').casefold(),[])
    if domain(hint)=='Interior' and domain(tags)=='Exterior' and not re.search(r'\b(exterior|front view|rear view|side view)\b',title,re.I):return hint
    return tags or hint

def page_tags(page):
    tags=title_tags(page.get('title',''),page.get('_cj_hints'))
    if tags or not page.get('imageinfo'):return tags
    info=page['imageinfo'][0]
    desc=meta(info,'ImageDescription')[:700].lower()
    inside=re.search(r'\b(interior|cockpit|dashboard|innenraum|intérieur|interieur)\b|內裝|内饰|内装',desc)
    outside=re.search(r'\b(exterior|front view|rear view|side view|frontansicht|heckansicht|seitenansicht)\b|外観|外觀|外观',desc)
    if bool(inside)==bool(outside):return []
    return ['Interior'] if inside else ['Exterior']

def domain(tags):
    if 'Interior' in tags:return 'Interior'
    if 'Exterior' in tags:return 'Exterior'
    if 'CMF' in tags:return 'Interior'
    return 'Unknown'

def side_counts(photos):
    return {d:sum(domain(p.get('categories',[]))==d for p in photos) for d in ('Interior','Exterior')}

def needs_more(counts):
    i,e=counts['Interior'],counts['Exterior']
    return i<max(PER_SIDE_TARGET,min(MAX_CATCHUP_SIDE,e)) or e<max(PER_SIDE_TARGET,min(MAX_CATCHUP_SIDE,i))

def allowed_side(counts, side):
    if side not in ('Interior','Exterior'):return False
    other='Exterior' if side=='Interior' else 'Interior'
    # Reserve space for the missing side, even when a model already exceeded 30 photos.
    target=max(PER_SIDE_TARGET,min(MAX_CATCHUP_SIDE,counts[other]))
    return counts[side]<target and counts[side]<counts[other]+MAX_UNPAIRED

def balanced_pages(pages, counts):
    pools={d:[] for d in ('Interior','Exterior','Unknown')}
    for p in pages: pools[domain(page_tags(p))].append(p)
    # Counts are updated by the caller only after a photo is accepted.
    while pools['Interior'] or pools['Exterior']:
        order=sorted(('Interior','Exterior'),key=lambda d:(counts[d],d!='Interior'))
        side=next((d for d in order if pools[d] and allowed_side(counts,d)),None)
        if side is None:break
        yield pools[side].pop(0)

def review_pages(pages,counts,remaining):
    yield from balanced_pages(pages,counts)
    if remaining<=0:return
    for page in pages:
        if domain(page_tags(page))!='Unknown':continue
        title=page.get('title','').replace('_',' ')
        if re.search(r'\b(logo|diagram|drawing|rendering|comparison|brochure|poster|map|badge|emblem|scale model|toy|versus|vs)\b',title,re.I):continue
        yield page

def info_for(titles):
    if not titles:return []
    result=api(COMMONS,action='query',titles='|'.join('File:'+t.removeprefix('File:') for t in titles),redirects=1,prop='imageinfo',iiprop='url|mime|sha1|size|extmetadata',iiurlwidth=960)
    return result.get('query',{}).get('pages',[])

def matching_license(value,expected):
    url=urlparse(value); canonical=urlparse(expected)
    if url.scheme not in ('https','http') or url.netloc.lower()!='creativecommons.org' or url.query or url.fragment:return False
    path=url.path.rstrip('/')
    path=re.sub(r'/(?:deed|legalcode)(?:\.[a-zA-Z-]+)?$','',path)
    return path==canonical.path.rstrip('/')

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
    if declared and not matching_license(declared,LICENSES[lic]):return reject('license URL mismatch')
    title=page.get('title','')
    thumb=i.get('thumburl',''); original=i.get('url',''); source=i.get('descriptionurl','')
    if not all(urlparse(u).scheme=='https' and urlparse(u).hostname in hosts for u,hosts in [(thumb,('thumb.wikimedia.org','upload.wikimedia.org')),(original,('upload.wikimedia.org',)),(source,('commons.wikimedia.org',))]):
        return reject('missing or unapproved image/source host: '+str(urlparse(thumb).hostname))
    if i.get('mime') not in ('image/jpeg','image/png','image/webp') or not re.fullmatch(r'[a-z0-9]{20,64}',i.get('sha1','')):return reject('unsupported MIME or missing checksum')
    if i.get('width',0)<400 or i.get('height',0)<250:return reject('dimensions too small')
    return dict(title=title,thumb=thumb,original=original,source=source,author=author,credit=credit,license=meta(i,'LicenseShortName') or lic,licenseKey=lic,licenseUrl=LICENSES[lic],commonsSha=i['sha1'],categories=page_tags(page))

def ext_for(data):
    if data.startswith(b'\xff\xd8\xff') and data.endswith(b'\xff\xd9'):return 'jpg'
    if data.startswith(b'\x89PNG\r\n\x1a\n') and data.endswith(b'IEND\xaeB\x60\x82'):return 'png'
    if data.startswith(b'RIFF') and data[8:12]==b'WEBP' and int.from_bytes(data[4:8],'little')+8==len(data):return 'webp'
    raise ValueError('Unsupported or truncated image')

def ensure_image_runtime():
    """Install the pinned image encoder once on the Actions runner, not during validation."""
    try:
        import importlib.metadata as metadata
        if metadata.version('Pillow') == PILLOW_VERSION:
            return
    except metadata.PackageNotFoundError:
        pass
    print('Installing pinned image encoder Pillow '+PILLOW_VERSION,flush=True)
    subprocess.check_call([sys.executable,'-m','pip','install','--disable-pip-version-check',
                           '--only-binary=:all:', 'Pillow=='+PILLOW_VERSION])

def optimize_thumbnail(data):
    """Keep existing dimensions, orientation, and color profiles; use WebP only if smaller."""
    from PIL import Image, ImageOps
    original_ext=ext_for(data)
    try:
        with Image.open(io.BytesIO(data)) as source:
            if source.width*source.height>MAX_PIXELS or min(source.size)<1:
                raise ValueError('Thumbnail pixel limit exceeded')
            if getattr(source,'n_frames',1)!=1:
                raise ValueError('Animated source is not a reference photograph')
            source.load()
            # Existing WebP is already compressed. Validate its actual content.
            if original_ext=='webp':
                return data, original_ext
            image=ImageOps.exif_transpose(source)
            # Preserve embedded RGB profiles, but don't convert non-RGB ICC data incorrectly.
            if image.mode not in ('RGB','RGBA','L','LA','P'):
                return data,original_ext
            icc=image.info.get('icc_profile')
            if icc and image.mode not in ('RGB','RGBA'):
                return data,original_ext
            has_alpha=image.mode in ('RGBA','LA') or 'transparency' in image.info
            image=image.convert('RGBA' if has_alpha else 'RGB')
            enc=io.BytesIO()
            kwargs={'icc_profile':icc} if icc else {}
            image.save(enc,format='WEBP',quality=WEBP_QUALITY,method=4,**kwargs)
            result=enc.getvalue()
            if len(result)>=len(data):
                return data, original_ext
            if ext_for(result)!='webp':
                raise ValueError('Encoder returned an invalid WebP')
            return result,'webp'
    except (OSError, Image.DecompressionBombError, SyntaxError) as exc:
        raise ValueError('Invalid or unsafe image: '+str(exc)) from exc

def make_vehicle(qid,e,related):
    mid=ids(e,'P1716') or ids(e,'P176')
    model=label(e); brand=label(related.get(mid[0],{})) if len(mid)==1 else ''
    if not brand and len(mid)>1:
        matches=[label(related.get(m,{})) for m in mid if label(related.get(m,{})) and norm(model).startswith(norm(label(related.get(m,{}))))]
        if len(matches)==1:brand=matches[0]
    if not brand or not model:return None
    originids=ids(e,'P495')
    origin=label(related.get(originids[0],{})) if len(originids)==1 else ''
    confirmed_year=launch_year(e)
    year=str(confirmed_year) if confirmed_year else 'Unspecified'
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
        if 'sourceThumbnailSha256' in p: assert re.fullmatch(r'[a-f0-9]{64}',p['sourceThumbnailSha256'])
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
EARLIER_CURATED_QIDS={'Q56307011','Q64151961'}
SEEDS = [
 ('Q56307011','Porsche','Taycan',('Porsche Taycan',),()),
 ('Q106553049','Zeekr','001',('Zeekr 001',),()),
 ('Q110123748','Lexus','RZ',('Lexus RZ',),()),
 ('Q125545236','Kia','EV3',('Kia EV3',),()),
 ('Q114665967','Volvo','EX90',('Volvo EX90',),()),
 ('Q109654007','XPeng','G9',('XPeng G9',),()),
 ('Q123485459','BYD','Sealion 7',('BYD Sealion 07 EV',),()),
 ('Q114840014','Toyota','bZ3',('Toyota bZ3',),()),
 ('Q123498159','XPeng','X9',('XPeng X9','XPeng X9 (2025)','XPeng X9 (2026)'),()),
 ('Q114608144','Zeekr','009',('Zeekr 009',),()),
 ('Q65147581','Lexus','LM',('Lexus LM','Lexus LM (AH30)','Lexus LM (AW10)'),()),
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

def category_members(category, kind, page_limit=2):
    cont={}
    for _ in range(page_limit):
        d=api(COMMONS,action='query',list='categorymembers',cmtitle=category,cmtype=kind,cmlimit=100,**cont)
        yield from d.get('query',{}).get('categorymembers',[])
        cont=d.get('continue',{})
        if not cont:break

def relevant_child(child,brand,model):
    name=child.removeprefix('Category:')
    # Do not walk broad galleries, geographic categories or unrelated model families.
    if re.search(r'\b(by country|by location|by colour|by color|maps|logos|diagrams|brochures|drawings)\b',name,re.I):return False
    # A direct child describing this model's interior/exterior or a named generation.
    # Model/brand tokens must both occur unless model already includes brand.
    label=norm(name); b,m=key(brand,model)
    if not b or not m or b not in label or m not in label:return False
    return (domain(classify(name))!='Unknown' or bool(re.search(r'\b(generation|facelift|20[12]\d|concept|motor show|iaa|auto show)\b',name,re.I)))

def scan_categories(cats,brand,model):
    titles=[];hints={};seen=set()
    queue=[('Category:'+cat,0,[]) for cat in cats if '"' not in cat and '|' not in cat]
    while queue and len(seen)<MAX_CATEGORY_NODES:
        cat,depth,inherited=queue.pop(0)
        if cat in seen:continue
        seen.add(cat)
        direct=classify(cat)
        tags=direct or inherited
        for r in category_members(cat,'file',2 if depth==0 else 1):
            if r.get('ns')!=6:continue
            title=r['title'].removeprefix('File:');titles.append(title)
            if tags:hints[title.casefold()]=tags
        if depth>=2:continue
        children=[r['title'] for r in category_members(cat,'subcat') if r.get('ns')==14 and relevant_child(r['title'],brand,model)]
        # Explicit interior categories are always examined before general show/generation branches.
        children.sort(key=lambda name: (domain(classify(name))!='Interior',domain(classify(name))=='Unknown',name))
        queue.extend((sub,depth+1,tags) for sub in children[:6] if sub not in seen)
        queue.sort(key=lambda item: (domain(classify(item[0]))!='Interior',item[1]))
    return titles,hints

def seed_titles(seed):
    q,brand,model,cats,preferred=seed
    titles=list(preferred); hints={}
    if not cats:
        try:
            e=entities([q]).get(q,{})
            cats=tuple(x for x in claims(e,'P373') if isinstance(x,str) and x and '|' not in x)[:2]
            titles.extend(t for prop in ('P5775','P18') for t in claims(e,prop) if isinstance(t,str) and '|' not in t)
        except (HTTPError,URLError,TimeoutError,ValueError) as exc:
            print('Category lookup unavailable:',exc,flush=True)
    if not cats:
        titles.extend(paired_search('haswbstatement:P180='+q))
        titles.extend(depicted_titles(q))
    else:
        # Category traversal works even when full-text search is unavailable.
        files,hints=scan_categories(cats,brand,model)
        titles.extend(files)
        for cat in cats:
            if '"' not in cat and '|' not in cat:titles.extend(paired_search('incategory:"'+cat+'"'))
    reject=r'\b(logo|diagram|drawing|rendering|comparison|prototype|versus|vs)\b'
    if q not in CONCEPT_QIDS: reject=r'\b(logo|diagram|drawing|rendering|comparison|prototype|concept|versus|vs)\b'
    return TitleList([t for t in dict.fromkeys(titles) if '|' not in t and re.search(r'\.(jpe?g|png|webp)$',t,re.I) and not re.search(reject,t,re.I)],hints)

def seed_candidate_pages(titles,used_names):
    # Already downloaded filenames are excluded BEFORE requesting metadata.
    # Sample from interior and exterior separately so each model gets variety.
    fresh=[t for t in titles if t.removeprefix('File:').casefold() not in used_names]
    hints=getattr(titles,'hints',{})
    interior=[t for t in fresh if domain(title_tags(t,hints))=='Interior']
    exterior=[t for t in fresh if domain(title_tags(t,hints))=='Exterior']
    unknown=[t for t in fresh if not title_tags(t,hints)]
    def sample(items,n):
        if len(items)<=n:return items
        offset=(int(time.time())//120*n)%len(items)
        return (items[offset:]+items[:offset])[:n]
    selection=sample(interior,40)+sample(exterior,20)+sample(unknown,20)
    pages=[]
    for i in range(0,len(selection),20): pages+=info_for(selection[i:i+20])
    for p in pages:
        t=p.get('title','').removeprefix('File:').casefold()
        if t in hints:p['_cj_hints']={t:hints[t]}
    print(f"CJ FILTER candidates={len(titles)} used={len(titles)-len(fresh)} unknown_titles={len(unknown)} requested={len(selection)} returned={len(pages)} unresolved={sum(domain(page_tags(p))=='Unknown' for p in pages)}",flush=True)
    return pages

def run(limit,dry=False,seed_mode=False):
    global _search_until
    print('Collector V20.1 | unclassified fallback | 2015+ eligible | 2020+ priority | Category fallback | Interior/exterior balance | 3 GB / 19000 photos',flush=True)
    state=json.loads(STATE.read_text()); original=base(); verify(state,original)
    _search_until=max(_search_until,int(state.get('search_backoff_until',0)))
    curated_qids={seed[0] for seed in SEEDS}
    modern_cache=state.get('model_year_cache',{})
    retry_after={q:until for q,until in state.get('model_retry_after',{}).items() if until>time.time()}
    if seed_mode and state.get('balance_generation')!='19.1':
        state['balance_scan_offset']=0;state['balance_generation']='19.1'
    known={key(v['brand'],v['model']) for v in original['vehicles']+state['vehicles']}
    # Existing named variants are also protected from exact duplicate families.
    known.update(key(v['brand'],t['name']) for v in original['vehicles'] for e in v['editions'] for t in e['variants'])
    known.update(key(p['brand'],p['model']) for p in original['photos'])
    # Editorial families have combined or alternate names.
    known.update(key(b,m) for b,m in [('BMW','7 Series'),('BMW','i7'),('Mercedes-Benz','EQS'),('Zeekr','009'),('XPeng','X9'),('Bentley','Batur'),('Land Rover','Range Rover'),('Range Rover','Range Rover')])
    if len(state['photos'])>=MAX_PHOTOS or sum((ASSETS/Path(p['image']).name).stat().st_size for p in state['photos'])>=MAX_BYTES:
        print('Storage cap reached; no changes');return 0
    all_vehicles=original['vehicles']+state['vehicles']
    by_key={key(v['brand'],v['model']):v for v in all_vehicles}
    by_qid={v.get('qid'):v for v in state['vehicles'] if v.get('qid')}
    all_photos=original['photos']+state['photos']
    def existing(seed):
        return by_qid.get(seed[0]) or by_key.get(key(seed[1],seed[2]))
    def photo_count(v):
        return sum(p.get('vehicleId')==v['id'] for p in all_photos) if v else 0
    def counts_for(v):
        return side_counts([p for p in all_photos if v and p.get('vehicleId')==v['id']])
    backlog=state.setdefault('v20_pending_models',{})
    for item,entry in list(backlog.items()):
        if item in by_qid or key(entry['brand'],entry['model']) in known:
            del backlog[item]
    seed_map={}
    for seed in SEEDS:
        v=existing(seed)
        if v and (not needs_more(counts_for(v)) or (documented_year(v) is not None and documented_year(v)<MODERN_MIN_YEAR)): continue
        if not v and key(seed[1],seed[2]) in known:continue
        seed_map[seed[0]]=seed
    # Revisit modern families, but do not keep backfilling documented classic cars.
    for v in state['vehicles']:
        q=v.get('qid')
        verified=documented_year(v) or modern_cache.get(q)
        if q and re.fullmatch(r'Q\d+',q) and needs_more(counts_for(v)) and (verified is None or verified>=MODERN_MIN_YEAR):
            seed_map.setdefault(q,(q,v['brand'],v['model'],(),()))
    if seed_mode:
        for item,entry in backlog.items():
            if entry.get('category') and entry.get('year',0)>=MODERN_MIN_YEAR:
                seed_map.setdefault(item,(item,entry['brand'],entry['model'],(entry['category'],),()))
                modern_cache[item]=entry['year']
        prefer_existing=state.get('modern_last_action')!='enrich'
        def priority(q):
            v=existing(seed_map[q]); co=counts_for(v)
            return (bool(v)!=prefer_existing, min(co.values()), -(co['Exterior']-co['Interior']))
        groups={'recent':[],'unknown':[],'earlier':[]}
        for q in sorted((q for q in seed_map if q not in retry_after),key=priority):
            v=existing(seed_map[q])
            year=(documented_year(v) or modern_cache.get(q)) if v else None
            if year is None and q in EARLIER_CURATED_QIDS:year=2019
            tier=age_tier(year,q in curated_qids)
            if tier in groups:groups[tier].append(q)
        cycle=state.get('balance_priority_cycle',0)
        qids=ordered_tiers(groups,cycle,state.get('balance_scan_offset',0))
        state['balance_priority_cycle']=cycle+1
        print('Balance queue:',len(qids),'models | preference:', '2020+' if recent_turn(cycle) else '2015–2019',flush=True)
        ents={};related={}
        if not qids: print('Seed queue exhausted or cooling down');return 0
    else:
        # Rotate independently of the 3:1 year preference. Never rewind an
        # exhausted lane until its refresh time, even on a later workflow run.
        lanes=state.setdefault('v20_lanes',{})
        cycle=state.get('discovery_priority_cycle',0)
        routes=('category','subtype','direct','china','brand','nested','subclass')
        skipped={'known':0,'cooldown':0,'metadata':0,'year':0,'photo_policy':0}
        qids=[]
        now=int(time.time())
        # Separate the legacy last-scanned ID from pagination for each route.
        if 'v20_initial_positions' not in state:
            state['v20_initial_positions']=[state.get('earlier_cursor',''),state.get('cursor','')]
        attempts=0;visited_lanes=set()
        for step in range(len(routes)*4):
            turn=cycle+step
            route=routes[turn%len(routes)]
            recent=recent_turn(turn)
            name=route+('-2020+' if recent else '-2015-19')
            lane=lanes.get(name,{})
            if lane.get('until',0)>now:continue
            if name in visited_lanes:continue
            visited_lanes.add(name)
            attempts+=1
            initial=state['v20_initial_positions'][int(recent)] if route=='direct' else ''
            cursor=lane.get('cursor',initial)
            rows=discover(cursor,recent,route)
            print(f'CJ ROUTE {name} returned={len(rows)} after={cursor}',flush=True)
            state['discovery_priority_cycle']=turn+1
            # A short page consisting entirely of known or deferred IDs has
            # no new work. Rotate without persisting redundant route metadata.
            if rows and len(rows)<36 and all(q in by_qid or q in retry_after for q in rows):
                skipped['known']+=sum(q in by_qid for q in rows)
                skipped['cooldown']+=sum(q not in by_qid for q in rows)
                continue
            lanes[name]=lane
            for q in rows:
                lane['cursor']=q
                if q in by_qid:skipped['known']+=1
                elif q in retry_after:skipped['cooldown']+=1
                else:qids.append(q)
                if len(qids)>=12:break
            if not rows or (len(rows)<36 and lane.get('cursor')==rows[-1]):
                lane.update(cursor='',until=now+21600)
            if qids or attempts>=3:break
        if not attempts:
            print('CJ IDLE all discovery routes cooling down',flush=True)
            return 0
        ents=entities(qids)
        mids=list(dict.fromkeys(q for e in ents.values() for p in ('P1716','P176','P495') for q in ids(e,p)))
        related=entities(mids)
        print(f'CJ DISCOVERY eligible IDs={len(qids)}',flush=True)
    seen={p['commonsSha'] for p in state['photos']}; hashes={p['sha256'] for p in state['photos']}
    for p in original['photos']:
        if p.get('image','').startswith('assets/') and (ROOT/p['image']).is_file(): hashes.add(hashlib.sha256((ROOT/p['image']).read_bytes()).hexdigest())
    raw_hashes=hashes | {p.get('sourceThumbnailSha256',p['sha256']) for p in state['photos']}
    pending={}; added=0; enriched=0; saved_bytes=0; compressed=0
    used_names={p.get('sourceName','').removeprefix('File:').casefold() for p in state['photos']}
    total=sum((ASSETS/Path(p['image']).name).stat().st_size for p in state['photos'])
    print(f'Storage before: {total:,} / {MAX_BYTES:,} bytes | {len(state["photos"])} / {MAX_PHOTOS} photos',flush=True)
    known_qids={v['qid'] for v in state['vehicles']}
    scanned=0
    for q in qids:
        if scanned>=(6 if seed_mode else 12):break
        if added+enriched>=limit or (seed_mode and added+enriched>=1) or len(state['photos'])>=MAX_PHOTOS or total>=MAX_BYTES: break
        scanned+=1
        if not seed_mode:
            state['cursor']=q
            if q!=qids[-1]:lane.update(cursor=q,until=0)
            elif len(rows)<36 and q==rows[-1]:lane.update(cursor='',until=now+21600)
            else:lane.update(cursor=q,until=0)
        if q in retry_after:continue
        e=ents.get(q,{})
        prior=existing(seed_map[q]) if seed_mode else None
        v=(prior or seed_vehicle(seed_map[q])) if seed_mode else make_vehicle(q,e,related)
        if not v:
            if not seed_mode:skipped['metadata']+=1
            print('CJ SKIP missing model or unambiguous brand',q)
            continue
        if q not in curated_qids or (not seed_mode and launch_year(e) is not None):
            year=(documented_year(prior) or modern_cache.get(q)) if prior else launch_year(e)
            if seed_mode and year is None:
                year=launch_year(entities([q]).get(q,{}))
                if year is not None:
                    modern_cache[q]=year;state['model_year_cache']=modern_cache
            if year is None or year<MODERN_MIN_YEAR:
                if not seed_mode:skipped["year"]+=1
                if year is None:retry_after[q]=int(time.time())+7200
                print(f'Skip model without verified 2015+ date: {v["model"]}',flush=True);continue
        if seed_mode and not prior and q in backlog:v['editions'][0]['year']=str(backlog[q]['year'])
        if not prior and (q in known_qids or key(v['brand'],v['model']) in known):
            if not seed_mode:skipped['known']+=1
            continue
        counts=counts_for(prior)
        budget=PER_BATCH_PHOTOS
        if seed_mode:
            titles=seed_titles(seed_map[q])
        else:
            titles=[t for prop in ('P5775','P18') for t in claims(e,prop) if isinstance(t,str) and '|' not in t][:5]
            cats=tuple(t for t in claims(e,'P373') if isinstance(t,str) and '|' not in t)[:2]
            extra=seed_titles((q,v['brand'],v['model'],cats,()))
            titles=TitleList(dict.fromkeys(titles+extra),getattr(extra,'hints',{}))
        pages=seed_candidate_pages(titles,used_names)
        print(f'{v["brand"]} {v["model"]}: existing Interior={counts["Interior"]}, Exterior={counts["Exterior"]}; {len(titles)} candidates',flush=True)
        photos=[]
        checked=0
        previous=sum(p.get('vehicleId')==v['id'] and domain(p.get('categories',[]))=='Unknown' for p in all_photos)
        remaining=max(0,2-previous)
        reviewed=accepted_unknown=0
        for page in review_pages(pages,counts,remaining):
            if len(photos)>=budget:break
            if domain(page_tags(page))=='Unknown':
                if accepted_unknown>=remaining:break
                reviewed+=1
            checked+=1
            c=photo_candidate(page)
            if len(photos)>=budget:break
            if not c:
                if not seed_mode:skipped["photo_policy"]+=1
                continue
            if c['commonsSha'] in seen: print('Skip duplicate:',c['title']);continue
            if len(state['photos'])+len(photos)>=MAX_PHOTOS:break
            try:
                raw=get(c['thumb'],binary=True,maxsize=650_000)
                raw_sha=hashlib.sha256(raw).hexdigest()
                if raw_sha in raw_hashes:print("Skip duplicate thumbnail");continue
                data,ext=optimize_thumbnail(raw)
            except (ValueError,HTTPError) as ex:
                if isinstance(ex,HTTPError) and ex.code!=404:raise
                print('Image skipped:',c['title'],str(ex),flush=True);continue
            sha=hashlib.sha256(data).hexdigest()
            if sha in hashes or total+len(data)>MAX_BYTES:print("Skip duplicate output or storage limit");continue
            raw_hashes.add(raw_sha)
            if data!=raw:
                saved_bytes+=len(raw)-len(data); compressed+=1
            fn=sha+'.'+ext; pending[fn]=data; total+=len(data); hashes.add(sha);seen.add(c['commonsSha'])
            categories=c['categories']
            side=domain(categories)
            if side=='Unknown':
                accepted_unknown+=1
                categories=['Unclassified']
            else:counts[side]+=1
            credit=f"{c['title']} — {c['author']}" + (f" | {c['credit']}" if c['credit'] else '') + ' | Wikimedia Commons; thumbnail resized' + ('; re-encoded to WebP' if data!=raw else '')
            p=dict(id='wc-'+c['commonsSha'],vehicleId=v['id'],editionId=None,variantId=None,brand=v['brand'],model=v['model'],year='Unspecified' if prior else v['editions'][0]['year'],kind='Concept' if q in CONCEPT_QIDS else 'Reference',type=v['body'],categories=categories,detail=categories[-1] if categories else 'Reference photograph',description='Model-level image linked by verified Commons category or Wikidata/Commons metadata. Interior/exterior may also use Commons description text. Component tags use explicit file-title or model-specific category evidence only; exact generation, trim and photo year are unconfirmed.',image='assets/auto/'+fn,source=c['source'],sourceName=c['title'],imageSource=c['original'],credit=credit,license=c['license'],licenseKey=c['licenseKey'],licenseUrl=c['licenseUrl'],commonsSha=c['commonsSha'],sha256=sha)
            p['sourceThumbnailSha256']=raw_sha
            photos.append(p); used_names.add(c['title'].removeprefix('File:').casefold())
        print(f'{v["brand"]} {v["model"]}: accepted {len(photos)} photos; now Interior={counts["Interior"]}, Exterior={counts["Exterior"]}',flush=True)
        print(f'CJ REVIEW checked={reviewed} accepted={accepted_unknown} previous={previous}',flush=True)
        if not photos:print(f"CJ EMPTY checked={checked} counts={counts}",flush=True)
        if not photos:
            retry_after[q]=int(time.time())+21600
            if not seed_mode:
                backlog[q]=dict(brand=v['brand'],model=v['model'],year=launch_year(e),
                                category=next(iter(cats),''),reason='no accepted photo',checked=checked)
        else:
            backlog.pop(q,None)
            retry_after.pop(q,None)
        if photos:
            state['photos'].extend(photos)
            if prior:
                enriched+=1
                if seed_mode: state['modern_last_action']='enrich'
            else:
                v['cover']=photos[0]['id'];state['vehicles'].append(v);known.add(key(v['brand'],v['model']));known_qids.add(q);added+=1
                if seed_mode: state['modern_last_action']='new'
    if seed_mode and len(qids)>6:
        state['balance_scan_offset']=state.get('balance_scan_offset',0)+scanned
    print(f'CJ COVERAGE automated={len(state["vehicles"])} pending_photo_ids={len(backlog)}',flush=True)
    if not seed_mode:print('CJ SKIPS',skipped,'lane',name,lane,flush=True)
    if retry_after:state['model_retry_after']=retry_after
    elif 'model_retry_after' in state:state.pop('model_retry_after')
    if _search_until>time.time():state['search_backoff_until']=int(_search_until)
    elif 'search_backoff_until' in state:state.pop('search_backoff_until')
    verify(state,original,pending=pending)
    print(f'Added {added} vehicle families / {len(pending)} photos; enriched {enriched} existing families; total {len(state["vehicles"])} families, {total:,} bytes; route {name if not seed_mode else "seed"}')
    print(f'WebP optimized: {compressed} images; saved {saved_bytes:,} bytes this batch; storage {total/MAX_BYTES*100:.2f}%',flush=True)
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
        ensure_image_runtime()
        # Seed pass is independent of the Wikidata API. Persist success before
        # attempting any other source in a later batch.
        try:
            # On alternate successful seed passes also spend remaining budget on discovery.
            seeded=run(args.limit,args.dry_run,seed_mode=True)
        except SourceUnavailable as exc:
            print('Source load limit persists; ending this batch without changes:',exc,flush=True)
            sys.exit(1)
        except (HTTPError,URLError,TimeoutError) as exc:
            print('Commons seed source unavailable:',exc,flush=True)
            sys.exit(1)
        if not seeded or (not args.dry_run and json.loads(STATE.read_text()).get("balance_priority_cycle",0)%2==0 and args.limit>1):
            try:run(args.limit-seeded,args.dry_run)
            except (SourceUnavailable,HTTPError,URLError,TimeoutError) as exc:
                print('CJ SOURCE ERROR discovery interrupted:',exc,flush=True)
                sys.exit(1)
