"""Corta hojas de animacion (Gemini) con N cuadros conocidos: componentes conectados fusionados por solape en x.
Los pies de cada cuadro se alinean al mismo renglon (sirve para poses en el aire, agachadas o caidas).
Uso: python3 -I tools/build_ataque2.py <nombre> <hoja.png> <salida_dir> <N> <ref_h> <idx_parado>
k = alto_cuerpo(idx_parado) / ref_h  (igual convencion que build_ataque.py)."""
import sys, json, os
import numpy as np, cv2
from PIL import Image

def main(name, path, outdir, N, ref_h, stand):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    a = (im[:, :, 3] > 20).astype(np.uint8)
    n, lab, st, cen = cv2.connectedComponentsWithStats(a, connectivity=8)
    comps = [i for i in range(1, n) if st[i, 4] > 400]
    # grupos por solape de rangos x (el cuerpo + piezas sueltas)
    comps.sort(key=lambda i: st[i, 0])
    groups = []
    for i in comps:
        x0, x1 = st[i, 0], st[i, 0] + st[i, 2]
        for g in groups:
            ox = min(g['x1'], x1) - max(g['x0'], x0)
            if ox > 0.5 * min(x1 - x0, g['x1'] - g['x0']) and st[i, 4] < 6000 or ox > 0.8 * min(x1 - x0, g['x1'] - g['x0']):
                g['ids'].append(i); g['x0'] = min(g['x0'], x0); g['x1'] = max(g['x1'], x1); break
        else:
            groups.append({'ids': [i], 'x0': x0, 'x1': x1})
    # piezas chicas sueltas: al grupo grande mas cercano
    big = [g for g in groups if sum(st[i, 4] for i in g['ids']) > 8000]
    small = [g for g in groups if g not in big]
    for g in small:
        c = (g['x0'] + g['x1']) / 2
        t = min(big, key=lambda b: abs((b['x0'] + b['x1']) / 2 - c))
        t['ids'] += g['ids']; t['x0'] = min(t['x0'], g['x0']); t['x1'] = max(t['x1'], g['x1'])
    big.sort(key=lambda g: sum(st[i, 4] * cen[i][0] for i in g['ids']) / sum(st[i, 4] for i in g['ids']))
    print(name, 'cuadros:', len(big), 'esperados:', N)
    assert len(big) == N, 'cantidad distinta'
    masks = [np.isin(lab, g['ids']) for g in big]
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19))
    info = []
    for m in masks:
        op = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, ker) > 0
        if op.sum() < 500: op = m
        rows = np.where(op.any(1))[0]; bot, top_b = rows.max(), rows.min()
        fr = np.where(m.any(1))[0]
        info.append(dict(op=op, bot=bot, topb=top_b, top=fr.min(), fbot=fr.max()))
    body_h = float(info[stand]['bot'] - info[stand]['topb'])
    for k_, (m, d) in enumerate(zip(masks, info)):
        op = d['op']
        if (d['bot'] - d['topb']) < 0.6 * body_h:
            xs = np.where(op.any(0))[0]; wts = op.sum(0)[xs]; d['cx'] = float((xs * wts).sum() / wts.sum())
        else:
            band = op[d['bot'] - 40:d['bot'] + 1]
            xs = np.where(band.any(0))[0]; d['cx'] = float((xs.min() + xs.max()) / 2)
    up = max(d['bot'] - d['top'] for d in info) + 4
    down = max(0, max(d['fbot'] - d['bot'] for d in info)) + 4
    H = up + down
    half = 0
    for m, d in zip(masks, info):
        xs = np.where(m.any(0))[0]
        half = max(half, d['cx'] - xs.min(), xs.max() - d['cx'])
    cw = int(2 * (half + 4)); cw += cw % 2
    atlas = np.zeros((H, cw * N, 4), np.uint8)
    for i, (m, d) in enumerate(zip(masks, info)):
        rgba = im.copy(); rgba[~m] = 0
        xs = np.where(m.any(0))[0]; ys0 = d['top']; ys1 = d['fbot'] + 1
        sub = rgba[ys0:ys1, xs.min():xs.max() + 1]
        oy = up - (d['bot'] - ys0)
        ox = int(round(cw / 2 - d['cx'])) + xs.min()
        dx = i * cw + ox
        atlas[oy:oy + sub.shape[0], dx:dx + sub.shape[1]] = sub
    SC = float(os.environ.get('SC', '0.65'))
    atlas = cv2.resize(atlas, (int(round(atlas.shape[1] * SC / 2)) * 2, int(round(H * SC))), interpolation=cv2.INTER_AREA)
    cw = atlas.shape[1] // N; H = atlas.shape[0]; up = int(round(up * SC)); body_h *= SC
    rgba = atlas[:, :, [2, 1, 0, 3]]
    out = os.path.join(outdir, name + '.webp')
    Image.fromarray(rgba).save(out, quality=88, method=6)
    mp = os.path.join(outdir, 'atlas.json')
    meta = json.load(open(mp)) if os.path.exists(mp) else {}
    meta[name] = {'n': N, 'cw': int(cw), 'ch': int(H), 'foot': int(up), 'k': float(round(body_h / ref_h, 4))}
    json.dump(meta, open(mp, 'w'), indent=1)
    print(meta[name], 'peso KB', os.path.getsize(out) // 1024)

if __name__ == '__main__':
    a = sys.argv
    main(a[1], a[2], a[3], int(a[4]), float(a[5]), int(a[6]))
