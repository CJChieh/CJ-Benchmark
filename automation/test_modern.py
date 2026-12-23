import unittest
from unittest.mock import patch
import collector as c
from test_collector import entity, page

def date(y):return {'time':f'+{y}-01-01T00:00:00Z','precision':9}
class ModernTests(unittest.TestCase):
    def test_earliest_date(self):
        self.assertEqual(c.launch_year(entity('Classic',P571=[date(1930)],P5204=[date(2024)])),1930)
        self.assertEqual(c.launch_year(entity('EV',P571=[date(2024)])),2024)
        self.assertIsNone(c.launch_year(entity('Unknown')))
    def test_discovery_query(self):
        with patch.object(c,'get',return_value={'results':{'bindings':[]}}) as query:
            c.discover('')
            self.assertIn('FILTER(YEAR(?start) >= 2020)',query.call_args.args[1]['query'])
            self.assertIn('FILTER NOT EXISTS',query.call_args.args[1]['query'])
            c.discover('',recent=False)
            self.assertIn('FILTER(YEAR(?start) >= 2015)',query.call_args.args[1]['query'])
            self.assertIn('FILTER(YEAR(?start) < 2020)',query.call_args.args[1]['query'])
    def test_year_priority(self):
        self.assertEqual([c.recent_turn(i) for i in range(8)],[True,True,True,False]*2)
        self.assertEqual(c.age_tier(2014),'ineligible')
        self.assertEqual(c.age_tier(2015),'earlier')
        self.assertEqual(c.age_tier(2019),'earlier')
        self.assertEqual(c.age_tier(2020),'recent')
        groups={'recent':['new1','new2'],'earlier':['old1','old2'],'unknown':['check']}
        self.assertEqual(c.ordered_tiers(groups,0,1),['new2','new1','check','old2','old1'])
        self.assertEqual(c.ordered_tiers(groups,3,1),['old2','old1','new2','new1','check'])
    def test_busy_search_is_not_repeated(self):
        with patch.object(c,'_search_until',0),patch.object(c,'api',side_effect=RuntimeError('cirrussearch-too-busy-error')) as api:
            self.assertEqual(c.paired_search('haswbstatement:P180=Q123'),[])
            self.assertEqual(c.depicted_titles('Q123'),[])
            self.assertEqual(api.call_count,1)
    def test_global_load_still_stops(self):
        with patch.object(c,'_search_until',0),patch.object(c,'api',side_effect=c.SourceUnavailable('maxlag')):
            with self.assertRaises(c.SourceUnavailable):c.paired_search('haswbstatement:P180=Q123')
    def test_nested_category_fallback_and_hint(self):
        root='Category:Lexus RZ';generation='Category:Lexus RZ 2023';inside='Category:Interiors of Lexus RZ 2023'
        rows={(root,'file'):[{'ns':6,'title':'File:RZ exterior.jpg'}],(root,'subcat'):[{'ns':14,'title':generation},{'ns':14,'title':'Category:BMW iX interiors'}],(generation,'subcat'):[{'ns':14,'title':inside}],(inside,'file'):[{'ns':6,'title':'File:IMG_123.jpg'}]}
        with patch.object(c,'category_members',side_effect=lambda cat,kind,*args:iter(rows.get((cat,kind),[]))) as api:
            titles,hints=c.scan_categories(('Lexus RZ',),'Lexus','RZ')
            self.assertIn('IMG_123.jpg',titles);self.assertEqual(hints['img_123.jpg'],['Interior'])
            self.assertFalse(any('BMW' in args.args[0] for args in api.call_args_list))
    def test_pagination(self):
        first={'query':{'categorymembers':[{'ns':6,'title':'File:A.jpg'}]},'continue':{'cmcontinue':'next','continue':'-||'}}
        second={'query':{'categorymembers':[{'ns':6,'title':'File:B.jpg'}]}}
        with patch.object(c,'api',side_effect=[first,second]) as api:
            self.assertEqual(len(list(c.category_members('Category:Lexus RZ','file'))),2)
            self.assertEqual(api.call_args.kwargs['cmcontinue'],'next')
    def test_license_deed(self):
        expected='https://creativecommons.org/licenses/by-sa/4.0/'
        self.assertTrue(c.matching_license(expected+'deed.en',expected))
        self.assertFalse(c.matching_license('https://creativecommons.org/licenses/by-nc/4.0/',expected))
        self.assertFalse(c.matching_license('https://creativecommons.org.evil.invalid/licenses/by-sa/4.0/',expected))
        p=page();p['imageinfo'][0]['extmetadata']['LicenseUrl']={'value':expected+'deed.en'}
        self.assertIsNotNone(c.photo_candidate(p))
    def test_hint_does_not_override_explicit_exterior(self):
        h={'car rear view.jpg':['Interior']}
        self.assertEqual(c.title_tags('Car rear view.jpg',h),['Exterior'])
if __name__=='__main__':unittest.main()
