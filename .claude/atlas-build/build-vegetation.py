"""Generate the environmental tint. Run from the build directory (see docs/atlas-v2-build.md).
All rows inside images run north to south. File keys count north from the south pole.
The old biome tiles supply Natural Earth's ice mask and a fallback for small islands.
"""
import argparse
import hashlib
import json
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageColor
import rasterio
from rasterio.windows import Window
from scipy import ndimage
import shapefile

HERE = Path(__file__).resolve().parent
DATA = HERE.parents[1] / 'atlas/data'
SOURCES = {s['id']: s for s in json.loads((HERE / 'sources.json').read_text())['sources']}
# RESOLVE 1–14, Natural Earth glaciers, RESOLVE rock/ice. White is reserved for mapped ice.
BASE = 'b6aba0 468e70 a8b76a 639d78 86b678 59977c 6f9c8b caca72 c9c583 84bc96 b6bd83 b5b9a2 b0b56d e7bb81 459e83 f3faff b6aba0'
N = 1200  # 10 degrees at native CHELSA resolution
PAD = 16
SIZE = 960


def color(code):
    return np.array(ImageColor.getrgb('#' + code), dtype='f')


def smooth(t, start, end):
    f = np.clip((t - start) / (end - start), 0, 1)
    return (f * f * (3 - 2 * f))[..., None]


def mix(a, b, weight):
    return a + (b - a) * weight


def climate(t, p):
    # De Martonne aridity index with a cold-climate floor. Cooler forests shift to sage.
    m = p / (np.maximum(t, 2) + 10)
    c = mix(color('f7d8a1'), color('dcab74'), smooth(m, 2, 10))
    c = mix(c, color('d6cb79'), smooth(m, 9, 20))
    c = mix(c, color('95bd75'), smooth(m, 18, 31))
    c = mix(c, color('468e7b'), smooth(m, 30, 58))
    c = mix(c, color('9eae9d'), smooth(t, 10, 4))
    return mix(c, color('c8c0ab'), smooth(t, 3, -6))


def regions(eco, temp, rain, path, palette):
    # Sum by ECO_ID so each of the 847 ecoregions has its own climate anchor.
    lut = np.zeros(65536, 'u1')
    for record in shapefile.Reader(str(path), encoding='latin1').iterRecords():
        lut[record.ECO_ID] = int(record.BIOME_NUM)
    sums = np.zeros((3, 65536), 'd')
    for row in range(0, temp.height, 256):
        win = Window(0, row, temp.width, min(256, temp.height - row))
        t, p = temp.read(1, window=win), rain.read(1, window=win)
        ids = eco.read(1, window=Window(0, row + 720, win.width, win.height))
        valid = (t != 65535) & (p != 65535) & (ids != 65535)
        keys = ids[valid]
        for i, v in enumerate([None, t, p]):
            sums[i] += np.bincount(keys, None if v is None else v[valid], minlength=65536)
    t, p = (sums[1:] / np.maximum(1, sums[0])).astype('f')
    anchor = climate(t * .1 - 273.15, p)
    return mix(palette[lut], anchor, .42 * (sums[0] > 0)[:, None].astype('f'))


def crop(source, x, y, offset=0):
    # Wrap the date line, clip the poles and the northern limit of CHELSA.
    left, top = x * N - PAD, (17 - y) * N - PAD - offset
    width = N + 2 * PAD
    out = np.full((width, width), 65535, 'u2')
    lo, hi = max(0, top), min(source.height, top + width)
    for start in (left, left + source.width, left - source.width):
        a, b = max(0, start), min(source.width, start + width)
        if b > a and hi > lo:
            out[lo-top:hi-top, a-start:b-start] = source.read(1, window=Window(a, lo, b-a, hi-lo))
    return out


def extend(a, bad):
    if not bad.any() or bad.all():
        return a
    return a[tuple(ndimage.distance_transform_edt(bad, return_distances=False, return_indices=True))]


def heights():
    # The existing 60-second ETOPO build, level 1, in metres above sea level.
    def tile(x, y):
        path = DATA / 'relief/L1'
        hi, lo = (np.asarray(Image.open(path / f'{x}-{y}.{k}.png'), dtype='f') for k in ('hi', 'lo'))
        return hi * 256 + lo - 32768
    return np.block([[tile(x, y) for x in range(4)] for y in range(2)])


