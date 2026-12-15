"""Generate the offline web fonts using FontTools and Brotli.

The TTF masters, variable weight and optical sizing are retained. The display
face is only used for author-supplied headings. Body text and personal notes
use DM Sans, with its complete character set.
"""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

brand = Path(__file__).resolve().parent.parent / "assets" / "brand"


def compress(name):
    font = TTFont(brand / f"{name}.ttf", recalcTimestamp=False)
    keep = font.getBestCmap().keys()
    if name == "Fraunces":
        # These axes are always at their defaults in our CSS.
        instantiateVariableFont(font, {"WONK": None, "SOFT": None}, inplace=True)
        font.recalcTimestamp = False
        keep = [*range(32, 256), *range(0x2000, 0x2070)]
    subsetter = subset.Subsetter()
    subsetter.populate(unicodes=keep)
    subsetter.subset(font)
    font.flavor = "woff2"
    target = brand / f"{name}.woff2"
    font.save(target)
    print(name, target.stat().st_size, "bytes")


if __name__ == "__main__":
    for family in ("DMSans", "Fraunces"):
        compress(family)
