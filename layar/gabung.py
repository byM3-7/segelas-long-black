"""Gabungkan index.html, CSS, dan JS jadi satu file untuk HP: layar-hp.html
Jalankan ulang setiap kali js/teks.js diubah:  python3 gabung.py"""
import re
from pathlib import Path

d = Path(__file__).parent
h = (d / "index.html").read_text()
h = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: "<style>\n" + (d / m[1]).read_text() + "</style>", h)
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>\n" + (d / m[1]).read_text() + "</script>", h)
(d / "layar-hp.html").write_text(h)
print("layar-hp.html jadi,", len(h) // 1024, "KB")
