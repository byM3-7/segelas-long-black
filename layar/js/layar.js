/* Mesin layar. Teks ada di teks.js, tampilan ada di css/gaya.css. */
const $ = s => document.querySelector(s), app = $('#app'), T = TEKS;
let bersih = [], S = {};
const nanti = (f, d) => { const t = setTimeout(f, d * 1000); bersih.push(() => clearTimeout(t)); };
const aman = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const K = '<i class="kursor"></i>';
const av = (n, w, kelas = '') => `<div class="av ${kelas}" style="background:${w}">${aman(n[0])}</div>`;
const RAKA = '#5a6b4f';

/* Tombol apa pun mengeluarkan huruf berikutnya yang benar. */
function Pengetik(baris, { minimal = 0, habis, ubah }) {
  let i = 0, p = 0, penuh = false;
  return {
    get teks() { return (baris[i] || '').slice(0, p); },
    get lengkap() { return p > 0 && p === (baris[i] || '').length; },
    get siap() { return penuh && (minimal ? p === minimal : p === baris[i].length); },
    huruf() { if (penuh || i >= baris.length) return; p++; if (p === baris[i].length) penuh = true; ubah(); },
    hapus() {
      if (!p || (penuh && minimal && p <= minimal)) return;
      p--;
      if (!p && penuh) { i++; penuh = false; ubah(); if (i >= baris.length && habis) habis(); } else ubah();
    }
  };
}

/* ================= LAPTOP ================= */
const TAB = { loker:['Lowongan | Chain-in','chain-in.kerja/jobs'], email:['Kotak Masuk','mail.surel/inbox'], dokumen:[T.skripsi.file,'dokumen.lembar/d/edit'], chat:['Chat Web','web.obrolan'], desain:['Logo Senja','desain.kanvas/file/logo-senja'], sia:['Sistem Informasi Akademik','sia.kampus/skripsi'] };
function lap(jam, aktif, lain, isi, judul) {
  const tab = (n, on) => `<div class="tab ${on ? 'on' : ''}" data-tab="${n}">${FAV[n]}<span>${aman(on && judul || TAB[n][0])}</span>${ik('tutup', .8)}</div>`;
  app.innerHTML = `<div class="lap"><div class="tabs">${tab(aktif, 1)}${lain.map(n => tab(n)).join('')}<div class="tbh">${ik('tambah', .95)}</div><div class="win"><span>${ik('mini', 1)}</span><span>${ik('maks', .9)}</span><span>${ik('tutup', 1)}</span></div></div>
  <div class="url">${ik('kiri', 1.1)}${ik('kanan', 1.1)}${ik('ulang', 1.1)}<div>${ik('gembok', .9)}${TAB[aktif][1]}</div>${ik('bintang', 1.1)}${av(T.nama, RAKA, 'k')}${ik('titik3', 1.1)}</div>
  <div class="isi">${isi}</div>
  <div class="tugas"><div class="tg">${FAV.mulai}<span class="crw">${ik('cari', .95)}Cari</span>${FAV.folder}<i class="jln">${FAV.browser}</i>${FAV.chat}${FAV.musik}</div><div class="kn">${ik('atas', .9)}<b>IND</b>${ik('wifi2', 1.05)}${ik('suara', 1.05)}${ik('bat', 1.15)}<span>${jam}${T.tanggal ? '<br>' + aman(T.tanggal) : ''}</span>${ik('lonceng', 1)}</div></div></div>`;
  const a = $('.url .av'); a.style.cssText += 'width:1.5rem;height:1.5rem;font-size:.75rem';
}
function toast(ikon, judul, teks, klik) {
  const o = $('.toast'); if (o) o.remove();
  $('.isi').insertAdjacentHTML('beforeend', `<div class="toast"><header>${FAV[ikon]}${ikon === 'chat' ? 'Chat Web' : 'Surel'}<span>${ik('titikH', 1)}${ik('tutup', .95)}</span></header><b>${aman(judul)}</b><p>${aman(teks)}</p></div>`);
  $('.toast').onclick = klik; S.cue = klik;
}

