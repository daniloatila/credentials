"""Verify and build only the static files approved for public distribution."""

import argparse
from datetime import date
from hashlib import sha256
import json
from pathlib import Path
import re
import shutil

from public_guard import verify_site

METADATA_ONLY = {
    "deloitte", "deloitte global learning", "deloitte llp",
}
SECRET = re.compile(
    r"-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----|"
    r"\b(?:gh[pousr]_[a-zA-Z0-9]{25,}|github_pat_[a-zA-Z0-9_]{25,}|AKIA[A-Z0-9]{16})\b|"
    r'\b(?:api[_-]?key|password|access[_-]?token|client[_-]?secret)["\']?\s*[:=]\s*["\'][^"\']{8,}["\']',
    re.I,
)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def write_json(path, value):
    path.write_bytes((json.dumps(value, indent=2, ensure_ascii=False, sort_keys=True) + "\n").encode("utf-8"))


def normalized_issuer(issuer):
    return " ".join(re.findall(r"[a-z0-9]+", issuer.casefold()))


def inspect(portal):
    portal = portal.resolve(strict=True)
    count = verify_site(portal)
    data = read_json(portal / "data/credentials.json")
    for record in data["credentials"]:
        if normalized_issuer(record["issuer"]) in METADATA_ONLY and (
            "documentUrl" in record or "validationUrl" in record
        ):
            raise ValueError("Uma ficha de emissor restrito oferece comprovante público.")
    files = {}
    for item in sorted(portal.rglob("*")):
        if item.is_file():
            relative = item.relative_to(portal).as_posix()
            if item.suffix != ".pdf" and item.suffix != ".png" and SECRET.search(item.read_text(encoding="utf-8")):
                raise ValueError("Foi detectado um possível segredo no conteúdo público.")
            files[relative] = digest(item)
    root_digest = sha256(json.dumps(files, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
    return {
        "schema": 1, "credentials": count, "pdfs": sum(name.endswith(".pdf") for name in files),
        "contentSha256": root_digest, "files": files,
    }


def release_manifest(portal, as_of):
    inventory = inspect(portal)
    date.fromisoformat(as_of)
    version = as_of.replace("-", ".") + "-" + inventory["contentSha256"][:12]
    return {**inventory, "version": version}


def assemble(portal, manifest_path, output):
    expected = read_json(manifest_path)
    observed = inspect(portal)
    snapshot = expected.get("version", "")
    if not re.fullmatch(r"\d{4}\.\d{2}\.\d{2}-[0-9a-f]{12}", snapshot):
        raise ValueError("A versão de publicação não é válida.")
    if not snapshot.endswith("-" + observed["contentSha256"][:12]) or observed != {
        key: value for key, value in expected.items() if key != "version"
    }:
        raise ValueError("O conteúdo estático difere do manifesto de revisão.")
    shutil.copytree(portal, output)
    if inspect(output) != observed:
        raise ValueError("O artefato gerado difere da árvore aprovada.")
    return {"version": snapshot, "credentials": observed["credentials"], "pdfs": observed["pdfs"]}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("portal", type=Path)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    print(json.dumps(assemble(args.portal, args.manifest, args.output)))

