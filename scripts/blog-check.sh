#!/usr/bin/env bash
# Contrôles du blog par curl-like (bash + python3, aucune dépendance).
#
# Usage : scripts/blog-check.sh [BASE_URL] [drafts|prod]      défaut : https://metavosgiens.com prod
#
#   drafts : serveur local construit avec BLOG_SHOW_DRAFTS=1. Les quatre articles d'essai
#            (content/blog/exemple-*) doivent être visibles et corrects.
#   prod   : serveur construit SANS BLOG_SHOW_DRAFTS, ou production réelle. Les articles d'essai
#            doivent rester invisibles, et /blog, le plan du site et le pied de page doivent
#            être cohérents entre eux (blog absent partout, ou présent partout).
#
# Sortie : une ligne PASS|FAIL par contrôle ; code de sortie 1 si au moins un FAIL.
# Serveur local de vérification : voir l'en-tête de scripts/seo-check.sh.

exec python3 - "$@" <<'PY'
import html
import json
import re
import sys
import urllib.error
import urllib.request

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://metavosgiens.com").rstrip("/")
MODE = sys.argv[2] if len(sys.argv) > 2 else "prod"
PROD = "https://metavosgiens.com"

# slug -> (titre attendu, chemin de la page de service, a une couverture)
FIXTURES = {
    "exemple-a-quoi-ca-sert": ("À quoi sert un site internet pour une petite entreprise ?", "/creation-site-internet", True),
    "exemple-ou-l-utiliser": ("L'intelligence artificielle : où l'utiliser dans une petite entreprise ?", "/intelligence-artificielle", True),
    "exemple-par-ou-commencer": ("Automatiser une tâche répétitive : par où commencer ?", "/automatisation", True),
    "exemple-sans-image": ("Un outil sur mesure, quand le choisir ?", "/outils-metier", False),
}
BANNED = re.compile(r"\b(numérique|digital|SaaS|API|workflow|framework|payant)\b", re.I)

failed = 0