/* ---- situs lowongan ---- */
function loker(data, jam, kata, tempat, akhir) {
  const lengkapi = (x, i) => ({ judul: x[0], kantor: x[1], kota: x[2], logo: x[3], waktu: `${i % 6 + 1} hari yang lalu`, pelamar: `${17 + i * 23 % 90} pelamar`, tipe: [i % 3 ? 'Di kantor' : 'Hibrida', i % 2 ? 'Penuh waktu' : 'Kontrak'], buka: [x[4]], bagian: [[data.en ? 'What we are looking for' : 'Kualifikasi', x[5]], [data.en ? 'What we offer' : 'Yang kami tawarkan', data.tawaran]], iklan: i % 4 === 1 });
  const utama = data.utama, semua = [...utama, ...data.lain.map(lengkapi)];
  let n = 0, tahap = 0, setuju = false; const sudah = new Set();
  const gambar = (keAtas) => {
    const d = semua[n], gk = $('#daftar') ? $('#daftar').scrollTop : 0, gn = keAtas || !$('.lk-kanan') ? 0 : $('.lk-kanan').scrollTop;
    const kartu = semua.map((x, i) => `<button class="lk-kartu ${i === n ? 'on' : ''}" data-i="${i}">${logoPT(x.logo)}<div><b>${aman(x.judul)}</b>${aman(x.kantor)}<small>${aman(x.kota)}</small><small class="${sudah.has(i) ? 'hijau' : ''}">${sudah.has(i) ? 'Sudah dilamar' : x.iklan ? 'Dipromosikan' : 'Lamaran Mudah'}</small></div></button>`).join('');
    const modal = tahap === 1 ? `<div class="lk-tirai"><div class="lk-modal"><header>Lamar ke ${aman(d.kantor)}${ik('tutup', 1.4)}</header><div class="lk-maju"><i></i>100%</div>
      <section><h4>Tinjau lamaran Anda</h4><div class="lk-prof">${av(T.nama, RAKA)}<div><b>${aman(T.nama)}</b>${aman(T.gelar)}</div></div><div class="lk-cv"><i>PDF</i>${aman(T.cv)}</div>
      ${d.tanya ? `<div class="lk-tanya">${aman(d.tanya)}<div><button id="ya" class="${setuju ? 'on' : ''}">Bersedia</button><button>Tidak</button></div></div>` : ''}</section>
      <footer><span>Kembali</span><button class="lk-btn" id="kirim">Kirim lamaran</button></footer></div></div>`
      : tahap === 2 ? `<div class="lk-tirai"><div class="lk-modal"><header>Lamaran terkirim${ik('tutup', 1.4)}</header><div class="lk-beres"><i>${ik('cek', 2)}</i><b>Lamaran Anda terkirim ke ${aman(d.kantor)}</b></div></div></div>` : '';
    lap(jam, 'loker', ['email'], `<div class="lk"><div class="lk-nav">${LOGO}<div class="lk-cari">${ik('cari', 1.1)}Cari</div><nav>
      ${[['rumah','Beranda'],['orang2','Jaringan'],['koper','Lowongan',1],['pesan','Pesan'],['lonceng','Notifikasi',0,4]].map(x => `<div class="${x[2] ? 'on' : ''}">${ik(x[0], 1.45)}${x[1]}${x[3] ? `<em>${x[3]}</em>` : ''}</div>`).join('')}
      <div>${av(T.nama, RAKA)}Saya</div></nav></div>
      <div class="lk-saring"><span class="on">Lowongan ${ik('bawah', .9)}</span><span>Tanggal posting ${ik('bawah', .9)}</span><span>Tingkat pengalaman ${ik('bawah', .9)}</span><span>Perusahaan ${ik('bawah', .9)}</span><span>Jarak jauh ${ik('bawah', .9)}</span><span>Lamaran Mudah</span></div>
      <div class="lk-dua"><div class="lk-kiri"><header><b>${aman(kata)}</b>${aman(tempat)}</header><div id="daftar">${kartu}</div></div>
      <div class="lk-kanan"><div class="pt">${logoPT(d.logo, 'k')}${aman(d.kantor)}<i>${ik('buka', 1.2)}${ik('titikH', 1.2)}</i></div><h1>${aman(d.judul)}</h1>
      <div class="meta">${aman(d.kota)} · ${aman(d.waktu)} · <u>${aman(d.pelamar)}</u></div><div class="lk-pil">${d.gaji ? `<span class="gj">${aman(d.gaji)}</span>` : ''}${d.tipe.map(x => `<span>${ik('cek', .9)}${aman(x)}</span>`).join('')}</div>
      ${d.alumni ? `<div class="lk-alm">${ik('orang2', 1.1)}${aman(d.alumni)}</div>` : ''}
      ${sudah.has(n) ? `<div class="sudah">${ik('cek', 1.2)}Lamaran terkirim beberapa detik yang lalu</div>` : `<div class="lk-aksi"><button class="lk-btn" id="lamar">Lamaran Mudah</button><button class="lk-btn garis">Simpan</button></div>`}
      <h2>Tentang lowongan ini</h2>${d.sorot ? `<p class="sorot">${aman(d.sorot)}</p>` : ''}${d.buka.map(x => `<p>${aman(x)}</p>`).join('')}${d.bagian.map(b => `<h3>${aman(b[0])}</h3><ul>${b[1].map(x => `<li>${aman(x)}</li>`).join('')}</ul>`).join('')}
      ${d.tentang ? `<div class="lk-ttg"><h2>Tentang perusahaan</h2><div class="pt">${logoPT(d.logo)}<div>${aman(d.kantor)}<small>${data.en ? '1.204 pengikut' : '3.482 pengikut'}</small></div><button class="lk-btn garis">+ Ikuti</button></div><p>${aman(d.tentang)}</p></div>` : ''}</div></div>${modal}</div>`);
    $('.lk-nav .av').style.cssText += 'width:1.45rem;height:1.45rem;font-size:.8rem';
    $('#daftar').scrollTop = gk; $('.lk-kanan').scrollTop = gn;
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (tahap) return; n = +b.dataset.i; gambar(1); });
    if ($('#lamar')) $('#lamar').onclick = maju;
    if ($('#kirim')) $('#kirim').onclick = maju;
    if ($('#ya')) $('#ya').onclick = () => { setuju = true; gambar(); };
  };
  const maju = () => {
    if (tahap === 0 && !sudah.has(n)) { tahap = 1; return gambar(); }
    if (tahap !== 1) return;
    tahap = 2; sudah.add(n); gambar();
    nanti(() => { tahap = 0; setuju = false; const b = utama.findIndex((_, i) => !sudah.has(i)); if (b >= 0) { n = b; gambar(1); } else { gambar(); if (akhir) { akhir(); akhir = null; } } }, T.jeda.lokerBerikut);
  };
  app.innerHTML = ''; gambar(1); S.cue = maju;
}

