"""Exhibits for the deck -> src/charts/*.svg

viewBox units equal rendered pixels on the 1920x1080 slide, so font sizes are real sizes.
All figures are illustrative schematics: no calibrated values.
Run from the deck folder:  python src/charts.py
"""
import json
import math
import random
from pathlib import Path

import numpy as np
from scipy.interpolate import PchipInterpolator

OUT = Path(__file__).parent / "charts"
OUT.mkdir(exist_ok=True)

ACCENT, PINK1, PINK2, PINK3, PINK4 = "#2F62AB", "#5C89C8", "#8FB2DF", "#BED5F1", "#F1F6FC"
INK, BODY, MUTED, FAINT, RULE, CHAR = "#182035", "#333333", "#6E6E6E", "#A6A6A6", "#D9D9D9", "#1F2A44"
PETAL, BLUSH, STONE, TAUPE_D, BROWN = "#DCE8F7", "#BED5F1", "#EFF4FA", "#8592A8", "#55617A"


def svg(w, h, body, cls=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'class="{cls}" font-family="Arial, Helvetica, sans-serif">{body}</svg>')


def pts(p):
    return " ".join(f"{x:.1f},{y:.1f}" for x, y in p)


def t(x, y, s, size=18, fill=MUTED, anchor="start", weight=400, extra=""):
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" '
            f'font-weight="{weight}" {extra}>{s}</text>')


