#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real teal-equalizer UI: dark teal background, glass cards,
equalizer bars with heights proportional to each demo situation's dB,
an 85 dB dashed line, big dose number, topic pills, language pills.
Deterministic: fixed fictional demo values, no randomness.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (4, 18, 15)
PANEL = (10, 38, 33)
LINE = (20, 90, 80)
TEAL = (45, 212, 191)
TEAL2 = (20, 184, 166)
DARK_TEAL = (15, 118, 110)
MINT = (153, 246, 228)
TEXT = (230, 255, 248)
MUTED = (167, 216, 205)
AMBER = (245, 158, 11)
YELLOW = (252, 211, 77)

# (name, db, minutes, dose %) — same values as the demo.
SITUATIONS = [
    ("Library reading", 45, 120, 0.0),
    ("Conversation", 60, 90, 0.1),
    ("City traffic", 78, 45, 1.9),
    ("Loud headphones", 88, 60, 25.0),
    ("Power drill", 95, 20, 42.0),
    ("Concert", 100, 45, 300.0),
]
TOPICS = ["How hearing works", "Noise and your ears", "Protect your ears",
          "Hearing aids, simply", "Tinnitus in plain words", "When to get help"]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, phase=1.0, dose_shown=368.9):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -280, w + 180, 320], fill=(45, 212, 191, 26))
    d.ellipse([-280, 340, 340, 820], fill=(20, 184, 166, 20))
    # equalizer logo mark
    rounded(d, [48, 38, 116, 106], 18, fill=(45, 212, 191, 36), outline=TEAL, width=3)
    for i, bh in enumerate([26, 44, 62, 38]):
        x = 60 + i * 15
        d.rounded_rectangle([x, 94 - bh, x + 9, 94], radius=4,
                            fill=[DARK_TEAL, TEAL2, TEAL, MINT][i])
    d.text((136, 40), "ARA 1141 · Hearing Guide", font=font(40, True), fill=TEXT)
    d.text((138, 92), "Hearing in plain language — and how noise adds up",
           font=font(20), fill=MUTED)
    # language pills
    x = w - 262
    rounded(d, [x, 42, x + 214, 88], 23, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        px = x + 8 + i * 68
        if i == 0:
            rounded(d, [px, 50, px + 60, 80], 15, fill=TEAL)
            d.text((px + 16, 55), lab, font=font(17, True), fill=(3, 33, 28))
        else:
            d.text((px + 16, 55), lab, font=font(17, True), fill=MUTED)

    # equalizer hero card
    rounded(d, [48, 132, 876, 560], 26, fill=PANEL, outline=LINE, width=2)
    d.text((80, 158), "Your day as an equalizer", font=font(27, True), fill=TEXT)
    d.text((80, 196), "Bar height is proportional to dB · dashed line = 85 dB",
           font=font(17), fill=MUTED)
    base, top = 496, 246
    plot_h = base - top
    y85 = base - (85 / 140) * plot_h
    for gx in range(80, 845, 18):
        d.line([gx, y85, gx + 10, y85], fill=YELLOW, width=3)
    d.text((84, y85 - 28), "85 dB", font=font(17, True), fill=YELLOW)
    slot = (844 - 80) / len(SITUATIONS)
    for i, (name, db, minutes, dose) in enumerate(SITUATIONS):
        cx = 80 + slot * i + slot / 2
        frac = db / 140
        wobble = 0.94 + 0.06 * math.sin(phase * 6.28 + i * 1.1) if phase < 1 else 1.0
        bh = plot_h * frac * wobble
        hot = db >= 85
        color = AMBER if hot else TEAL
        d.rounded_rectangle([cx - 32, base - bh, cx + 32, base], radius=12, fill=color)
        d.rounded_rectangle([cx - 32, base - bh, cx + 32, base - bh + 26], radius=12,
                            fill=YELLOW if hot else MINT)
        label = f"{db}"
        tw = d.textlength(label, font=font(30, True))
        d.text((cx - tw / 2, base - bh - 42), label, font=font(30, True), fill=TEXT)
        for j, word in enumerate(name.split()):
            tw = d.textlength(word, font=font(15))
            d.text((cx - tw / 2, 510 + j * 19), word, font=font(15), fill=MUTED)
    d.line([80, base, 844, base], fill=TEAL2, width=3)

    # dose summary card
    rounded(d, [900, 132, 1232, 560], 26, fill=PANEL, outline=LINE, width=2)
    d.text((932, 158), "Dose summary", font=font(25, True), fill=TEXT)
    d.text((932, 210), f"{dose_shown:.1f}%", font=font(64, True), fill=TEAL)
    d.text((932, 288), "Total dose (estimate)", font=font(17), fill=MUTED)
    rounded(d, [932, 330, 1096, 372], 21, fill=(248, 113, 113, 44), outline=(248, 113, 113), width=2)
    d.text((956, 339), "Very high", font=font(19, True), fill=(252, 165, 165))
    rows = [("Loudest", "Concert · 100 dB"), ("Total time", "380 min"),
            ("Situations", "6")]
    y = 392
    for k, v in rows:
        d.text((932, y), k, font=font(16), fill=MUTED)
        d.text((932, y + 22), v, font=font(19, True), fill=TEXT)
        y += 52

    # topic pills row
    rounded(d, [48, 588, 1232, 764], 26, fill=PANEL, outline=LINE, width=2)
    d.text((80, 612), "Hearing, in plain language", font=font(25, True), fill=TEXT)
    x, y = 80, 656
    for topic in TOPICS:
        tw = d.textlength(topic, font=font(17, True)) + 40
        if x + tw > 1200:
            x, y = 80, y + 50
        rounded(d, [x, y, x + tw, y + 42], 21, fill=(45, 212, 191, 36), outline=TEAL2, width=2)
        d.text((x + 20, y + 10), topic, font=font(17, True), fill=MINT)
        x += tw + 14
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    steps = 14
    for i in range(steps):
        phase = i / steps
        dose = 368.9 * min(1.0, (i + 1) / 8)
        frames.append(draw_frame(phase=phase, dose_shown=dose).resize((960, 600)))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=140, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
