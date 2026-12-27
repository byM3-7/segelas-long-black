/* =====================================================================
   SEMUA TEKS DI LAYAR ADA DI FILE INI. Ganti di sini, simpan, muat ulang.
   ===================================================================== */
const TEKS = {
  nama: "Raka",

  // Besar tampilan laptop. 1 = ukuran asli. Naikkan kalau kurang kebaca di kamera.
  ukuran: 1.2,

  // Jam di pojok layar per adegan
  jam: { 2:"15.20", 3:"15.40", "3k":"16.10", "3d":"16.22", 4:"17.40", "4a":"17.50", 5:"19.50", "5e":"19.58", 6:"20.05", "6b":"20.11", "6k":"20.12", 7:"21.10", 9:"21.50" },

  // Tanggal di pojok kanan bawah. Kosong = tidak tampil, biar tidak kelihatan hari Minggu.
  tanggal: "",

  // Jeda sebelum sesuatu muncul sendiri, dalam detik
  jeda: { lokerBerikut: 1, emailLondon: 4, emailKedua: 3, emailBerlin: 5, layarMeredup: 6, layarMati: 4, hpNyala: 10 },

  /* ---------- Situs lowongan "Chain-in", isinya di lowongan.js ---------- */
  cv: "CV_Raka_2026_final.pdf",
  gelar: "Mahasiswa tingkat akhir",

  /* ---------- Email ---------- */
  // adegan 4: tujuh konfirmasi lamaran, belum ada satu pun balasan
  konfirmasi: [["Viral Kapan Ya","16.08"],["Final Banget Studio","16.02"],["Gedein Dikit Creative","15.57"],["Titik Koma Agency","15.53"],["Obrolika","15.49"],["Layarupa","15.45"],["Kanvasela","15.42"]],
  london: { dari:"Northlamp", alamat:"hello@northlamp.london", warna:"#1f3f77", subjek:"Motion Designer, your application",
    email1:"Hi Raka, love your reel. Are you around for a quick question?", jam1:"19.58",
    email2:"Great. In one sentence: what do you do best?", jam2:"20.03" },
  berlin: { dari:"Halbmond", alamat:"jobs@halbmond.berlin", warna:"#a8322d", subjek:"Your application at Halbmond", email:"We have decided to move forward with other candidates.", jam:"20.11" },

  // USULAN, tunggu ACC. Hapus empat tanda seru, sisa satu.
  balasan5: "Yes, of course. Ask me anything!!!!!",
  balasan5Akhir: "Yes, of course. Ask me anything!",
  percobaan6: ["I am a designer", "I make videos", "I can do anything"],
  // BELUM DIPUTUSKAN. Masih kalimat dari naskah lama.
  jawaban9: "I notice small things, and I make people see them.",

  /* ---------- Klien ---------- */
  klien: { nama:"Mbak Sari (Logo)", logo:"SENJA", file:"logo_senja_final_7.png",
    lama:[["Kak, ini revisi yang kemarin ya.","14.02",1],["Oke Kak, aku cek dulu ya.","14.10"]],
    pesan3:["Kak, logonya digedein dikit ya.","16.10"], pesan6:["Kak, balik ke logo yang awal aja ya.","20.12"] },

  /* ---------- Skripsi dan SIA ---------- */
  sia: { bab:"BAB 3", status:"REVISI" },
  skripsi: { file:"Skripsi_Raka_BAB3_revisi", mulai:31, sampai:33, total:48 },

  /* ---------- Chat di HP ---------- */
  dimas: { nama:"Dimas", warna:"#6b7fa3",
    ajak:["Rak, gue deket situ. Ngopi bentar?","16.22"],
    tolak:["Nanti ya, lagi produktif nih.","16.23",1],
    pulang:["Oke, santai. Gue balik duluan ya.","16.24"],
    batal:"Masih di sekitar sini?",
    cerita:"Lo ada waktu nggak? Gue pengen cerita." },
  ibu: { nama:"Ibu", warna:"#b0705f", tanya:["Jangan lupa makan, Nak. Gimana Skripsinya? Udah selesai?","17.50"], jawab:"Masih revisi, Bu." },
  jamDunia: [["London","7 jam lebih lambat","12.50"],["Berlin","6 jam lebih lambat","13.50"]]
};
