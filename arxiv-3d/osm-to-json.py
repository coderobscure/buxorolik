"""OpenStreetMap (Overpass JSON) → public/data/bukhara.json

Ishlatish:  python3 -I scripts/osm-to-json.py public/data/bukhara.json osm.json [green.json ...]
Koordinatalar metrda, markaz — Minorai Kalon. x = sharq, z = janub (three.js da shimol = -z).
Xarita ma'lumotlari © OpenStreetMap contributors (ODbL).
"""
import json, math, random, sys

LAT0, LON0 = 39.7756836, 64.4150096  # Minorai Kalon (OSM node 3628025870)
KX, KY = math.cos(math.radians(LAT0)) * 111320, 110540

# OSM id → sahnadagi obida nomi (scene.ts dagi SPEC bilan bir xil)
MONUMENTS = {
    ('relation', 5335620): 'kalonMosque', ('relation', 2002353): 'mirArab',
    ('way', 904471943): 'ark', ('way', 904476707): 'arkGate',
    ('way', 187016871): 'samanid', ('way', 202146561): 'chorminor',
    ('relation', 3235683): 'ulugbek', ('relation', 3622557): 'abdulaziz',
    ('relation', 2022829): 'kukeldash', ('relation', 2022830): 'nodirMadrasa',
    ('way', 229095231): 'nodirKhanaka', ('way', 163272972): 'bolo',
    ('way', 150076606): 'magoki', ('way', 148820034): 'chashma',
    ('way', 271130447): 'toqiZargaron', ('way', 229522623): 'toqiSarrofon',
    ('relation', 18942176): 'toqiTelpak', ('way', 271130445): 'timAbdullaxon',
}
SKIP = {('way', 544425748)}  # Minorai Kalon konturi — minora alohida chiziladi
WATER_KEYS = {67412309: 'labiPond', 171235472: 'boloPond'}
ROAD_W = {'primary': 14, 'secondary': 12, 'tertiary': 10, 'residential': 6, 'unclassified': 6,
          'living_street': 5, 'service': 4, 'pedestrian': 8, 'footway': 3}


def P(p):
    return ((p['lon'] - LON0) * KX, -(p['lat'] - LAT0) * KY)


def join_rings(segments):
    """Relation 'outer' bo'laklarini yopiq halqalarga ulaydi."""
    segs = [list(s) for s in segments if len(s) > 1]
    rings = []
    while segs:
        ring = segs.pop(0)
        changed = True
        while ring[0] != ring[-1] and changed:
            changed = False
            for i, s in enumerate(segs):
                if s[0] == ring[-1]: ring += s[1:]
                elif s[-1] == ring[-1]: ring += s[::-1][1:]
                elif s[-1] == ring[0]: ring = s[:-1] + ring
                elif s[0] == ring[0]: ring = s[::-1][:-1] + ring
                else: continue
                segs.pop(i); changed = True; break
        if ring[0] == ring[-1] and len(ring) >= 4:
            rings.append(ring)
    return rings


def outer_rings(e):
    if e['type'] == 'way':
        g = [(p['lat'], p['lon']) for p in e.get('geometry', [])]
        return [g] if len(g) >= 4 and g[0] == g[-1] else []
    segs = [[(p['lat'], p['lon']) for p in m.get('geometry', [])] for m in e.get('members', []) if m.get('role') == 'outer']
    return join_rings(segs)


def to_xy(ring):
    pts = [P({'lat': a, 'lon': b}) for a, b in ring[:-1]]
    return [(round(x, 1), round(z, 1)) for x, z in pts]


def area(pts):
    return abs(sum(pts[i][0] * pts[i - 1][1] - pts[i - 1][0] * pts[i][1] for i in range(len(pts)))) / 2


