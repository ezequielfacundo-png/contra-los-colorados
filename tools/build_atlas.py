"""Corta las hojas de personajes de Gemini en cuadros y arma atlas parejos.

Uso: python3 -I tools/build_atlas.py <carpeta_con_hojas_png> <carpeta_salida>

Las hojas llegan como una fila de N cuadros que no siempre están parejos.
Se busca, cerca de cada borde teórico, la columna más vacía (valle de alfa)
para cortar sin comerse humo, armas ni sombreros. Cada cuadro queda centrado
en una celda del mismo ancho, y se guarda el pie (baseline) para alinear.
"""
import sys, os, json
import numpy as np
from PIL import Image

SHEETS = {
    'liniers': ('J1_Liniers_16cuadros.png', 16),
    'guemes': ('J2_Guemes_16cuadros.png', 16),
    'enemigos': ('Enemigos_Comunes_18cuadros.png', 18),
    'jefe': ('Jefe_General_del_Tesoro_8cuadros.png', 8),
    'npcs': ('NPCs_Buenos_Aires_12cuadros.png', 12),
    # opcionales (animaciones de ataque, se detectan por nombre)
    'liniers_ataque': ('Liniers_Ataque_20cuadros.png', 20),
    'guemes_ataque': ('Guemes_Ataque_20cuadros.png', 20),
}

def cuts(alpha, n):
    h, w = alpha.shape
    col = (alpha > 20).sum(axis=0)
    cell = w / n
    out = [0]
    for i in range(1, n):
        c = i * cell
        lo, hi = int(c - 0.4 * cell), int(c + 0.4 * cell)
        seg = col[lo:hi]
        mn = seg.min()
        idx = np.where(seg == mn)[0]
        # el centro del tramo vacío más cercano al borde teórico
        best = idx[np.argmin(np.abs(idx + lo - c))]
        out.append(lo + int(best))
    out.append(w)
    return out

def main(src, dst, scale=0.5):
    os.makedirs(dst, exist_ok=True)
    mp = os.path.join(dst, 'atlas.json')
    meta = json.load(open(mp)) if os.path.exists(mp) else {}
    for name, (fn, n) in SHEETS.items():
        if not os.path.exists(os.path.join(src, fn)):
            continue
        im = Image.open(os.path.join(src, fn)).convert('RGBA')
        a = np.array(im)[:, :, 3]
        b = cuts(a, n)
        frames = [im.crop((b[i], 0, b[i + 1], im.height)) for i in range(n)]
        cw = max(f.width for f in frames)
        cw += cw % 2  # ancho par para que la mitad sea entera
        H = im.height
        foots = []
        for f in frames:
            fa = np.array(f)[:, :, 3]
            rows = np.where((fa > 20).sum(axis=1) > 0)[0]
            foots.append(int(rows.max()) if len(rows) else H - 1)
        foot = int(np.median(foots))
        atlas = Image.new('RGBA', (cw * n, H), (0, 0, 0, 0))
        for i, f in enumerate(frames):
            atlas.paste(f, (i * cw + (cw - f.width) // 2, 0))
        sw, sh = int(atlas.width * scale), int(atlas.height * scale)
        atlas = atlas.resize((sw, sh), Image.LANCZOS)
        atlas.save(os.path.join(dst, name + '.webp'), quality=92, method=6)
        meta[name] = {'n': n, 'cw': round(cw * scale, 2), 'ch': sh, 'foot': round(foot * scale, 2)}
        print(name, 'n', n, 'cw', cw, 'foot', foot)
    json.dump(meta, open(os.path.join(dst, 'atlas.json'), 'w'), indent=1)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
