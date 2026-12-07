"""Validate the only tree eligible for a later, independently authorized deployment."""

import argparse
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
from urllib.parse import unquote, urlsplit
from zlib import crc32


PORTAL_FILES = frozenset({
    "index.html", "styles.css", "app.js", "script.js", "style.css", "favicon.svg",
    "assets/favicon.svg", "assets/credential-mark.svg", "robots.txt", ".nojekyll",
    "assets/styles.css", "assets/preferences.js", "assets/app.js", "assets/mark.png",
    "assets/social-card.png",
})
SHARE_PAGE = "https://daniloatila.github.io/credentials/"
SHARE_IMAGE = "assets/social-card.png"
SHARE_IMAGE_SIZE = (1200, 630)
PRESENTATION_REQUIRED = frozenset({"title", "issuer", "type", "category"})
PRESENTATION_OPTIONAL = frozenset({
    "issued", "completed", "activated", "duration", "classHours", "validationUrl", "documentUrl",
    "featuredTopic", "priority",
})
DATE_FIELDS = ("completed", "issued", "activated")
ISO_DATE = re.compile(r"\d{4}(?:-\d{2}(?:-\d{2})?)?\Z")
PROFILE_FIELDS = frozenset({"name", "linkedin", "github", "headline", "summary"})
PRIVATE_PATTERNS = [
    re.compile(r"(?i)(?:[a-z0-9_.+-]+@[a-z0-9.-]+\.[a-z]{2,}|(?<![a-z0-9])[a-z]:[\\/]|(?:/home/|/Users/)|\\\\[^\\]+\\)"),
    re.compile(r"(?<!\d)(?:\d{3}\.\d{3}\.\d{3}-\d{2}|\d{11})(?!\d)"),
    re.compile(r"\bRG\s*[:#]?\s*(?=\d)[\d.-]{7,13}\b", re.I),
    re.compile(r"\b(?:deloittedevelopment\.udemy\.com|udemy-certificate\.s3\.amazonaws\.com|app\.anbimaedu\.com\.br)\b", re.I),
]
OPAQUE_ID = re.compile(r"^credential-[a-f0-9]{18}$")
FEATURE_TOPICS = {"finance", "academic", "programming", "business-intelligence", "data", "process", "automation"}
UDEMY_VALIDATION_PATH = re.compile(r"^/certificate/UC-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/?$", re.I)
PUBLIC_VALIDATION_PATHS = {
    "credly.com": re.compile(r"^/badges/[0-9a-f-]{36}(?:/public_url)?/?$", re.I),
    "www.credly.com": re.compile(r"^/badges/[0-9a-f-]{36}(?:/public_url)?/?$", re.I),
    "learn.microsoft.com": re.compile(r"^/(?:[a-z]{2}-[a-z]{2}/)?users/[a-z0-9_-]+/credentials/[0-9a-f]+/?$", re.I),
    "www.efset.org": re.compile(r"^/cert/[a-z0-9]+/?$", re.I),
}


def safe_public_link(value, purpose):
    if not isinstance(value, str):
        return False
    try:
        parsed = urlsplit(value)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
            return False
        if parsed.port not in {None, 443} or parsed.query or parsed.fragment or "\\" in unquote(value):
            return False
        if any(c.isspace() for c in value):
            return False
    except ValueError:
        return False
    host = parsed.hostname.casefold()
    path = unquote(parsed.path)
    if purpose == "linkedin":
        return host == "www.linkedin.com" and bool(re.fullmatch(r"/in/[a-z0-9_-]+/?", path, re.I))
    if purpose == "github":
        return host == "github.com" and bool(re.fullmatch(r"/[a-z0-9_-]+/?", path, re.I))
    if purpose != "validationUrl":
        return False
    if host in {"udemy.com", "www.udemy.com"}:
        return bool(UDEMY_VALIDATION_PATH.fullmatch(path))
    route = PUBLIC_VALIDATION_PATHS.get(host)
    return route is not None and bool(route.fullmatch(path))


def safe_text(value, where):
    if isinstance(value, str):
        if any(pattern.search(value) for pattern in PRIVATE_PATTERNS):
            raise ValueError(f"Dado privado presente em {where}")
    elif isinstance(value, dict):
        for child in value.values():
            safe_text(child, where)
    elif isinstance(value, list):
        for child in value:
            safe_text(child, where)


def verify_bilingual(value, where):
    if not isinstance(value, dict) or not value or not set(value) <= {"pt", "en"}:
        raise ValueError(f"Texto bilíngue inválido em {where}")
    if any(not isinstance(text, str) or not text.strip() for text in value.values()):
        raise ValueError(f"Texto vazio ou inválido em {where}")


def verify_date(value, field):
    if not isinstance(value, str) or not ISO_DATE.fullmatch(value):
        raise ValueError(f"Data inválida em {field}")
    try:
        date.fromisoformat((value + "-01-01")[:10])
    except ValueError as error:
        raise ValueError(f"Data inválida em {field}") from error


