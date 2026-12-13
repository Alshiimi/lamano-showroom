#!/usr/bin/env python3
"""Génère les pages du showroom La Mano à partir de data/pieces.json.

Usage : python3 build.py
Produit : assets/data.js, index.html (collection), 01/index.html ... 08/index.html, 404.html, sitemap.xml
"""
import html
import json
import os

ROOT = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(ROOT, "data", "pieces.json"), encoding="utf-8"))
SITE = D["site"].rstrip("/")
V = "20261213a"  # change à chaque publication pour forcer le rechargement du cache

FONTS = ""  # polices hébergées dans /fonts (voir assets/app.css), aucune dépendance externe


def head(title, desc, url, img, root):
    e = html.escape
    return f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f3eee6">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{e(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="La Mano">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(url)}">
<meta property="og:image" content="{e(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{root}img/favicon.png">
{FONTS}
<link rel="stylesheet" href="{root}assets/app.css?v={V}">
</head>"""


def header(root):
    return f"""<header class="wrap top">
  <a href="{root}" aria-label="La Mano"><img src="{root}img/logo.png" alt="La Mano" width="101" height="36"></a>
  <div class="lang" role="group" aria-label="Langue / Language">
    <button id="bFr" type="button" aria-pressed="true">FR</button>
    <button id="bEn" type="button" aria-pressed="false">EN</button>
  </div>
</header>"""


CONTACT = """<section class="contact" id="contact">
  <div class="wrap">
    <h2 id="cT"></h2>
    <p id="cP"></p>
    <div class="cta">
      <a class="btn main" id="cWa" href="#" target="_blank" rel="noopener"></a>
      <a class="btn alt" id="cTel" href="#"></a>
    </div>
    <p class="tel" id="cNum"></p>
    <div class="visite" id="visite" hidden>
      <h3 id="vT"></h3>
      <p id="vAdr"></p>
      <a class="btn alt" id="vMap" href="#" target="_blank" rel="noopener"></a>
    </div>
  </div>
</section>
<footer><div class="wrap"><span>© La Mano · Menuiserie fine et ébénisterie design</span><a href="https://lamano.africa">lamano.africa</a></div></footer>"""


def foot(root):
    return f"""<script src="{root}assets/data.js?v={V}"></script>
<script src="{root}assets/app.js?v={V}"></script>
<script src="{root}assets/stats.js?v={V}"></script>
</body>
</html>
"""


def adresse_html(lieu_id):
    l = D["lieux"][lieu_id]
    if not l.get("adresse"):
        return ""
    txt = html.escape(l["adresse"] + " · " + l.get("commune", "") + ", " + l.get("ville", ""))
    pin = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>')
    if l.get("maps"):
        return (f'<a class="adr" id="adr" href="{html.escape(l["maps"])}" target="_blank" rel="noopener">'
                f'{pin}<span id="adrTxt">{txt}</span></a>')
    # Pas encore de point exact sur Maps (13/12/2026) : adresse en texte ; la localisation se demande par WhatsApp (bloc contact)
    return f'<p class="adr" id="adr">{pin}<span id="adrTxt">{txt}</span></p>'


def piece_page(p):
    root = "../"
    fr = p["fr"]
    lieu = D["lieux"][p["lieu"]]["nom"]
    title = f"{fr['nom']} · La Mano"
    desc = fr["histoire"]
    url = f"{SITE}/{p['id']}/"
    img = f"{SITE}/img/{p['id']}_og.jpg"
    tall = " tall" if p["id"] in ("03",) else ""
    e = html.escape
    body = f"""
