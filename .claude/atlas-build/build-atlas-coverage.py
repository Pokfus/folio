"""Build the two Atlas source layers in a scratch directory.

Usage: python build-atlas-coverage.py {dem,esa} WORK
Run each source in a fresh scratch directory with the Python versions from
.github/workflows/atlas-coverage.yml. Combine both out/ trees with the
potential vegetation build. Check the aggregate hashes and retain the notices
before promoting any range manifests.

To restore the verified 2026-12-29 tiles from the repository root on Linux:

    work=$(mktemp -d)
    git fetch --depth=1 origin refs/heads/codex/atlas-coverage-data
    git archive a5efc75a49d24660ca72bf673d22e76337f088d3:.claude/atlas-build/coverage | tar -x -C "$work"
    (cd "$work" && sha256sum --check --quiet dem-SHA256SUMS esa-SHA256SUMS)

Each manifest row gives the southwest key, total source size, prefix size,
prefix SHA-256 and build-input SHA-256. Each JPEG or WebP has a separate
digest. Rows within a raster run from north to south. Tile keys count north
from the south pole.
No network dependencies are introduced into the map.
"""
import argparse
import concurrent.futures
import hashlib
import io
import json
from pathlib import Path
import re
import threading
import time
import xml.etree.ElementTree as ET
import zlib

import numpy as np
from PIL import Image, ImageColor
import rasterio
import requests
from scipy import ndimage

HERE = Path(__file__).resolve().parent
DETAIL = HERE.parents[1] / 'atlas/data/relief-detail/detail.json'
DEM = 'https://copernicus-dem-90m.s3.amazonaws.com/'
ESA = 'https://esa-worldcover.s3.eu-central-1.amazonaws.com/'
PREFIX = 'v200/2021/map/'
EXPECTED = {'dem': 26475, 'esa': 2651}
Image.MAX_IMAGE_PIXELS = 36000 ** 2  # TIFF directory inspection only
CLIENTS = threading.local()
NOTICES = {
    'dem': """Terrain produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-90.
No official endorsement is implied. Permission to redistribute or communicate this data or its derivatives to the public is conditional on compliance with Article 6, including passing on these obligations.
COP-DEM-GLO-90-F
https://copernicus-dem-90m.s3.amazonaws.com/Copernicus_DSM_COG_30_N46_00_E008_00_DEM/INFO/eula_F.pdf
""",
    'esa': """© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium.
Zanaga et al. (2022), doi:10.5281/zenodo.7254221. Classes aggregated, smoothed and recoloured by Folio.
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
"""
}


def digest(b):
    return hashlib.sha256(b).hexdigest()


def get(url, params=None, interval=None):
    if not hasattr(CLIENTS, 'session'):
        CLIENTS.session = requests.Session()
    headers = {'Accept-Encoding': 'identity'}
    if interval:
        headers['Range'] = 'bytes=%d-%d' % interval
    for attempt in range(6):
        try:
            with CLIENTS.session.get(url, params=params, headers=headers,
                                     timeout=(15, 75), stream=True) as resp:
                resp.raise_for_status()
                if not interval:
                    return resp.content
                m = re.fullmatch(r'bytes (\d+)-(\d+)/(\d+)', resp.headers.get('Content-Range', ''))
                if resp.status_code != 206 or not m:
                    raise ValueError(f'No range support for {url}')
                start, stop, total = map(int, m.groups())
                if (start, stop) != (interval[0], min(interval[1], total - 1)):
                    raise ValueError(f'Wrong range for {url}')
                data = resp.content
                if len(data) != stop - start + 1:
                    raise IOError(f'Short read for {url}')
                return data, total
        except (requests.RequestException, IOError):
            if attempt == 5:
                raise
            time.sleep(2**attempt)


def catalog(kind):
    urls = {}
    if kind == 'dem':
        names = get(DEM + 'tileList.txt').decode('utf-8-sig').splitlines()
        for line in names:
            name = line.strip().rstrip('/')
            m = re.fullmatch(r'Copernicus_DSM_COG_30_([NS]\d\d)_00_([EW]\d{3})_00_DEM', name)
            if m:
                urls[m[1] + m[2]] = DEM + name + '/' + name + '.tif'
    else:
        params = {'list-type': '2', 'prefix': PREFIX}
        while True:
            doc = ET.fromstring(get(ESA, params=params))
            for element in doc.findall('.//{*}Key'):
                m = re.fullmatch(PREFIX + r'ESA_WorldCover_10m_2021_v200_([NS]\d\d[EW]\d{3})_Map.tif', element.text)
                if m:
                    urls[m[1]] = ESA + element.text
            token = doc.findtext('{*}NextContinuationToken')
            if not token:
                break
            params['continuation-token'] = token
    if len(urls) != EXPECTED[kind]:
        raise ValueError(f'Inventory changed for {kind}: {len(urls)} objects')
    return urls


