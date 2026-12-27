/* Story teman wisuda di HP Raka. Teks dan urutan ada di teks.js, foto ada di folder story/. */
const IS = {
  hati: '<path d="M12 20.500S3 15.300 3 9.200C3 6.300 5.200 4.200 7.700 4.200c1.900 0 3.400 1 4.300 2.700.9-1.700 2.400-2.700 4.300-2.700C18.800 4.200 21 6.300 21 9.200c0 6.100-9 11.300-9 11.300z"/>',
  pesawat: '<path d="M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/>', komen: '<path d="M20.500 12a8.500 8.500 0 1 0-3.300 6.700l3.300.8-.9-3.100a8.400 8.400 0 0 0 .9-4.400z"/>',
  rumah: '<path d="M4 10.500 12 4l8 6.500V20h-5.500v-5.500h-5V20H4z" fill="currentColor"/>', cari: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  buat: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><path d="M12 8.500v7M8.500 12h7"/>', putar: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><path d="m10 9 5 3-5 3z"/>', simpan: '<path d="M6 4h12v16l-6-5-6 5z"/>'
};
const is = (n, u = 1.6) => `<svg class="ik" style="width:${u}rem;height:${u}rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${IS[n]}</svg>`;

function storyTeman(jam) {
  const C = T.story, orang = C.teman, dilihat = new Set(), suka = new Set();
  const berhenti = [];                       // pembersih khusus penampil story
  bersih.push(() => berhenti.forEach(f => f()));

  /* ---- beranda dengan deretan story ---- */
  const beranda = () => {
    const p = C.kiriman, o = orang[p.teman], urut = [...orang.keys()].sort((a, b) => dilihat.has(a) - dilihat.has(b));
    app.innerHTML = `<div class="hp ig">${stat(jam)}
      <div class="ig-atas"><b>${aman(C.judul)}</b>${ik('bawah', 1)}<span>${is('hati', 1.7)}${is('pesawat', 1.6)}</span></div>
      <div class="ig-gulir"><div class="ig-deret"><div class="ig-org"><div class="ig-cin kosong">${av(T.nama, RAKA)}<i>+</i></div><small>Cerita Anda</small></div>
      ${urut.map(i => `<button class="ig-org" data-o="${i}"><div class="ig-cin ${dilihat.has(i) ? 'sudah' : ''}"><img src="${orang[i].profil}" alt=""></div><small>${aman(orang[i].akun)}</small></button>`).join('')}</div>
      <div class="ig-kpl"><img src="${o.profil}" alt=""><b>${aman(o.akun)}</b>${ik('titik3', 1.2)}</div><div class="ig-foto"><img src="${p.foto}" alt=""></div>
      <div class="ig-aksi">${is('hati')}${is('komen')}${is('pesawat')}<span>${is('simpan')}</span></div><div class="ig-ket"><b>${aman(p.suka)}</b><br><b>${aman(o.akun)}</b> ${aman(p.teks)}</div></div>
      <div class="ig-nav">${is('rumah', 1.8)}${is('cari', 1.8)}${is('buat', 1.8)}${is('putar', 1.8)}${av(T.nama, RAKA)}</div></div>`;
    app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => buka1(+b.dataset.o, b));
    S.cue = () => buka1(urut[0], $(`[data-o="${urut[0]}"]`));
  };

  /* ---- penampil ---- */
  const buka1 = (mulai, asal) => {
    if ($('.st')) return;
    let o = mulai, k = 0, sibuk = false, tekan = null, tJeda;
    const antre = (dilihat.has(mulai) ? [...orang.keys()] : [...orang.keys()].filter(i => !dilihat.has(i)));
    const layar = document.createElement('div'); layar.className = 'st';
    const r = asal.querySelector('.ig-cin').getBoundingClientRect();
    layar.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
    app.append(layar); berhenti.push(() => layar.remove());

    const panel = (i, j) => {
      const g = orang[i], f = g.isi[j], e = document.createElement('div'); e.className = 'st-pnl';
      e.innerHTML = `<div class="st-stat">${stat(jam)}</div><div class="st-kartu"><img class="st-latar" src="${f.foto}" alt=""><img class="st-foto ${f.penuh ? 'penuh' : ''}" src="${f.foto}" alt="">
        ${f.teks ? `<p class="st-teks" style="top:${f.posisi}%"><span>${aman(f.teks)}</span></p>` : ''}
        <div class="st-atas"><div class="st-bar">${g.isi.map((_, n) => `<i class="${n < j ? 'isi' : ''}"><u></u></i>`).join('')}</div>
        <div class="st-org"><img src="${g.profil}" alt=""><b>${aman(g.akun)}</b><small>${aman(f.waktu)}</small><span>${ik('titik3', 1.4)}<button class="st-x" aria-label="Tutup">${ik('tutup', 1.7)}</button></span></div></div></div>
        <div class="st-bwh"><div>Kirim pesan...</div><button class="st-suka ${suka.has(f.foto) ? 'on' : ''}" aria-label="Suka">${is('hati', 1.8)}</button>${is('pesawat', 1.7)}</div>`;
      return e;
    };
    const jalan = () => {                    // mulai hitung mundur di garis yang aktif
      const u = layar.querySelectorAll('.st-bar i')[k]; if (!u) return;
      if (!C.durasi) { u.classList.add('isi'); return; }
      const g = u.firstChild; g.style.animation = `st-maju ${C.durasi}s linear forwards`; g.onanimationend = maju;
    };
    const gambar = () => {
      layar.replaceChildren(panel(o, k)); layar.classList.remove('jeda');
      if (k === orang[o].isi.length - 1) dilihat.add(o);
      jalan();
    };
    const tetangga = a => antre[antre.indexOf(o) + a];
    const maju = () => { if (sibuk) return; if (k < orang[o].isi.length - 1) { k++; gambar(); } else pindah(1); };
    const mundur = () => { if (sibuk) return; if (k) { k--; gambar(); } else if (tetangga(-1) === undefined) gambar(); else pindah(-1); };

    /* Putaran kubus antar teman. t dari -1 (ke berikutnya) sampai 1 (ke sebelumnya). */
    let sisi = null, arah = 0;
    const putar = (t, ms = 0) => {
      const lebar = innerWidth, kini = layar.querySelector('.st-pnl');
      [[kini, t], [sisi, t + arah]].forEach(([e, x]) => {
        if (!e) return;
        e.style.transition = ms ? `transform ${ms}ms cubic-bezier(.2,.7,.3,1)` : 'none';
        e.style.transformOrigin = x < 0 ? '100% 50%' : '0% 50%';
        e.style.transform = `translateX(${x * lebar}px) rotateY(${x * 90}deg)`;
      });
    };
    const siapkanSisi = a => {               // a: 1 berikutnya, -1 sebelumnya
      if (arah === a) return !!sisi;
      if (sisi) sisi.remove(); sisi = null; arah = a;
      const i = tetangga(a); if (i === undefined) return false;
      sisi = panel(i, 0); layar.append(sisi); return true;
    };
    const lepasSisi = () => { if (sisi) sisi.remove(); sisi = null; arah = 0; };
    const pindah = (a, dari = 0) => {
      if (!siapkanSisi(a)) { lepasSisi(); if (a > 0) tutup(); return; }
      sibuk = true; layar.classList.add('jeda'); dilihat.add(o); putar(dari); layar.offsetWidth; putar(-a, 330);
      nanti(() => { o = tetangga(a); k = 0; sisi = null; arah = 0; sibuk = false; gambar(); }, .34);
    };
    const tutup = () => {
      if (sibuk) return; sibuk = true; layar.classList.add('jeda', 'tutup'); layar.style.transform = '';
      nanti(() => { layar.remove(); beranda(); }, .24);
    };

    /* tap kiri/kanan, tahan untuk jeda, geser samping ganti teman, geser bawah tutup */
    layar.onpointerdown = e => {
      if (sibuk || tekan) return;
      const s = e.target.closest('.st-suka');
      if (s) { const f = orang[o].isi[k].foto; suka.has(f) ? suka.delete(f) : suka.add(f); s.classList.toggle('on'); return; }
      if (e.target.closest('.st-x')) return tutup();
      if (e.target.closest('.st-bwh')) return;
      tekan = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), mode: '' };
      try { layar.setPointerCapture(e.pointerId); } catch (_) {}
      layar.classList.add('jeda'); tJeda = setTimeout(() => layar.classList.add('sembunyi'), 220);
    };
    layar.onpointermove = e => {
      if (!tekan || e.pointerId !== tekan.id) return;
      const dx = e.clientX - tekan.x, dy = e.clientY - tekan.y;
      if (!tekan.mode && Math.hypot(dx, dy) > 10) { tekan.mode = Math.abs(dx) > Math.abs(dy) ? 'x' : dy > 0 ? 'y' : 'diam'; clearTimeout(tJeda); layar.classList.remove('sembunyi'); }
      if (tekan.mode === 'x') { const ada = dx && siapkanSisi(dx < 0 ? 1 : -1); putar(dx / innerWidth * (ada ? 1 : .25)); }
      if (tekan.mode === 'y') { const y = Math.max(0, dy); layar.style.transform = `translateY(${y * .6}px) scale(${1 - Math.min(.25, y / innerHeight * .5)})`; }
    };
    const lepas = (e, batal) => {
      if (!tekan || e.pointerId !== tekan.id) return;
      const dx = e.clientX - tekan.x, dy = e.clientY - tekan.y, lama = performance.now() - tekan.t, m = tekan.mode;
      tekan = null; clearTimeout(tJeda); layar.classList.remove('sembunyi');
      if (m === 'x') {
        const a = dx < 0 ? 1 : -1, cukup = !batal && (Math.abs(dx) > innerWidth * .25 || (lama < 300 && Math.abs(dx) > 30));
        if (cukup && sisi) return pindah(a, dx / innerWidth);
        if (cukup && a > 0) { lepasSisi(); putar(0); return tutup(); }
        sibuk = true; putar(0, 200); nanti(() => { lepasSisi(); sibuk = false; layar.classList.remove('jeda'); }, .21); return;
      }
      if (m === 'y') {
        if (!batal && dy > innerHeight * .14) return tutup();
        layar.style.transform = '';
      }
      layar.classList.remove('jeda');
      if (!m && !batal && lama < 260) e.clientX < innerWidth * .33 ? mundur() : maju();
    };
    layar.onpointerup = e => lepas(e); layar.onpointercancel = e => lepas(e, true);
    berhenti.push(() => clearTimeout(tJeda));
    S.cue = maju; gambar();
  };
  orang.forEach(g => g.isi.forEach(f => { new Image().src = f.foto; }));
  beranda();
}