<body data-piece="{p['id']}" data-root="{root}">
{header(root)}
<main>
  <div class="wrap head">
    <p class="kick" id="kick">Exposé chez {e(lieu)}</p>
    {adresse_html(p["lieu"])}
    <p class="num" id="num" style="margin-top:12px">N°{p['id']}</p>
    <h1 id="nom">{e(fr['nom'])}</h1>
    <p class="prix" id="prix" hidden></p>
    <p class="lien-salon" id="salon" hidden></p>
  </div>
  <div class="wrap gal">
    <div class="slides" id="slides">
      <div class="slide sk draw{tall}"><img id="sImg" src="{root}croquis/{p['id']}.jpg" alt="{e(fr['nom'])}" fetchpriority="high"></div>
      <div class="slide{tall}"><img id="pImg" src="{root}img/{p['id']}.jpg" alt="" loading="lazy"></div>
    </div>
    <div class="tabs"><button type="button" id="tCroquis" aria-pressed="true">Croquis</button><button type="button" id="tPhoto" aria-pressed="false">Photo</button></div>
  </div>
  <div class="wrap">
    <div class="story reveal"><p id="histoire">{e(fr['histoire'])}</p><div class="sig" id="sig">L’équipe La Mano</div></div>
    <div class="cta">
      <a class="btn main" id="bPrix" href="#" target="_blank" rel="noopener"></a>
      <a class="btn alt" id="bMesure" href="#" target="_blank" rel="noopener"></a>
    </div>
  </div>

  <section class="blk wrap" id="vidSec" hidden>
    <p class="kick" id="vidKick"></p>
    <h2 id="vidTitre"></h2>
    <div class="player" id="player"></div>
  </section>

  <section class="blk wrap">
    <h2 id="specsT">Caractéristiques</h2>
    <ul class="specs" id="specs"></ul>
    <p class="note" id="unique"></p>
  </section>

  <section class="blk wrap">
    <div class="duo">
      <div class="box" id="boisBox"><h3 id="boisT"></h3><p id="boisP"></p></div>
      <div class="box"><h3 id="atelierT"></h3><p id="atelierP"></p></div>
    </div>
    <div class="cta"><button class="btn light" id="share" type="button"></button></div>
  </section>

  <section class="blk wrap">
    <h2 id="autresT"></h2>
    <div class="others" id="others"></div>
  </section>
</main>
{CONTACT}
"""
    return head(title, desc, url, img, root) + body + foot(root)


def collection_page():
    root = "./"
    lieu = D["lieux"]["dines"]["nom"]
    title = f"La Mano · {lieu}"
    desc = "Huit pièces La Mano exposées chez " + lieu + ", faites à la main dans nos ateliers au Congo."
    body = f"""
<body data-root="{root}">
{header(root)}
<main>
  <div class="wrap intro">
    <p class="kick" id="kick">Exposé chez</p>
    <h1 id="nom">{html.escape(lieu)}</h1>
    {adresse_html("dines")}
    <p id="intro"></p>
  </div>
  <div class="wrap"><div class="grid" id="grid"></div></div>
</main>
{CONTACT}
"""
    return head(title, desc, SITE + "/", f"{SITE}/img/01_og.jpg", root) + body + foot(root)


def page_404():
    return f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>La Mano</title><link rel="stylesheet" href="/assets/app.css?v={V}"></head>
<body><main class="wrap" style="padding-block:60px;text-align:center">
<img src="/img/logo.png" alt="La Mano" width="120" style="margin:0 auto 24px">
<p>Cette page n’existe pas. <span class="muted">This page does not exist.</span></p>
<p style="margin-top:20px"><a class="btn main" href="/" style="max-width:320px;margin:0 auto">Voir les pièces · See the pieces</a></p>
</main></body></html>
"""


def write(rel, txt):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(txt)


public = {k: v for k, v in D.items() if not k.startswith("_")}
write("assets/data.js", "window.LM = " + json.dumps(public, ensure_ascii=False, indent=1) + ";\n")
write("index.html", collection_page())
for p in D["pieces"]:
    write(f"{p['id']}/index.html", piece_page(p))
write("404.html", page_404())
urls = [SITE + "/"] + [f"{SITE}/{p['id']}/" for p in D["pieces"]]
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n")
print("OK :", len(D["pieces"]), "pièces générées")