/* ---- email ---- */
const surat = (o, teks, jam) => `<div class="em-surat">${av(o.dari, o.warna)}<div><header><b>${aman(o.dari)}</b>&lt;${aman(o.alamat)}&gt;<i>${jam}</i></header><small>kepada saya ▾</small><p>${aman(teks)}</p></div></div>`;
const suratRaka = (teks, jam) => surat({ dari: T.nama, alamat: 'raka@mail.surel', warna: RAKA }, teks, jam);
function kotakEmail(jam, isi, baru, lain = ['loker', 'chat']) {
  lap(jam, 'email', lain, `<div class="em"><div class="em-atas">${ik('menu', 1.4)}<div class="em-logo">${FAV.email}Surel</div><div class="em-cari">${ik('cari', 1.25)}Telusuri email</div>${av(T.nama, RAKA)}</div>
  <div class="em-bwh"><div class="em-sisi"><span class="em-tulis">${ik('pensil', 1.25)}Tulis</span>${[['kotakmasuk','Kotak Masuk',1,baru],['bintang','Berbintang'],['jam','Ditunda'],['terkirim','Terkirim'],['berkas','Draf'],['bawah','Selengkapnya']].map(x => `<div class="${x[2] ? 'on' : ''}">${ik(x[0], 1.15)}${x[1]}${x[3] ? `<b>${x[3]}</b>` : ''}</div>`).join('')}</div>
  <div class="em-kartu">${isi}</div></div></div>`);
}
const alatEmail = `<div class="em-alat">${['kiri','arsip','sampah','pesan','jam','titik3'].map(x => ik(x, 1.15)).join('')}<span>1 dari 218</span></div>`;
const bukaEmail = (subjek, isi) => `${alatEmail}<div class="em-isi"><h1>${aman(subjek)}<span>Kotak Masuk ×</span></h1>${isi}</div>`;
function balasEmail(jam, subjek, kepada, isi, baris, o = {}) {
  let ketik;
  const gambar = () => {
    const ada = $('.toast');
    if ($('.em-ket') && S.id === o.id) $('.em-ket').innerHTML = aman(ketik.teks) + K;
    else { kotakEmail(jam, bukaEmail(subjek, `${isi}<div class="em-balas"><div class="em-ke">${ik('balas', 1)}${ik('bawah', .8)}${aman(kepada)}</div><div class="em-ket">${aman(ketik.teks)}${K}</div><div class="em-krm"><button class="em-btn" id="kirim">Kirim</button>${ik('huruf', 1.1)}${ik('klip', 1.1)}${ik('senyum', 1.1)}</div></div>`)); if (ada) $('.isi').append(ada); }
    $('#kirim').onclick = () => { if (o.kirim && ketik.siap) o.kirim(); };
  };
  ketik = Pengetik(baris, { minimal: o.minimal, habis: o.habis, ubah: gambar });
  S.id = o.id; app.innerHTML = ''; S.ketik = ketik; S.enter = () => $('#kirim') && $('#kirim').click(); gambar();
}

