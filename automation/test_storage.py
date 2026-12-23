import unittest, io, importlib.util
from unittest.mock import patch
import collector as c

class StorageTests(unittest.TestCase):
    def test_limits(self):
        self.assertEqual(c.MAX_BYTES,1_000_000_000)
        self.assertEqual(c.MAX_PHOTOS,10_000)

@unittest.skipUnless(importlib.util.find_spec('PIL'), 'Pillow installed automatically before collection')
class EncodingTests(unittest.TestCase):
    def make(self,mode='RGB',fmt='JPEG'):
        from PIL import Image
        im=Image.new(mode,(960,640),(65,90,120,128) if mode=='RGBA' else (65,90,120))
        b=io.BytesIO()
        im.save(b,format=fmt,quality=95)
        return b.getvalue()
    def test_webp_saves_bytes_and_dimensions(self):
        from PIL import Image
        raw=self.make(); data,ext=c.optimize_thumbnail(raw)
        self.assertEqual(ext,'webp')
        self.assertLess(len(data),len(raw))
        with Image.open(io.BytesIO(data)) as im:
            self.assertEqual(im.size,(960,640))
    def test_alpha_preserved(self):
        from PIL import Image
        raw=self.make('RGBA','PNG');data,ext=c.optimize_thumbnail(raw)
        with Image.open(io.BytesIO(data)) as im:
            self.assertEqual(im.convert('RGBA').getpixel((0,0))[3],128)
        self.assertLessEqual(len(data),len(raw))
    def test_no_second_encoding(self):
        raw=self.make(fmt='WEBP')
        self.assertEqual(c.optimize_thumbnail(raw),(raw,'webp'))
    def test_invalid_jpeg(self):
        with self.assertRaises(ValueError):
            c.optimize_thumbnail(b'\xff\xd8\xffinvalid\xff\xd9')
    def test_pixel_limit(self):
        with patch.object(c,'MAX_PIXELS',1000):
            with self.assertRaises(ValueError):c.optimize_thumbnail(self.make())
    def test_exif_orientation(self):
        from PIL import Image
        im=Image.new('RGB',(960,640)); exif=im.getexif();exif[274]=6
        b=io.BytesIO();im.save(b,format='JPEG',quality=95,exif=exif)
        data,ext=c.optimize_thumbnail(b.getvalue())
        if ext=='webp':
            with Image.open(io.BytesIO(data)) as result:self.assertEqual(result.size,(640,960))
if __name__=='__main__':unittest.main()
