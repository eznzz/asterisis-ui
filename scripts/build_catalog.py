#!/usr/bin/env python3
"""Generate only the public technical specimen from the exact pinned checkout."""
import json, pathlib, re, subprocess
root = pathlib.Path(__file__).resolve().parents[1]
up = root / "upstream/umds"
lock = json.loads((root / "upstream/umds.lock.json").read_text())
actual = subprocess.check_output(["git", "-C", str(up), "rev-parse", "HEAD"], text=True).strip()
if actual != lock["commit"]:
    raise SystemExit("UMDS revision mismatch")
html = (up / "components/index.html").read_text()
# Preserve all canonical markup/IDs, demo controllers and ordering; adapt only host URLs and identity.
def rewrite(match):
    key, value = match.groups()
    if value.startswith(("#", "data:", "https:", "http:", "mailto:")):
        return match.group(0)
    if value == "../index.html":
        value = "../preview/"
    elif value.startswith("../"):
        value = "../upstream/umds/" + value[3:]
    else:
        value = "../upstream/umds/components/" + value
    return f'{key}="{value}"'
html = re.sub(r'(href|src)="([^"]+)"', rewrite, html)
html = html.replace('data-umds-account="demo"', 'data-umds-account="asterisis-preview"')
html = html.replace('<span class="sidebar__logo-text">UMDS</span>', '<span class="sidebar__logo-text">Asterisis</span>')
html = html.replace('<title>Components — Universal Monitoring Design System Kit</title>', '<title>Asterisis UI — Components</title>')
html = html.replace('© 2026 UMDS · v1.2 RC', 'Asterisis UI · UMDS reference')
html = html.replace('>Dashboard</a>', '>Asterisis Preview</a>')
html = html.replace('aria-hidden="true"></i> Dashboard</a>', 'aria-hidden="true"></i><span>Dashboard</span></a>')
html = html.replace('</head>', '<link rel="stylesheet" href="../theme/components/visual-corrections.css"></head>')
target = root / "components/index.html"
target.parent.mkdir(exist_ok=True)
target.write_text(html)
registry = json.loads((root / "theme/components/registry.json").read_text())
found = re.findall(r'<section[^>]*id="([^"]+)"', html)
if found != [s["id"] for s in registry["sections"]]:
    raise SystemExit("Catalog inventory mismatch")
print(f"Generated {len(found)} canonical sections at {target}")
