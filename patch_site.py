#!/usr/bin/env python3
import re, pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT  = pathlib.Path.home() / "med-ali-tech"
INDEX = ROOT / "index.html"
OG    = ROOT / "assets/img/og-cover.png"

def make_og():
    OG.parent.mkdir(parents=True, exist_ok=True)
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), "#0b1220")
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 8], fill="#ff5a1f")
    try:
        f_big   = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 76)
        f_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 34)
    except OSError:
        f_big = f_small = ImageFont.load_default()
    d.text((80, 200), "Med Ali Tech", font=f_big, fill="#ffffff")
    d.text((80, 310), "Web Development  ·  Python Automation  ·  Linux", font=f_small, fill="#9fb3c8")
    d.text((80, 380), "med-ali-tech.cv", font=f_small, fill="#ff5a1f")
    img.save(OG, "PNG", optimize=True)
    print(f"[ok] wrote {OG} ({OG.stat().st_size} bytes)")

def patch_index():
    html = INDEX.read_text(encoding="utf-8")
    orig, log = html, []

    m = re.search(r'(<meta\s+property=["\']og:image["\']\s+content=["\'])([^"\']+)(["\'])', html)
    if m and m.group(2).endswith(".svg"):
        html = html[:m.start(2)] + m.group(2)[:-4] + ".png" + html[m.end(2):]
        log.append("og:image svg->png")

    def add(tag, key):
        nonlocal html
        if key not in html:
            html = html.replace("</head>", tag + "\n</head>", 1)
            log.append(f"added {key}")

    add('<meta property="og:image:width" content="1200">',  'og:image:width')
    add('<meta property="og:image:height" content="630">', 'og:image:height')
    add('<meta property="og:image:alt" content="Med Ali Tech — Web Development, Python Automation, Linux">', 'og:image:alt')
    add('<meta name="twitter:card" content="summary_large_image">', 'twitter:card')
    add('<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">', 'theme-color')
    if (ROOT / "assets/img/apple-touch-icon.png").exists():
        add('<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">', 'apple-touch-icon')

    if "application/ld+json" not in html:
        ld = '''<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type":"Person","@id":"https://med-ali-tech.cv/#person","name":"Med Ali Dridi","url":"https://med-ali-tech.cv/","jobTitle":"Web Developer & Python Automation Engineer","knowsAbout":["Web Development","Python Automation","Linux Administration"],"address":{"@type":"PostalAddress","addressCountry":"TN"},"sameAs":["https://github.com/ddridi535-web"]},
    {"@type":"ProfessionalService","name":"Med Ali Tech","url":"https://med-ali-tech.cv/","areaServed":"Worldwide","availableLanguage":["ar","fr","en"],"priceRange":"$$","founder":{"@id":"https://med-ali-tech.cv/#person"}},
    {"@type":"WebSite","url":"https://med-ali-tech.cv/","name":"Med Ali Tech","inLanguage":"ar","publisher":{"@id":"https://med-ali-tech.cv/#person"}}
  ]
}
</script>'''
        html = html.replace("</head>", ld + "\n</head>", 1)
        log.append("added JSON-LD")

    if "hero-cta" not in html and "</header>" in html:
        cta = '''  <div class="hero-cta">
    <a class="btn btn-primary" href="/contact.html">اطلب عرضاً مجانياً</a>
    <a class="btn btn-ghost" href="/projects/">شاهد أعمالي</a>
  </div>
'''
        style = '''<style>
.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
.btn{display:inline-block;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600}
.btn-primary{background:#ff5a1f;color:#fff}
.btn-ghost{border:1px solid currentColor;color:inherit}
</style>
'''
        html = html.replace("</head>", style + "\n</head>", 1)
        html = html.replace("</header>", cta + "</header>", 1)
        log.append("added hero CTA")

    if html != orig:
        INDEX.write_text(html, encoding="utf-8")
    print("[ok] patch:", ", ".join(log) if log else "no changes")

if __name__ == "__main__":
    make_og()
    patch_index()