/* ---- dokumen ---- */
function dokumen(jam, judul, hal, teks) {
  lap(jam, 'dokumen', ['loker', 'email'], `<div class="dk"><div class="dk-atas">${FAV.dokumen}<div><b>${aman(judul)}</b><nav><span>File</span><span>Edit</span><span>Tampilan</span><span>Sisipkan</span><span>Format</span><span>Alat</span><span>Bantuan</span></nav></div><div class="r">${ik('jam', 1.3)}<span>${ik('gembok', 1)}Bagikan</span>${av(T.nama, RAKA)}</div></div>
  <div class="dk-alat">${ik('cari', 1)}${ik('balas', 1)}<i></i>100% ▾<i></i>Teks normal ▾<i></i>Times New Roman ▾<i></i>− 12 +<i></i><b>B</b><em>I</em><u>U</u><i></i>${ik('menu', 1)}</div>
  <div class="dk-area"><div class="dk-kertas" id="ker">${teks}</div></div>${hal ? `<div class="dk-hal"><span id="no">${hal}</span> dari ${T.skripsi.total}</div>` : ''}</div>`, judul);
}
const PARAGRAF = 'Penelitian ini menggunakan pendekatan kualitatif. Data dikumpulkan melalui wawancara dan pengamatan langsung. Hasil pengamatan dicatat, lalu dikelompokkan berdasarkan tema yang muncul. Setiap tema dibandingkan kembali dengan catatan awal supaya tidak ada temuan yang terlewat. ';

/* ---- chat: dipakai di web dan HP ---- */
const gelembung = m => `<div class="gb ${m[2] ? 'gw' : ''}">${m[3] ? `<div class="foto">${m[3]}</div>` : ''}${aman(m[0])}<small>${m[1]}${m[2] ? ik('ceklis2', .95) : ''}</small></div>`;
const LOGOK = `<div class="logo-k">${aman(T.klien.logo)}</div>`;
function chatWeb(jam, pesan, siapKirim, malam) {
  const k = T.klien, akhir = pesan[pesan.length - 1];
  lap(jam, 'chat', ['desain', 'loker'], `<div class="cw"><div class="cw-rel">${ik('pesan', 1.35)}${ik('jam', 1.35)}${ik('orang2', 1.35)}</div><div class="cw-dft"><h1>Chat</h1><div class="cr">${ik('cari', 1)}Cari atau mulai chat baru</div>
  <div class="cw-org on baru">${av(k.nama, '#a0694b')}<div><p>${aman(k.nama)}<small>${akhir[1]}</small></p><span>${aman(akhir[0])}</span></div></div>
  <div class="cw-org">${av('Ibu', T.ibu.warna)}<div><p>Ibu<small>${malam ? T.jam['4a'] : 'Kemarin'}</small></p><span>${malam ? aman(T.ibu.jawab) : 'Iya, Bu.'}</span></div></div>
  <div class="cw-org">${av('Dimas', T.dimas.warna)}<div><p>Dimas<small>${malam ? T.dimas.pulang[1] : 'Kemarin'}</small></p><span>${malam ? aman(T.dimas.pulang[0]) : 'Sip, Rak.'}</span></div></div>
  <div class="cw-org">${av('Bimbingan', '#4f7a78')}<div><p>Bimbingan Skripsi<small>Jumat</small></p><span>Jangan lupa bab 3 ya, semuanya.</span></div></div></div>
  <div class="cw-obr"><header>${av(k.nama, '#a0694b')}${aman(k.nama)}<span>${ik('video', 1.3)}${ik('cari', 1.3)}${ik('titik3', 1.3)}</span></header><div class="pesan latar"><div class="hari">Hari ini</div>${pesan.map(gelembung).join('')}</div>
  <div class="cw-tls">${ik('tambah', 1.4)}${siapKirim ? `<div class="file">${ik('berkas', 1.1)}${aman(k.file)}</div><button id="kirim">${ik('kirim', 1.5)}</button>` : `<div>Ketik pesan</div>${ik('mik', 1.4)}`}</div></div></div>`);
}

