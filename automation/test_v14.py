import json, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
import collector as c
from test_collector import JPEG, page

class V14Tests(unittest.TestCase):
    def test_maxlag_retries(self):
        busy={'error':{'code':'maxlag','lag':26.88},'_retry_after':40}
        with patch.object(c,'get',side_effect=[busy,{'query':{'pages':[]}}]) as get, patch.object(c.time,'sleep') as sleep:
            self.assertEqual(c.api(c.WD,action='query'),{'query':{'pages':[]}})
            self.assertEqual(get.call_count,2)
            self.assertEqual(get.call_args.args[1]['maxlag'],5)
            sleep.assert_called_once_with(40)
    def test_persistent_lag(self):
        with patch.object(c,'get',return_value={'error':{'code':'maxlag','lag':26}}), patch.object(c.time,'sleep'):
            with self.assertRaises(c.SourceUnavailable): c.api(c.WD)
    def test_interior_tags(self):
        for name, tag in [('ambient lighting','Ambient lighting'),('roof lining','Headliner'),('central screen','HMI'),('upholstery','CMF')]:
            self.assertIn(tag,c.classify(name+'.jpg'))
    def test_independent_seed_and_repeat(self):
        with tempfile.TemporaryDirectory() as d:
            d=Path(d); state=d/'state.json'; js=d/'auto-data.js'; assets=d/'assets';assets.mkdir()
            initial={'cursor':'Q777','vehicles':[],'photos':[]}
            state.write_text(json.dumps(initial));js.write_text(c.render_state(initial))
            verify=c.verify
            with patch.multiple(c,STATE=state,JS=js,ASSETS=assets), patch.object(c,'base',return_value={'vehicles':[],'photos':[]}),patch.object(c,'discover',side_effect=AssertionError('Must not query WD')),patch.object(c,'entities',side_effect=AssertionError('Must not query WD')),patch.object(c,'seed_titles',return_value=['Example car interior.jpg']),patch.object(c,'info_for',return_value=[page()]),patch.object(c,'get',return_value=JPEG),patch.object(c,'optimize_thumbnail',return_value=(JPEG,'jpg')),patch.object(c,'verify',side_effect=lambda s,o,**kw:verify(s,o,assets=assets,**kw)):
                self.assertEqual(c.run(10,dry=True,seed_mode=True),1)
                self.assertEqual(json.loads(state.read_text()),initial)
                self.assertEqual(c.run(10,seed_mode=True),1)
                latest=json.loads(state.read_text())
                self.assertEqual(latest['cursor'],'Q777')
                self.assertEqual(len(latest['vehicles']),1)
                self.assertEqual(len(latest['photos']),1)
                self.assertEqual(c.run(10,seed_mode=True),0)
                after=json.loads(state.read_text())
                self.assertEqual({k:v for k,v in after.items() if k not in ('balance_scan_offset','model_retry_after','balance_priority_cycle')},{k:v for k,v in latest.items() if k not in ('balance_scan_offset','model_retry_after','balance_priority_cycle')})
                self.assertEqual(js.read_text(),c.render_state(latest))
if __name__=='__main__': unittest.main()