def position(key):
    x = int(key[4:]) * (1 if key[3] == 'E' else -1)
    y = int(key[1:3]) * (1 if key[0] == 'N' else -1)
    return x, y


def overview(kind, url):
    # Read only the header, coarser overviews and requested overview.
    raw, size = get(url, interval=(0, 131071))
    with Image.open(io.BytesIO(raw)) as im:
        im.seek(1 if kind == 'dem' else 4)
        offsets, lengths = im.tag_v2[324], im.tag_v2[325]
        if len(offsets) != len(lengths) or not offsets:
            raise ValueError(url)
        end = max(a + b for a, b in zip(offsets, lengths))
        if not 0 < end <= min(size, 64 * 1024**2):
            raise ValueError(url)
    if end > len(raw):
        rest, check_size = get(url, interval=(len(raw), end - 1))
        if size != check_size:
            raise ValueError(f'Size changed during retrieval: {url}')
        raw += rest
    raw = raw[:end]
    with rasterio.MemoryFile(raw) as mem, mem.open(overview_level=0 if kind == 'dem' else 3) as src:
        grid = src.read(1)
    if kind == 'dem':
        if grid.shape[0] != 600 or not (-500 < grid.min() and grid.max() < 9000):
            raise ValueError(f'Bad elevations: {url}')
        image = Image.fromarray(grid).resize((480, 480), Image.Resampling.BILINEAR)
        data = np.rint(np.asarray(image)*2).astype('<i2').tobytes()
    else:
        if grid.shape != (2250, 2250):
            raise ValueError(f'Bad WorldCover dimensions: {url}')
        data = raw
    return grid, data, f'{size} {end} {digest(raw)} {digest(data)}'