/* ================= DAFTAR LAYAR ================= */
const L = {
  L2: () => dokumen(T.jam[2], 'Dokumen tanpa judul', 0, K),
  L3: () => loker(LOWONGAN.indonesia, T.jam[3], 'desainer', 'Indonesia · 128 hasil'),
  L3K: () => {
    const p = [...T.klien.lama, T.klien.pesan3]; let kirim = false;
    const g = siap => { chatWeb(T.jam['3k'], p, siap); $('[data-tab=desain]').onclick = () => desain(); if ($('#kirim')) $('#kirim').onclick = S.cue; };
    const desain = () => {
      let besar = false;
      lap(T.jam['3k'], 'desain', ['chat', 'loker'], `<div class="ds"><aside><b>Logo Senja</b>Halaman<h5>Lapisan</h5><div class="lp">${ik('bingkai', 1)}Logo utama</div><div class="lp on" style="padding-left:1.4rem">${ik('huruf', 1)}SENJA</div><div class="lp" style="padding-left:1.4rem">${ik('kotak', 1)}Garis</div></aside>
      <div class="ds-kv"><div class="ds-art"><em>Logo utama</em><div class="ds-pilih">${LOGOK}<i></i><i></i><i></i><i></i></div></div></div>
      <aside><b>Desain</b><h5>Posisi</h5><div class="nl"><span><i>X</i>148</span><span><i>Y</i>96</span></div><h5>Ukuran</h5><div class="nl"><span><i>W</i><em id="w" style="font-style:normal">264</em></span><span><i>H</i><em id="h" style="font-style:normal">72</em></span></div><h5>Warna</h5><div class="nl"><span>23262B</span><span>D07A2D</span></div></aside>
      <div class="ds-alat"><span class="on">${ik('panah', 1.1)}</span><span>${ik('bingkai', 1.1)}</span><span>${ik('kotak', 1.1)}</span><span>${ik('pensil', 1.1)}</span><span>${ik('huruf', 1.1)}</span></div></div>`);
      const gede = () => { if (besar) return balik(); besar = true; $('.ds-pilih').style.transform = 'scale(1.18)'; $('#w').textContent = '312'; $('#h').textContent = '85'; };
      const balik = () => { S.cue = kirimkan; g(true); };
      $('.ds-pilih').onclick = () => { if (!besar) gede(); }; $('[data-tab=chat]').onclick = () => { if (besar) balik(); }; S.cue = gede;
    };
    const kirimkan = () => { if (kirim) return; kirim = true; p.push([T.klien.file, T.jam['3k'], 1, LOGOK]); S.cue = null; g(false); };
    S.cue = desain; g(false);
  },
  L4S: () => { lap(T.jam[4], 'sia', ['dokumen', 'email'], `<div class="sia"><div class="kop">Sistem Informasi Akademik</div><table><tr><td>Nama</td><td>${aman(T.nama)}</td></tr><tr><td>Mata kuliah</td><td>Skripsi</td></tr><tr><td>Bagian</td><td>${T.sia.bab}</td></tr><tr><td>Status</td><td><span class="rev">${T.sia.status}</span></td></tr></table></div>`); S.cue = () => buka('L4T'); $('.tab.on').lastElementChild.onclick = S.cue; },
  L4T: () => {
    let n = 40, tekan = 0, no = T.skripsi.mulai; const semua = PARAGRAF.repeat(3);
    dokumen(T.jam[4], T.skripsi.file, no, '');
    const g = () => { $('#ker').innerHTML = aman(semua.slice(0, n)) + K; $('#no').textContent = no; }; g();
    S.ketik = { huruf() { n += 2; tekan++; if (tekan % 30 === 0 && no < T.skripsi.sampai) { no++; n = 2; } if (n > semua.length) n = 40; g(); }, hapus() { n = Math.max(0, n - 1); g(); } };
    S.cue = () => buka('L4I');
  },
  L4I: () => {
    const g = (muter, info) => {
      kotakEmail(T.jam[4], `<div class="em-alat"><i class="em-kotak"></i><button id="r" class="${muter ? 'mutar' : ''}">${ik('ulang', 1.2)}</button>${ik('titik3', 1.15)}<span>1–${T.konfirmasi.length} dari ${T.konfirmasi.length}</span></div>
      <div class="em-kat"><div class="on">${ik('kotakmasuk', 1.15)}Utama</div><div>${ik('orang2', 1.15)}Sosial</div><div>${ik('simpan', 1.15)}Promosi</div></div>
      ${T.konfirmasi.map(x => `<div class="em-baris"><i class="em-kotak"></i>${ik('bintang', 1.1)}<b>Chain-in</b><span><u>Lamaran Anda terkirim ke ${aman(x[0])}</u> - Perusahaan akan menghubungi Anda</span>${x[1]}</div>`).join('')}
      ${info ? '<div class="em-snack">Tidak ada email baru</div>' : ''}`, 0, ['loker', 'dokumen']);
      $('#r').onclick = muat;
    };
    const muat = () => { g(1); nanti(() => g(0, 1), 1.2); }; g(0); S.cue = muat;
  },
  L5: () => loker({ ...LOWONGAN.eropa, en: true }, T.jam[5], 'designer', 'Eropa · 2.416 hasil', () => { S.cue = null; nanti(() => toast('email', T.london.dari, T.london.email1, () => buka('L5E')), T.jeda.emailLondon); }),
  L5E: () => balasEmail(T.jam['5e'], T.london.subjek, T.london.dari, surat(T.london, T.london.email1, T.london.jam1), [T.balasan5], { id:'L5E', minimal: T.balasan5Akhir.length, kirim() {
    S.ketik = S.enter = null;
    kotakEmail('20.00', bukaEmail(T.london.subjek, surat(T.london, T.london.email1, T.london.jam1) + suratRaka(T.balasan5Akhir, '20.00')));
    nanti(() => toast('email', T.london.dari, T.london.email2, () => buka('L6')), T.jeda.emailKedua);
  } }),
  L6: () => {
    const klien = () => { toast('chat', T.klien.nama, T.klien.pesan6[0], () => buka('L6K')); };
    const berlin = () => toast('email', T.berlin.dari, T.berlin.email, klien);
    balasEmail(T.jam[6], T.london.subjek, T.london.dari, surat(T.london, T.london.email2, T.london.jam2), T.percobaan6, { id:'L6', habis: () => nanti(berlin, T.jeda.emailBerlin) });
    S.cue = berlin;
  },
  L6B: () => { kotakEmail(T.jam['6b'], bukaEmail(T.berlin.subjek, surat(T.berlin, T.berlin.email, T.berlin.jam))); S.cue = () => toast('chat', T.klien.nama, T.klien.pesan6[0], () => buka('L6K')); },
  L6K: () => chatWeb(T.jam['6k'], [T.klien.pesan3, [T.klien.file, T.jam['3k'], 1, LOGOK], T.klien.pesan6], false, true),
  L7: () => {
    balasEmail(T.jam[7], T.london.subjek, T.london.dari, surat(T.london, T.london.email2, T.london.jam2), [' '], { id:'L7' }); S.ketik = null;
    document.body.insertAdjacentHTML('beforeend', '<div class="gelap"></div>'); const d = $('.gelap'); bersih.push(() => d.remove());
    const mati = () => { d.style.opacity = 1; d.style.pointerEvents = 'auto'; };
    const redup = () => { d.style.opacity = .6; S.cue = mati; nanti(mati, T.jeda.layarMati); };
    S.cue = redup; nanti(redup, T.jeda.layarMeredup);
  },
  L9: () => balasEmail(T.jam[9], T.london.subjek, T.london.dari, surat(T.london, T.london.email2, T.london.jam2), [T.jawaban9], { id:'L9' })
};

