/* Ikon garis sederhana, digambar sendiri. ik('nama') menghasilkan SVG. */
const IKON = {
  cari:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  rumah:'<path fill="currentColor" d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
  orang2:'<g fill="currentColor"><circle cx="9" cy="8" r="4"/><path d="M1.5 20c0-4 3.300-6.500 7.500-6.500s7.500 2.500 7.500 6.500z"/><circle cx="17.500" cy="9" r="3"/><path d="M18 20h4.500c0-3.500-2-5.500-5-5.700 1 1.500 1.500 3.500.5 5.700z"/></g>',
  koper:'<path fill="currentColor" d="M8 6V4.500A1.500 1.500 0 0 1 9.500 3h5A1.500 1.500 0 0 1 16 4.500V6h5v6H3V6zm2 0h4V5h-4zM3 13.500h7v1.500h4v-1.500h7V20H3z"/>',
  pesan:'<path fill="currentColor" d="M3 4h18v13H11l-5 4v-4H3z"/>',
  lonceng:'<path fill="currentColor" d="M12 2a6.500 6.500 0 0 1 6.500 6.500V14l2 3h-17l2-3V8.500A6.500 6.500 0 0 1 12 2zm-2.500 16.500h5a2.500 2.500 0 0 1-5 0z"/>',
  kotak9:'<g fill="currentColor"><path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/></g>',
  bawah:'<path d="m6 9 6 6 6-6"/>', kiri:'<path d="M20 12H5m6-7-7 7 7 7"/>', kanan:'<path d="M4 12h15m-6-7 7 7-7 7"/>',
  tutup:'<path d="m6 6 12 12M18 6 6 18"/>', tambah:'<path d="M12 5v14M5 12h14"/>',
  ulang:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3v4.500H15"/>',
  titik3:'<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="12" cy="19" r="1.900"/></g>',
  titikH:'<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="19" cy="12" r="1.900"/></g>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', gembok:'<rect x="5.500" y="10.500" width="13" height="9.500" rx="1.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
  pensil:'<path d="M4 20l1-4.500L16 4.500 19.500 8 8.500 19z"/>', kotakmasuk:'<path d="M4 5h16v14H4zM4 14h5l1.500 2.500h3L15 14h5"/>',
  bintang:'<path d="m12 4 2.500 5.300 5.500.7-4 4 1 5.700-5-2.800-5 2.800 1-5.700-4-4 5.500-.7z"/>', jam:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.500 2"/>',
  terkirim:'<path d="M4 4.500 21 12 4 19.500 7 12zM7 12h14"/>', berkas:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  sampah:'<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13"/>', arsip:'<path d="M4 5h16v4H4zM5.500 9v11h13V9M12 12v5m-2.500-2.500L12 17l2.500-2.500"/>',
  balas:'<path d="M10 6 4 12l6 6M4 12h10a6 6 0 0 1 6 6"/>', klip:'<path d="m19 11-7.500 7.500a4.500 4.500 0 0 1-6.400-6.400L13 4.300a3 3 0 0 1 4.300 4.300L9.500 16.300a1.500 1.500 0 0 1-2.100-2.100l7-7"/>',
  senyum:'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14.500a4.500 4.500 0 0 0 7 0"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/>',
  kamera:'<path d="M4 8h4l1.500-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13.300" r="3.300"/>', video:'<path d="M3.500 7h11v10h-11zM14.500 11l6-3.500v9l-6-3.500z"/>',
  telepon:'<path d="M6 3.500h3.500L11 8 8.800 9.800a11 11 0 0 0 5.400 5.400L16 13l4.500 1.500V18a2.500 2.500 0 0 1-2.500 2.500A14.500 14.500 0 0 1 3.500 6 2.500 2.500 0 0 1 6 3.500z"/>',
  mik:'<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  kirim:'<path fill="currentColor" stroke="none" d="M3.500 20.500 21.500 12 3.500 3.500V10l12 2-12 2z"/>',
  ceklis2:'<path d="m2 12.500 4.500 4.500L16 7M10.500 16l1 1L21 7"/>', cek:'<path d="m5 12.500 4.500 4.500L19 7"/>',
  sinyal:'<path fill="currentColor" stroke="none" d="M21 4v16H4z"/>', wifi:'<path fill="currentColor" stroke="none" d="M12 20 1.500 8a16 16 0 0 1 21 0z"/>', baterai:'<path fill="currentColor" stroke="none" d="M7 5h3V3h4v2h3v17H7z"/>',
  alarm:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4.500l3 1.500M4 6l3-2.500M20 6l-3-2.500"/>', pasir:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>', stopw:'<circle cx="12" cy="14" r="7"/><path d="M12 14V9.500M9.500 3h5"/>',
  hapus:'<path d="M8.500 5.500H21v13H8.500L3 12zM12 9.500l5 5m0-5-5 5"/>', panah:'<path d="M5 3l5.500 16 2.500-6.500L19.500 10z"/>', kotak:'<path d="M5 5h14v14H5z"/>', huruf:'<path d="M5 7V5h14v2M12 5v14M9.500 19h5"/>', bingkai:'<path d="M8 3v18M16 3v18M3 8h18M3 16h18"/>',
  mini:'<path d="M6 12h12"/>', maks:'<path d="M6.5 6.5h11v11h-11z"/>', suara:'<path d="M4 9.5h3.500L12 6v12l-4.500-3.500H4zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', atas:'<path d="m6 15 6-6 6 6"/>', bat:'<path d="M3 8h15v8H3zM21 11v2"/><path fill="currentColor" stroke="none" d="M5 10h9v4H5z"/>', wifi2:'<path d="M3 9.500a13 13 0 0 1 18 0M6 13a8.500 8.500 0 0 1 12 0M9 16.300a4.200 4.200 0 0 1 6 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>',
  simpan:'<path d="M6.500 4h11v16.500L12 16l-5.500 4.500z"/>', buka:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', saring:'<path d="M4 7h16M7 12h10M10 17h4"/>'
};
const ik = (n, u = 1.5) => `<svg class="ik" style="width:${u}rem;height:${u}rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IKON[n] || ''}</svg>`;

