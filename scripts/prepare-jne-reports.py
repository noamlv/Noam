"""Prepare self-contained Quarto reports for the existing noam.pe content policy.

After exporting new reports, run python3 scripts/prepare-jne-reports.py.
Use local resources and keep the same header navigation across Quarto versions.
"""
from base64 import b64decode
from hashlib import sha256
from pathlib import Path
import re
from urllib.parse import unquote_to_bytes

ROOT = Path(__file__).resolve().parents[1] / "public" / "jne-2026"
ASSETS = ROOT / "assets" / "quarto"
RESOURCE = re.compile(
    r'(?P<tag><script\b[^>]*?\bsrc=|<link\b[^>]*?\bhref=)'
    r'"data:(?P<media>application/javascript|text/css)(?P<b64>;base64)?,(?P<body>[^"]+)"'
)


def externalize(match):
    data = unquote_to_bytes(match["body"])
    if match["b64"]:
        data = b64decode(data, validate=True)
    ext = "css" if match["media"] == "text/css" else "js"
    name = f"quarto-{sha256(data).hexdigest()[:12]}.{ext}"
    if data.endswith(b"\n\n"):
        data = data.rstrip(b"\n") + b"\n"
    path = ASSETS / name
    if not path.exists():
        path.write_bytes(data)
    if path.read_bytes() != data:
        raise ValueError(f"Asset mismatch: {path}")
    return f'{match["tag"]}"../assets/quarto/{name}"'


STYLE = '<link rel="stylesheet" href="../assets/informes.css">'
SKIP = ('<a id="quarto-skip-link" class="visually-hidden-focusable" '
        'href="#quarto-document-content">Saltar al contenido principal</a>')
BACK = ('<nav class="volver-informes" aria-label="Volver al portal">'
        '<a href="../fuentes.html">← Informes del estudio</a></nav>')


def apply_header(body):
    prefix, header, article = body.partition('<header id="title-block-header"')
    if not header:
        raise ValueError("Quarto title block not found")
    if 'id="quarto-skip-link"' not in prefix:
        prefix = re.sub(r"(<body[^>]*>)", r"\1" + SKIP, prefix, count=1)
        prefix = prefix.replace('id="quarto-document-content">',
                                'id="quarto-document-content" tabindex="-1">')
    return prefix.rstrip() + "\n\n" + BACK + "\n" + header + article


def prepare(report):
    html = report.read_text(encoding="utf-8")
    head, end, body = html.partition("</head>")
    if not end:
        raise ValueError(f"Missing head: {report}")
    # The interviews report also provides its own offline navigation inside the article.
    body = re.sub(r'<nav [^>]*aria-label="Volver al portal"[^>]*>.*?</nav>',
                  "", body, flags=re.S)
    body = body.replace('href="https://noam.pe/jne-2026/fuentes.html"', 'href="../fuentes.html"')
    body = body.replace('href="https://noam.pe/jne-2026/informes/', 'href="')
    fixed, total = RESOURCE.subn(externalize, head)
    if STYLE not in fixed:
        fixed = fixed.rstrip() + "\n" + STYLE + "\n"
    result = fixed + end + apply_header(body)
    if result != html:
        report.write_text(result, encoding="utf-8")
    print(f"{report.name}: {total} resources extracted")


if __name__ == "__main__":
    ASSETS.mkdir(parents=True, exist_ok=True)
    for path in sorted((ROOT / "informes").glob("*.html")):
        prepare(path)
