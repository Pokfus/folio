"""Offline builders for fine hillshade and modern land cover. See docs/atlas-v2-build.md."""
import argparse
import concurrent.futures
import hashlib
import io
import json
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageColor
import rasterio
from scipy import ndimage

HERE = Path(__file__).resolve().parent
DATA = HERE.parents[1] / 'atlas/data'
SOURCES = {s['id']: s for s in json.loads((HERE / 'sources.json').read_text())['sources']}
IDS = {'dem': 'copernicus-dem-glo90', 'esa': 'esa-worldcover-2021'}
Image.MAX_IMAGE_PIXELS = 36000 ** 2  # only inspect TIFF directory entries on the 10 m product


def digest(b):
    return hashlib.sha256(b).hexdigest()


def read_manifest(kind):
    source = SOURCES[IDS[kind]]
    manifest = HERE / source['rangeManifest']
    if digest(manifest.read_bytes()) != source['sha256']:
        raise ValueError(f'Bad range manifest: {manifest}')
    return [line.split() for line in manifest.read_text().splitlines()]


def filename(kind, key):
    if kind == 'dem':
        return f'Copernicus_DSM_COG_30_{key[:3]}_00_{key[3:]}_00_DEM'
    return f'ESA_WorldCover_10m_2021_v200_{key}_Map.tif'


def retrieve(work, kind, row, mode):
    key, size, *pin = row
    if not pin and mode != 'extend':
        return row
    name = filename(kind, key)
    file = work / kind / name
    if file.exists() and pin:
        if digest(file.read_bytes()) != pin[2]:
            raise ValueError(f'Bad decoded hash: {name}')
        return row
    if mode == 'verify':
        raise ValueError(f'Missing {file}')
    url = SOURCES[IDS[kind]]['url'] + (f'{name}/{name}.tif' if kind == 'dem' else name)
    length = int(pin[0]) if pin else min(int(size), 65536)
    while True:
        raw = subprocess.check_output(['curl', '-fsSL', '--max-time', '120', '--retry', '4', '--range', f'0-{length-1}', url])
        if len(raw) != length:
            raise ValueError(f'Unexpected range length for {url}')
        if pin:
            if digest(raw) != pin[1]:
                raise ValueError(f'Bad source hash: {url}')
            break
        with Image.open(io.BytesIO(raw)) as im:
            im.seek(1 if kind == 'dem' else 4)
            end = max(a+b for a, b in zip(im.tag_v2[324], im.tag_v2[325]))
        if end <= length:
            raw = raw[:end]
            break
        length = end
    data = raw
    if kind == 'dem':
        # The first overview is 600 rows. Width decreases toward the poles.
        with rasterio.MemoryFile(raw) as mem, mem.open(overview_level=0) as src:
            if src.height != 600:
                raise ValueError(name)
            grid = Image.fromarray(src.read(1)).resize((480, 480), Image.Resampling.BILINEAR)
            data = np.rint(np.asarray(grid)*2).astype('<i2').tobytes()
    hashes = [str(len(raw)), digest(raw), digest(data)]
    if pin and hashes != pin:
        raise ValueError(f'Decoded bytes differ for {url}')
    # A connection or process interruption should never leave a partial cache entry.
    tmp = file.with_name(name + '.part')
    tmp.write_bytes(data)
    tmp.replace(file)
    return [key, size, *hashes]


def fetch(work, kind, mode):
    (work / kind).mkdir(parents=True, exist_ok=True)
    # Cancel queued transfers if the network is down. Re-running verifies and
    # reuses completed inputs instead of starting the whole inventory over.
    pool = concurrent.futures.ThreadPoolExecutor(4)
    try:
        rows = list(pool.map(lambda row: retrieve(work, kind, row, mode), read_manifest(kind)))
    finally:
        pool.shutdown(cancel_futures=True)
    if mode == 'extend':
        candidate = work / SOURCES[IDS[kind]]['rangeManifest']
        candidate.write_text(''.join(' '.join(r) + '\n' for r in rows))
        print(candidate, digest(candidate.read_bytes()))


def position(key):
    x = int(key[4:]) * (1 if key[3] == 'E' else -1)
    y = int(key[1:3]) * (1 if key[0] == 'N' else -1)
    return x, y


def inputs(work, kind):
    result = {}
    for key, size, *pin in read_manifest(kind):
        path = work / kind / filename(kind, key)
        if pin and digest(path.read_bytes()) != pin[2]:
            raise ValueError(f'Check {path}')
        # A listed but unpinned degree is NOT ocean.
        result[position(key)] = path if pin else None
    return result


