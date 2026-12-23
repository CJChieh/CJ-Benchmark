#!/usr/bin/env python3
"""CJ Benchmark V15: conservative visual tags. Does not change photo or vehicle identities."""
import argparse, copy, csv, json, math, os
from pathlib import Path
import collector as c

VERSION='clip-b32-v15-1'
MODEL='openai/clip-vit-base-patch32'
REVISION='4cc56155249b33c56cf4c00db1cb66c4462cd17a'
DOMAIN={
 'Interior':'a photo of the inside of a passenger car, cockpit or passenger compartment',
 'Exterior':'a photo of the outside of a car or an exterior automotive body component',
 'CMF':'a macro photograph of automotive upholstery material texture, stitching or surface finish',
 'Other':'a photograph of a person, document, logo, engine, mechanical part, or unrelated subject',
}
# Exact tags from the site's taxonomy; the descriptions focus on what the photo shows.
PARTS={
 'Interior':{
  'dashboard':('a car dashboard, instrument panel and driver cockpit',['Dashboard','IP & center console']),
  'steering':('a close-up of the steering wheel inside a car',['Steering wheel']),
  'door':('a picture focusing on the inner door trim panel of a car',['Door panel']),
  'front seats':('a photo focusing on the front seats inside a car',['Seats','Front seats']),
  'rear seats':('a photo focusing on the second row passenger seats or rear seat bench of a car',['Seats','Rear cabin','Second-row seats']),
  'console':('a photo focusing on the center console between front car seats',['Center console','Console panel']),
  'headliner':('a photo focusing on the roof ceiling headliner inside a vehicle',['Headliner']),
  'screen':('a close-up of the central infotainment touch screen and its graphics inside a car',['HMI','Center display & UI']),
  'cluster':('a close-up of the driver instrument gauge cluster in a car',['HMI','Instrument cluster & UI']),
  'lighting':('a car interior focused on glowing decorative ambient light strips',['Ambient lighting']),
  'cupholder':('a close-up of the cup holders in a vehicle center console',['Center console','Cup holder']),
  'pedals':('a close-up of the accelerator and brake pedals in the footwell of a car',['Pedals']),
  'material':('a close-up of car interior upholstery material texture and stitching',['CMF','Upholstery & materials']),
  'cabin':('a wide photo of an entire passenger compartment inside a car',['Full cabin interior']),
  'generic':('an interior detail or partial view without a clear main automotive component',[]),
 },
 'Exterior':{
  'whole':('a complete car viewed from the outside showing its exterior body design',['Overall exterior']),
  'front':('a full car seen directly from the front outside',['Front view']),
  'rear':('a full car seen directly from the rear outside',['Rear view']),
  'side':('a complete car in a side profile view',['Side profile']),
  'front quarter':('a full car in a front three-quarter angle view',['Front three-quarter view']),
  'rear quarter':('a full car in a rear three-quarter angle view',['Rear three-quarter view']),
  'wheels':('a close-up of an automobile wheel rim and tire',['Wheels & rims']),
  'headlight':('a close-up of a car front headlamp assembly',['Headlights']),
  'taillight':('a close-up of a car rear taillamp assembly',['Taillights']),
  'mirror':('a close-up of the exterior side mirror of a car',['Exterior mirrors']),
  'grille':('a close-up of a car exterior front radiator grille',['Grille']),
  'handle':('a close-up of the exterior door handle of a car',['Exterior door handles']),
  'generic':('an exterior detail or partial vehicle view without a clear specific component',[]),
 },
 'CMF':{
  'material':('a macro photo showing automotive leather, fabric, plastic, metal or wood surface texture',['Upholstery & materials']),
  'stitching':('a macro photo of decorative stitching and seams on automotive upholstery',['Stitching']),
  'generic':('a close-up of automotive finish or texture without a clear specific material detail',[]),
 },
}
def ranked(scores):
    vals=list(scores.values())
    if not vals or any(not math.isfinite(x) for x in vals):raise ValueError('Invalid model scores')
    mx=max(vals); s=sum(math.exp(x-mx) for x in vals)
    return sorted(((k,math.exp(v-mx)/s) for k,v in scores.items()), key=lambda kv:kv[1], reverse=True)

def choose(domain_scores, part_scores):
    d=ranked(domain_scores); name,score=d[0]
    # Relative softmax scores are heuristic indicators, not calibrated accuracy.
    if name=='Other' or score<0.65 or score-d[1][1]<0.23:
        return None, 'review',name,score
    tags=[name]
    ps=part_scores.get(name)
    if ps:
        p=ranked(ps);part,prob=p[0]
        if part!='generic' and prob>=0.30 and prob-p[1][1]>=0.11:
            tags.extend(PARTS[name][part][1])
            # A secondary visible component is only added using conservative score criteria.
            second,prob2=p[1]
            if name=='Interior' and second!='generic' and prob2>=0.22 and prob2-p[2][1]>=0.10:
                # Avoid mutually exclusive seat/overview or screen/cluster assertions.
                if {part,second} not in ({'front seats','rear seats'},{'screen','cluster'}):
                    tags.extend(PARTS[name][second][1])
        else:
            return tags,'domain-only',name,score
    return list(dict.fromkeys(tags)), 'classified',name,score

