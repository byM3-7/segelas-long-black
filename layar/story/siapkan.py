"""Potong foto di ../../Story jadi ukuran story dan foto profil. Foto asli tidak diubah.
Butuh Pillow. Jalankan:  python3 siapkan.py   lalu  python3 ../gabung.py"""
from pathlib import Path
from PIL import Image

d = Path(__file__).parent
asal = d.parent.parent / "Story"
W = "WhatsApp Image 2026-12-27 at 13.50."
# nama: (file, kotak foto, kotak profil). Koordinat dihitung saat sisi terpanjang = 900.
# Potongan membuang tombol Google dan tepi screenshot, plus tulisan ijazah Vietnam di foto 4, 5, 6.
FOTO = {
    "1": ("04 (1)", (0, 0, 785, 868), (420, 150, 600, 330)),
    "2": ("04 (2)", (0, 0, 498, 900), (148, 318, 280, 450)),
    "3": ("04", (0, 0, 832, 895), (340, 270, 600, 530)),
    "4": ("05 (1)", (4, 4, 590, 568), (170, 245, 340, 415)),
    "5": ("05", (95, 0, 665, 352), None),
    "6": ("06 (1)", (26, 60, 772, 486), (235, 150, 445, 360)),
    "7": ("06", (0, 0, 666, 885), (255, 160, 505, 410)),
}
for n, (f, kotak, profil) in FOTO.items():
    im = Image.open(asal / f"{W}{f}.jpeg").convert("RGB")
    s = max(im.size) / 900
    potong = lambda k: im.crop(tuple(round(v * s) for v in k))
    potong(kotak).save(d / f"{n}.jpg", quality=84, optimize=True)
    if profil:
        potong(profil).resize((200, 200), Image.LANCZOS).save(d / f"{n}-profil.jpg", quality=86)
