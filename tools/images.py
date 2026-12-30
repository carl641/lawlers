#!/usr/bin/env python3
"""One-off image pipeline: originals (pulled from the live WordPress uploads folder)
-> responsive WebP files in docs/assets/img + a manifest the build reads for srcset/width/height.

Usage: python3 tools/images.py <dir-with-originals>   (the dir that contains wp-content/uploads/...)
Add a new image by dropping the original in that folder tree and adding a NAMES entry (optional).
"""
import os, re, sys, json
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(sys.argv[1], 'wp-content', 'uploads')
OUT = os.path.join(ROOT, 'docs', 'assets', 'img')
MANIFEST = os.path.join(ROOT, 'src', 'data', 'images.json')

# Friendly names for the images the templates reference directly.
NAMES = {
 '2023/04/lawlerslogo.png': 'logo',
 '2025/01/cropped-Tasty-64x64-1.png': 'pig',
 '2023/04/DSC07389-2-1-1.jpg': 'ribs-pork-board',
 '2023/04/DSC07389-1.jpg': 'ribs-pork-board-2',
 '2023/04/DSC07411-1.jpg': 'pork-sandwich',
 '2023/04/DSC07543-1.jpg': 'pork-board-sides',
 '2023/04/ribbar-1.jpg': 'rib-plate',
 '2023/04/ribs-1.jpg': 'ribs-sides',
 '2023/05/3-Rib-Special.jpg': 'rib-special',
 '2023/05/Image.jpeg': 'sausage-dogs',
 '2023/05/cateringshot.jpg': 'catering-spread',
 '2023/05/pork.jpg': 'pulled-pork',
 '2023/05/potatoes.jpg': 'stuffies-and-ribs',
 '2023/05/ribs.jpg': 'ribs-sauce',
 '2023/05/ribsnpork.jpg': 'ribs-and-pork',
 '2023/05/map-red-blue.png': 'goldbelly-map',
 '2023/05/points.png': 'rewards-points',
 '2023/05/Cullman.png': 'store-cullman',
 '2023/05/Muscle-Shoals.png': 'store-muscle-shoals',
 '2023/05/DSC00969A.jpg': 'store-decatur',
 '2023/07/Badge-1.png': 'badge-best-bbq-north-al',
 '2023/07/Badge-2.png': 'badge-culinary-business',
 '2023/07/Badge-3.png': 'badge-5-star-reviews',
 '2023/07/Badge-4.png': 'badge-tripadvisor',
 '2023/07/Badge-6.png': 'badge-bbq-trail',
 '2023/07/Badge-7.png': 'badge-100-dishes',
 '2023/07/Green-and-White-Modern-Get-Our-Apps-Now-Instagram-Post-1.png': 'app-promo',
 '2023/07/Green-and-White-Modern-Get-Our-Apps-Now-Instagram-Post-400-×-1080-px-1080-×-400-px-580-×-200-px-1.png': 'badge-app-store',
 '2023/07/Green-and-White-Modern-Get-Our-Apps-Now-Instagram-Post-400-×-1080-px-1080-×-400-px-580-×-200-px.png': 'badge-google-play',
 '2023/08/Screenshot-2023-08-15-at-10.32.21-AM.jpg': 'app-screen-home',
 '2023/08/Screenshot-2023-08-15-at-10.33.43-AM.jpg': 'app-screen-loyalty',
 '2023/08/Slider-Pork.png': 'pork-butt-flag',
 '2023/08/With-gift-card-text.png': 'gift-card',
 '2023/09/Apple-Pie.png': 'hand-pie',
 '2023/11/IMG_1121.jpg.webp': 'lawlers-sign',
 '2024/04/Image-1.png': 'sandwich-tray',
 '2024/04/Image-2.png': 'stuffie-taters-board',
 '2024/04/Image-3.png': 'pulled-pork-cutout',
 '2024/04/Image-4.png': 'sides-potato-salad-beans',
 '2024/04/Image-5.png': 'sauces-and-bun',
 '2024/04/Image-6.png': 'pulled-meats-cutout',
 '2024/04/Image-7-1.png': 'sides-beans-slaw-mac',
 '2024/04/catering-4-1.jpg': 'catering-spread-2',
 '2024/06/IMG_9884-1.jpg': 'store-harvest',
 '2025/01/Tasty-64x64-1.png': 'pig-small',
 '2025/01/bbq-killen-al.jpg': 'store-killen',
 '2025/04/IMG_1165.jpg': 'store-county-line',
 '2025/06/mobile-trailer-pic.jpg': 'food-truck-van',
 '2025/06/trailer-3.jpg': 'food-truck-trailer',
 '2025/06/trailer2.jpg': 'food-truck-trailer-2',
 '2026/04/6-Pork-Stuffie-Taters-Compressed.jpg': 'stuffie-taters',
 '2026/04/bbqsouthhuntsville.png': 'store-south-parkway',
 '2026/04/bbqwhitesburghsv.png': 'store-whitesburg',
 '2026/04/hughesrdmadison.png': 'store-hughes-rd',
 '2026/04/winchesterbbqhsv.png': 'store-winchester',
 '2026/05/Best-of-Bama-2026-for-Website.png': 'badge-best-of-bama',
 '2026/07/2026-Potatoes-with-Purpose-EDITED.png': 'potatoes-with-purpose',
 '2026/08/logo-1.png': 'kids-to-love',
 '2026/09/Saturday-Super-Saver-4x6-1.png': 'saturday-super-saver',
 '2026/11/lawlers-brunswick-stew-huntsville.jpg': 'brunswick-stew',
 '2026/08/766424503_18048098573800687_5756351268960402240_n-1.jpg': 'pwp-serving',
 '2026/08/774945683_18048092384800687_5208616045530021032_n.jpg': 'pwp-tasty-mascot',
 '2026/08/777447500_18048092366800687_1818601657333893864_n.jpg': 'pwp-line',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_186.jpg': 'pwp-guest',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_197.jpg': 'pwp-stamp',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_265.jpg': 'pwp-record-official',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_29.jpg': 'pwp-team',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_315.jpg': 'pwp-celebration',
 '2026/08/@KeelynOxleyArts_2026-8-16_Potatoes-with-Purpose_61.jpg': 'pwp-tasty-hug',
 '2026/08/IMG_4554-1.jpg': 'pwp-pavilion',
 '2026/08/IMG_4557-2.jpg': 'pwp-pavilion-2',
 '2026/08/IMG_4560-1.jpg': 'pwp-signature-wall',
}
SKIP = re.compile(r'(-scaled\.|Resized\.png|Untitled-design-2|THANKSGIVING|DALL|Lawlers-Image\.png|BBQ-NEAR-ME|bbq-near-me-\d|cropped-Tasty-64x64-1-\d+x\d+)')
SMALL = re.compile(r'^(badge-|logo$|pig|kids-to-love|goldbelly-map|rewards-points|potatoes-with-purpose$)')

