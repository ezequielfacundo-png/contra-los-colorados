"""Corta las hojas de ATAQUE (Gemini) por componentes conectados y arma un atlas parejo.

Uso: python3 -I tools/build_ataque.py <nombre> <hoja.png> <salida_dir> [alto_ref]
Cada figura es un componente conectado (el sable y el humo vienen pegados al cuerpo).
Si dos figuras se tocan, se parten por el valle más vacío.
El pie (centro de las botas) queda en el centro de la celda y la base común es la fila del suelo.
"""
import sys, json, os
import numpy as np, cv2
from PIL import Image

def main(name, path, outdir, ref_h=315.0):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    a = (im[:, :, 3] > 20).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a, connectivity=8)
    comps = sorted([i for i in range(1, n) if st[i, 4] > 6000], key=lambda i: st[i, 0])
    widths = [st[i, 2] for i in comps]
    med = float(np.median(widths))
    figs = []  # (mask)
    for i in comps:
        m = (lab == i)
        x0, w = st[i, 0], st[i, 2]
        if w > 1.7 * med:
            k = max(2, int(w / med + 0.1))
            col = m.sum(0)
            cuts = [x0]
            for j in range(1, k):
                c = x0 + int(w * j / k)
                lo, hi = c - int(0.25 * med), c + int(0.25 * med)
                seg = col[lo:hi]; cuts.append(lo + int(np.argmin(seg)))
            cuts.append(x0 + w)
            for j in range(k):
                mm = np.zeros_like(m); mm[:, cuts[j]:cuts[j + 1]] = m[:, cuts[j]:cuts[j + 1]]
                figs.append(mm)
        else:
            figs.append(m)
    print(name, 'figuras:', len(figs))
    ground = int(np.median([np.where(m.any(1))[0].max() for m in figs]))
    rows_all = [np.where(m.any(1))[0] for m in figs]
    y0 = min(r.min() for r in rows_all) - 4
    y1 = max(ground + 6, 0)
    H = y1 - y0
    # centro de los pies de cada figura (últimas filas cerca del suelo)
    cxs = []
    for m in figs:
        band = m[ground - 30:ground + 1]
        xs = np.where(band.any(0))[0]
        cxs.append(float((xs.min() + xs.max()) / 2))
    half = 0
    crops = []
    for m, cxf in zip(figs, cxs):
        xs = np.where(m.any(0))[0]
        half = max(half, cxf - xs.min(), xs.max() - cxf)
    cw = int(2 * (half + 4)); cw += cw % 2
    atlas = np.zeros((H, cw * len(figs), 4), np.uint8)
    for i, (m, cxf) in enumerate(zip(figs, cxs)):
        rgba = im.copy(); rgba[~m] = 0
        xs = np.where(m.any(0))[0]
        ox = int(round(cw / 2 - cxf))
        sub = rgba[y0:y1, xs.min():xs.max() + 1]
        dx = i * cw + ox + xs.min()
        atlas[:, dx:dx + sub.shape[1]] = np.where(sub[:, :, 3:4] > 0, sub, atlas[:, dx:dx + sub.shape[1]])
    # BGRA -> RGBA
    rgba = atlas[:, :, [2, 1, 0, 3]]
    # altura de referencia: figura mediana (alto de sombrero a botas) -> k relativo al atlas de caminata
    hs = [ground - np.where(m.any(1))[0].min() for m in figs]
    body_h = float(hs[int(os.environ['STAND'])]) if os.environ.get('STAND') else float(np.median(hs))
    k = ref_h / body_h * 0.5 / 0.5  # escala de dibujo relativa
    out = os.path.join(outdir, name + '.webp')
    Image.fromarray(rgba).save(out, quality=90, method=6)
    mp = os.path.join(outdir, 'atlas.json')
    meta = json.load(open(mp)) if os.path.exists(mp) else {}
    # k: cuánto hay que multiplicar la escala de dibujo para igualar el tamaño de los otros sprites
    meta[name] = {'n': int(len(figs)), 'cw': int(cw), 'ch': int(H), 'foot': int(ground - y0), 'k': float(round(body_h / ref_h, 4))}
    json.dump(meta, open(mp, 'w'), indent=1)
    print(meta[name], 'alto_cuerpo', body_h)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 315.0)