/* Logo plesetan Chain-in: "in" jadi liontin kalung anjing. Kerja itu dirantai. */
const LOGO = `<svg class="logo-in" viewBox="0 0 157 68" role="img" aria-label="Chain-in"><path fill="none" stroke="#0a66c2" stroke-width="5" d="M20.5 40.5a10.5 10.5 0 1 0 0 15M29 60V33M29 51.5a6 6 0 0 1 12 0V60M60.5 43.5V60M69.5 43.5V60M78.5 60V43.5M78.5 51.5a6 6 0 0 1 12 0V60"/><circle cx="54" cy="51.8" r="6" fill="none" stroke="#0a66c2" stroke-width="5"/><circle cx="69.5" cy="38" r="3" fill="#0a66c2"/><path fill="#0a66c2" d="M97 49h9v5h-9z"/><g transform="translate(99)"><path fill="#0a66c2" fill-rule="evenodd" d="M4 11a26 9.5 0 0 1 52 0v7a26 9.5 0 0 1-52 0zM8 11.5a22 6 0 0 0 44 0a22 6 0 0 0-44 0z"/><path fill="#083b70" d="M8 11.5a22 6 0 0 1 44 0v2a22 6 0 0 0-44 0z"/><circle cx="9.5" cy="18.8" r="1.8" fill="#fff"/><circle cx="17" cy="21.8" r="1.8" fill="#fff"/><circle cx="43" cy="21.8" r="1.8" fill="#fff"/><circle cx="50.5" cy="18.8" r="1.8" fill="#fff"/><circle cx="30" cy="28.5" r="4" fill="none" stroke="#083b70" stroke-width="2.6"/><rect x="11" y="31" width="38" height="35" rx="5" fill="#0a66c2"/><circle cx="19.5" cy="38" r="3" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="5" d="M19.5 43.5V60M28.5 60V43.5M28.5 51.5a6 6 0 0 1 12 0V60"/></g></svg>`;
const LOGO_KECIL = `<svg viewBox="0 0 24 24" role="img" aria-label="Chain-in"><path fill="#0a66c2" fill-rule="evenodd" d="M.5 4.5a11.5 4.3 0 0 1 23 0v2.3a11.5 4.3 0 0 1-23 0zM4 3.5a8 1.7 0 0 0 16 0a8 1.7 0 0 0-16 0z"/><circle cx="3.3" cy="6.5" r="1.15" fill="#fff"/><circle cx="7.6" cy="7.8" r="1.15" fill="#fff"/><circle cx="16.4" cy="7.8" r="1.15" fill="#fff"/><circle cx="20.7" cy="6.5" r="1.15" fill="#fff"/><rect x="4" y="11.4" width="16" height="12.6" rx="2" fill="#0a66c2" stroke="#fff" stroke-width="1"/><path fill="#0a66c2" d="M10.7 10h2.6v2.5h-2.6z"/><circle cx="8" cy="14" r="1.25" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="2.2" d="M8 16V22M11.8 22V16M11.8 18.8a2.3 2.3 0 0 1 4.6 0V21.7"/></svg>`;
const FAV = {
  loker: LOGO_KECIL,
  email: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" fill="#c5402f"/><path d="m3 7 9 7 9-7" fill="none" stroke="#fff" stroke-width="2"/></svg>',
  dokumen: '<svg viewBox="0 0 24 24"><path d="M5 2h10l5 5v15H5z" fill="#3d7be0"/><path d="M8 11h9M8 14h9M8 17h6" stroke="#fff" stroke-width="1.600"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1-4.700 18.800L2 22l1.300-5A10 10 0 0 1 12 2z" fill="#22a45d"/><path d="M8 10h8M8 14h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  desain: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="5" fill="#e0603f"/><rect x="11" y="11" width="10" height="10" rx="2" fill="#7a56d6"/></svg>',
  mulai: '<svg viewBox="0 0 24 24" fill="#1573d1"><rect x="2.500" y="2.500" width="9" height="9" rx="1.500"/><rect x="12.500" y="2.500" width="9" height="9" rx="4"/><rect x="2.500" y="12.500" width="9" height="9" rx="4"/><rect x="12.500" y="12.500" width="9" height="9" rx="1.500"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M2 5h7l2 2.500h11V20H2z" fill="#e9a820"/><path d="M2 10h20v10H2z" fill="#ffd15c"/></svg>',
  browser: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#2f9e8f"/><path d="M12 12 3.500 17A10 10 0 0 0 12 22z" fill="#e07a3f"/><path d="M12 12v10a10 10 0 0 0 8.700-15z" fill="#f5bf2b"/><circle cx="12" cy="12" r="5.600" fill="#fff"/><circle cx="13.800" cy="13" r="2.700" fill="#1b1b1b"/></svg>',
  musik: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#8a4fd0"/><path d="M10 16.500V7l7-1.500V15" fill="none" stroke="#fff" stroke-width="1.800"/><circle cx="8.500" cy="16.500" r="2" fill="#fff"/><circle cx="15.500" cy="15" r="2" fill="#fff"/></svg>',
  sia: '<svg viewBox="0 0 24 24"><path d="M12 3 1.500 8.500 12 14l10.500-5.500z" fill="#28465c"/><path d="M6 12v5c3 3 9 3 12 0v-5" fill="#28465c"/></svg>'
};
