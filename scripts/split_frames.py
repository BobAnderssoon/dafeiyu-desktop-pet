#!/usr/bin/env python3
"""Extract per-frame PNGs from dsh-fatfish's inlined animated WebP emotes.

dsh-fatfish bundles 29 emotes as base64 animated WebP inside client.js.
Each emote is one action (2-4 frames), already alpha-cut and caption-free.
This script decodes them, composites every frame, and writes one PNG per frame:

    assets/frames/<id>-<label>/<n>.png

Usage: python3 scripts/split_frames.py [path/to/client.js]
"""
from __future__ import annotations

import base64
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageSequence

ROOT = Path(__file__).resolve().parent.parent
CLIENT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "refs" / "client.js"
OUT = ROOT / "assets" / "frames"


def load_data(text: str) -> dict:
    m = re.search(r"const DATA = (\{.*?\});\n", text, re.S)
    if not m:
        raise SystemExit("DATA literal not found in client.js")
    return json.loads(m.group(1))


def main() -> None:
    data = load_data(CLIENT.read_text(encoding="utf-8"))
    groups = list(data["pools"].items())
    idle = data.get("idle") or {}
    if idle:
        groups.append(("idle-opening", idle.get("opening", [])))
        groups.append(("idle-sequence", idle.get("sequence", [])))

    total = 0
    for state, emotes in groups:
        for e in emotes:
            b64 = e["src"].split(",", 1)[1]
            im = Image.open(__import__("io").BytesIO(base64.b64decode(b64)))
            outdir = OUT / f"{e['id']}-{e['label']}"
            outdir.mkdir(parents=True, exist_ok=True)
            n = 0
            for n, frame in enumerate(ImageSequence.Iterator(im), 1):
                frame.convert("RGBA").save(outdir / f"{n:02d}.png")
            total += n
            print(f"{state:9s} {e['id']} {e['label']:6s} {n} frame(s)")
    print(f"\n{total} frames -> {OUT}")


if __name__ == "__main__":
    main()