def slugify(rel):
    base = os.path.basename(rel)
    base = re.sub(r'\.(jpe?g|png|webp)(\.webp)?$', '', base, flags=re.I)
    return re.sub(r'[^a-z0-9]+', '-', base.lower()).strip('-')

def main():
    os.makedirs(OUT, exist_ok=True)
    man = {}
    for dp, _, fns in os.walk(SRC):
        for fn in sorted(fns):
            rel = os.path.relpath(os.path.join(dp, fn), SRC)
            if not re.search(r'\.(jpe?g|png|webp)$', fn, re.I) or SKIP.search(rel):
                continue
            name = NAMES.get(rel) or slugify(rel)
            try:
                im = Image.open(os.path.join(dp, fn)); im.load()
            except Exception as e:
                print('skip (unreadable)', rel, e); continue
            alpha = im.mode in ('RGBA', 'LA', 'P') and 'A' in im.convert('RGBA').getbands() and im.convert('RGBA').getextrema()[3][0] < 250
            im = im.convert('RGBA' if alpha else 'RGB')
            w, h = im.size
            targets = [240, 480, 800] if SMALL.search(name) else [480, 800, 1200, 1600]
            widths = [t for t in targets if t < w] + ([w] if w <= targets[-1] else [targets[-1]])
            widths = sorted(set(widths))
            for tw in widths:
                th = round(h * tw / w)
                out = os.path.join(OUT, '%s-%d.webp' % (name, tw))
                if not os.path.exists(out):
                    im.resize((tw, th), Image.LANCZOS).save(out, 'WEBP', quality=80 if not alpha else 86, method=6)
            man[name] = {'w': w if w <= widths[-1] else widths[-1], 'h': round(h * (min(w, widths[-1])) / w), 'widths': widths, 'alpha': bool(alpha), 'src': rel}
            print('%-34s %5dx%-5d %s' % (name, w, h, widths))
    json.dump(man, open(MANIFEST, 'w'), indent=1, sort_keys=True, ensure_ascii=False)
    print(len(man), 'images ->', OUT)

if __name__ == '__main__':
    main()
