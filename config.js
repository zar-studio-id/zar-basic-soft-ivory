/**
 * ZAR STUDIO v2 — PAKET STANDAR (TEMA BASIC) • AQIQAH: SOFT IVORY
 * -----------------------------------------------------------------
 * Repo rekomendasi : zar-basic-soft-ivory
 * Harga Katalog    : Rp 59.000 (Harga Terendah Basic)
 * Masa Aktif       : 3 bulan | Revisi: 1× | Musik: Preset
 * Cukup edit file ini untuk setiap pesanan baru.
 */
window.ZAR_CONFIG = {
  brand: {
    name: "ZAR STUDIO",
    tier: "Paket Standar — Tema Basic",
    theme: "Soft Ivory",
    instagram: "https://instagram.com/zar.studio.id",
    instagramHandle: "@zar.studio.id",
    whatsapp: "https://wa.me/6285709141350",
    email: "zakialfaridho7@gmail.com"
  },

  // true = mode demo (ucapan hanya disimpan lokal di browser)
  // false = mode klien asli (kirim real-time ke SheetDB)
  demoMode: false,

  // true = sembunyikan seluruh galeri & semua bingkai foto tanpa sisa
  noPhotoMode: false,

  // ID unik untuk memisahkan data klien dalam 1 Google Sheet / 1 API yang sama
  clientId: "DEMO-SI",

  eventMeta: {
    eventType: "Aqiqah & Tasmiyah",
    monogram: "AQ",
    babyNick: "Nama Bayi",
    babyFullName: "Nama Lengkap Anak",
    babyOrder: "Putra / Putri dari",
    parents: "Bapak Nama Ayah & Ibu Nama Ibu",
    dateDisplay: "18 . 07 . 2027",
    fullDateDisplay: "Minggu, 18 Juli 2027",
    targetDateISO: "2027-07-18T09:00:00+07:00",
    babyPhoto: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
    countdownPhoto: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80"
  },

  quote: {
    text: "“Ya Allah, jadikanlah anak ini anak yang shalih/shalihah, berbakti kepada kedua orang tua, cerdas, sehat, dan bermanfaat bagi agama serta sesama.”",
    source: "Doa Walimatul Aqiqah"
  },

  // Musik preset bawaan (MP3 asli dengan nama musik aslinya)
  audioUrl: "assets/seven_days_of_grace.mp3",
  audioFallbacks: [
    "assets/music.mp3",
    "assets/seven_days_of_grace.mp4"
  ],

  // Background utama Soft Ivory (taruh di assets/bg.webp)
  backgroundUrl: "assets/bg.webp",

  events: [
    {
      title: "Tasyakuran Aqiqah & Tasmiyah",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "09:00 WIB - Selesai",
      venue: "Nama Lokasi / Kediaman",
      address: "Alamat Lengkap Lokasi Acara",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    }
  ],

  // 4 Foto Galeri Kolase Polaroid Strip (unik untuk Soft Ivory)
  gallery: [
    { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80", caption: "Momen Pertama" },
    { src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80", caption: "Senyum Hangat" },
    { src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80", caption: "Doa Terbaik" },
    { src: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=80", caption: "Langkah Kecil" }
  ],

  // Amplop Digital & Kirim Kado (TANPA nomor WhatsApp klien)
  gifts: [
    { bank: "Nama Bank 1 (Contoh)", number: "Contoh Nomor Rekening", owner: "Nama Pemilik Rekening" }
  ],
  physicalGift: {
    recipient: "Nama Penerima Kado",
    address: "Contoh Alamat Lengkap Pengiriman Kado"
  },

  // Endpoint SheetDB untuk RSVP (aktif saat demoMode: false)
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbz-vRib6-cqWgEWKE8Yvfmn7QEUSpSkvpJMlz8kthMFfcUM7hfAkYCxQtaSwpuqv9Jm/exec",

  // Endpoint SheetDB khusus review/saran pengunjung di mode demo (terpisah dari Sheet klien)
  // Kolom baris 1: Timestamp | Tema | Nama | Kehadiran | Ucapan
  demoRsvpEndpoint: "https://script.google.com/macros/s/AKfycbz-vRib6-cqWgEWKE8Yvfmn7QEUSpSkvpJMlz8kthMFfcUM7hfAkYCxQtaSwpuqv9Jm/exec",

  initialWishes: [
    {
      name: "ZAR STUDIO",
      attendance: "Hadir",
      message: "Barakallah fiikum, semoga tumbuh menjadi anak yang shalih/shalihah dan membanggakan orang tua.",
      time: "Baru saja"
    }
  ]
};