def get(path):
    request = urllib.request.Request(BASE + path, headers={"User-Agent": "blog-check"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return response.status, response.read().decode("utf-8", "replace"), response.headers
    except urllib.error.HTTPError as error:
        return error.code, error.read().decode("utf-8", "replace"), error.headers


def main_html(body):
    match = re.search(r"<main\b[^>]*>(.*?)</main>", body, re.S)
    return match.group(1) if match else ""


def text_of(fragment):
    fragment = re.sub(r"<script\b.*?</script>", " ", fragment, flags=re.S)
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]*>", " ", fragment))).strip()


def meta(body, name):
    for tag in re.findall(r"<meta\b[^>]*>", body):
        if re.search(r'(?:property|name)="%s"' % re.escape(name), tag):
            found = re.search(r'content="([^"]*)"', tag)
            if found:
                return html.unescape(found.group(1))
    return None


def json_ld(body):
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', body, re.S)
    return [json.loads(block) for block in blocks]


def check(identifier, description, run):
    global failed
    try:
        ok = bool(run())
    except Exception as error:  # un contrôle qui plante est un échec
        print("   (%s : %s)" % (identifier, error))
        ok = False
    if not ok:
        failed += 1
    print("%s %s %s" % ("PASS" if ok else "FAIL", identifier, description))


def each_fixture(test):
    return all(test(slug, *values) for slug, values in FIXTURES.items())


sitemap = get("/sitemap.xml")[1]
home = get("/")[1]

if MODE == "drafts":
    status, blog_page, _ = get("/blog")
    check("B01", "/blog répond 200 et liste les quatre articles d'essai",
          lambda: status == 200 and all('href="/blog/%s"' % slug in blog_page for slug in FIXTURES))
    check("B02", "chaque article répond 200 ; une adresse inconnue répond 404",
          lambda: each_fixture(lambda slug, *_: get("/blog/" + slug)[0] == 200)
          and get("/blog/article-qui-n-existe-pas")[0] == 404)
    check("B03", "un seul <h1> par article, égal au titre",
          lambda: each_fixture(lambda slug, title, *_: [text_of(h) for h in re.findall(r"<h1\b[^>]*>(.*?)</h1>", get("/blog/" + slug)[1], re.S)] == [title]))
    check("B04", "canonical absolue de production",
          lambda: each_fixture(lambda slug, *_: re.search(r'<link rel="canonical" href="%s/blog/%s"' % (re.escape(PROD), slug), get("/blog/" + slug)[1]) is not None))
    check("B05", "JSON-LD BlogPosting : auteur et éditeur du layout, titre, image seulement avec couverture",
          lambda: each_fixture(lambda slug, title, _path, cover: (lambda posts: len(posts) == 1
              and posts[0]["headline"] == title
              and posts[0]["author"] == {"@id": PROD + "/#person"}
              and posts[0]["publisher"] == {"@id": PROD + "/#organization"}
              and ("image" in posts[0]) == cover)(
              [d for d in json_ld(get("/blog/" + slug)[1]) if d.get("@type") == "BlogPosting"])))
    check("B06", "og:image = couverture de l'article, image par défaut sans couverture",
          lambda: each_fixture(lambda slug, _t, _p, cover: (lambda image: image == "%s/blog/%s/couverture.png" % (PROD, slug) if cover else "opengraph-image" in (image or ""))(
              meta(get("/blog/" + slug)[1], "og:image"))))
    check("B12", "og:type = article, avec la date de publication ; /blog reste de type website",
          lambda: each_fixture(lambda slug, *_: meta(get("/blog/" + slug)[1], "og:type") == "article"
                               and meta(get("/blog/" + slug)[1], "article:published_time") is not None)
          and meta(blog_page, "og:type") == "website")
    check("B07", "bloc de fin : « Où je peux intervenir », lien vers la page de service, bouton de contact",
          lambda: each_fixture(lambda slug, _t, path, _c: (lambda main: "Où je peux intervenir" in main
              and 'href="%s"' % path in main and "Parler de mon besoin" in main)(main_html(get("/blog/" + slug)[1]))))
    check("B08", "aucun <script> dans le contenu de la page de l'article",
          lambda: each_fixture(lambda slug, *_: "<script" not in main_html(get("/blog/" + slug)[1])))
    check("B09", "aucun terme proscrit dans le texte visible",
          lambda: each_fixture(lambda slug, *_: not BANNED.search(text_of(main_html(get("/blog/" + slug)[1])))) and not BANNED.search(text_of(main_html(blog_page))))
    check("B10", "plan du site : /blog et les quatre articles ; pied de page de l'accueil : lien Blog",
          lambda: "<loc>%s/blog</loc>" % PROD in sitemap
          and all("<loc>%s/blog/%s</loc>" % (PROD, slug) in sitemap for slug in FIXTURES)
          and 'href="/blog"' in home)

    def image_served():
        body = get("/blog/exemple-a-quoi-ca-sert")[1]
        source = re.search(r'<img\b[^>]*\bsrc="([^"]+)"', main_html(body))
        status_code, _data, headers = get(html.unescape(source.group(1)))
        return status_code == 200 and headers.get("content-type", "").startswith("image/")

    check("B11", "l'image de couverture est réellement servie (optimiseur d'images de Next)", image_served)

elif MODE == "prod":
    check("P01", "les articles d'essai répondent 404",
          lambda: each_fixture(lambda slug, *_: get("/blog/" + slug)[0] == 404))
    check("P02", "les articles d'essai ne sont ni dans le plan du site ni sur /blog",
          lambda: "exemple-" not in sitemap and "exemple-" not in get("/blog")[1])

    def coherent():
        status = get("/blog")[0]
        in_sitemap = "<loc>%s/blog</loc>" % PROD in sitemap
        in_footer = 'href="/blog"' in home
        if status == 404:
            return not in_sitemap and not in_footer
        return status == 200 and in_sitemap and in_footer

    check("P03", "/blog, plan du site et pied de page cohérents (404 partout, ou présent partout)", coherent)

else:
    print("Mode inconnu : %s (attendu : drafts ou prod)" % MODE)
    sys.exit(2)

sys.exit(1 if failed else 0)
PY