def verify_presentation(payload):
    if not isinstance(payload, dict) or set(payload) != {"version", "profile", "categories", "credentials"}:
        raise ValueError("Chaves não permitidas no documento publicado")
    if payload["version"] != 2:
        raise ValueError("Versão inválida do acervo único")
    profile = payload["profile"]
    if not isinstance(profile, dict) or set(profile) - PROFILE_FIELDS:
        raise ValueError("Campos do perfil fora da lista permitida")
    for field, value in profile.items():
        if field == "name" and (not isinstance(value, str) or not value.strip()):
            raise ValueError("Nome inválido")
        if field in {"linkedin", "github"} and not safe_public_link(value, field):
            raise ValueError(f"Link inseguro no perfil: {field}")
        if field in {"headline", "summary"}:
            verify_bilingual(value, field)
    safe_text(profile, "perfil")
    categories = payload["categories"]
    credentials = payload["credentials"]
    if not isinstance(categories, list) or not isinstance(credentials, list):
        raise ValueError("Listas de apresentação inválidas")
    known_categories = set()
    for category in categories:
        if set(category) != {"id", "label"} or not re.fullmatch(r"[a-z][a-z-]{0,49}", str(category["id"])):
            raise ValueError("Categoria inválida")
        verify_bilingual(category["label"], "categoria")
        safe_text(category, "categoria")
        if category["id"] in known_categories:
            raise ValueError("Categoria duplicada")
        known_categories.add(category["id"])
    seen = set()
    accumulated_duration = 0
    for row in credentials:
        fields = set(row)
        if not PRESENTATION_REQUIRED | {"id"} <= fields <= PRESENTATION_REQUIRED | {"id"} | PRESENTATION_OPTIONAL:
            raise ValueError("Campos da credencial fora da lista permitida")
        if not isinstance(row["id"], str) or not OPAQUE_ID.fullmatch(row["id"]) or row["id"] in seen:
            raise ValueError("Identificador de apresentação inválido ou duplicado")
        seen.add(row["id"])
        if not isinstance(row["issuer"], str) or not row["issuer"].strip() or row["category"] not in known_categories:
            raise ValueError("Emissor ou categoria ausente")
        if row["type"] not in {"professional", "academic", "course", "badge", "license"}:
            raise ValueError("Tipo de credencial inválido")
        dates = fields.intersection(DATE_FIELDS)
        if len(dates) > 1:
            raise ValueError("A ficha deve apresentar apenas uma data")
        for field in dates:
            verify_date(row[field], field)
        if {"validationUrl", "documentUrl"} <= fields:
            raise ValueError("A ficha deve apresentar apenas um comprovante")
        if "validationUrl" in row and not safe_public_link(row["validationUrl"], "validationUrl"):
            raise ValueError("Link de comprovação inseguro")
        if "documentUrl" in row and row["documentUrl"] != f"./documents/{row['id']}.pdf":
            raise ValueError("Caminho do PDF inválido")
        if "featuredTopic" in row and row["featuredTopic"] not in FEATURE_TOPICS:
            raise ValueError("Área de formação inválida")
        if "priority" in row and (type(row["priority"]) is not int or row["priority"] < 1):
            raise ValueError("Ordem de relevância inválida")
        if "duration" in row:
            duration = row["duration"]
            if (not isinstance(duration, dict) or set(duration) != {"seconds", "unit"}
                    or type(duration["seconds"]) is not int or duration["seconds"] <= 0
                    or duration["unit"] not in {"clock", "class"}):
                raise ValueError("Carga documental inválida")
            accumulated_duration += duration["seconds"]
        if "classHours" in row and (row["type"] != "academic" or type(row["classHours"]) is not int
                                    or row["classHours"] <= 0 or row.get("duration", {}).get("unit") != "clock"):
            raise ValueError("Referência de horas-aula inválida")
        verify_bilingual(row["title"], "título")
        # Generated hexadecimal IDs may contain a run of eleven decimal digits.
        # Both checked fields consist solely of the generated identifier and, for the PDF, a fixed path.
        safe_text({field: row[field] for field in fields - {"id", "documentUrl"}}, row["id"])
        for field in fields - {"validationUrl", "documentUrl"}:
            if re.search(r"\b(?:UC-[0-9a-f-]{36}|[0-9a-f]{64})\b", json.dumps(row[field]), re.I):
                raise ValueError(f"Identificador de origem indevido em {field}")
    if accumulated_duration >= 2**53:
        raise ValueError("Carga total fora da precisão inteira do navegador")
    return len(credentials)


