"""Assemble src/slides.html into one self-contained HTML deck.

Usage:  python3 src/build.py          (writes ALS_Deck.html next to README.md; standard library only)
Content slides declare data-topic (the slide's title), data-stage (1-4 pipeline position)
and data-pg (page number); the header strip and footer are added here.
"""
import re
from pathlib import Path

SRC = Path(__file__).parent
ROOT = SRC.parent
slides_file, out_name = SRC / "slides.html", "ALS_Deck.html"

logo = (ROOT / "assets" / "sy-logo.svg").read_text().strip()
charts = {p.stem: p.read_text() for p in (SRC / "charts").glob("*.svg")}
ICONS = {
    "gear": '<svg viewBox="0 0 24 24" fill="none" stroke="#2F62AB" stroke-width="1.8" stroke-linecap="round">'
            '<circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1'
            'M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
    "arr2": '<svg viewBox="0 0 100 40" width="100" height="40"><path d="M16 20 H84" stroke="#1F2A44" stroke-width="4"/>'
            '<path d="M24 8 L8 20 L24 32 M76 8 L92 20 L76 32" fill="none" stroke="#1F2A44" stroke-width="4" '
            'stroke-linecap="round" stroke-linejoin="round"/></svg>',
    "chev": '<svg viewBox="0 0 34 60" width="30" height="54"><path d="M5 5 L28 30 L5 55" fill="none" stroke="#2F62AB" '
            'stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}
STAGES = ["Introduction", "Inputs", "Scenarios &amp; valuation", "Approaches"]
STAGES_LONG = ["01 Introduction to ALM Modelling", "02 Core Modelling Inputs", "03 Scenario &amp; Asset Valuation",
               "04 Modelling Approaches &amp; Frameworks"]
# Cover/divider artwork: soft pastel shapes on white.
GEO = """<svg class="geo" viewBox="0 0 1920 1080" preserveAspectRatio="none">
<path d="M1420 -80 C1180 60 1190 300 1390 390 C1580 470 1530 640 1700 700 C1860 750 2010 640 2010 480 L2010 -80Z" fill="#BDF1E9"/>
<path d="M1500 -80 C1290 20 1300 250 1470 330 C1640 410 1610 560 1760 610 C1900 655 2010 560 2010 420 L2010 -80Z" fill="#BED5F1"/>
<path d="M1330 1160 C1230 960 1330 760 1500 740 C1660 722 1690 860 1820 850 C1930 842 1960 760 2040 780 L2040 1160Z" fill="#F0BBC9"/>
<ellipse cx="1300" cy="590" rx="100" ry="90" fill="#AFF3B5" transform="rotate(-18 1300 590)"/>
</svg>"""

src = slides_file.read_text()
src = re.sub(r"\{\{chart:(\w+)\}\}", lambda m: charts[m.group(1)], src)
src = re.sub(r"\{\{json:(\w+)\}\}", lambda m: '<script type="application/json" class="data">'
             + (SRC / "charts" / f"{m.group(1)}.json").read_text() + "</script>", src)
src = re.sub(r"\{\{(\w+)\}\}", lambda m: ICONS[m.group(1)], src)

def title_attr(attrs, inner):
    """data-title for the presenter view: the slide's topic, else its h1/h2 text."""
    t = (re.search(r'data-topic="([^"]*)"', attrs) or [None, ""])[1]
    if not t:
        m = re.search(r"<h[12][^>]*>(.*?)</h[12]>", inner, re.S)
        t = re.sub(r"<[^>]+>", " ", m.group(1)).strip() if m else ""
        t = re.sub(r"\s+", " ", t)
    return f' data-title="{t}"'


out = []
for attrs, inner in re.findall(r"<section([^>]*)>(.*?)</section>", src, re.S):
    get = lambda k: (re.search(fr'data-{k}="([^"]*)"', attrs) or [None, ""])[1]
    stage = int(get("stage") or 0)
    state = lambda i: "on" if i + 1 == stage else ("done" if i + 1 < stage else "")
    pipe = "".join(f'<span class="{state(i)}">{s}</span>' for i, s in enumerate(STAGES))
    if 'class="slide cover' in attrs or 'class="slide divider' in attrs:
        track = ("" if "cover" in attrs else
                 '<div class="track">' + "".join(f'<span class="{state(i)}">{s}</span>' for i, s in enumerate(STAGES_LONG)) + "</div>")
        out.append(f'<section{attrs}{title_attr(attrs, inner)}>{GEO}{inner}{track}<div class="lockup">{logo}</div></section>')
        continue
    hdr = (f'<div class="hdr"><div class="topic">{get("topic")}</div><div class="pipe">{pipe}</div>'
           f'<div class="emblem">{logo}</div></div>')
    foot = f'<div class="foot"><div class="pg">{get("pg")}</div></div>'
    out.append(f"<section{attrs}{title_attr(attrs, inner)}>{hdr}{inner}{foot}</section>")

app = (SRC / "app.js").read_text() + "\n" + (SRC / "interactive.js").read_text()
html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Asset Liability Strategy Modelling Overview</title>
<style>{(SRC / "style.css").read_text()}</style></head>
<body><div id="stage"><div id="deck">
{chr(10).join(out)}
</div></div><div id="hud"></div>
<script src="ALS_Cues.js"></script>
<script>{app}</script></body></html>"""
(ROOT / out_name).write_text(html)
print(f"built {out_name}: {len(out)} slides")
