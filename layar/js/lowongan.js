/* =====================================================================
   ISI SITUS LOWONGAN. Semua perusahaan di sini fiktif.
   utama = yang dilamar Raka, urut.  lain = pengisi daftar, bisa diklik juga.
   ===================================================================== */
const LOWONGAN = {
  indonesia: {
    utama: [
      { judul:"Desainer Grafis", kantor:"Kanvasela", kota:"Jakarta Selatan, Jakarta, Indonesia", logo:"kanvas", waktu:"2 hari yang lalu", pelamar:"Lebih dari 100 pelamar", tipe:["Di kantor","Penuh waktu"], gaji:"Rp2.000.000/bulan", sorot:"Dibutuhkan 5 keahlian. Gaji Rp2.000.000 per bulan.", alumni:"2 alumni kampus Anda bekerja di sini",
        buka:["Kanvasela mencari desainer grafis untuk mengerjakan materi visual harian.","Kami tim kecil yang gerak cepat. Saking cepatnya, brief sering menyusul setelah desainnya jadi."],
        bagian:[
          ["Tanggung jawab",["Membuat desain untuk media sosial dan cetak","Menerjemahkan \"yang simpel tapi rame\" jadi gambar","Menggeser logo 2 piksel ke kiri, lalu mengembalikannya","Menjaga warna merah tetap merah di semua HP klien"]],
          ["5 keahlian yang dibutuhkan",["Bisa desain grafis","Bisa ilustrasi","Bisa animasi","Bisa edit foto","Bisa tersenyum saat mendengar kata \"revisi kecil\""]],
          ["Nilai plus",["Bisa membedakan putih, putih tulang, dan putih gading","Tidak memakai font lucu untuk surat resmi"]],
          ["Yang kami tawarkan",["Gaji Rp2.000.000, bersaing ketat dengan pengeluaran","Kursi ergonomis, siapa cepat dia dapat","Kopi sachet tanpa batas, air panas ambil sendiri"]] ],
        tentang:"Kanvasela berdiri sejak 2019 dan sudah menghasilkan lebih dari 4.000 desain. Sekitar 3.800 di antaranya bernama final." },
      { judul:"Videografer", kantor:"Layarupa", kota:"Bandung, Jawa Barat, Indonesia", logo:"layar", waktu:"5 hari yang lalu", pelamar:"86 pelamar", tipe:["Di kantor","Kontrak"], gaji:"Rp2.000.000/bulan", sorot:"Dibutuhkan 5 keahlian. Gaji Rp2.000.000 per bulan.", tanya:"Bersedia pindah ke Bandung?",
        buka:["Layarupa mencari videografer untuk produksi konten mingguan.","Lokasi kerja di Bandung. Udaranya sejuk, jadwalnya tidak."],
        bagian:[
          ["Tanggung jawab",["Merekam dan menyunting video","Mengoperasikan kamera, lampu, dan kadang payung","Mencari colokan sebelum mencari angle","Bilang \"sekali lagi ya\" sampai tujuh kali dengan sopan"]],
          ["5 keahlian yang dibutuhkan",["Bisa merekam","Bisa menyunting","Bisa menata lampu","Bisa merekam suara","Bisa menyetir mobil produksi"]],
          ["Nilai plus",["Punya tripod sendiri","Punya teman yang punya drone"]],
          ["Yang kami tawarkan",["Gaji Rp2.000.000, sudah termasuk uang makan, asal ingat makan","Pengalaman syuting jam 4 pagi","Kredit nama di akhir video, 0,4 detik"]] ],
        tentang:"Layarupa adalah rumah produksi di Bandung. Moto kami: nanti dibenerin di editing." },
      { judul:"Social Media Officer", kantor:"Obrolika", kota:"Jakarta, Indonesia", logo:"obrol", waktu:"1 minggu yang lalu", pelamar:"Lebih dari 200 pelamar", tipe:["Di kantor","Penuh waktu"], gaji:"Rp2.000.000/bulan", sorot:"Dibutuhkan 5 keahlian. Gaji Rp2.000.000 per bulan.",
        buka:["Obrolika mencari satu orang yang serba bisa.","Satu orang ya. Bukan lima. Kami sudah tanya bagian keuangan."],
        bagian:[
          ["5 keahlian yang dibutuhkan",["Bisa desain","Bisa video","Bisa foto","Bisa nulis","Bisa ngurus iklan"]],
          ["Tanggung jawab",["Membuat konten viral setiap hari, termasuk hari Minggu","Menaikkan pengikut dari 212 menjadi 1 juta sebelum akhir bulan","Mengelola 14 akun, salah satunya akun kucing direktur","Membalas komentar jam 2 pagi dengan ceria","Menghadiri rapat tentang kenapa kita kebanyakan rapat"]],
          ["Nilai plus",["Bisa jadi talent kalau talent-nya batal","Bisa benerin printer","Bisa mengangkat galon","Punya SIM A, SIM C, dan mobil"]],
          ["Yang kami tawarkan",["Gaji Rp2.000.000, Rp400.000 per keahlian","Suasana kekeluargaan, lengkap dengan dramanya","Jenjang karier yang jelas: dari sibuk menjadi sibuk banget","Snack hari Jumat, kalau target tercapai"]] ],
        tentang:"Obrolika adalah perusahaan komunikasi. Untuk pertanyaan, mohon tidak menelepon." }
    ],
    // judul, kantor, kota, logo, pembuka, isi
    lain: [
      ["Desainer Logo","Gedein Dikit Creative","Jakarta Selatan, Jakarta","gede","Kami percaya semua masalah desain selesai kalau logonya digedein dikit.",["Menggedein logo","Mengecilkan logo yang kegedean","Mengembalikan ke logo yang awal"]],
      ["Editor Video","Final Banget Studio","Jakarta Timur, Jakarta","final","Dicari editor untuk proyek yang sudah final. Sudah final banget. Tinggal revisi sedikit.",["Menguasai aplikasi penyuntingan video","Menamai file dengan rapi: final, final2, finalbanget","Sabar menunggu render 99%"]],
      ["Content Creator","Viral Kapan Ya","Depok, Jawa Barat","viral","Video kami bagus-bagus. Yang nonton belum.",["Punya ide segar setiap pagi","Tidak menangis melihat angka penonton","Bersedia joget kalau terpaksa"]],
      ["Penulis Caption","Titik Koma Agency","Jakarta Pusat, Jakarta","titik","Mencari penulis yang bisa merangkum semuanya dalam satu kalimat. Panjang juga boleh.",["Bisa menulis lucu tapi tetap profesional","Paham beda di sebagai awalan dan kata depan","Tidak alergi tanda baca"]],
      ["Barista, Pengalaman 5 Tahun, Usia Maksimal 19","Kopi Tubruk Lari","Bekasi, Jawa Barat","lari","Kedai kopi untuk orang yang buru-buru. Kopinya juga ikut buru-buru.",["Pengalaman minimal 5 tahun","Usia maksimal 19 tahun","Tidak usah dihitung"]],
      ["Staf Rapat","Grup Meeting Terus","Jakarta Barat, Jakarta","rapat","Posisi strategis untuk menghadiri rapat pagi, rapat siang, dan rapat persiapan rapat besok.",["Kuat duduk 6 jam","Bisa mengangguk pada saat yang tepat","Membuat notulen yang tidak akan dibaca"]],
      ["Project Manager","Deadline Kemarin","Tangerang, Banten","telat","Dibutuhkan segera. Sebenarnya dibutuhkan minggu lalu.",["Bisa membuat jadwal yang realistis","Bisa merelakan jadwal itu","Mahir mengetik \"mohon update ya\""]],
      ["Admin Serba Bisa","PT Maju Mundur Sejahtera","Jakarta Utara, Jakarta","maju","Perusahaan kami terus maju. Lalu mundur sedikit. Lalu maju lagi.",["Menguasai rumus dasar spreadsheet","Menemukan file yang disimpan orang lain","Tahu siapa yang memegang kunci gudang"]],
      ["Fotografer Produk","Jepret Dulu Bayar Nanti","Tangerang Selatan, Banten","jepret","Studio foto dengan sistem pembayaran yang penuh kejutan.",["Punya kamera sendiri","Punya kesabaran sendiri","Punya tabungan sendiri"]],
      ["Ilustrator","Garis Miring","Bogor, Jawa Barat","miring","Semua garis di sini miring. Itu gaya, bukan kesalahan.",["Bisa menggambar tangan","Bisa menjelaskan kenapa tangannya disembunyikan","Punya gaya yang khas"]],
      ["Magang, Dibayar Pengalaman","Cuan Nanti","Jakarta Selatan, Jakarta","cuan","Startup tahap awal. Sangat awal. Kantornya masih ruang tamu.",["Haus ilmu","Tidak haus gaji","Membawa laptop, kursi, dan bekal"]],
      ["Customer Service","Mohon Ditunggu Indonesia","Jakarta Timur, Jakarta","tunggu","Pelamar Anda berada di antrean nomor 47. Mohon tetap di halaman ini.",["Suara ramah","Hati kuat","Hafal lagu nada tunggu"]],
      ["Staf Entri Data","CV Ketik Manis","Cikarang, Jawa Barat","ketik","Mengetik dengan jari, tersenyum dengan hati.",["Mengetik 60 kata per menit","Teliti","Akrab dengan tombol Ctrl dan Z"]],
      ["Web Developer","Kantor Tidak Ditemukan","Lokasi 404, Indonesia","hantu","Halaman kantor kami sedang dalam perbaikan sejak 2021.",["Bisa HTML, CSS, dan JavaScript","Bisa bilang \"di laptop saya jalan\"","Tidak takut hari Jumat sore"]],
      ["Videografer Pernikahan","Sah Production","Jakarta Selatan, Jakarta","sah","Bekerja di hari bahagia orang lain, setiap Sabtu dan Minggu, selamanya.",["Bisa merekam sambil menahan lapar","Tidak ikut menangis saat sungkeman","Punya batik lebih dari dua"]],
      ["Admin Media Sosial","Balas Nanti Digital","Jakarta Pusat, Jakarta","nanti","Pesan Anda sudah kami baca. Terima kasih.",["Rajin membaca pesan","Bisa bercanda di kolom komentar","Tahu kapan harus berhenti bercanda"]]
    ],
    tawaran: ["Gaji dibicarakan nanti, nantinya kapan juga dibicarakan nanti","Suasana kerja santai tapi serius tapi santai","Parkir motor gratis, parkir mobil doa"]
  },
  eropa: {
    utama: [
      { judul:"Motion Designer", kantor:"Northlamp", kota:"London, England, United Kingdom", logo:"lampu", waktu:"3 jam yang lalu", pelamar:"41 pelamar", tipe:["Jarak jauh","Kontrak"],
        buka:["Northlamp is looking for a motion designer to join our small team.","We make short films about ordinary things. Kettles, buses, people waiting for buses."],
        bagian:[
          ["What you will do",["Design and animate short films","Work closely with directors and editors","Turn \"make it feel warmer\" into actual keyframes"]],
          ["What we are looking for",["A reel you are proud of","A good eye for small details","Comfortable working across time zones"]],
          ["Nice to have",["Opinions about easing curves","The ability to keep those opinions short"]],
          ["What we offer",["Remote work from anywhere with decent wifi","Quick replies, we actually read our inbox","Tea, but only if you visit"]] ],
        tentang:"Northlamp is a studio of nine people and one very old lamp." },
      { judul:"Video Editor", kantor:"Halbmond", kota:"Berlin, Germany", logo:"bulan", waktu:"1 hari yang lalu", pelamar:"73 pelamar", tipe:["Jarak jauh","Penuh waktu"],
        buka:["Halbmond is hiring a video editor for short documentaries.","We are serious about films and punctual about everything else."],
        bagian:[
          ["What you will do",["Edit interviews and observational footage","Work with sound and colour","Remove every \"um\" but keep the honest ones"]],
          ["What we are looking for",["Three years of editing experience","Fluent English, German is welcome","Files named in a way your future self can understand"]],
          ["What we offer",["A 38 hour week, and we mean it","Bread that is worth the flight"]] ],
        tentang:"Halbmond has produced documentaries in Berlin since 2011, mostly at night." },
      { judul:"Visual Designer", kantor:"Grachtwerk", kota:"Amsterdam, North Holland, Netherlands", logo:"rumah", waktu:"2 hari yang lalu", pelamar:"58 pelamar", tipe:["Jarak jauh","Penuh waktu"],
        buka:["Grachtwerk is looking for a visual designer.","Our office leans slightly to the left. Our grids do not."],
        bagian:[
          ["What you will do",["Design for screen and print","Build simple design systems","Say \"less\" in meetings, then show why"]],
          ["What we are looking for",["Fluent English","A clear portfolio","Good balance, on bikes and in layouts"]],
          ["What we offer",["Remote work","A bicycle if you visit","A second bicycle after the first one is stolen"]] ],
        tentang:"Grachtwerk is a design office on a canal. Please do not drop your phone." }
    ],
    lain: [
      ["Junior Designer, 10 Years Experience","Entry Level Ltd","London, United Kingdom","tangga","A perfect first job for someone who has already had several.",["10 years of experience","Fresh graduate","Both at once"]],
      ["Coffee Taster","Long & Blackwell","Manchester, United Kingdom","hitam","We take our coffee slowly. Water first.",["A calm palate","No rushing","Tolerates bitterness"]],
      ["Brand Designer","Make It Pop Studio","Dublin, Ireland","pop","You know what pop means. If you do, please tell us.",["Can make it pop","Can make it pop more","Can make it pop less"]],
      ["Video Editor","Final Final v7","Hamburg, Germany","v7","The project is finished. We just need someone to finish it.",["Strong file management","Stronger nerves","Knows which v7 is the real v7"]],
      ["Motion Designer","Wiggle Wiggle","Bristol, United Kingdom","goyang","If it stands still, we have failed.",["Keyframes","More keyframes","A healthy fear of looping gifs"]],
      ["Typographer","Kern & Sons","Leeds, United Kingdom","kern","Family business. Closely spaced since 1974.",["Notices bad spacing on menus","Cannot unsee it","Has tried"]],
      ["Meeting Coordinator","This Could Be An Email","Berlin, Germany","surel","The interview will be a meeting. The job will be about avoiding them.",["Writes clear emails","Declines politely","Keeps it under five lines"]],
      ["Strategist","Second Thoughts","Edinburgh, United Kingdom","mikir","We were going to post this last week, but then we thought about it.",["Thinks deeply","Then thinks again","Decides by Friday, maybe"]],
      ["Location Photographer","Always Cloudy","Rotterdam, Netherlands","awan","Soft light, every day, whether you want it or not.",["Owns a rain jacket","Owns a second rain jacket","Patience"]],
      ["Pixel Retoucher","One Pixel Left","Copenhagen, Denmark","piksel","Something in our logo is off by one pixel. We cannot find it.",["Sharp eyes","A large monitor","Good sleep"]],
      ["Subtitle Editor","Inaudible Media","Vienna, Austria","budek","[music playing] [door closes] [job opening]",["Listens carefully","Types quickly","Knows when to write [sighs]"]],
      ["Bike Lane Photographer","Fiets Eerst","Utrecht, Netherlands","sepeda","The job is simple. Stand still in a place where nobody else does.",["Quick reflexes","A bell","Travel insurance"]]
    ],
    tawaran: ["Flexible hours, all of them","A friendly team in several time zones","Biscuits on arrival"]
  }
};