def hillshade(paths, tx, ty):
    # Read the adjoining rows and columns as well for a continuous Horn derivative.
    x0, y0 = (tx-72)*1200, (ty-36)*1200
    z = np.zeros((1202, 1202), 'f')
    for x in range((x0-1)//480, (x0+1200)//480 + 1):
        for y in range((y0-1)//480, (y0+1200)//480 + 1):
            coord = ((x+180) % 360 - 180, y)
            if coord not in paths:
                continue  # outside the complete DEM inventory
            left, top = x*480-x0+1, y0+1201-(y+1)*480
            a, b = max(0, left), min(1202, left+480)
            c, d = max(0, top), min(1202, top+480)
            h = np.frombuffer(zlib.decompress(paths[coord].read_bytes()), '<i2').reshape(480, 480)
            z[c:d, a:b] = h[c-top:d-top, a-left:b-left]
    z *= .5
    lat = (y0 + 1200.5 - np.arange(1202, dtype='f')) / 480
    dy = 111195 / 480
    dx = np.maximum(1, dy * np.cos(np.deg2rad(lat)))[:, None]
    p = ndimage.sobel(z, axis=1) / (8*dx)
    q = ndimage.sobel(z, axis=0) / (8*dy)
    light = (.5*p + .5*q + .70710678) / np.sqrt(1 + p*p + q*q)
    return Image.fromarray(np.uint8(np.rint(light[1:-1, 1:-1].clip(0, 1)*255)))


def build_fine(work, out, keys):
    paths = {position(k): work / k for k in keys}
    parents = json.loads(DETAIL.read_text())['tiles']
    folder = out / 'relief-fine'
    folder.mkdir(exist_ok=True)

    def shade(key):
        img = hillshade(paths, *map(int, key.split('-')))
        if img.getextrema() == (180, 180):
            return False
        img.save(folder / (key + '.jpg'), quality=82, optimize=True)
        return True

    with concurrent.futures.ThreadPoolExecutor(2) as pool:
        result = [k for k, ok in zip(parents, pool.map(shade, parents)) if ok]
    if not {'74-54', '106-47', '27-50'}.issubset(result):
        raise ValueError('Missing reference terrain')
    print(f'{len(result)} hillshades and {len(parents)-len(result)} flat cells')
    (out / 'fine-keys.json').write_text(json.dumps(result))


COLORS = {10: '4c916c', 20: 'a5aa68', 30: 'c2cf79', 40: 'e7c675', 50: 'bc967e',
          60: 'b6aaa0', 70: 'fcfcff', 80: '8abbc5', 90: '74b8a7', 95: '308672', 100: 'b9b99a'}
LUT = np.zeros((256, 3), 'u1')
for code, color in COLORS.items():
    LUT[code] = ImageColor.getrgb('#' + color)


def build_cover(a, key, folder):
    x, y = position(key)
    if x % 3 or y % 3 or not -90 <= y < 90:
        raise ValueError(f'Unexpected WorldCover cell {key}')
    if not a.any():
        return None
    if not a.all():
        a = a[tuple(ndimage.distance_transform_edt(a == 0, return_distances=False, return_indices=True))]
    if not LUT[a].any(axis=-1).all():
        raise ValueError(f'Unknown land class in {key}')
    img = Image.fromarray(LUT[a]).resize((960, 960), Image.Resampling.BILINEAR)
    smooth = ndimage.gaussian_filter(np.asarray(img, dtype='f'), (.85, .85, 0))
    tile = f'{(180+x)//3}-{(90+y)//3}'
    Image.fromarray(np.uint8(smooth + .5)).save(folder / (tile + '.webp'), quality=84)
    return tile


def cover_pyramid(out, keys):
    veg = out / 'vegetation'
    (veg / 'survey').mkdir(parents=True, exist_ok=True)
    missing = (174, 178, 181)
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
    (out / 'cover-keys.json').write_text(json.dumps(keys))
    (out / 'survey-keys.json').write_text(json.dumps(regional))
    print(len(keys), 'cover tiles and', len(regional), 'survey tiles')


def build(kind, work):
    out = work / 'out'
    out.mkdir(parents=True, exist_ok=True)
    (out / f'{kind}-NOTICE.txt').write_text(NOTICES[kind], encoding='utf-8')
    urls = catalog(kind)
    keys = sorted(urls)
    print(f'Found {len(keys)} {kind} inputs')
    cover = out / 'vegetation/cover'
    if kind == 'esa':
        cover.mkdir(parents=True, exist_ok=True)

    def transfer(key):
        grid, data, pin = overview(kind, urls[key])
        tile = None
        if kind == 'dem':
            (work / key).write_bytes(zlib.compress(data, level=1))
        else:
            tile = build_cover(grid, key, cover)
        return f'{key} {pin}\n', tile

    # Fail on the first unrecoverable range error. Do not release a partial index.
    pool = concurrent.futures.ThreadPoolExecutor(12 if kind == 'dem' else 4)
    manifest = out / f'{kind}-ranges.txt'
    tiles = []
    try:
        with manifest.open('w') as stream:
            for i, (line, tile) in enumerate(pool.map(transfer, keys), 1):
                stream.write(line)
                if tile:
                    tiles.append(tile)
                elif kind == 'esa':
                    print('No observations:', keys[i-1])
                if i % 500 == 0 or i in (1, len(keys)):
                    print(f'{kind}: {i} of {len(keys)}')
    finally:
        pool.shutdown(cancel_futures=True)

    if kind == 'dem':
        for row in manifest.read_text().splitlines():
            key, size, length, prefix_hash, decoded_hash = row.split()
            if digest(zlib.decompress((work / key).read_bytes())) != decoded_hash:
                raise ValueError(f'Bad cache entry: {key}')
        build_fine(work, out, keys)
    else:
        if len(tiles) != len(set(tiles)) or not {'62-45', '116-15'}.issubset(tiles):
            raise ValueError('Missing or duplicated survey cells')
        cover_pyramid(out, tiles)

    checksum = out / f'{kind}-SHA256SUMS'
    with checksum.open('w') as stream:
        for path in sorted(out.rglob('*')):
            if path.is_file() and path != checksum:
                if path.suffix in ('.jpg', '.webp'):
                    with Image.open(path) as image:
                        expected = (1200, 1200) if kind == 'dem' else (
                            (2880, 1440) if path.name == 'observed.webp' else (960, 960))
                        if image.size != expected:
                            raise ValueError(f'Incorrect tile size: {path}')
                        image.load()
                stream.write(f'{digest(path.read_bytes())}  {path.relative_to(out)}\n')
    print(manifest.name, digest(manifest.read_bytes()))
    print(checksum.name, digest(checksum.read_bytes()))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('kind', choices=['dem', 'esa'])
    parser.add_argument('work', type=Path)
    args = parser.parse_args()
    build(args.kind, args.work)
