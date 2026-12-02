#!/usr/bin/env python3
"""Ikoner för Naturvakten: ett blad på appens gröna platta. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

GRON = (46, 125, 79)
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), GRON)
    d = ImageDraw.Draw(im)
    # blad: fylld rund form, nedre vänstra fjärdedelen skuren så formen blir ett blad
    cx, cy = S // 2, int(S * 0.52)
    rx, ry = int(S * 0.31), int(S * 0.37)
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=PAPER)
    d.polygon([(cx - rx - 6, cy + ry + 6), (cx + rx + 6, cy + ry + 6),
               (cx + rx + 6, cy - ry - 6)], fill=GRON)
    # bladnerv
    d.line([(cx - int(rx * 0.5), cy + int(ry * 0.5)), (cx + int(rx * 0.35), cy - int(ry * 0.35))],
           fill=GRON, width=max(3, S // 46))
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
    full = Image.new("RGB", (512, 512), GRON)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