def verify_site(path):
    root = path.resolve(strict=True)
    payload = json.loads((root / "data" / "credentials.json").read_text(encoding="utf-8"))
    count = verify_presentation(payload)
    documents = {row["documentUrl"][2:] for row in payload["credentials"] if "documentUrl" in row}
    allowed = PORTAL_FILES | {"data/credentials.json"} | documents
    files = set()
    for item in root.rglob("*"):
        if item.is_symlink():
            raise ValueError("Atalho proibido no artefato")
        if item.is_file():
            name = item.relative_to(root).as_posix()
            if name not in allowed:
                raise ValueError(f"Arquivo fora da lista permitida: {name}")
            if name == "assets/mark.png":
                verify_icon(item)
            elif name == SHARE_IMAGE:
                verify_png(item, byte_limit=256 * 1024, dimensions=SHARE_IMAGE_SIZE)
            elif name in documents:
                verify_public_pdf(item)
            elif name in PORTAL_FILES:
                safe_text(item.read_text(encoding="utf-8"), name)
            files.add(name)
    if not ({"index.html", "data/credentials.json"} | documents) <= files:
        raise ValueError("Artefato incompleto")
    if SHARE_IMAGE in files:
        verify_share_metadata((root / "index.html").read_text(encoding="utf-8"))
    return count


def verify_public_pdf(path):
    from pypdf import PdfReader

    reader = PdfReader(path, strict=True)
    if reader.is_encrypted or not 1 <= len(reader.pages) <= 10:
        raise ValueError("PDF de divulgação inválido")
    root = reader.trailer["/Root"]
    names = root.get("/Names")
    if any(key in root for key in ("/AA", "/AF", "/AcroForm")) or (
        names and any(key in names.get_object() for key in ("/EmbeddedFiles", "/JavaScript"))
    ):
        raise ValueError("PDF com anexos, formulários ou ações")
    action = root.get("/OpenAction")
    if action and not isinstance(action.get_object(), list):
        raise ValueError("Ação de abertura de PDF inválida")
    safe_text([str(value) for value in (reader.metadata or {}).values()], path.name)
    for page in reader.pages:
        if any(key in page for key in ("/AA", "/AF")):
            raise ValueError("Ação ou anexo em página do PDF")
        safe_text(page.extract_text() or "", path.name)
        if page.get("/Annots"):
            raise ValueError("O PDF de divulgação deve estar sem anotações ou ações externas")


def verify_icon(path):
    verify_png(path, byte_limit=64 * 1024)


def verify_png(path, *, byte_limit, dimensions=None):
    data = path.read_bytes()
    if not data.startswith(b"\x89PNG\r\n\x1a\n") or len(data) > byte_limit:
        raise ValueError("PNG inválido ou excede o limite")
    allowed = {b"IHDR", b"IDAT", b"IEND", b"PLTE", b"tRNS", b"gAMA", b"sRGB", b"cHRM", b"pHYs"}
    offset = 8
    has_sample_data = False
    while offset + 12 <= len(data):
        first = offset == 8
        size, kind = struct.unpack("!I4s", data[offset:offset + 8])
        end = offset + 8 + size
        chunk = data[offset + 4:end]
        offset += size + 12
        if kind not in allowed or offset > len(data):
            raise ValueError("PNG com metadados ou bloco inválido")
        if crc32(chunk) != struct.unpack("!I", data[end:offset])[0]:
            raise ValueError("PNG com bloco corrompido")
        if first != (kind == b"IHDR") or (first and size != 13):
            raise ValueError("Cabeçalho PNG inválido")
        if first and dimensions and struct.unpack("!II", chunk[4:12]) != dimensions:
            raise ValueError("Dimensões inesperadas no PNG de apresentação")
        if kind == b"IDAT" and size:
            has_sample_data = True
        if kind == b"IEND" and size == 0 and offset == len(data) and has_sample_data:
            return
    raise ValueError("PNG incompleto")


class OpenGraphParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.properties = {}

    def handle_starttag(self, tag, attrs):
        if tag != "meta":
            return
        attributes = dict(attrs)
        prop = (attributes.get("property") or "").lower()
        if prop.startswith("og:"):
            if prop in self.properties:
                raise ValueError("Metadado Open Graph duplicado")
            self.properties[prop] = attributes.get("content")


def verify_share_metadata(html):
    parser = OpenGraphParser()
    parser.feed(html)
    expected = {
        "og:type": "website",
        "og:url": SHARE_PAGE,
        "og:locale": "pt_BR",
        "og:locale:alternate": "en_US",
        "og:image": SHARE_PAGE + SHARE_IMAGE,
        "og:image:type": "image/png",
        "og:image:width": str(SHARE_IMAGE_SIZE[0]),
        "og:image:height": str(SHARE_IMAGE_SIZE[1]),
    }
    for prop, value in expected.items():
        if parser.properties.get(prop) != value:
            raise ValueError("Metadado Open Graph inválido: " + prop)
    text_properties = {"og:site_name", "og:title", "og:description", "og:image:alt"}
    if set(parser.properties) - (expected.keys() | text_properties):
        raise ValueError("Metadado Open Graph fora da lista permitida")
    for prop in sorted(text_properties):
        if not (parser.properties.get(prop) or "").strip():
            raise ValueError("Metadado Open Graph ausente: " + prop)
    safe_text(parser.properties, "Open Graph")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    count = verify_site(args.directory)
    print(f"Árvore estática validada, com {count} credenciais no acervo único.")
