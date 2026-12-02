#!/usr/bin/env python3
"""Ikoner för Matbordet: en tallrik med tre matkulörer (kolhydrater/proteiner/fetter)
på appens terrakotta. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (180, 85, 45)        # appens accent (terrakotta)
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
GRON = (46, 125, 79)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.14) if maskable else int(S * 0.16)
    r = (S - 2 * m) // 2          # tallrikens radie
    cx = cy = S // 2
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    d.ellipse([cx - int(r * .74), cy - int(r * .74),
               cx + int(r * .74), cy + int(r * .74)], outline=INK, width=max(2, S // 64))
    # tre matkulor (mp3-grafik i small: tre rundor, ingen tunn linje)
    rr = int(r * 0.34)
    off = int(r * 0.40)
    d.ellipse([cx - int(off * 1.75) - rr, cy - rr, cx - int(off * 1.75) + rr, cy + rr], fill=GOLD)
    d.ellipse([cx - rr, cy - int(off * 1.4) - rr, cx + rr, cy - int(off * 1.4) + rr], fill=GRON)
    d.ellipse([cx + int(off * 1.75) - rr, cy - rr, cx + int(off * 1.75) + rr, cy + rr], fill=INK)
    if not maskable:
        rq = int(S * 0.07)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), INK)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()