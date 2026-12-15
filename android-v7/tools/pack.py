"""Collect the offline reader and its data. Only Python's standard library is needed."""
import base64
from pathlib import Path
import re
import shutil
import sys


def pack(source: Path, output: Path):
    target = output / "brand"
    target.mkdir(parents=True)
    for asset in (source / "brand").iterdir():
        if asset.suffix in {".txt", ".svg"}:
            shutil.copyfile(asset, target / asset.name)

    # Keep the fonts in the stylesheet for WebViews with opaque file origins.
    # Each stylesheet and script is still independently editable in the source.
    css = (source / "fonts.css").read_text()
    for font in (source / "brand").glob("*.woff2"):
        encoded = base64.b64encode(font.read_bytes()).decode("ascii")
        css = css.replace(f"brand/{font.name}", f"data:font/woff2;base64,{encoded}")
    if "url(brand/" in css:
        raise ValueError("Missing web font")
    (output / "brand.css").write_text(css + (source / "brand.css").read_text())

    page = (source / "index.html").read_text()
    page = re.sub(r'^ +<link .*href="fonts.css".*\n', '', page, flags=re.M)
    # Keep data in separate files for the sample booklet and the content tests.
    # Concatenate plain scripts in the same order as the source page.
    scripts = []
    def include(match):
        scripts.append((source / match.group(1)).read_text())
        return '<script src="app.js" defer></script>' if len(scripts)==1 else ''
    page = re.sub(r'<script src="(storage.js|panels.js|app.js)" defer></script>', include, page)
    if len(scripts) != 3:
        raise ValueError("Unexpected reader script tags")
    for data in ("conversations.js", "stories.js"):
        shutil.copyfile(source / data, output / data)
    (output / "app.js").write_text("\n".join(scripts))
    (output / "index.html").write_text(page)


if __name__ == "__main__":
    pack(Path("assets"), Path(sys.argv[1]))