/* ================= HP ================= */
const stat = j => `<div class="stat">${j}<span>${ik('wifi', 1)}${ik('sinyal', 1)}${ik('baterai', 1)}</span></div>`;
const PAPAN = `<div class="papan"><div class="saran"><span>ya</span><span>oke</span><span>nanti</span></div>
<div class="br">${[...'qwertyuiop'].map(c => `<button data-k="h">${c}</button>`).join('')}</div><div class="br">${[...'asdfghjkl'].map(c => `<button data-k="h">${c}</button>`).join('')}</div>
<div class="br"><button class="ab" data-k="h">⇧</button>${[...'zxcvbnm'].map(c => `<button data-k="h">${c}</button>`).join('')}<button class="ab" data-k="d">${ik('hapus', 1.4)}</button></div>
<div class="br"><button class="ab" data-k="h">?123</button><button data-k="h">,</button><button class="sp" data-k="h">Indonesia</button><button data-k="h">.</button><button class="ab bl">${ik('kiri', 1.2)}</button></div></div>`;
function chatHP(o, jam, pesan, tulis, { jangan, jamKirim, online } = {}) {
  let terkirim = false; pesan = [...pesan];
  app.innerHTML = `<div class="hp">${stat(jam)}<div class="wa-kpl">${ik('kiri', 1.4)}${av(o.nama, o.warna)}<b>${aman(o.nama)}${online ? '<small>online</small>' : ''}</b><span>${ik('video', 1.45)}${ik('telepon', 1.35)}${ik('titik3', 1.35)}</span></div>
  <div class="pesan latar" id="psn"></div><div class="wa-tls latar"><div>${ik('senyum', 1.45)}<p id="tls"></p>${ik('klip', 1.4)}<span id="kmr">${ik('kamera', 1.4)}</span></div><button class="wa-krm" id="krm"></button></div>${PAPAN}</div>`;
  const g = () => {
    const t = terkirim ? '' : ketik.teks;
    $('#psn').innerHTML = `<div class="hari">Hari ini</div>${pesan.map(gelembung).join('')}`;
    $('#tls').className = t ? '' : 'ks'; $('#tls').innerHTML = t ? aman(t) + K : (terkirim ? 'Pesan' : K + 'Pesan');
    $('#kmr').style.display = t ? 'none' : ''; $('#krm').innerHTML = ik(t ? 'kirim' : 'mik', 1.45);
  };
  const kirim = () => { if (terkirim || jangan || !ketik.lengkap) return; pesan.push([ketik.teks, jamKirim || jam, 1]); terkirim = true; S.ketik = null; g(); };
  const ketik = Pengetik([tulis], { ubah: () => g() }); S.ketik = ketik; S.enter = kirim;
  app.querySelectorAll('[data-k]').forEach(b => b.onpointerdown = e => { e.preventDefault(); if (S.ketik) S.ketik[b.dataset.k === 'd' ? 'hapus' : 'huruf'](); });
  $('#krm').onclick = kirim; g();
}
function layarKunci(jam, judul, isi, lalu) {
  app.innerHTML = `<div class="kunci">${stat(jam)}<div class="bs">${jam}</div></div>`;
  const maju = () => { if ($('.nt')) return buka(lalu); $('.kunci').insertAdjacentHTML('beforeend', `<div class="nt">${FAV.chat}<div><b>${aman(judul)}</b> <small>· sekarang</small><br>${aman(isi)}</div></div>`); };
  S.cue = maju; app.firstChild.onclick = maju;
}
const D = T.dimas;
Object.assign(L, {
  H2: () => storyTeman(T.jam[2]),
  H3N: () => layarKunci(T.jam['3d'], D.nama, D.ajak[0], 'H3'),
  H3: () => chatHP(D, T.jam['3d'], [D.ajak], D.tolak[0], { jamKirim: D.tolak[1], online: true }),
  H4N: () => layarKunci(T.jam['4a'], T.ibu.nama, T.ibu.tanya[0], 'H4'),
  H4: () => chatHP(T.ibu, T.jam['4a'], [T.ibu.tanya], T.ibu.jawab, { online: true }),
  H5: () => { app.innerHTML = `<div class="hp">${stat(T.jam[5])}<div class="jd"><h1>Jam ${ik('titik3', 1.3)}</h1><div class="bs">${T.jam[5]}</div><div class="kt">Jakarta</div>${T.jamDunia.map(j => `<section><div><b>${j[0]}</b><small>${j[1]}</small></div><i>${j[2]}</i></section>`).join('')}</div><div class="jd-nav">${[['alarm','Alarm'],['jam','Jam',1],['pasir','Timer'],['stopw','Stopwatch']].map(x => `<div class="${x[2] ? 'on' : ''}"><span>${ik(x[0], 1.4)}</span>${x[1]}</div>`).join('')}</div></div>`; },
  H7: () => chatHP(D, T.jam[7], [D.ajak, D.tolak, D.pulang], D.batal, { jangan: true }),
  H9: () => chatHP(D, T.jam[9], [D.ajak, D.tolak, D.pulang], D.cerita),
  HG: () => { const gelap = () => app.innerHTML = '<div class="hitam"></div>'; gelap(); const f = () => { app.innerHTML = '<div class="hp"></div>'; nanti(gelap, 5); }; S.cue = f; nanti(f, T.jeda.hpNyala); }
});

