"""Builds the data behind the Arabic name gift from names.tsv and the open-licence fonts in fonts/.

    python scripts/name-gift/build.py

Writes to app/lib/name-gift/:
  names.json     the reviewed list (text only)
  outlines.json  each name drawn in the six styles, at full precision (server only: this is what buyers receive)
  previews.json  the same drawings at screen precision, for the pages
  glyphs.json    Latin and single Arabic letters used on the name card and the tattoo sheet

Needs Python with uharfbuzz, fonttools and brotli. The site itself needs none of them.
"""
import io, json, re, sys
from pathlib import Path
import uharfbuzz as hb
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
OUT = ROOT / "app/lib/name-gift"
STYLES = [
    ("naskh", "Amiri-Regular.ttf", None),
    ("ruqaa", "ArefRuqaa-Bold.ttf", None),
    ("nastaliq", "Gulzar-Regular.ttf", None),
    ("kufi", "ReemKufi-wght.ttf", {"wght": 600}),
    ("poster", "Rakkas-Regular.ttf", None),
    ("classic", "Katibeh-Regular.ttf", None),
]
EM, PREVIEW_EM = 2000, 420


def load(path, variations=None):
    data = Path(path).read_bytes()
    if str(path).endswith(".woff2"):
        font, buf = TTFont(io.BytesIO(data)), io.BytesIO()
        font.flavor = None
        font.save(buf)
        data = buf.getvalue()
    face = hb.Face(data)
    font = hb.Font(face)
    if variations:
        font.set_variations(variations)
    return font, face.upem


def draw(font, upem, glyphs, em):
    """Path commands with y pointing down, plus the bounding box of the drawn points."""
    k = em / upem
    cmds, xs, ys = [], [], []

    def add(letter, *pts):
        out = []
        for x, y in pts:
            px, py = round(x * k), round(-y * k)
            xs.append(px); ys.append(py)
            out += [px, py]
        cmds.append((letter, out))

    pen = hb.DrawFuncs()
    state = {"x": 0, "y": 0}
    at = lambda x, y: (x + state["x"], y + state["y"])
    pen.set_move_to_func(lambda x, y, _: add("M", at(x, y)))
    pen.set_line_to_func(lambda x, y, _: add("L", at(x, y)))
    pen.set_quadratic_to_func(lambda a, b, x, y, _: add("Q", at(a, b), at(x, y)))
    pen.set_cubic_to_func(lambda a, b, c, d, x, y, _: add("C", at(a, b), at(c, d), at(x, y)))
    pen.set_close_path_func(lambda _: cmds.append(("Z", [])))
    for gid, x, y in glyphs:
        state["x"], state["y"] = x, y
        font.draw_glyph(gid, pen, None)
    if not xs:
        return "", None
    box = [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)]
    return "".join(c + re.sub(r" (?=-)", "", " ".join(map(str, p))) for c, p in cmds), box


def shape(font, text):
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {})
    x, out = 0, []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        if info.codepoint == 0:
            sys.exit(f"Missing glyph in {text!r}")
        out.append((info.codepoint, x + pos.x_offset, pos.y_offset))
        x += pos.x_advance
    return out, x


def slug(name):
    return re.sub(r"[^a-z]+", "-", name.lower()).strip("-")


rows = [line.split("\t") for line in (HERE / "names.tsv").read_text(encoding="utf-8").splitlines() if line.strip()]
names = []
for en, ar, say, g, origin, meaning, meaning_ar, classic, classic_say, aliases, note in rows:
    names.append({k: v for k, v in {
        "slug": slug(en), "en": en, "ar": ar, "say": say, "g": g, "origin": origin, "meaning": meaning,
        "meaningAr": meaning_ar, "classic": classic, "classicSay": classic_say,
        "aliases": [a for a in aliases.split(",") if a], "note": note.strip(),
    }.items() if v})
assert len({n["slug"] for n in names}) == len(names)
known = [s.lower() for n in names for s in [n["en"], *n.get("aliases", [])]]
assert len(set(known)) == len(known), "a spelling is listed twice"

outlines, previews = {n["slug"]: {} for n in names}, {n["slug"]: {} for n in names}
for key, file, variations in STYLES:
    font, upem = load(HERE / "fonts" / file, variations)
    for n in names:
        glyphs, _ = shape(font, n["ar"])
        for target, em in ((outlines, EM), (previews, PREVIEW_EM)):
            d, box = draw(font, upem, glyphs, em)
            target[n["slug"]][key] = {"d": d, "b": box}

glyphs = {"latin": {}, "bold": {}, "arabic": {}}
latin = "".join(chr(c) for c in range(32, 127)) + "\u2019\u201c\u201d\u2013\u00d7\u00e9"
for key, weight in (("latin", 400), ("bold", 800)):
    font, upem = load(ROOT / "public/fonts/alexandria-latin.woff2", {"wght": weight})
    for ch in latin:
        gid = font.get_nominal_glyph(ord(ch))
        if gid is None:
            if ch in "\u00d7\u00e9\u2013":
                continue
            sys.exit(f"Missing Latin glyph {ch!r}")
        d, _ = draw(font, upem, [(gid, 0, 0)], 1000)
        glyphs[key][ch] = [round(font.get_glyph_h_advance(gid) * 1000 / upem), d]
font, upem = load(HERE / "fonts/Amiri-Regular.ttf")
for ch in sorted({c for n in names for c in n["ar"]}):
    shaped, _ = shape(font, ch)
    d, box = draw(font, upem, shaped, 1000)
    glyphs["arabic"][ch] = {"d": d, "b": box}

OUT.mkdir(parents=True, exist_ok=True)
for file, data in (("names", names), ("outlines", outlines), ("previews", previews), ("glyphs", glyphs)):
    path = OUT / f"{file}.json"
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":") if file != "names" else (", ", ": "), indent=1 if file == "names" else None)
    path.write_text(text + "\n", encoding="utf-8", newline="\n")
    print(f"{path.name}: {path.stat().st_size // 1024} KB")
print(len(names), "names,", len(glyphs["arabic"]), "letters")