def hillshade(paths, tx, ty):
    # Half-metre samples, north first. Include one sample across each edge for
    # Horn's 3×3 derivative. Outside the inventory the sea surface is zero.
    x0, y0 = (tx-72)*1200, (ty-36)*1200
    z = np.zeros((1202, 1202), 'f')
    for x in range((x0-1)//480, (x0+1200)//480 + 1):
        for y in range((y0-1)//480, (y0+1200)//480 + 1):
            coord = ((x+180) % 360 - 180, y)
            if coord not in paths:
                continue
            left, top = x*480-x0+1, y0+1201-(y+1)*480
            a, b = max(0, left), min(1202, left+480)
            c, d = max(0, top), min(1202, top+480)
            if not paths[coord]:
                if a < 1201 and b > 1 and c < 1201 and d > 1:
                    return None  # incomplete interior: keep ETOPO for this tile
                z[c:d, a:b] = np.nan
                continue
            h = np.fromfile(paths[coord], '<i2').reshape(480, 480)
            z[c:d, a:b] = h[c-top:d-top, a-left:b-left]
    if np.isnan(z).any():
        z = np.where(np.isnan(z), np.pad(z[1:-1, 1:-1], 1, mode='edge'), z)
    z *= .5
    lat = (y0 + 1200.5 - np.arange(1202, dtype='f')) / 480
    dy = 111195 / 480
    dx = np.maximum(1, dy * np.cos(np.deg2rad(lat)))[:, None]
    p = ndimage.sobel(z, axis=1) / (8*dx)
    q = ndimage.sobel(z, axis=0) / (8*dy)
    light = (.5*p + .5*q + .70710678) / np.sqrt(1 + p*p + q*q)
    return Image.fromarray(np.uint8(np.rint(light[1:-1, 1:-1].clip(0, 1)*255)))


def build_fine(work, out):
    paths = inputs(work, 'dem')
    out.mkdir(exist_ok=True, parents=True)
    keys = []
    for key in json.loads((DATA / 'relief-detail/detail.json').read_text())['tiles']:
        x, y = map(int, key.split('-'))
        img = hillshade(paths, x, y)
        if img is None or img.getextrema() == (180, 180):
            continue
        img.save(out / (key + '.jpg'), quality=82, optimize=True)
        keys.append(key)
    (work / 'fine-keys.json').write_text(json.dumps(keys))
    print(len(keys), 'fine tiles')


def cover_pyramid(work, keys):
    """Derive 15-degree cells and a shared-resolution overview from the published colours."""
    veg = work / 'vegetation'
    (veg / 'survey').mkdir(parents=True, exist_ok=True)
    missing = (174, 178, 181)  # No observations, including the Antarctic.
    world = Image.new('RGB', (2880, 1440), missing)
    cells = {}
    for key in keys:
        x, y = map(int, key.split('-'))
        cells.setdefault((x//5, y//5), []).append((x, y))
    regional = []
    for (x, y), parts in sorted(cells.items()):
        tile = Image.new('RGB', (960, 960), missing)
        for i, j in parts:
            with Image.open(veg / 'cover' / f'{i}-{j}.webp') as src:
                tile.paste(src.resize((192, 192)), (192*(i%5), 192*(4-j%5)))
        name = f'{x}-{y}'
        world.paste(tile.resize((120, 120)), (120*x, 120*(11-y)))
        tile.save(veg / 'survey' / (name + '.webp'), quality=84)
        regional.append(name)
    world.save(veg / 'observed.webp', quality=89)
    (work / 'survey-keys.json').write_text(json.dumps(regional))


def build_cover(work, out):
    paths = inputs(work, 'esa')
    out.mkdir(exist_ok=True, parents=True)
    keys = []
    colors = {10: '4c916c', 20: 'a5aa68', 30: 'c2cf79', 40: 'e7c675', 50: 'bc967e',
              60: 'b6aaa0', 70: 'fcfcff', 80: '8abbc5', 90: '74b8a7', 95: '308672', 100: 'b9b99a'}
    lut = np.zeros((256, 3), 'u1')
    for code, color in colors.items():
        lut[code] = ImageColor.getrgb('#' + color)
    for (x, y), path in paths.items():
        if not path:
            continue
        with rasterio.open(path, overview_level=3) as f:
            a = f.read(1)
        if a.shape != (2250, 2250):
            raise ValueError(path)
        # Interpolate colours, never class numbers. No data around the coast
        # gets the nearest valid colour. Folio's coastline still clips the result.
        if not a.any():
            continue
        if not a.all():
            a = a[tuple(ndimage.distance_transform_edt(a == 0, return_distances=False, return_indices=True))]
        img = Image.fromarray(lut[a]).resize((960, 960), Image.Resampling.BILINEAR)
        smooth = ndimage.gaussian_filter(np.asarray(img, dtype='f'), (.85, .85, 0))
        key = f'{(180+x)//3}-{(90+y)//3}'
        Image.fromarray(np.uint8(smooth + .5)).save(out / (key + '.webp'), quality=84)
        keys.append(key)
    (work / 'cover-keys.json').write_text(json.dumps(keys))
    cover_pyramid(work, keys)
    print(len(keys), 'cover tiles')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('work', type=Path)
    parser.add_argument('kind', choices=IDS)
    parser.add_argument('mode', choices=['fetch', 'verify', 'extend', 'build'])
    args = parser.parse_args()
    if args.mode != 'build':
        fetch(args.work, args.kind, args.mode)
    elif args.kind == 'dem':
        build_fine(args.work, args.work / 'relief-fine')
    else:
        build_cover(args.work, args.work / 'vegetation/cover')
