import json, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
import collector as c

def claim(x):return {'mainsnak':{'datavalue':{'value':x}}}
def entity(name,**claims):return {'labels':{'en':{'value':name}},'claims':{k:[claim(x) for x in v] for k,v in claims.items()}}
def page(lic='cc-by-sa-4.0',sha='a'*31,author='Example photographer',title='File:Example car interior.jpg'):
    return {'title':title,'imageinfo':[{'mime':'image/jpeg','sha1':sha,'width':1000,'height':600,'thumburl':'https://upload.wikimedia.org/example.jpg','url':'https://upload.wikimedia.org/original.jpg','descriptionurl':'https://commons.wikimedia.org/wiki/File:Example.jpg','extmetadata':{k:{'value':v} for k,v in {'License':lic,'LicenseShortName':lic,'Artist':author,'Credit':'Own work'}.items()}}]}
def fixture_entities(qids, props="labels|claims"):
    e={'Q1':entity('Fictional Model A',P176=[{'id':'Q8'}],P18=['Example.jpg']), 'Q2':entity('Fictional Model B',P176=[{'id':'Q8'}],P18=['Example.jpg']), 'Q8':entity('Fictional Manufacturer')}
    return {q:({k:v for k,v in e[q].items() if k=='labels'} if props=='labels' else e[q]) for q in qids}
# Tiny synthetic JPEG signature for offline pipeline unit tests only.
JPEG=b'\xff\xd8\xfffixture\xff\xd9'
class CollectorTests(unittest.TestCase):
    def test_entity_response_splitting(self):
        qids=['Q'+str(n) for n in range(1,24)]
        def fake_api(url, **kwargs):
            ids=kwargs['ids'].split('|')
            if len(ids)>3:
                raise ValueError('Response exceeds size limit')
            return {'entities':{q:{'props':kwargs['props']} for q in ids}}
        with patch.object(c,'api',side_effect=fake_api) as call:
            result=c.entities(qids,props='labels')
            self.assertEqual(list(result),qids)
            self.assertTrue(all(v['props']=='labels' for v in result.values()))
            self.assertLessEqual(max(len(x.kwargs['ids'].split('|')) for x in call.call_args_list),10)

    def test_entity_unrelated_error_propagates(self):
        with patch.object(c,'api',side_effect=ValueError('unrelated')):
            with self.assertRaisesRegex(ValueError,'unrelated'):
                c.entities(['Q1','Q2'])

    def test_license(self):
        self.assertIsNotNone(c.photo_candidate(page()))
        self.assertIsNone(c.photo_candidate(page('cc-by-nc-4.0')))
        self.assertIsNone(c.photo_candidate(page('copyrighted')))
        self.assertIsNone(c.photo_candidate(page(author='Unknown')))
        bad=page();bad['imageinfo'][0]['thumburl']='https://evil.invalid/image.jpg'
        self.assertIsNone(c.photo_candidate(bad))
    def test_classification(self):
        self.assertEqual(c.classify('File:car steering wheel.jpg'),['Interior','Steering wheel'])
        self.assertEqual(c.classify('File:car front view.jpg'),['Exterior'])
        self.assertEqual(c.classify('File:car.jpg'),[])
    def test_unknown_trim(self):
        v=c.make_vehicle('Q1',fixture_entities(['Q1'])['Q1'],fixture_entities(['Q8']))
        self.assertEqual(v['editions'][0]['year'],'Unspecified')
        self.assertEqual(v['editions'][0]['variants'],[])
    def test_normalization(self):
        self.assertEqual(c.key('BMW','BMW i7'),c.key('BMW','i7'))
    def test_pipeline(self):
        with tempfile.TemporaryDirectory() as d:
            d=Path(d);state=d/'state.json';js=d/'auto-data.js';assets=d/'assets';assets.mkdir()
            initial={'cursor':'','vehicles':[],'photos':[]}
            state.write_text(json.dumps(initial));js.write_text(c.render_state(initial))
            with patch.multiple(c,STATE=state,JS=js,ASSETS=assets), patch.object(c,'base',return_value={'vehicles':[],'photos':[]}),patch.object(c,'discover',return_value=['Q1','Q2']),patch.object(c,'entities',side_effect=fixture_entities),patch.object(c,'depicted_titles',return_value=[]),patch.object(c,'info_for',return_value=[page()]),patch.object(c,'get',return_value=JPEG):
                # verify default argument points to real assets, so inject temporary path for tests.
                original_verify=c.verify
                with patch.object(c,'verify',side_effect=lambda s,o,**kw:original_verify(s,o,assets=assets,**kw)):
                    c.run(10,dry=True)
                    self.assertEqual(json.loads(state.read_text()),initial)
                    self.assertEqual(list(assets.iterdir()),[])
                    c.run(10)
                    result=json.loads(state.read_text())
                    self.assertEqual(len(result['vehicles']),1)
                    self.assertEqual(len(result['photos']),1)
                    self.assertEqual(result['cursor'],'Q2')
                    self.assertEqual(js.read_text(),c.render_state(result))
                    c.run(10)
                    self.assertEqual(json.loads(state.read_text()),result)
                    # A failed remote request does not replace existing records.
                    with patch.object(c,'discover',side_effect=RuntimeError('network')):
                        with self.assertRaises(RuntimeError):c.run(10)
                    self.assertEqual(json.loads(state.read_text()),result)
                    # Corrupted local image must fail verification.
                    next(assets.iterdir()).write_bytes(b'invalid')
                    with self.assertRaises((AssertionError,ValueError)):c.run(10)
if __name__=='__main__':unittest.main()