def inside(pt, poly):
    x, z = pt; c = False
    for i in range(len(poly)):
        x1, z1 = poly[i]; x2, z2 = poly[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
    return c


def hull(pts):
    pts = sorted(set(pts))
    if len(pts) < 3: return pts
    def half(seq):
        h = []
        for p in seq:
            while len(h) >= 2 and (h[-1][0] - h[-2][0]) * (p[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (p[0] - h[-2][0]) <= 0: h.pop()
            h.append(p)
        return h
    lo, up = half(pts), half(pts[::-1])
    return lo[:-1] + up[:-1]


def obb(pts):
    """Eng kichik yuzali aylantirilgan to'rtburchak: [cx, cz, burchak, uzunlik, eni]."""
    h = hull(pts); best = None
    for i in range(len(h)):
        a = math.atan2(h[i][1] - h[i - 1][1], h[i][0] - h[i - 1][0])
        c, s = math.cos(a), math.sin(a)
        us = [x * c + z * s for x, z in h]; vs = [-x * s + z * c for x, z in h]
        A = (max(us) - min(us)) * (max(vs) - min(vs))
        if best is None or A < best[0]: best = (A, a, min(us), max(us), min(vs), max(vs))
    _, a, u0, u1, v0, v1 = best
    L, W = u1 - u0, v1 - v0
    if W > L: a, L, W, u0, u1, v0, v1 = a + math.pi / 2, W, L, v0, v1, -u1, -u0
    um, vm = (u0 + u1) / 2, (v0 + v1) / 2
    c, s = math.cos(a), math.sin(a)
    return [round(um * c - vm * s, 2), round(um * s + vm * c, 2), round(a, 4), round(L, 2), round(W, 2)]


def height_of(t, A, rnd):
    try:
        if 'height' in t: return min(float(t['height'].split()[0]), 24)
    except ValueError: pass
    if 'building:levels' in t:
        try: return min(float(t['building:levels']) * 3.2 + 0.6, 24)
        except ValueError: pass
    # Eski shahar: asosan 1–2 qavatli loy-g'isht uylar
    if A < 60: return 3.0 + rnd.random() * 1.6
    if A < 300: return 3.8 + rnd.random() * 2.8
    return 5 + rnd.random() * 3.5


def main(out, *srcs):
    els = [e for src in srcs for e in json.load(open(src))['elements']]
    rnd = random.Random(42)
    monuments, houses, water, roads, green = {}, [], [], [], []

    ark_poly = None
    water_polys = [to_xy(r) for e in els if e.get('tags', {}).get('natural') == 'water' or e['id'] in WATER_KEYS for r in outer_rings(e)]
    for e in els:
        if MONUMENTS.get((e['type'], e['id'])) == 'ark':
            ark_poly = to_xy(outer_rings(e)[0])

    for e in els:
        t = e.get('tags', {}); key = (e['type'], e['id'])
        if key in SKIP: continue
        if t.get('natural') == 'water' or e['id'] in WATER_KEYS:
            for r in outer_rings(e):
                water.append({'k': WATER_KEYS.get(e['id']), 'p': [c for xy in to_xy(r) for c in xy]})
            continue
        if 'highway' in t and e['type'] == 'way':
            w = ROAD_W.get(t['highway'])
            if w: roads.append([w] + [round(c, 1) for p in e['geometry'] for c in P(p)])
            continue
        if t.get('leisure') in ('park', 'garden', 'pitch') or t.get('landuse') in ('grass', 'cemetery', 'orchard'):
            for r in outer_rings(e): green.append([c for xy in to_xy(r) for c in xy])
            continue
        if 'building' not in t: continue
        for r in outer_rings(e):
            pts = to_xy(r)
            A = area(pts)
            if A < 8: continue
            name = MONUMENTS.get(key)
            if name:
                monuments[name] = {'p': [c for xy in pts for c in xy], 'obb': obb(pts)}
                continue
            cx = sum(p[0] for p in pts) / len(pts); cz = sum(p[1] for p in pts) / len(pts)
            if any(inside((cx, cz), w) for w in water_polys): continue  # hovuz ustidagi kontur
            base = 20 if ark_poly and inside((cx, cz), ark_poly) else 0  # Ark tepaligidagi binolar
            houses.append([base, round(height_of(t, A, rnd), 1)] + [c for xy in pts for c in xy])

    # Daraxtlar: bino ichiga va ko'cha ustiga tushmasin
    grid = {}
    polys = [[(h[i], h[i + 1]) for i in range(2, len(h), 2)] for h in houses] + \
            [[(m['p'][i], m['p'][i + 1]) for i in range(0, len(m['p']), 2)] for m in monuments.values()]
    for poly in polys:
        xs = [p[0] for p in poly]; zs = [p[1] for p in poly]
        for gx in range(int(min(xs)) // 20, int(max(xs)) // 20 + 1):
            for gz in range(int(min(zs)) // 20, int(max(zs)) // 20 + 1):
                grid.setdefault((gx, gz), []).append(poly)
    rgrid = {}
    for r in roads:
        pts = [(r[i], r[i + 1]) for i in range(1, len(r), 2)]
        for a, b in zip(pts, pts[1:]):
            for k in range(6):
                x = a[0] + (b[0] - a[0]) * k / 5; z = a[1] + (b[1] - a[1]) * k / 5
                rgrid.setdefault((int(x) // 20, int(z) // 20), []).append((a, b, r[0]))

    def free(x, z, pad=2.5):
        for poly in grid.get((int(x) // 20, int(z) // 20), []):
            if inside((x, z), poly): return False
        for a, b, w in rgrid.get((int(x) // 20, int(z) // 20), []):
            dx, dz = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dz * dz or 1
            k = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2))
            if math.hypot(x - a[0] - k * dx, z - a[1] - k * dz) < w / 2 + pad: return False
        return True

    def near_building(x, z, d=14):
        return any(grid.get(((int(x) + ox) // 20, (int(z) + oz) // 20)) for ox in (-d, 0, d) for oz in (-d, 0, d))

    trees = []
    def add_tree(x, z, s): trees.extend([round(x, 1), round(z, 1), round(s, 2)])
    for _ in range(26000):  # hovli va ko'cha chetidagi daraxtlar
        x, z = rnd.uniform(-1300, 1100), rnd.uniform(-800, 700)
        if near_building(x, z) and free(x, z) and rnd.random() < 0.5: add_tree(x, z, rnd.uniform(2.4, 4.6))
    for key, rad, n in (('samanid', 170, 420), ('chashma', 60, 60)):  # Somoniylar bog'i
        if key in monuments:
            cx, cz = monuments[key]['obb'][:2]
            for _ in range(n):
                a, d = rnd.random() * math.tau, 26 + math.sqrt(rnd.random()) * rad  # obida atrofida maydoncha
                x, z = cx + math.cos(a) * d, cz + math.sin(a) * d
                if free(x, z, 1.5): add_tree(x, z, rnd.uniform(3, 5.5))
    for g in green:
        poly = [(g[i], g[i + 1]) for i in range(0, len(g), 2)]
        xs = [q[0] for q in poly]; zs = [q[1] for q in poly]
        for _ in range(int(min(400, area(poly) / 90))):
            x, z = rnd.uniform(min(xs), max(xs)), rnd.uniform(min(zs), max(zs))
            if inside((x, z), poly) and free(x, z, 1): add_tree(x, z, rnd.uniform(3, 5.5))
    for w in water:  # Labi hovuz atrofidagi qadimiy tutlar
        if w['k'] == 'labiPond':
            xs, zs = w['p'][0::2], w['p'][1::2]
            for _ in range(60):
                x = rnd.uniform(min(xs) - 12, max(xs) + 12); z = rnd.uniform(min(zs) - 12, max(zs) + 12)
                if not (min(xs) - 2 < x < max(xs) + 2 and min(zs) - 2 < z < max(zs) + 2) and free(x, z, 1): add_tree(x, z, rnd.uniform(4, 6.5))

    json.dump({'attribution': '© OpenStreetMap contributors (ODbL)', 'monuments': monuments, 'houses': houses,
               'water': water, 'roads': roads, 'green': green, 'trees': trees}, open(out, 'w'), separators=(',', ':'))
    print(f'monuments={len(monuments)} houses={len(houses)} water={len(water)} roads={len(roads)} green={len(green)} trees={len(trees)//3}')
    for k, m in sorted(monuments.items()): print(f'  {k:14s} obb={m["obb"]}')
    for w in water: print('  water', w['k'], len(w['p']) // 2)


if __name__ == '__main__':
    main(sys.argv[1], *sys.argv[2:])
