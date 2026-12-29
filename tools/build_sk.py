#!/usr/bin/env python3
"""Generate the Slovak mirrors under sk/ from the English pages.

The English pages are the single source of truth. This script copies
index.html, work/index.html and about/index.html to sk/, sk/work/ and
sk/about/, baking in the Slovak strings from the I18N dictionary in
assets/app.js (so the Slovak pages are Slovak even before/without JS),
fixing canonical/hreflang/og:locale, relative paths and the language
switcher counterpart links.

Run after editing any English page or the Slovak dictionary:
    python3 tools/build_sk.py
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://ahdazzam.github.io/ff"

# (english path, slovak path, url suffix, title key, description key)
PAGES = [
    ("index.html", "sk/index.html", "", "docTitle", "metaDesc"),
    ("work/index.html", "sk/work/index.html", "work/", "titleWork", "descWork"),
    ("about/index.html", "sk/about/index.html", "about/",
     "titleAbout", "descAbout"),
]


def load_i18n():
    js = (ROOT / "assets/app.js").read_text(encoding="utf-8")
    start = js.index("var I18N=") + len("var I18N=")
    end = js.index("\n  };\n", start) + len("\n  }")
    literal = js[start:end]
    # Quote bare keys outside string literals, then parse as JSON.
    out, i, in_str = [], 0, False
    while i < len(literal):
        ch = literal[i]
        if in_str:
            out.append(ch)
            if ch == "\\":
                out.append(literal[i + 1])
                i += 2
                continue
            if ch == '"':
                in_str = False
            i += 1
            continue
        if ch == '"':
            in_str = True
            out.append(ch)
            i += 1
            continue
        if ch == "'":  # single-quoted JS string -> JSON string
            j = i + 1
            buf = []
            while literal[j] != "'":
                if literal[j] == "\\":
                    buf.append(literal[j + 1])
                    j += 2
                else:
                    buf.append(literal[j])
                    j += 1
            out.append(json.dumps("".join(buf), ensure_ascii=False))
            i = j + 1
            continue
        m = re.match(r"([A-Za-z_$][A-Za-z0-9_$]*)\s*:", literal[i:])
        if m:
            out.append(json.dumps(m.group(1)) + ":")
            i += m.end()
            continue
        out.append(ch)
        i += 1
    return json.loads("".join(out))


def load_pairs():
    """English->Slovak string pairs from the bilingual data in app.js
    (PROJECTS, DRAWFIG, metric labels), for the static project ledger."""
    js = (ROOT / "assets/app.js").read_text(encoding="utf-8")
    pairs = {}

    def unq(s):
        return json.loads('"' + s + '"')

    # {en:"...", sk:"..."} and desc:{en:"...",\n sk:"..."}
    for en_s, sk_s in re.findall(
            r'\ben:"((?:\\.|[^"\\])*)"\s*,\s*sk:"((?:\\.|[^"\\])*)"', js):
        pairs[unq(en_s)] = unq(sk_s)
    # spec/tags arrays: en:[...], sk:[...] (strings paired in order;
    # spec rows are nested arrays, hence the \]\] terminator variant)
    for en_arr, sk_arr in re.findall(
            r'\ben:\[\[(.*?)\]\]\s*,\s*sk:\[\[(.*?)\]\]', js, flags=re.S):
        en_items = re.findall(r'"((?:\\.|[^"\\])*)"', en_arr)
        sk_items = re.findall(r'"((?:\\.|[^"\\])*)"', sk_arr)
        if len(en_items) == len(sk_items):
            for en_s, sk_s in zip(en_items, sk_items):
                pairs[unq(en_s)] = unq(sk_s)
    for en_arr, sk_arr in re.findall(
            r'\ben:\[([^\]]*)\]\s*,\s*sk:\[([^\]]*)\]', js):
        en_items = re.findall(r'"((?:\\.|[^"\\])*)"', en_arr)
        sk_items = re.findall(r'"((?:\\.|[^"\\])*)"', sk_arr)
        # spec rows are nested arrays; flatten both sides the same way
        if len(en_items) == len(sk_items):
            for en_s, sk_s in zip(en_items, sk_items):
                pairs[unq(en_s)] = unq(sk_s)
    # (lang==="sk"?"...":"...") ternaries in render()
    for sk_s, en_s in re.findall(
            r'lang==="sk"\?"((?:\\.|[^"\\])*)":"((?:\\.|[^"\\])*)"', js):
        pairs[unq(en_s)] = unq(sk_s)
    # Labels that only exist in the static ledger snapshot / I18N
    pairs.update({
        "Drawing (PDF) ↗": "Výkres (PDF) ↗",
        "Length": "Dĺžka",
        "405.5": "405,5",
    })
    return {k: v for k, v in pairs.items() if k and k != v}


def translate_body(text, sk):
    # data-i18n: plain-text content
    def sub_text(m):
        key = m.group(2)
        if key not in sk:
            return m.group(0)
        return m.group(1) + html.escape(sk[key], quote=False) + m.group(3)
    text = re.sub(r'(<(\w+)[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(</\2>)',
                  lambda m: (m.group(1) + html.escape(sk[m.group(3)],
                             quote=False) + m.group(5))
                  if m.group(3) in sk else m.group(0), text)

    # data-i18n-html: inner HTML (no nested element of the same tag)
    def sub_html(m):
        tag, key = m.group(2), m.group(3)
        if key not in sk:
            return m.group(0)
        return m.group(1) + sk[key] + f"</{tag}>"
    text = re.sub(r'(<(\w+)[^>]*\bdata-i18n-html="([^"]+)"[^>]*>).*?</\2>',
                  sub_html, text, flags=re.S)

    # data-i18n-aria / -alt / -ph: attribute values on the same tag
    for data_attr, target in [("data-i18n-aria", "aria-label"),
                              ("data-i18n-alt", "alt"),
                              ("data-i18n-ph", "placeholder")]:
        def sub_attr(m, target=target):
            tag, key = m.group(0), m.group(1)
            if key not in sk:
                return tag
            value = html.escape(sk[key], quote=True)
            if re.search(rf'\b{target}="[^"]*"', tag):
                return re.sub(rf'\b{target}="[^"]*"',
                              f'{target}="{value}"', tag, count=1)
            return tag[:-1] + f' {target}="{value}">'
        text = re.sub(r'<[^>]*\b' + data_attr + r'="([^"]+)"[^>]*>',
                      sub_attr, text)

    # Hero headline (built by JS from H1WORDS on the English page)
    text = text.replace(
        '<span class="w"><span style="--wd:.08s">Sense.</span></span> '
        '<span class="w"><span style="--wd:.16s">Model.</span></span> '
        '<em><span class="w"><span style="--wd:.30s">Decide.</span></span> '
        '<span class="w"><span style="--wd:.38s">Move.</span></span></em>',
        '<span class="w"><span style="--wd:.08s">Vnímať.</span></span> '
        '<span class="w"><span style="--wd:.16s">Modelovať.</span></span> '
        '<em><span class="w"><span style="--wd:.30s">Rozhodnúť.</span></span> '
        '<span class="w"><span style="--wd:.38s">Hýbať sa.</span></span></em>')

    # Static project ledger (Work page): swap English project strings
    # for their Slovak counterparts from app.js.
    for en_s, sk_s in sorted(load_pairs().items(),
                             key=lambda kv: -len(kv[0])):
        text = text.replace(en_s, sk_s)
        text = text.replace(html.escape(en_s, quote=False),
                            html.escape(sk_s, quote=False))
    if "projShowing" in sk:
        text = text.replace(">5 of 5<",
                            ">" + sk["projShowing"].format(a=5, b=5) + "<")
    return text


def build(en_rel, sk_rel, suffix, title_key, desc_key, i18n):
    en, sk = i18n["en"], i18n["sk"]
    text = (ROOT / en_rel).read_text(encoding="utf-8")
    depth = sk_rel.count("/")          # sk/index.html -> 1, sk/work -> 2
    up = "../" * depth                 # back to site root
    en_url = f"{BASE}/{suffix}"
    sk_url = f"{BASE}/sk/{suffix}"

    text = text.replace('<html lang="en">', '<html lang="sk">', 1)
    text = text.replace(f'<link rel="canonical" href="{en_url}">',
                        f'<link rel="canonical" href="{sk_url}">')
    text = text.replace(f'hreflang="sk" href="{BASE}/sk/{suffix}"',
                        f'hreflang="sk" href="{sk_url}"')
    text = text.replace('<meta property="og:locale" content="en_GB">',
                        '<meta property="og:locale" content="@@SK@@">')
    text = text.replace(
        '<meta property="og:locale:alternate" content="sk_SK">',
        '<meta property="og:locale:alternate" content="en_GB">')
    text = text.replace("@@SK@@", "sk_SK")
    text = text.replace(f'<meta property="og:url" content="{en_url}">',
                        f'<meta property="og:url" content="{sk_url}">')

    # Slovak title / description everywhere they appear in the head
    for en_val, sk_val in [(en[title_key], sk[title_key]),
                           (en[desc_key], sk[desc_key])]:
        text = text.replace(html.escape(en_val, quote=True),
                            html.escape(sk_val, quote=True))

    # Relative paths: shared assets live at the root; page links stay
    # inside sk/ (work/ and about/ relative links already resolve there).
    if suffix == "":
        text = text.replace('href="favicon.svg"', f'href="{up}favicon.svg"')
        text = text.replace('href="assets/', f'href="{up}assets/')
        text = text.replace('src="assets/', f'src="{up}assets/')
        text = text.replace('href="cv/Ahd-Azzam-CV.pdf"',
                            f'href="{up}cv/Ahd-Azzam-CV-SK.pdf"')
    else:
        text = text.replace('href="../favicon.svg"',
                            f'href="{up}favicon.svg"')
        text = text.replace('href="../assets/', f'href="{up}assets/')
        text = text.replace('src="../assets/', f'src="{up}assets/')
        text = text.replace('href="../cv/Ahd-Azzam-CV.pdf"',
                            f'href="{up}cv/Ahd-Azzam-CV-SK.pdf"')

    # Language switcher: EN links to the English counterpart, SK is here.
    text = re.sub(r'<a class="lang-btn[^"]*" href="[^"]*" hreflang="en"[^>]*>',
                  f'<a class="lang-btn" href="{up}{suffix}" hreflang="en" '
                  f'data-lang="en">', text)
    text = re.sub(r'<a class="lang-btn[^"]*" href="[^"]*" hreflang="sk"[^>]*>',
                  '<a class="lang-btn on" href="./" hreflang="sk" '
                  'data-lang="sk" aria-current="true">', text)

    text = translate_body(text, sk)

    out = ROOT / sk_rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    print(f"wrote {sk_rel} ({len(text)} chars)")


def main():
    i18n = load_i18n()
    for page in PAGES:
        build(*page, i18n)
    return 0


if __name__ == "__main__":
    sys.exit(main())