def tint(x, y, old, palette, lookup, dem, eco, temp, rain):
    ids = crop(eco, x, y)
    t, p = crop(temp, x, y, 720), crop(rain, x, y, 720)
    bad = (t == 65535) | (p == 65535)
    ids = extend(ids, ids == 65535)
    side = N + 2 * PAD
    classes = np.pad(np.asarray(old.resize((N, N), Image.Resampling.NEAREST)), PAD, mode='edge')
    if bad.all():
        rgb = palette[classes]
    else:
        t = extend(t, bad).astype('f') * .1 - 273.15
        p = extend(p, bad).astype('f')
        base = lookup[ids] if ids[0, 0] != 65535 else palette[classes]
        base = ndimage.gaussian_filter(base, (3, 3, 0))
        rgb = mix(base, climate(t, p), .63)
        # Temperature locates the alpine belts at different elevations by latitude.
        # The masks describe potential vegetation, never a measured tree line.
        u = np.arange(side, dtype='f') + .5 - PAD
        iy = ((17 - y) * N + u) * dem.shape[0] / (18 * N) - .5
        ix = (x * N + u) * dem.shape[1] / (36 * N) - .5
        h = ndimage.map_coordinates(dem, np.meshgrid(iy, ix, indexing='ij'), order=1, mode='grid-wrap')
        high = smooth(h, 500, 1400)
        meadow = smooth(t, 4, .5) * smooth(p, 200, 700)
        rgb = mix(rgb, color('bfc982'), .8 * high * meadow)
        rgb = mix(rgb, color('b6aba0'), high * smooth(t, .5, -4))
    ice = ndimage.gaussian_filter((classes == 15).astype('f'), .85)
    rgb = mix(rgb, palette[15], ice[..., None])
    return Image.fromarray(np.uint8(rgb[PAD:-PAD, PAD:-PAD].clip(0, 255) + .5))


def build(work, out):
    for name in ('regional', 'local'):
        (out / name).mkdir(parents=True, exist_ok=True)
    for name, key in [('bio01.tif', 'chelsa-bio01'), ('bio12.tif', 'chelsa-bio12'), ('eco.zip', 'resolve-ecoregions-2017')]:
        if hashlib.sha256((work / name).read_bytes()).hexdigest() != SOURCES[key]['sha256']:
            raise ValueError(f'Bad source hash: {name}')
    if not (work / 'eco.tif').exists():
        subprocess.run(['gdal_rasterize', '-q', '-te', '-180', '-90', '180', '90', '-ts', '43200', '21600',
                        '-a', 'ECO_ID', '-init', '65535', '-ot', 'UInt16', '-co', 'TILED=YES', '-co',
                        'COMPRESS=DEFLATE', '-co', 'SPARSE_OK=TRUE', '/vsizip/' + str(work / 'eco.zip'),
                        str(work / 'eco.tif')], check=True)
    palette = np.stack([color(c) for c in BASE.split()])
    dem = heights()
    b0 = Image.open(DATA / 'biomes/B0.png').resize((2880, 1440), Image.Resampling.NEAREST)
    world = Image.fromarray(np.uint8(palette[np.asarray(b0)]))
    regional, local = [], []
    with rasterio.open(work / 'eco.tif') as eco, rasterio.open(work / 'bio01.tif') as t, rasterio.open(work / 'bio12.tif') as p:
        lookup = regions(eco, t, p, work / 'eco.zip', palette)
        for file in sorted((DATA / 'biomes/tiles').glob('*.png')):
            x, y = map(int, file.stem.split('-'))
            old = Image.open(file)
            img = tint(x, y, old, palette, lookup, dem, eco, t, p)
            img.resize((SIZE, SIZE)).save(out / 'regional' / (file.stem + '.webp'), quality=84)
            regional.append(file.stem)
            world.paste(img.resize((80, 80)), (x*80, (17-y)*80))
            for i in range(2):
                for j in range(2):
                    box = (i*500, j*500, (i+1)*500, (j+1)*500)
                    if old.crop(box).getbbox() is None:
                        continue
                    key = f'{2*x+i}-{2*y+1-j}'
                    part = img.crop(tuple(v * N // 1000 for v in box))
                    part.resize((SIZE, SIZE)).save(out / 'local' / (key + '.webp'), quality=83)
                    local.append(key)
            if len(regional) % 20 == 0:
                print(len(regional), 'regional tiles', flush=True)
    world.save(out / 'world.webp', quality=89)
    return dict(regional=regional, local=local)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('work', type=Path)
    parser.add_argument('out', type=Path)
    args = parser.parse_args()
    idx = build(args.work.resolve(), args.out)
    (args.work / 'vegetation-keys.json').write_text(json.dumps(idx))