def arrowhead(mid, color):
    return (f'<marker id="{mid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" '
            f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{color}"/></marker>')


# ---------------------------------------------------------------- slide 5 schematics
def mismatch():
    """Duration mismatch: after rates fall, long liabilities gain value faster than short assets."""
    W, H = 352, 230
    x0, x1, yb, yt = 8, 344, 206, 24
    k = 0.36 * (x1 - x0) + x0                       # moment rates fall
    xs = np.linspace(x0, x1, 80)
    base = yb - 70
    asset = [base - (0 if x < k else 26 * (1 - math.exp(-(x - k) / 60))) for x in xs]
    liab = [base - (0 if x < k else 118 * (1 - math.exp(-(x - k) / 90))) for x in xs]
    b = [f'<line x1="{x0}" y1="{yb}" x2="{x1}" y2="{yb}" stroke="{RULE}" stroke-width="1.5"/>']
    b.append(f'<polygon points="{pts(list(zip(xs, liab)) + list(zip(xs[::-1], asset[::-1])))}" fill="{PETAL}"/>')
    b.append(f'<line x1="{k:.1f}" y1="{yt}" x2="{k:.1f}" y2="{yb}" stroke="{FAINT}" stroke-width="1.5"/>')
    b.append(t(k - 8, yt + 12, "rates fall", 16, MUTED, "end"))
    b.append(f'<polyline points="{pts(zip(xs, asset))}" fill="none" stroke="{CHAR}" stroke-width="3" stroke-linecap="round"/>')
    b.append(f'<polyline points="{pts(zip(xs, liab))}" fill="none" stroke="{ACCENT}" stroke-width="3" stroke-linecap="round"/>')
    b.append(t(x1, liab[-1] + 38, "liability value", 17, ACCENT, "end", 700))
    b.append(t(x1, asset[-1] + 26, "asset value", 17, CHAR, "end", 700))
    b.append(t(x0, base - 12, "before", 15, MUTED))
    return svg(W, H, "".join(b))


def guarantee():
    """Guarantee = written option: cost ~0 when priced at high rates, convex once rates fall below it."""
    W, H = 352, 230
    x0, x1, yb, yt = 8, 344, 200, 24
    g = x0 + 0.45 * (x1 - x0)                        # guarantee rate position (rates fall to the right)
    xs = np.linspace(x0, x1, 80)
    cost = [yb - (0 if x < g else 0.0042 * (x - g) ** 2 + 0.25 * (x - g)) for x in xs]
    b = [f'<line x1="{x0}" y1="{yb}" x2="{x1}" y2="{yb}" stroke="{RULE}" stroke-width="1.5"/>']
    itm = [(x, c) for x, c in zip(xs, cost) if x >= g]
    b.append(f'<polygon points="{pts([(g, yb)] + itm + [(x1, yb)])}" fill="{PETAL}"/>')
    b.append(f'<line x1="{g:.1f}" y1="{yt + 20}" x2="{g:.1f}" y2="{yb}" stroke="{FAINT}" stroke-width="1.5"/>')
    b.append(t(g, yt + 12, "guarantee rate", 16, MUTED, "middle"))
    b.append(f'<polyline points="{pts(zip(xs, cost))}" fill="none" stroke="{ACCENT}" stroke-width="3" stroke-linecap="round"/>')
    px = x0 + 60
    b.append(f'<circle cx="{px}" cy="{yb}" r="7" fill="{CHAR}" stroke="#fff" stroke-width="2"/>')
    b.append(t(px, yb - 16, "priced here", 16, CHAR, "middle", 700))
    b.append(t(x1 - 64, yt + 34, "cost of", 17, ACCENT, "end", 700))
    b.append(t(x1 - 64, yt + 54, "guarantee", 17, ACCENT, "end", 700))
    b.append(t(x1, yb + 22, "rates fall →", 15, MUTED, "end"))
    b.append(t((g + x1) / 2 + 20, yb - 14, "in-the-money", 15, ACCENT, "middle"))
    return svg(W, H, "".join(b))


def spiral():
    """Liquidity spiral: surrenders -> forced sales -> losses -> more surrenders."""
    W, H = 352, 230
    cx, cy, r = 176, 112, 58
    nodes = [(-90, "Mass surrenders", "middle", 0, -18), (30, "Forced|asset sales", "start", 16, 0),
             (150, "Losses|crystallise", "end", -16, 0)]
    b = [f'<defs>{arrowhead("sp", ACCENT)}</defs>']
    for i, (a, *_rest) in enumerate(nodes):
        a0, a1 = math.radians(a + 16), math.radians(nodes[(i + 1) % 3][0] - 16 + (360 if i == 2 else 0))
        p0 = (cx + r * math.cos(a0), cy + r * math.sin(a0))
        p1 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
        b.append(f'<path d="M{p0[0]:.1f},{p0[1]:.1f} A{r},{r} 0 0 1 {p1[0]:.1f},{p1[1]:.1f}" fill="none" '
                 f'stroke="{ACCENT}" stroke-width="3" marker-end="url(#sp)"/>')
    for a, lab, anc, dx, dy in nodes:
        x, y = cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
        b.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8" fill="{CHAR}" stroke="#fff" stroke-width="2"/>')
        for j, part in enumerate(lab.split("|")):
            b.append(t(x + dx, y + dy + j * 20, part, 17, INK, anc, 700))
    b.append(t(cx, cy - 2, "self-", 16, MUTED, "middle"))
    b.append(t(cx, cy + 18, "reinforcing", 16, MUTED, "middle"))
    return svg(W, H, "".join(b))


# ---------------------------------------------------------------- slide 10: liability cash flows
def cf_bars():
    W, H = 470, 250
    x0, x1, yb, yt = 10, 460, 214, 16
    n = 30
    vals = [(i + 3) ** 1.6 * math.exp(-(i + 3) / 7.5) for i in range(n)]
    vmax = max(vals)
    bw = (x1 - x0) / n
    b = [f'<line x1="{x0}" y1="{yb}" x2="{x1}" y2="{yb}" stroke="{RULE}" stroke-width="1.5"/>']
    for i, v in enumerate(vals):
        h = (yb - yt) * v / vmax
        x = x0 + i * bw + 1
        b.append(f'<path d="M{x:.1f},{yb} V{yb - h + 3:.1f} Q{x:.1f},{yb - h:.1f} {x + 3:.1f},{yb - h:.1f} '
                 f'H{x + bw - 5:.1f} Q{x + bw - 2:.1f},{yb - h:.1f} {x + bw - 2:.1f},{yb - h + 3:.1f} V{yb} Z" fill="{CHAR}"/>')
    b.append(t(x0, yb + 28, "Year 1", 16, MUTED))
    b.append(t(x1, yb + 28, "Year 30", 16, MUTED, "end"))
    return svg(W, H + 20, "".join(b))


# ---------------------------------------------------------------- slide 13: deterministic run (static)
# The stochastic pane is drawn live by interactive.js on the same scale: 0-8% yield, 30 years.
def det_path():
    W, H = 800, 400
    x0, x1, y0, y1 = 64, 780, 20, 350
    X = lambda s: x0 + (x1 - x0) * s / 30
    Y = lambda v: y1 - (y1 - y0) * v / 8.0
    ts = np.linspace(0, 30, 61)
    med = lambda s: 3.0 + 1.3 * (1 - math.exp(-s / 12))
    b = []
    for v in (2, 4, 6):
        b.append(f'<line x1="{x0}" y1="{Y(v):.1f}" x2="{x1}" y2="{Y(v):.1f}" stroke="#E3EAF3" stroke-width="1"/>')
        b.append(t(x0 - 12, Y(v) + 6, f"{v}%", 17, MUTED, "end"))
    b.append(f'<line x1="{x0}" y1="{y1}" x2="{x1}" y2="{y1}" stroke="{RULE}" stroke-width="1.5"/>')
    b.append(f'<line x1="{x0}" y1="{Y(2):.1f}" x2="{x1}" y2="{Y(2):.1f}" stroke="{BROWN}" stroke-width="1.5" stroke-dasharray="8 6"/>')
    b.append(t(x1 - 4, Y(2) + 26, "2% guarantee floor", 17, BROWN, "end", 700))
    b.append(f'<polyline points="{pts([(X(s), Y(med(s))) for s in ts])}" fill="none" stroke="{ACCENT}" stroke-width="3"/>')
    b.append(t(X(30) - 4, Y(med(30)) - 14, "one best-estimate path", 17, ACCENT, "end", 700))
    b.append(t(x0, y1 + 32, "t0", 17, MUTED))
    b.append(t(x1, y1 + 32, "t + 30y", 17, MUTED, "end"))
    return svg(W, H, "".join(b))


# ---------------------------------------------------------------- slide 22: rate-cycle data for the live chart
def crediting_data():
    ts = np.linspace(0, 20, 401)
    market = PchipInterpolator([0, 3, 6, 9, 12, 15, 18, 20], [4.2, 3.2, 1.6, 1.3, 2.4, 4.2, 5.3, 5.5])(ts)
    earned, e = [], 4.4
    for i, m in enumerate(market):
        if i:
            e += (m - e) * (ts[i] - ts[i - 1]) / 4.5     # portfolio yield lags the market
        earned.append(e)
    r = lambda a: [round(float(v), 4) for v in a]
    return json.dumps({"ts": r(ts), "market": r(market), "earned": r(earned)}, separators=(",", ":"))



# ---------------------------------------------------------------- slide 16: martingale test
def martingale():
    W, H = 1060, 390
    x0, x1, y0, y1 = 86, 1030, 56, 330
    X = lambda s: x0 + (x1 - x0) * s / 30
    Y = lambda v: y1 - (y1 - y0) * (v - 0.90) / 0.20
    rnd = random.Random(7)
    ts = list(range(31))
    mean = [1.0]
    for _ in ts[1:]:
        mean.append(1.0 + 0.55 * (mean[-1] - 1.0) + rnd.gauss(0, 0.007))
    band = lambda s: 0.018 + 0.022 * math.sqrt(s / 30)
    b = []
    for v in (0.90, 1.10):
        b.append(f'<line x1="{x0}" y1="{Y(v):.1f}" x2="{x1}" y2="{Y(v):.1f}" stroke="#E3EAF3" stroke-width="1"/>')
        b.append(t(x0 - 14, Y(v) + 7, f"{v:.2f}", 20, MUTED, "end"))
    b.append(f'<polygon points="{pts([(X(s), Y(1 + band(s))) for s in ts] + [(X(s), Y(1 - band(s))) for s in ts[::-1]])}" fill="{PETAL}" opacity=".75"/>')
    b.append(f'<line x1="{x0}" y1="{Y(1):.1f}" x2="{x1}" y2="{Y(1):.1f}" stroke="{CHAR}" stroke-width="2"/>')
    b.append(t(x0 - 14, Y(1) + 7, "1.00", 20, CHAR, "end", 700))
    b.append(f'<polyline points="{pts([(X(s), Y(m)) for s, m in zip(ts, mean)])}" fill="none" stroke="{ACCENT}" stroke-width="4" stroke-linejoin="round"/>')
    b.append(f'<circle cx="{X(30):.1f}" cy="{Y(mean[-1]):.1f}" r="7" fill="{ACCENT}" stroke="#fff" stroke-width="2"/>')
    for s in (0, 10, 20, 30):
        b.append(t(X(s), y1 + 34, f"{s}y" if s else "t0", 20, MUTED, "middle"))
    b.append(t(x0, 26, "MEAN DISCOUNTED ASSET VALUE ÷ INITIAL VALUE", 17, BROWN, "start", 700))
    b.append(f'<line x1="{x1 - 390}" y1="20" x2="{x1 - 358}" y2="20" stroke="{ACCENT}" stroke-width="4"/>')
    b.append(t(x1 - 348, 27, "Simulated mean", 20, INK))
    b.append(f'<rect x="{x1 - 170}" y="10" width="30" height="20" rx="3" fill="{PETAL}"/>')
    b.append(t(x1 - 130, 27, "95% band", 20, INK))
    return svg(W, H, "".join(b))


# ---------------------------------------------------------------- slide 17: loss distribution & 99.5% tail
def loss():
    from scipy.stats import skewnorm
    W, H = 1000, 580
    dist = skewnorm(a=-2.5)
    xa, xb = dist.ppf(1e-4), dist.ppf(1 - 1e-4)
    q, base = dist.ppf(0.005), dist.median()
    x0, x1, yb, ytop = 30, 970, 380, 90
    xs = np.linspace(xa, xb, 400)
    pk = max(dist.pdf(v) for v in xs)
    X = lambda v: x0 + (x1 - x0) * (v - xa) / (xb - xa)
    Y = lambda d: yb - (yb - ytop) * d / pk
    curve = [(X(v), Y(dist.pdf(v))) for v in xs]
    tail = [(X(v), Y(dist.pdf(v))) for v in xs if v <= q]
    b = [f'<defs>{arrowhead("lh", CHAR)}</defs>']
    b.append(f'<polygon points="{pts([(x0, yb)] + curve + [(x1, yb)])}" fill="{STONE}"/>')
    b.append(f'<polygon points="{pts([(x0, yb)] + tail + [(X(q), yb)])}" fill="{ACCENT}"/>')
    b.append(f'<polyline points="{pts(curve)}" fill="none" stroke="{CHAR}" stroke-width="3"/>')
    b.append(f'<polyline points="{pts(tail)}" fill="none" stroke="{ACCENT}" stroke-width="7" stroke-linecap="round"/>')
    b.append(f'<line x1="{x0}" y1="{yb}" x2="{x1}" y2="{yb}" stroke="{CHAR}" stroke-width="2"/>')
    b.append(f'<line x1="{X(q):.1f}" y1="{yb}" x2="{X(q):.1f}" y2="{Y(pk * 0.62):.1f}" stroke="{ACCENT}" stroke-width="3" stroke-dasharray="8 6"/>')
    b.append(t(X(q), Y(pk * 0.62) - 16, "1-in-200 (99.5%)", 25, ACCENT, "middle", 700))
    b.append(f'<line x1="{X(base):.1f}" y1="{yb}" x2="{X(base):.1f}" y2="{Y(pk) - 4:.1f}" stroke="{CHAR}" stroke-width="2" stroke-dasharray="3 6"/>')
    b.append(t(X(base), Y(pk) - 18, "Base outcome", 25, CHAR, "middle", 700))
    xt = X(q - 0.4)
    b.append(f'<line x1="{xt:.1f}" y1="{yb - 8}" x2="{X(q) - 150:.1f}" y2="{yb - 96}" stroke="{ACCENT}" stroke-width="2"/>')
    b.append(t(X(q) - 150, yb - 130, "Worst 0.5%", 23, ACCENT, "middle", 700))
    b.append(t(X(q) - 150, yb - 104, "of outcomes", 23, ACCENT, "middle"))
    ya = yb + 48
    b.append(f'<line x1="{X(q) + 4:.1f}" y1="{ya}" x2="{X(base) - 4:.1f}" y2="{ya}" stroke="{CHAR}" stroke-width="2.5" marker-start="url(#lh)" marker-end="url(#lh)"/>')
    b.append(t((X(q) + X(base)) / 2, ya + 38, "1-in-200 loss  →  drives the capital requirement", 24, INK, "middle", 700))
    b.append(t(x0, H - 30, "← Worse", 21, MUTED))
    b.append(t(x1, H - 30, "Better →", 21, MUTED, "end"))
    b.append(t((x0 + x1) / 2, H - 30, "Change in own funds", 22, CHAR, "middle", 700))
    return svg(W, H, "".join(b))

for name, fn in (("mismatch", mismatch), ("guarantee", guarantee), ("spiral", spiral),
                 ("cf", cf_bars), ("det", det_path),
                 ("martingale", martingale), ("loss", loss)):
    (OUT / f"{name}.svg").write_text(fn())
    print("wrote", name)
(OUT / "crediting.json").write_text(crediting_data())
print("wrote crediting.json")
