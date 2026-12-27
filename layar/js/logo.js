/* Logo perusahaan fiktif, digambar sendiri. Kotak 48 x 48. */
const mt = (x, y, r = 4, dx = 1, dy = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + dx}" cy="${y + dy}" r="${r * 0.5}" fill="#1b1b1b"/>`;
const sny = (x, y, l = 5, w = '#1b1b1b') => `<path d="M${x - l} ${y}q${l} ${l} ${l * 2} 0" fill="none" stroke="${w}" stroke-width="2" stroke-linecap="round"/>`;
const sdh = (x, y, l = 5, w = '#1b1b1b') => `<path d="M${x - l} ${y}q${l} ${-l} ${l * 2} 0" fill="none" stroke="${w}" stroke-width="2" stroke-linecap="round"/>`;
const hrf = (t, x, y, s, w = '#fff') => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-weight="900" font-size="${s}" fill="${w}" text-anchor="middle">${t}</text>`;
const grs = (d, w = '#fff', t = 3) => `<path d="${d}" fill="none" stroke="${w}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`;

const LOGO_PT = {
  kanvas: ['#f3b23c', `<path d="M24 8C12 8 6 16 6 25s8 15 15 15c5 0 2-6 7-7s14 1 14-9S35 8 24 8z" fill="#fff6e3"/><circle cx="14" cy="31" r="3" fill="#d8472b"/><circle cx="35" cy="26" r="3" fill="#3566c9"/>${mt(18, 20)}${mt(29, 19)}`],
  layar: ['#2d6a5a', `${grs('M17 6l7 8 7-8')}<rect x="7" y="14" width="34" height="25" rx="5" fill="#f4e9d0"/>${mt(18, 24)}${mt(30, 24)}${sny(24, 31)}`],
  obrol: ['#7a3e8e', `<path d="M6 8h30v20H20l-8 8v-8H6z" fill="#fff"/><path d="M42 20v20h-4v6l-7-6H20v-8h18V20z" fill="#d9b6e6"/>${mt(16, 17, 3.5)}${mt(27, 17, 3.5, -1)}<ellipse cx="21" cy="24" rx="4" ry="2.5" fill="#1b1b1b"/>`],
  maju: ['#20639b', `<path d="M4 24l12-11v7h16v-7l12 11-12 11v-7H16v7z" fill="#fff"/>${mt(20, 24, 3.2, -1, 0)}${mt(28, 24, 3.2, 1, 0)}`],
  rapat: ['#52606d', `<circle cx="24" cy="26" r="9" fill="#e9c46a"/>${[[24,10],[38,18],[38,34],[24,42],[10,34],[10,18]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff"/>`).join('')}${hrf('z', 24, 31, 13, '#52606d')}`],
  lari: ['#7b4b2a', `<path d="M11 12h22v11a10 10 0 0 1-22 0z" fill="#fff"/>${grs('M33 14h4a4 4 0 0 1 0 8h-4')}${grs('M18 33l-7 5m0 0-4-2M27 33l5 4-1 6')}${mt(18, 19, 3)}${mt(27, 19, 3)}`],
  cuan: ['#2a9d5c', `<circle cx="24" cy="24" r="16" fill="#f7cf46" stroke="#c99a14" stroke-width="2"/>${mt(18, 21)}${mt(30, 21)}${sdh(24, 33)}`],
  jepret: ['#d1495b', `<path d="M6 15h9l3-5h12l3 5h9v24H6z" fill="#2b2d42"/><circle cx="24" cy="27" r="9" fill="#fff"/>${grs('M18 27q6 5 12 0', '#2b2d42')}<circle cx="37" cy="20" r="2" fill="#f7cf46"/>`],
  final: ['#264653', `<path d="M5 12h14l4 5h20v23H5z" fill="#f4a261"/>${hrf('v9', 24, 35, 17, '#264653')}`],
  gede: ['#e76f51', `${hrf('a', 10, 37, 13)}${hrf('A', 31, 40, 45)}${mt(27, 27, 2.5)}${mt(35, 27, 2.5)}`],
  viral: ['#1d3557', `${grs('M6 8v32h36', '#8da3bd', 2)}${grs('M10 34h22l3 1 5 0', '#ff6b6b')}${mt(21, 20)}${mt(32, 20)}${sdh(26.5, 29, 4, '#fff')}`],
  titik: ['#6a4c93', `<circle cx="18" cy="17" r="5" fill="#fff"/>${grs('M20 30q0 6-5 9', '#fff', 6)}${grs('M29 12q10 12 0 25', '#fff', 5)}`],
  miring: ['#3d9a8b', `<g transform="rotate(24 24 24)"><rect x="17" y="3" width="14" height="42" rx="7" fill="#fff"/>${mt(21, 16, 3)}${mt(28, 16, 3)}<circle cx="24" cy="24" r="2" fill="#1b1b1b"/></g>`],
  tunggu: ['#457b9d', `${grs('M10 28v-6a14 14 0 0 1 28 0v6')}<rect x="6" y="25" width="8" height="12" rx="3" fill="#fff"/><rect x="34" y="25" width="8" height="12" rx="3" fill="#fff"/>${mt(19, 25, 3)}${mt(29, 25, 3)}${grs('M20 35h8')}`],
  ketik: ['#e07a9b', `<rect x="7" y="9" width="34" height="33" rx="6" fill="#b5496c"/><rect x="10" y="7" width="28" height="27" rx="5" fill="#fff"/>${mt(19, 17, 3.5)}${mt(29, 17, 3.5)}${sny(24, 25)}`],
  telat: ['#c1121f', `<rect x="8" y="16" width="32" height="26" rx="3" fill="#fff"/><path d="M8 16h32v7H8z" fill="#1b1b1b"/><path d="M16 14c-3-6 3-7 2-11 5 2 5 5 6 6 0-3 2-4 2-6 5 4 6 8 4 11z" fill="#ffb703"/>${hrf('-1', 24, 38, 14, '#c1121f')}`],
  hantu: ['#4a4e69', `<path d="M10 42V22a14 14 0 0 1 28 0v20l-5-4-4 4-5-4-5 4-4-4z" fill="#fff"/><circle cx="19" cy="22" r="3" fill="#1b1b1b"/><circle cx="29" cy="22" r="3" fill="#1b1b1b"/><ellipse cx="24" cy="30" rx="3" ry="4" fill="#1b1b1b"/>`],
  sah: ['#b56576', `<circle cx="18" cy="27" r="11" fill="none" stroke="#ffd97d" stroke-width="4"/><circle cx="30" cy="27" r="11" fill="none" stroke="#fff" stroke-width="4"/><path d="M30 6l5 5-5 5-5-5z" fill="#bde0fe"/>`],
  nanti: ['#168aad', `${grs('M5 26l8 8 15-18M20 32l2 2 15-18', '#fff', 4)}${hrf('z', 39, 38, 13)}${hrf('z', 44, 30, 9)}`],
  lampu: ['#1f3f77', `<path d="M24 6a13 13 0 0 1 7 24v4H17v-4A13 13 0 0 1 24 6z" fill="#ffd166"/><path d="M18 36h12v3a6 6 0 0 1-12 0z" fill="#fff"/>${mt(19, 19, 3)}${mt(29, 19, 3)}`],
  bulan: ['#a8322d', `<path d="M31 6a18 18 0 1 0 0 36 21 21 0 0 1 0-36z" fill="#fff1d0"/>${grs('M14 23q3 3 6 0', '#1b1b1b', 2)}${hrf('z', 35, 24, 12)}${hrf('z', 41, 16, 9)}`],
  rumah: ['#b7791f', `<path d="M12 42V16h5v-5h4V6h6v5h4v5h5v26z" fill="#fff"/>${mt(19, 24, 3)}${mt(29, 24, 3)}<path d="M20 42v-9h8v9z" fill="#7c4a03"/>${grs('M4 44q5-4 10 0t10 0 10 0 10 0', '#8ecae6', 2.5)}`],
  tangga: ['#5a189a', `${grs('M15 5v38M33 5v38M15 11h18M15 18h18')}${mt(20, 33, 3, 0, -1)}${mt(28, 33, 3, 0, -1)}`],
  hitam: ['#e9dcc9', `<path d="M9 14h25v13a12 12 0 0 1-25 0z" fill="#1b1b1b"/>${grs('M34 17h3a5 5 0 0 1 0 10h-3', '#1b1b1b')}${mt(17, 23, 3)}${mt(26, 23, 3)}${grs('M17 9q-2-3 0-5M25 9q-2-3 0-5', '#8a7a66', 2)}`],
  mikir: ['#0077b6', `<path d="M14 32a9 9 0 0 1-2-17 11 11 0 0 1 21-2 9 9 0 0 1 2 18z" fill="#fff"/><circle cx="14" cy="38" r="3" fill="#fff"/><circle cx="9" cy="43" r="2" fill="#fff"/>${hrf('?!', 24, 29, 16, '#0077b6')}`],
  surel: ['#386641', `<rect x="5" y="12" width="38" height="26" rx="3" fill="#fff"/>${grs('M6 14l18 13 18-13', '#386641', 2.5)}${mt(17, 32, 3)}${mt(31, 32, 3, -1)}`],
  kern: ['#212529', `${hrf('K', 10, 32, 22)}${hrf('RN', 34, 32, 18)}${grs('M18 40h5M18 37v6M23 37v6', '#ff6b6b', 1.5)}`],
  awan: ['#8d99ae', `<path d="M13 30a8 8 0 0 1 0-16 11 11 0 0 1 20-1 8.5 8.5 0 0 1 2 17z" fill="#fff"/>${mt(19, 21, 3)}${mt(29, 21, 3)}${grs('M15 36l-2 6M24 36l-2 6M33 36l-2 6', '#cfe8ff', 2.5)}`],
  goyang: ['#ff7b00', `${grs('M5 32q5-14 10 0t10 0 10 0 8-7', '#fff', 6)}${mt(13, 14)}${mt(24, 14)}`],
  v7: ['#111827', `<rect x="5" y="9" width="38" height="30" fill="#f8fafc"/>${[8,16,24,32].map(x => `<rect x="${x}" y="11" width="5" height="4" fill="#111827"/><rect x="${x}" y="33" width="5" height="4" fill="#111827"/>`).join('')}${hrf('v7', 24, 30, 15, '#111827')}`],
  piksel: ['#06a77d', `${[0,1,2].map(a => [0,1,2].map(b => a === 2 && b === 0 ? '' : `<rect x="${7 + a * 10}" y="${15 + b * 10}" width="8.5" height="8.5" fill="#fff"/>`).join('')).join('')}<rect x="35" y="5" width="8.5" height="8.5" fill="#fff" transform="rotate(20 39 9)"/>`],
  pop: ['#ef476f', `<path d="M24 3l5 10 11-4-4 11 10 5-10 5 4 11-11-4-5 10-5-10-11 4 4-11-10-5 10-5L8 9l11 4z" fill="#ffd166"/>${mt(19, 23)}${mt(30, 23)}`],
  budek: ['#3a3a3a', `${hrf('[', 9, 33, 30)}${hrf(']', 39, 33, 30)}${mt(19, 22, 3)}${mt(29, 22, 3)}${grs('M19 31h10')}`],
  sepeda: ['#fb8500', `<circle cx="13" cy="31" r="8" fill="none" stroke="#fff" stroke-width="3"/><circle cx="35" cy="31" r="8" fill="none" stroke="#fff" stroke-width="3"/>${grs('M13 31l7-14h11l4 14M20 17l6 14h-13M31 17l-2-5h5M17 15h6', '#fff', 2.5)}`]
};
const logoPT = (n, k = '') => { const l = LOGO_PT[n] || ['#7b8794', '']; return `<svg class="lk-pt ${k}" viewBox="0 0 48 48" style="background:${l[0]}">${l[1]}</svg>`; };
