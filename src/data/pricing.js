export const pricingData = {
  website: {
    title: "Paket Pembuatan Website",
    theme: "cyan",
    badgeClass: "cyan",
    packages: [
      {
        id: "web-starter",
        name: "Starter Landing Page",
        badge: "UMKM & Personal",
        price: "499.000",
        period: "sekali bayar",
        description: "Cocok untuk promosi satu produk, portofolio pribadi, atau landing page UMKM agar cepat closing.",
        features: [
          "1 Halaman Landing Page Panjang (Single Page)",
          "Desain Modern & Mobile Responsive",
          "Integrasi Tombol WhatsApp Direct Order",
          "Free Domain .my.id / Subdomain (1 Tahun)",
          "Hosting Cloud Super Cepat & SSL Aman",
          "Revisi 2x",
          "Pengerjaan 2-3 Hari Kerja"
        ],
        isPopular: false,
        btnText: "Pilih Paket Starter",
        btnClass: "btn-outline"
      },
      {
        id: "web-business",
        name: "Business Pro",
        badge: "Paling Populer ⭐",
        price: "999.000",
        period: "sekali bayar",
        description: "Solusi lengkap untuk perusahaan, klinik, konsultan, atau bisnis yang ingin tampil kredibel & profesional.",
        features: [
          "Hingga 5 Halaman (Home, About, Layanan, Galeri, Kontak)",
          "Desain Eksklusif Custom Sesuai Brand",
          "Free Domain .com (1 Tahun)",
          "Integrasi Form Kontak & Email Bisnis",
          "SEO Optimization Dasar (Muncul di Google)",
          "Speed Optimization Skor 90+",
          "Revisi Minor Tanpa Batas (Bebas Revisi)",
          "Pengerjaan 3-5 Hari Kerja"
        ],
        isPopular: true,
        btnText: "Pesan Paket Business Pro",
        btnClass: "btn-primary"
      },
      {
        id: "web-custom",
        name: "Custom E-Commerce / Web App",
        badge: "Fitur Lengkap",
        price: "1.999.000",
        period: "sekali bayar",
        description: "Website toko online katalog produk, booking system, dashboard admin, atau web app custom.",
        features: [
          "Halaman Multi-Page & Katalog Produk",
          "Sistem Keranjang Belanja / Hitung Ongkir / WA Checkout",
          "Admin Dashboard / CMS Kelola Konten Sendiri",
          "Free Domain .com & High Performance Server (1 Tahun)",
          "Integrasi Multi-Payment Gateway (Opsional)",
          "Panduan & Video Tutorial Pengelolaan",
          "Garansi Maintenance 3 Bulan",
          "Pengerjaan 7-14 Hari Kerja"
        ],
        isPopular: false,
        btnText: "Konsultasi Paket Custom",
        btnClass: "btn-outline"
      }
    ],
    calculatorOptions: [
      { id: "opt-domain-com", name: "Upgrade Domain .com Eksklusif", price: 150000, default: false },
      { id: "opt-page-extra", name: "Tambah 1 Halaman Ekstra", price: 100000, default: false },
      { id: "opt-seo-advanced", name: "Optimasi SEO Lanjutan & Google Maps Setup", price: 200000, default: false },
      { id: "opt-express-web", name: "Pengerjaan Kilat Express (24 Jam Selesai)", price: 250000, default: false },
      { id: "opt-copywriting", name: "Pembuatan Konten & Copywriting Iklan", price: 150000, default: false }
    ]
  },
  "undangan-digital": {
    title: "Paket Undangan Digital",
    theme: "gold",
    badgeClass: "gold",
    packages: [
      {
        id: "invite-silver",
        name: "Silver Basic",
        badge: "Hemat & Simpel",
        price: "99.000",
        period: "sekali bayar",
        description: "Pilihan hemat untuk undangan web bersih dengan fitur-fitur esensial yang elegan.",
        features: [
          "1 Desain Tema Elegan Pilihan",
          "Nama Tamu Undangan Unlimited",
          "Informasi Acara (Akad & Resepsi)",
          "Penunjuk Lokasi Google Maps",
          "Hitung Mundur Acara (Countdown)",
          "Amplop Digital / Rekening Hadiah (1 Rekening)",
          "Masa Aktif 3 Bulan"
        ],
        isPopular: false,
        btnText: "Pilih Paket Silver",
        btnClass: "btn-outline"
      },
      {
        id: "invite-gold",
        name: "Gold Premium",
        badge: "Terfavorit ⭐",
        price: "179.000",
        period: "sekali bayar",
        description: "Paket terfavorit calon pengantin! Fitur lengkap, interaktif, musik romantis, dan galeri foto.",
        features: [
          "Bebas Pilih dari Semua Tema Premium",
          "Nama Tamu Undangan Unlimited + WhatsApp Share Generator",
          "Audio Musik Latar (Bisa Request Lagu Favorit)",
          "Galeri Foto (Hingga 10 Foto) & Cerita Cinta (Love Story)",
          "Formulir Konfirmasi Kehadiran (RSVP) & Doa Ucapan",
          "Amplop Digital / Multi-Rekening & QRIS",
          "Navigasi Google Maps & Kalender Reminder",
          "Masa Aktif 6 Bulan & Revisi Bebas"
        ],
        isPopular: true,
        btnText: "Pesan Paket Gold",
        btnClass: "btn-gold"
      },
      {
        id: "invite-royal",
        name: "Royal Platinum VIP",
        badge: "Eksklusif & Lengkap",
        price: "299.000",
        period: "sekali bayar",
        description: "Tampilan termewah dengan Custom Domain nama kalian (misal: andi-rani.my.id) + Video Animasi 1 Menit.",
        features: [
          "Semua Fitur Paket Gold Premium",
          "Free Custom Domain Sendiri (misal: nama-pasangan.my.id)",
          "Bonus Video Undangan Animasi 1 Menit (Format IG Reels/Story)",
          "Fitur QR Code Presensi Buku Tamu di Lokasi Acara",
          "Live Streaming Integration (YouTube/Zoom Embed)",
          "Foto Galeri Tanpa Batas + Video Teaser",
          "Masa Aktif 1 Tahun Penuh",
          "Prioritas Pengerjaan Kilat 24 Jam"
        ],
        isPopular: false,
        btnText: "Pesan Paket Royal VIP",
        btnClass: "btn-outline"
      }
    ],
    calculatorOptions: [
      { id: "opt-custom-domain", name: "Custom Domain Nama Pasangan (.my.id)", price: 75000, default: false },
      { id: "opt-video-animasi", name: "Tambah Video Undangan Animasi 60 Detik", price: 90000, default: false },
      { id: "opt-qr-presensi", name: "Sistem QR Code Buku Tamu Meja Resepsi", price: 60000, default: false },
      { id: "opt-express-invite", name: "Pengerjaan Kilat Super Express (12 Jam)", price: 50000, default: false }
    ]
  },
  "joki-tugas": {
    title: "Paket Joki Tugas & IT Coding",
    theme: "emerald",
    badgeClass: "emerald",
    packages: [
      {
        id: "task-basic",
        name: "Tugas Makalah / Teori",
        badge: "Pelajar & Mahasiswa",
        price: "35.000",
        period: "mulai per tugas",
        description: "Bantuan pembuatan makalah, resume, artikel, review jurnal, dan tugas non-coding.",
        features: [
          "Penyusunan Rapi Sesuai Format Pedoman Kampus / Sekolah",
          "Sitasi & Daftar Pustaka Standar (APA/IEEE/Mendeley)",
          "Lolos Cek Plagiarisme Turnitin",
          "Slide PPT Presentasi (Opsional)",
          "Revisi Gratis 100% sampai Dosen/Guru Approve",
          "Kerahasiaan Data 100% Aman Terjamin"
        ],
        isPopular: false,
        btnText: "Order Tugas Makalah",
        btnClass: "btn-outline"
      },
      {
        id: "task-coding",
        name: "Tugas Pemrograman / Web",
        badge: "Rekomendasi ⭐",
        price: "85.000",
        period: "mulai per project",
        description: "Bantuan tugas coding, algoritma, script pemrograman, atau pembuatan website praktikum.",
        features: [
          "Bebas Pilih Bahasa (HTML/CSS/JS, PHP, Python, Java, C++, Laravel, dll.)",
          "Source Code Bersih, Rapi & Terstruktur + Komentar Penjelasan",
          "Tangkapan Layar Hasil Running (Screenshots Output)",
          "Video Penjelasan Cara Menjalankan & Logika Program",
          "Bimbingan Chat/Konsultasi jika Ada yang Belum Paham",
          "Pengerjaan Kilat Siap Deadline Mepet",
          "Garansi Nilai Memuaskan & Revisi Gratis"
        ],
        isPopular: true,
        btnText: "Order Tugas Coding",
        btnClass: "btn-emerald"
      },
      {
        id: "task-pro",
        name: "Proyek Akhir / Skripsi IT",
        badge: "Bimbingan Full",
        price: "499.000",
        period: "mulai per project",
        description: "Pembuatan aplikasi skripsi, tugas akhir (TA), sistem informasi, web/mobile app + laporan.",
        features: [
          "Full Source Code Aplikasi (Web / Mobile / AI Machine Learning)",
          "Dokumentasi & Laporan Bab 1 - Bab 5 Lengkap",
          "Diagram Alur (Flowchart, DFD, ERD, Use Case)",
          "Bimbingan Privat Persiapan Sidang & Demo Program",
          "Revisi Menyesuaikan Masukan Dosen Penguji",
          "Garansi Pendampingan Sampai Lulus Sidang"
        ],
        isPopular: false,
        btnText: "Konsultasi Skripsi/TA",
        btnClass: "btn-outline"
      }
    ],
    calculatorOptions: [
      { id: "opt-video-explain", name: "Sertakan Video Rekaman Penjelasan Koding (5-10 Menit)", price: 30000, default: false },
      { id: "opt-ppt-task", name: "Tambah Slide Presentasi PowerPoint Animatif", price: 40000, default: false },
      { id: "opt-express-task", name: "Pengerjaan Kilat Express (Deadline < 6 Jam)", price: 45000, default: false },
      { id: "opt-turnitin-report", name: "Sertakan Bukti Sertifikat Cek Turnitin No-Repository", price: 20000, default: false }
    ]
  },
  "editing-design": {
    title: "Paket Editing Video & Desain Grafis",
    theme: "purple",
    badgeClass: "purple",
    packages: [
      {
        id: "design-single",
        name: "Single Graphic Design",
        badge: "Cepat & Pas",
        price: "25.000",
        period: "mulai per desain",
        description: "Cocok untuk poster event, spanduk, banner promosi, sertifikat, atau feed satuan.",
        features: [
          "1 Desain Kustom Berkualitas Tinggi (HD)",
          "File Siap Cetak & Siap Upload (JPG, PNG, PDF)",
          "Bebas Konsultasi Konsep & Moodboard",
          "Revisi 2x",
          "Pengerjaan 1-2 Hari"
        ],
        isPopular: false,
        btnText: "Pesan Desain Satuan",
        btnClass: "btn-outline"
      },
      {
        id: "design-video",
        name: "Video Reels / TikTok Creator",
        badge: "Best Seller ⭐",
        price: "75.000",
        period: "mulai per video",
        description: "Editing video vertikal dinamis untuk Instagram Reels, TikTok, atau YouTube Shorts dengan subtitle keren.",
        features: [
          "Durasi hingga 60 Detik (Format 9:16 Vertikal)",
          "Efek Dynamic Subtitles / Kinetic Typography",
          "Sound Effect (SFX), BGM Populer & Color Grading",
          "Cutting Dinamis, Zoom & Transisi Halus",
          "Revisi Bebas sampai Pas",
          "Pengerjaan 24-48 Jam"
        ],
        isPopular: true,
        btnText: "Pesan Video Editing",
        btnClass: "btn-purple"
      },
      {
        id: "design-branding",
        name: "Brand & Sosmed Masterpack",
        badge: "Paket UMKM Hemat",
        price: "249.000",
        period: "per paket",
        description: "Paket komplit untuk memulai branding bisnis di Instagram & media sosial.",
        features: [
          "1 Logo Brand Eksklusif (Master File AI/PSD/PNG Transparan)",
          "6 Desain Feed Instagram Estetik & Template Siap Pakai",
          "3 Template Story Instagram",
          "Palet Warna Brand & Panduan Tipografi",
          "Revisi Fleksibel & Konsultasi Branding",
          "Pengerjaan 3-5 Hari"
        ],
        isPopular: false,
        btnText: "Pesan Paket Masterpack",
        btnClass: "btn-outline"
      }
    ],
    calculatorOptions: [
      { id: "opt-raw-file", name: "Sertakan Source File Mentahan (PSD / AI / Canva Link / PR Project)", price: 40000, default: false },
      { id: "opt-voiceover", name: "Tambah Voice Over AI Natural / Real Human", price: 35000, default: false },
      { id: "opt-express-design", name: "Pengerjaan Kilat Express (Deadline < 12 Jam)", price: 30000, default: false }
    ]
  }
};