class ClipClassifier:
    def __init__(self):
        import torch
        from transformers import CLIPModel,CLIPProcessor
        self.torch=torch
        torch.set_num_threads(min(4,os.cpu_count() or 2))
        self.model=CLIPModel.from_pretrained(MODEL,revision=REVISION,use_safetensors=True,trust_remote_code=False).eval()
        self.processor=CLIPProcessor.from_pretrained(MODEL,revision=REVISION)
        # Reuse encoded text across every image.
        self.text={}
        for group, prompts in {'domain':DOMAIN,**{d:{k:x[0] for k,x in p.items()} for d,p in PARTS.items()}}.items():
            keys=list(prompts)
            tokens=self.processor(text=list(prompts.values()),padding=True,return_tensors='pt')
            with torch.inference_mode():
                feat=self.model.get_text_features(**tokens)
                feat=feat/feat.norm(dim=-1,keepdim=True)
            self.text[group]=(keys,feat)
    def batch(self,paths):
        from PIL import Image,ImageOps
        imgs=[]
        for path in paths:
            with Image.open(path) as im:
                imgs.append(ImageOps.exif_transpose(im).convert('RGB'))
        inputs=self.processor(images=imgs,return_tensors='pt')
        with self.torch.inference_mode():
            v=self.model.get_image_features(**inputs)
            v=v/v.norm(dim=-1,keepdim=True)
            scale=self.model.logit_scale.exp().clamp(max=100)
            scores={g:(keys,(scale*v@f.T).tolist()) for g,(keys,f) in self.text.items()}
        return [(dict(zip(scores['domain'][0],scores['domain'][1][i])),
                 {g:dict(zip(keys,rows[i])) for g,(keys,rows) in scores.items() if g!='domain'})
                for i in range(len(paths))]

def run(limit=1000, preview=True, report=Path('classification-report.csv'), classifier=None):
    state=json.loads(c.STATE.read_text()); orig=c.base(); c.verify(state,orig)
    if c.JS.read_text()!=c.render_state(state):raise ValueError('Database and generated JS are not synchronized')
    working=copy.deepcopy(state)
    todo=[p for p in working['photos'] if p.get('vision',{}).get('version')!=VERSION][:limit]
    print(f'CJ V15 classification | pending batch {len(todo)} | preview={preview}',flush=True)
    rows=[]; changed=0; review=0
    if todo:
        model=classifier or ClipClassifier()
        for start in range(0,len(todo),8):
            batch=todo[start:start+8]
            # Verify assets before inference and never classify remote URLs.
            predictions=model.batch([c.ROOT/p['image'] for p in batch])
            if len(predictions)!=len(batch):raise ValueError('Model batch size mismatch')
            for p,(domain,parts) in zip(batch,predictions):
                before=list(p.get('categories',[]))
                tags,status,group,score=choose(domain,parts)
                if tags is not None and status=='domain-only' and group in before:
                    tags=None
                if tags is not None:
                    p.setdefault('visionOriginalCategories',before)
                    p.setdefault('visionOriginalDetail',p.get('detail',''))
                    p['categories']=tags
                    p['detail']=tags[-1]
                if status!='classified':review+=1
                p['vision']={'version':VERSION,'status':status,'suggestedDomain':group,'relativeScore':round(score,4)}
                changed+=before!=p['categories']
                rows.append([p['id'],p['brand'],p['model'],p['image'],p['source'],' | '.join(before),' | '.join(p['categories']),status,group,round(score,4)])
            if (start+len(batch))%40==0 or start+len(batch)==len(todo):
                print(f'Processed {start+len(batch)}/{len(todo)} | changed {changed} | review {review}',flush=True)
    c.verify(working,orig)
    # Only classification fields may differ. Every image byte, ID, source and vehicle stays intact.
    assert {k:v for k,v in state.items() if k!='photos'}=={k:v for k,v in working.items() if k!='photos'}
    allowed={'categories','detail','vision','visionOriginalCategories','visionOriginalDetail'}
    for old,new in zip(state['photos'],working['photos']):
        assert {k:v for k,v in old.items() if k not in allowed}=={k:v for k,v in new.items() if k not in allowed}
    with report.open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f);writer.writerow(['ID','Brand','Model','Image','Source','Before','After','Status','Suggested domain','Relative score'])
        # Avoid spreadsheet formula injection from external metadata.
        writer.writerows([(' '+x if isinstance(x,str) and x.startswith(('=','+','-','@','\t','\r')) else x) for x in row] for row in rows)
    if not preview and todo:
        for path,content in [(c.STATE,json.dumps(working,ensure_ascii=True,indent=2)+'\n'),(c.JS,c.render_state(working))]:
            tmp=path.with_suffix(path.suffix+'.tmp');tmp.write_text(content,encoding='utf-8');os.replace(tmp,path)
    summary=f'Processed: {len(todo)} | Changed tags: {changed} | Needs review: {review} | Preview: {preview}'
    print(summary,flush=True)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as f:f.write('## CJ V15 visual classification\n\n'+summary+'\n')
    return len(todo)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--limit',type=int,default=1000);p.add_argument('--publish',action='store_true');p.add_argument('--report',type=Path,default=Path('classification-report.csv'));a=p.parse_args()
    if not 1<=a.limit<=3000:p.error('limit must be 1–3000')
    run(a.limit,not a.publish,a.report)
