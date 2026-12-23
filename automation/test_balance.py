import unittest
from unittest.mock import patch
import collector as c

def simulate(i,e,ni,ne,budget=12):
    counts={'Interior':i,'Exterior':e}
    pages=[{'title':f'Car exterior {n}.jpg'} for n in range(ne)]+[{'title':f'Car interior {n}.jpg'} for n in range(ni)]
    accepted=[]
    for p in c.balanced_pages(pages,counts):
        if len(accepted)>=budget:break
        side=c.domain(c.page_tags(p));counts[side]+=1;accepted.append(side)
    return counts,accepted

class BalanceTests(unittest.TestCase):
    def test_new_model(self):
        counts,a=simulate(0,0,20,20)
        self.assertEqual(counts,{'Interior':6,'Exterior':6})
    def test_repair(self):
        counts,a=simulate(2,28,20,20)
        self.assertEqual(a,['Interior']*12)
        self.assertTrue(c.needs_more({'Interior':2,'Exterior':35}))
    def test_no_interior(self):
        counts,a=simulate(0,0,0,40)
        self.assertEqual(a,['Exterior']*3)
        self.assertEqual(simulate(0,15,0,40)[1],[])
    def test_no_exterior(self):
        self.assertEqual(simulate(0,0,40,0)[1],['Interior']*3)
    def test_searches(self):
        with patch.object(c,'model_search',side_effect=[['inside.jpg'],['outside.jpg']]) as q:
            self.assertEqual(c.paired_search('haswbstatement:P180=Q123'),['inside.jpg','outside.jpg'])
            self.assertIn('interior',q.call_args_list[0].args[0])
            self.assertIn('exterior',q.call_args_list[1].args[0])
            self.assertTrue(all(k.args[0].startswith('haswbstatement:P180=Q123') for k in q.call_args_list))
    def test_category_evidence(self):
        t=c.TitleList(['IMG_123.jpg'],{'img_123.jpg':['Interior']})
        with patch.object(c,'info_for',return_value=[{'title':'File:IMG_123.jpg'}]):
            p=c.seed_candidate_pages(t,set())[0]
        self.assertEqual(c.page_tags(p),['Interior'])
    def test_no_mislabel_seat_brand(self):
        self.assertEqual(c.classify('SEAT Leon front view.jpg'),['Exterior'])
    def test_cmf_inside(self):
        self.assertEqual(c.domain(['Interior','CMF']),'Interior')
if __name__=='__main__':unittest.main()