/* ================= MENU ================= */
const MENU = [
  ['Laptop', [['L2','Adegan 2','Dokumen kosong'],['L3','Adegan 3','Tiga lowongan'],['L3K','Adegan 3','Klien: chat, desain logo, kirim'],['L4S','Adegan 4','SIA, BAB 3 REVISI'],['L4T','Adegan 4','Ngetik skripsi, hal. 31 ke 33'],['L4I','Adegan 4','Inbox, muat ulang'],['L5','Adegan 5','Tiga lowongan, lalu email London'],['L5E','Adegan 5','Balas London, hapus tanda seru'],['L6','Adegan 6','Tiga jawaban dihapus'],['L6B','Adegan 6','Email Berlin'],['L6K','Adegan 6','Klien: balik ke logo awal'],['L7','Adegan 7','Layar meredup lalu mati'],['L9','Adegan 9','Kalimat terakhir']]],
  ['HP', [['H2','Adegan 2','Story teman wisuda'],['H3N','Adegan 3','Notif Dimas di layar kunci'],['H3','Adegan 3','Tolak Dimas'],['H4N','Adegan 4A','Notif Ibu di layar kunci'],['H4','Adegan 4A','Balas Ibu'],['H5','Adegan 5','Jam dunia'],['H7','Adegan 7','Ketik ke Dimas, lalu hapus'],['H9','Adegan 9','Kirim ke Dimas'],['HG','Adegan 9','HP telungkup, menyala sendiri']]]
];
function menu() {
  app.innerHTML = `<div class="menu"><div><h1>Layar: Segelas Long Black</h1><p>Ketik tombol apa saja, teks yang benar keluar sendiri. <kbd>Backspace</kbd> menghapus. <kbd>Tab</kbd> memicu kejadian berikutnya. <kbd>Ctrl</kbd> + <kbd>0</kbd> mengulang dari awal. <kbd>Ctrl</kbd> + <kbd>M</kbd> kembali ke menu. Di HP, tahan pojok kiri atas untuk kembali ke menu.</p>
  ${MENU.map(([j, b]) => `<h2>${j}</h2><div class="g">${b.map(x => `<button data-b="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div>`).join('')}</div></div>`;
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const e = document.documentElement; if (e.requestFullscreen) e.requestFullscreen().catch(() => {}); buka(b.dataset.b); });
}
let kini = '';
function ukur() { document.documentElement.style.fontSize = kini[0] === 'L' ? 16 * T.ukuran * Math.min(innerWidth / 1440, innerHeight / 780) + 'px' : kini[0] === 'H' ? innerWidth / 390 * 16 + 'px' : ''; }
function buka(id) {
  bersih.forEach(f => f()); bersih = []; S = {}; kini = L[id] ? id : '';
  history.replaceState(null, '', '#' + kini); ukur(); (L[id] || menu)();
  if (kini[0] === 'H') { const s = document.createElement('div'); s.className = 'sudut'; let t; s.onpointerdown = () => t = setTimeout(() => buka(''), 900); s.onpointerup = s.onpointerleave = () => clearTimeout(t); document.body.append(s); bersih.push(() => s.remove()); }
}
addEventListener('resize', ukur);
addEventListener('hashchange', () => buka(location.hash.slice(1)));
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === '0') { e.preventDefault(); return buka(kini); }
  if (e.ctrlKey && e.key.toLowerCase() === 'm') { e.preventDefault(); return buka(''); }
  if (e.ctrlKey || e.metaKey || e.altKey || !kini) return;
  if (e.key === 'Tab') { e.preventDefault(); if (S.cue) S.cue(); }
  else if (e.key === 'Enter') { e.preventDefault(); if (S.enter) S.enter(); }
  else if (e.key === 'Backspace') { e.preventDefault(); if (S.ketik) S.ketik.hapus(); }
  else if (e.key.length === 1) { e.preventDefault(); if (!e.repeat && S.ketik) S.ketik.huruf(); }
});
buka(location.hash.slice(1));
