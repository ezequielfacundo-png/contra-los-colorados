"""Hoja de una fila (N cuadros) -> atlas parejo, recortado en vertical y con 'k' de escala.
Uso: python3 -I tools/build_hoja.py <nombre> <hoja.png> <salida_dir> <N> <alto_ref>
Corta por componentes conectados (cada figura es un componente); si hay menos que N,
parte las pegadas por el valle. Misma lógica que build_ataque.py pero con N conocido.
"""
import sys, json, os
import numpy as np, cv2
from PIL import Image

GRID = False

def main(name, path, outdir, N, ref_h):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    a = (im[:, :, 3] > 20).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a, connectivity=8)
    if GRID:
        # cortar en N celdas por los valles de ocupación más cercanos a la grilla uniforme (para hojas con rayas de movimiento sueltas)
        W = a.shape[1]; col = a.sum(0); step = W / N; cuts = [0]
        for k in range(1, N):
            c = int(k * step); lo, hi = max(cuts[-1] + 60, c - 45), min(W - 60, c + 45)
            cuts.append(lo + int(np.argmin(col[lo:hi])))
        cuts.append(W)
        masks = []
        for k in range(N):
            m = np.zeros(a.shape, bool); m[:, cuts[k]:cuts[k + 1]] = a[:, cuts[k]:cuts[k + 1]] > 0; masks.append(m)
    else:
        comps = sorted([i for i in range(1, n) if st[i, 4] > 4000], key=lambda i: st[i, 0])
        masks = [(lab == i) for i in comps]
    # si sobran (espada suelta, humo), unir el par contiguo más cercano
    while len(masks) > N:
        xr = [np.where(m.any(0))[0] for m in masks]
        order = sorted(range(len(masks)), key=lambda i: xr[i].min())
        masks = [masks[i] for i in order]; xr = [xr[i] for i in order]
        gaps = [xr[i + 1].min() - xr[i].max() for i in range(len(masks) - 1)]
        j = int(np.argmin(gaps)); masks[j:j + 2] = [masks[j] | masks[j + 1]]
    # partir los más anchos hasta llegar a N
    while len(masks) < N:
        ws = [np.where(m.any(0))[0] for m in masks]
        wi = int(np.argmax([x.max() - x.min() for x in ws]))
        m = masks[wi]; xs = ws[wi]; mid = (xs.min() + xs.max()) // 2
        col = m.sum(0); lo, hi = mid - 60, mid + 60
        cut = lo + int(np.argmin(col[lo:hi]))
        m1 = np.zeros_like(m); m2 = np.zeros_like(m)
        m1[:, :cut] = m[:, :cut]; m2[:, cut:] = m[:, cut:]
        masks[wi:wi + 1] = [m1, m2]
    print(name, 'figuras', len(masks))
    ground = int(np.median([np.where(m.any(1))[0].max() for m in masks]))
    y0 = min(np.where(m.any(1))[0].min() for m in masks) - 4
    y1 = ground + 6; H = y1 - y0
    cxs, half = [], 0
    for m in masks:
        b = np.where(m.any(1))[0].max(); band = m[max(0, b - 30):b + 1]; xs = np.where(band.any(0))[0]
        cxs.append(float((xs.min() + xs.max()) / 2))
    for m, c in zip(masks, cxs):
        xs = np.where(m.any(0))[0]; half = max(half, c - xs.min(), xs.max() - c)
    cw = int(2 * (half + 4)); cw += cw % 2
    atlas = np.zeros((H, cw * len(masks), 4), np.uint8)
    for i, (m, c) in enumerate(zip(masks, cxs)):
        rgba = im.copy(); rgba[~m] = 0
        xs = np.where(m.any(0))[0]
        sub = rgba[y0:y1, xs.min():xs.max() + 1]
        dx = i * cw + int(round(cw / 2 - c)) + xs.min()
        atlas[:, dx:dx + sub.shape[1]] = np.where(sub[:, :, 3:4] > 0, sub, atlas[:, dx:dx + sub.shape[1]])
    Image.fromarray(atlas[:, :, [2, 1, 0, 3]]).save(os.path.join(outdir, name + '.webp'), quality=90, method=6)
    hs = [ground - np.where(m.any(1))[0].min() for m in masks]
    mp = os.path.join(outdir, 'atlas.json')
    meta = json.load(open(mp)) if os.path.exists(mp) else {}
    meta[name] = {'n': len(masks), 'cw': cw, 'ch': int(H), 'foot': int(ground - y0), 'k': float(round(float(np.median(hs)) / ref_h, 4))}
    json.dump(meta, open(mp, 'w'), indent=1); print(meta[name])

if __name__ == '__main__':
    GRID = len(sys.argv) > 6 and sys.argv[6] == 'grid'
    main(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), float(sys.argv[5]))
