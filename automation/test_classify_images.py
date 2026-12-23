import json, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
import collector as c
import classify_images as v

def scores(keys, winner, value=10):
    return {k:value if k==winner else 0 for k in keys}
class FakeModel:
    def batch(self,paths):
        return [(scores(v.DOMAIN,'Interior'),{'Interior':scores(v.PARTS['Interior'],'door')}) for p in paths]

class VisionTests(unittest.TestCase):
    def test_interior_door(self):
        tags,status,_,_=v.choose(scores(v.DOMAIN,'Interior'),{'Interior':scores(v.PARTS['Interior'],'door')})
        self.assertEqual(tags,['Interior','Door panel'])
        self.assertEqual(status,'classified')
    def test_uncertain_domain(self):
        self.assertIsNone(v.choose({k:0 for k in v.DOMAIN},{})[0])
        self.assertIsNone(v.choose(scores(v.DOMAIN,'Other'),{})[0])
    def test_generic_component(self):
        tags,status,_,_=v.choose(scores(v.DOMAIN,'Interior'),{'Interior':scores(v.PARTS['Interior'],'generic')})
        self.assertEqual((tags,status),(['Interior'],'domain-only'))
    def test_preview_publish_idempotent(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);state=root/'state.json';js=root/'auto-data.js';report=root/'report.csv'
            data={'cursor':'Q123','vehicles':[{'id':'wd-q123'}],'photos':[{'id':'wc-123','brand':'Test','model':'Fixture','image':'assets/auto/photo.jpg','source':'https://commons.wikimedia.org/wiki/File:Fixture.jpg','credit':'Test source','categories':['Exterior'],'detail':'Exterior'}]}
            state.write_text(json.dumps(data));js.write_text(c.render_state(data))
            with patch.multiple(c,ROOT=root,STATE=state,JS=js),patch.object(c,'base',return_value={'vehicles':[],'photos':[]}),patch.object(c,'verify'):
                self.assertEqual(v.run(10,True,report,FakeModel()),1)
                self.assertEqual(json.loads(state.read_text()),data)
                self.assertEqual(v.run(10,False,report,FakeModel()),1)
                updated=json.loads(state.read_text())
                photo=updated['photos'][0]
                self.assertEqual(photo['categories'],['Interior','Door panel'])
                self.assertEqual(photo['visionOriginalCategories'],['Exterior'])
                self.assertEqual(photo['source'],data['photos'][0]['source'])
                self.assertEqual(photo['id'],data['photos'][0]['id'])
                self.assertEqual(updated['vehicles'],data['vehicles'])
                self.assertEqual(v.run(10,False,report,FakeModel()),0)
                self.assertEqual(json.loads(state.read_text()),updated)
                self.assertEqual(js.read_text(),c.render_state(updated))
if __name__=='__main__':unittest.main()
