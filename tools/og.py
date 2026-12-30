#!/usr/bin/env python3
"""Social sharing images (1200x630 JPEG) for every photo in src/data/images.json.

    python3 tools/og.py

Reads the largest WebP already in docs/assets/img and writes docs/assets/og/<slug>.jpg.
Run it after tools/images.py whenever photos are added.
"""
import json
import os
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'docs', 'assets', 'img')
OUT = os.path.join(ROOT, 'docs', 'assets', 'og')
W, H = 1200, 630
SKIP_PREFIX = ('badge-', 'logo', 'pig', 'app-screen', 'rewards-points', 'kids-to-love')


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = json.load(open(os.path.join(ROOT, 'src', 'data', 'images.json')))
    n = 0
    for slug, m in manifest.items():
        if slug.startswith(SKIP_PREFIX):
            continue
        src = os.path.join(IMG, f"{slug}-{m['widths'][-1]}.webp")
        im = Image.open(src).convert('RGBA')
        canvas = Image.new('RGB', (W, H), (246, 238, 223))
        if im.width >= 1000 and not m.get('alpha'):
            # cover crop, biased slightly above centre where the subject usually sits
            scale = max(W / im.width, H / im.height)
            big = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
            left = (big.width - W) // 2
            top = int((big.height - H) * 0.42)
            canvas.paste(big.crop((left, top, left + W, top + H)).convert('RGB'))
        else:
            # small or cut-out images: keep them whole on a soft backdrop instead of upscaling
            if not m.get('alpha'):
                scale = max(W / im.width, H / im.height)
                back = im.resize((round(im.width * scale), round(im.height * scale)), Image.BILINEAR).convert('RGB')
                left, top = (back.width - W) // 2, (back.height - H) // 2
                back = back.crop((left, top, left + W, top + H)).filter(ImageFilter.GaussianBlur(28)).point(lambda v: int(v * 0.55))
                canvas.paste(back)
            scale = min((W - 80) / im.width, (H - 60) / im.height, 2.0)
            fit = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
            canvas.paste(fit, ((W - fit.width) // 2, (H - fit.height) // 2), fit)
        canvas.save(os.path.join(OUT, slug + '.jpg'), 'JPEG', quality=80, optimize=True, progressive=True)
        n += 1
    print(f'{n} social images written to docs/assets/og')


if __name__ == '__main__':
    main()
