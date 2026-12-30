"""Separa cada retrato em dois planos: a pessoa e a parede atrás dela.

Uso (a partir de landing_page7/):
    uv run --python 3.12 --with "rembg[cpu]" --with "numpy<2.3" \
        python scripts/portrait_layers.py

As fotos em public/filosofos não são alteradas nem redesenhadas: só há recorte,
nivelamento de luz e desfoque. Para cada <nome>.jpg saem, em
public/filosofos/camadas/:
    <nome>.webp         a pessoa, com transparência
    <nome>-fundo.webp   a parede, desfocada e escurecida, sem a pessoa

Todos os rostos ficam na mesma posição da moldura (olhos a EYE_Y da altura,
cabeça a meio da largura) e com escala semelhante, para que trocar de filósofo
não pareça trocar de enquadramento.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import new_session, remove
from scipy.ndimage import gaussian_filter

BASE = Path(__file__).resolve().parents[1] / "public" / "filosofos"
DEST = BASE / "camadas"

OUT_W, OUT_H = 880, 1100  # 4:5, a mesma proporção da moldura
EYE_Y = 0.42
EYE_DIST = 0.2  # distância entre olhos, em fração da largura final
FACE_LEVEL = 0.56  # luminosidade média alvo do rosto (0-1)

# Centro dos olhos (x, y) e distância entre eles, em fração da foto original.
# Medidos com o detetor YuNet do OpenCV.
EYES = {
    "platao": (0.523, 0.336, 0.183),
    "aristoteles": (0.516, 0.337, 0.186),
    "descartes": (0.507, 0.331, 0.207),
    "espinosa": (0.513, 0.398, 0.214),
    "hume": (0.508, 0.344, 0.214),
    "kant": (0.516, 0.368, 0.219),
    "nietzsche": (0.517, 0.376, 0.225),
    "marco-aurelio": (0.524, 0.336, 0.179),
    "beauvoir": (0.549, 0.402, 0.189),
    "wittgenstein": (0.520, 0.391, 0.206),
    "kierkegaard": (0.510, 0.382, 0.205),
    "einstein": (0.583, 0.402, 0.212),
}


def blur(a: np.ndarray, radius: float) -> np.ndarray:
    return gaussian_filter(a.astype(np.float32), radius)


def window(a: np.ndarray, x0: float, y0: float, w: float, h: float, edge: bool) -> np.ndarray:
    """Recorta a janela; fora da foto repete a borda (edge) ou fica a zero."""
    x0, y0, w, h = (round(v) for v in (x0, y0, w, h))
    pad = max(0, -x0, -y0, x0 + w - a.shape[1], y0 + h - a.shape[0])
    if pad:
        a = np.pad(a, pad, mode="reflect" if edge else "constant")
    return a[y0 + pad : y0 + pad + h, x0 + pad : x0 + pad + w]


def main() -> None:
    DEST.mkdir(parents=True, exist_ok=True)
    session = new_session("isnet-general-use")
    for name, (eye_x, eye_y, eye_dist) in EYES.items():
        im = Image.open(BASE / f"{name}.jpg").convert("RGB")
        w, h = im.size
        mask = np.asarray(remove(im, session=session, only_mask=True), np.float32) / 255
        # Contrai um pouco o recorte: tira o halo claro da parede no cabelo.
        mask = np.clip((blur(mask, w / 600) - 0.5) / 0.46, 0, 1)
        grey = np.asarray(im.convert("L"), np.float32) / 255

        # Meio entre os olhos e a silhueta: também serve rostos a três quartos.
        head = mask[: round((eye_y + 0.06) * h)].sum(axis=0)
        head_x = float((head * np.arange(w)).sum() / head.sum()) / w
        cx = (eye_x + head_x) / 2
        crop_w = min(eye_dist / EYE_DIST, 2 * min(cx, 1 - cx)) * w
        crop_h = crop_w * OUT_H / OUT_W
        box = (cx * w - crop_w / 2, eye_y * h - EYE_Y * crop_h, crop_w, crop_h)

        # Mesma exposição em todos os rostos, por gama (não queima os brancos).
        r = eye_dist * w
        ex, ey = eye_x * w, eye_y * h
        face = grey[round(ey - r * 0.5) : round(ey + r), round(ex - r * 0.8) : round(ex + r * 0.8)]
        gamma = float(np.clip(np.log(FACE_LEVEL) / np.log(face.mean()), 0.8, 1.3))
        tone = grey**gamma
        tone = tone + 0.14 * (tone - blur(tone, w / 60))  # micro-contraste
        tone = np.clip(tone, 0, 1)

        person = np.dstack([window(tone, *box, True)] * 3 + [window(mask, *box, False)])
        person = Image.fromarray((np.clip(person, 0, 1) * 255).astype(np.uint8), "RGBA")
        person = person.resize((OUT_W, OUT_H), Image.Resampling.LANCZOS)
        person.save(DEST / f"{name}.webp", quality=84, method=6)

        # Parede: preenche o buraco da pessoa com a parede à volta e desfoca.
        solid = (blur(mask, w / 120) < 0.02).astype(np.float32)
        radius = w / 14
        fill = blur(grey * solid, radius) / np.maximum(blur(solid, radius), 1e-3)
        wall = window(blur(grey * solid + fill * (1 - solid), w / 110), *box, True)
        yy, xx = np.mgrid[-1 : 1 : wall.shape[0] * 1j, -1 : 1 : wall.shape[1] * 1j]
        wall = wall * 0.62 * (1 - 0.5 * np.clip(xx**2 + yy**2 - 0.25, 0, 1.6) / 1.6)
        back = Image.fromarray((np.clip(wall, 0, 1) * 255).astype(np.uint8))
        back.resize((OUT_W // 2, OUT_H // 2), Image.Resampling.LANCZOS).save(
            DEST / f"{name}-fundo.webp", quality=80, method=6
        )
        print(f"{name}: recorte {crop_w / w:.2f} da largura, centro {cx:.3f}, gama {gamma:.2f}")


if __name__ == "__main__":
    main()
