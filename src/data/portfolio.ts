import type { ServicePackage } from "./packages";

export type PortfolioCategory =
  | "Semua"
  | "Website restoran & coffee shop"
  | "Website toko & katalog produk"
  | "Website profil perusahaan"
  | "Website jasa profesional"
  | "Website reservasi"
  | "Website dengan halaman pengelola";

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  badge: "Demo interaktif" | "Konsep desain";
  packageId: ServicePackage["id"];
  packagePriceLabel: string;
  categories: Exclude<PortfolioCategory, "Semua">[];
  description: string;
  usedFor: string;
  suitableFor: string;
  customerCanDo: string;
  ownerCanDo: string;
  relevantPackage: string;
  highlights: string[];
  liveUrl?: string;
  disclaimer: string;
  accentColor: string;
  mockupTheme: "venue" | "bakery" | "retail" | "company" | "clinic" | "hospitality";
  desktopPreview: {
    brand: string;
    nav: string[];
    headline: string;
    cta: string;
    cards: { title: string; meta: string }[];
  };
  mobilePreview: {
    title: string;
    subtitle: string;
    items: { label: string; value: string }[];
  };
}

export const portfolioCategories: PortfolioCategory[] = [
  "Semua",
  "Website restoran & coffee shop",
  "Website toko & katalog produk",
  "Website profil perusahaan",
  "Website jasa profesional",
  "Website reservasi",
  "Website dengan halaman pengelola",
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "avenora-social-event-space",
    title: "AVENORA Social & Event Space",
    subtitle: "A Space for Every Meaningful Moment — Showcase Paket Rp6,5 Jt",
    badge: "Demo interaktif",
    packageId: "P06",
    packagePriceLabel: "Mulai Rp6.500.000",
    categories: [
      "Website reservasi",
      "Website dengan halaman pengelola",
      "Website restoran & coffee shop",
    ],
    description:
      "Proyek demo oleh Ardhi Studio untuk Paket Digital Management (mulai Rp6,5 juta). Website publik terintegrasi yang dilengkapi katalog kuliner & ruang acara (Private Dining, Garden Terrace, Executive Meeting, Sky Lounge), kalender ketersediaan, pengajuan reservasi online, cek status reservasi, dan dashboard manajemen bisnis.",
    usedFor:
      "Menampilkan katalog ruang & menu, mengecek ketersediaan jadwal, menerima pengajuan reservasi online beserta pelacakan status, serta mengelola operasional melalui dashboard bisnis.",
    suitableFor:
      "Social & event space, restoran besar, venue acara, hotel, villa, ruang meeting, dan bisnis hospitality yang membutuhkan sistem reservasi terpusat.",
    customerCanDo:
      "Menjelajahi pilihan ruangan & menu, mengecek ketersediaan tanggal, mengajukan reservasi online, serta melacak status reservasi menggunakan nomor referensi.",
    ownerCanDo:
      "Mengelola jadwal ruangan, memperbarui status reservasi (Pending hingga Confirmed), menyimpan data pelanggan, dan mengatur konten melalui halaman pengelola.",
    relevantPackage: "P06 — Digital Management (Mulai Rp6.500.000)",
    highlights: [
      "Website publik terintegrasi dengan katalog ruang (Private Dining, Garden Terrace, Executive Meeting, Sky Lounge) & menu kuliner",
      "Sistem pengajuan reservasi online, kalender ketersediaan, & halaman Cek Status Reservasi",
      "Manajemen status & riwayat reservasi dengan kontrol konfirmasi oleh tim operasional",
      "Penyimpanan data pelanggan terpusat & dashboard manajemen bisnis multi-admin",
      "Perawatan teknis awal 3 bulan sesuai cakupan paket Digital Management",
    ],
    liveUrl: "https://avenoraporto.vercel.app/",
    disclaimer:
      "Independent Demo Project — Ardhi Studio Showcase (Paket Digital Management, mulai Rp6.500.000). Seluruh data bisnis & pelanggan bersifat fiktif; bukan klien resmi dan bukan pemesanan nyata.",
    accentColor: "#0D9488",
    mockupTheme: "venue",
    desktopPreview: {
      brand: "AVENORA Social & Event Space",
      nav: ["Ruang", "Kuliner", "Kalender", "Cek Status"],
      headline: "A Space for Every Meaningful Moment.",
      cta: "Ajukan Reservasi",
      cards: [
        { title: "Private Dining", meta: "Ruang acara privat" },
        { title: "Garden Terrace", meta: "Cek jadwal tersedia" },
        { title: "Cek Status Booking", meta: "Kode referensi online" },
      ],
    },
    mobilePreview: {
      title: "AVENORA Demo",
      subtitle: "Reservasi & Katalog",
      items: [
        { label: "Private Dining", value: "Tersedia" },
        { label: "Sky Lounge", value: "Tersedia" },
        { label: "Cek Status", value: "AVN-2026" },
      ],
    },
  },
  {
    id: "kopi-sore-fb",
    title: "Kopi Sore Roastery",
    subtitle: "Menu Coffee Shop & Pesan via WhatsApp",
    badge: "Konsep desain",
    packageId: "P02",
    packagePriceLabel: "Rp650.000",
    categories: ["Website restoran & coffee shop"],
    description:
      "Contoh dummy website coffee shop & bakery agar pelanggan bisa langsung melihat daftar minuman, harga, lokasi cabang, dan memesan lewat WhatsApp tanpa bolak-balik bertanya.",
    usedFor:
      "Menampilkan menu harian, jam buka, lokasi Google Maps, dan paket catering kopi.",
    suitableFor: "Coffee shop, warung makan, toko kue, dan usaha kuliner UMKM.",
    customerCanDo:
      "Melihat foto & harga menu di HP, cek arah lokasi, lalu klik tombol pesan WhatsApp.",
    ownerCanDo:
      "Membagikan 1 tautan website di bio Instagram atau QR code meja tanpa perlu mengirim foto menu satu per satu.",
    relevantPackage: "P02 — Katalog Produk (Rp650.000)",
    highlights: [
      "Menu minuman & kue tersusun rapi per kategori (hingga 10 item awal)",
      "Informasi alamat, jam buka, & peta lokasi Google Maps",
      "Tombol WhatsApp langsung untuk pemesanan atau catering",
    ],
    disclaimer:
      "Portofolio dummy ilustratif untuk menggambarkan website paket Katalog Produk (Rp650.000).",
    accentColor: "#0F766E",
    mockupTheme: "bakery",
    desktopPreview: {
      brand: "Kopi Sore",
      nav: ["Menu", "Catering", "Lokasi"],
      headline: "Temukan ruang untuk cerita baru setiap sore.",
      cta: "Lihat Menu & Pesan",
      cards: [
        { title: "Manual Brew", meta: "Single origin harian" },
        { title: "Paket Gathering", meta: "Mulai 25 pax" },
        { title: "Biji Kopi 250g", meta: "Pesan via WhatsApp" },
      ],
    },
    mobilePreview: {
      title: "Kopi Sore",
      subtitle: "Menu & Pesan WhatsApp",
      items: [
        { label: "V60 Gayo", value: "Rp32.000" },
        { label: "Croissant Butter", value: "Rp24.000" },
        { label: "Cold Brew 500ml", value: "Rp55.000" },
      ],
    },
  },
  {
    id: "rumah-kayu-retail",
    title: "Rumah Kayu Living",
    subtitle: "Katalog Produk Retail, Galeri & FAQ",
    badge: "Konsep desain",
    packageId: "P03",
    packagePriceLabel: "Rp950.000",
    categories: ["Website toko & katalog produk"],
    description:
      "Contoh dummy katalog online untuk toko perlengkapan rumah atau brand retail lengkap dengan 20 produk, galeri foto, cara pemesanan, dan pertanyaan umum pelanggan.",
    usedFor:
      "Etalase produk digital lengkap agar pembeli bisa menelusuri pilihan barang, harga, dan cara pesan kapan saja.",
    suitableFor:
      "Toko retail, brand fashion lokal, toko oleh-oleh, dan UMKM berkembang.",
    customerCanDo:
      "Menelusuri hingga 20 produk, melihat galeri detail barang, membaca FAQ pengiriman, dan memesan via WhatsApp.",
    ownerCanDo:
      "Menyajikan informasi usaha yang lengkap dalam 3 halaman/bagian sehingga mengurangi pertanyaan berulang di chat.",
    relevantPackage: "P03 — Usaha Lengkap (Rp950.000)",
    highlights: [
      "Hingga 3 bagian/halaman informasi & 20 produk awal",
      "Galeri foto produk, info pemesanan, & bagian FAQ pelanggan",
      "Optimasi dasar agar lebih mudah ditemukan di Google",
    ],
    disclaimer:
      "Portofolio dummy ilustratif untuk menggambarkan website paket Usaha Lengkap (Rp950.000).",
    accentColor: "#14283F",
    mockupTheme: "retail",
    desktopPreview: {
      brand: "Rumah Kayu Living",
      nav: ["Katalog", "Galeri", "FAQ"],
      headline: "Temukan perlengkapan rumah pilihan Anda.",
      cta: "Lihat Katalog",
      cards: [
        { title: "Lampu Meja Minimalis", meta: "Rp185.000" },
        { title: "Rak Kayu Modular", meta: "Rp420.000" },
        { title: "Set Keramik Dapur", meta: "Rp265.000" },
      ],
    },
    mobilePreview: {
      title: "Rumah Kayu",
      subtitle: "Katalog Retail",
      items: [
        { label: "Lampu Meja", value: "Rp185.000" },
        { label: "Vas Keramik", value: "Rp95.000" },
        { label: "Pesan WhatsApp", value: "Aktif" },
      ],
    },
  },
  {
    id: "nusantara-konsultan",
    title: "Nusantara Advisory Group",
    subtitle: "Profil Perusahaan & Layanan Profesional",
    badge: "Konsep desain",
    packageId: "P04",
    packagePriceLabel: "Mulai Rp1.750.000",
    categories: ["Website profil perusahaan", "Website jasa profesional"],
    description:
      "Contoh dummy website profil resmi untuk firma konsultan, kontraktor, atau perusahaan B2B dengan desain khusus yang menonjolkan kredibilitas dan daftar layanan terstruktur.",
    usedFor:
      "Memperkenalkan profil perusahaan, bidang layanan, keunggulan tim, galeri proyek, dan tautan konsultasi.",
    suitableFor:
      "Konsultan pajak/hukum, studio arsitektur, kontraktor, dan perusahaan B2B.",
    customerCanDo:
      "Memahami daftar layanan dengan filter kategori, melihat lokasi kantor di Google Maps, dan menghubungi tim via WhatsApp.",
    ownerCanDo:
      "Membangun citra perusahaan yang profesional dengan alamat domain sendiri dan struktur SEO dasar.",
    relevantPackage: "P04 — Digital Presence (Mulai Rp1.750.000)",
    highlights: [
      "Desain khusus sesuai identitas visual perusahaan",
      "Katalog layanan hingga 40 item dengan pencarian & penyaringan",
      "Integrasi WhatsApp, Google Maps, SEO dasar, & setup domain pribadi",
    ],
    disclaimer:
      "Portofolio dummy ilustratif untuk menggambarkan website paket Digital Presence (mulai Rp1.750.000).",
    accentColor: "#0B192C",
    mockupTheme: "company",
    desktopPreview: {
      brand: "Nusantara Advisory",
      nav: ["Profil", "Layanan", "Fasilitas", "Kontak"],
      headline: "Pendampingan strategis untuk pertumbuhan bisnis Anda.",
      cta: "Jadwalkan Diskusi",
      cards: [
        { title: "Konsultasi Pajak", meta: "Kepatuhan & perencanaan" },
        { title: "Legalitas Usaha", meta: "Pendirian & perizinan" },
        { title: "Audit Internal", meta: "Evaluasi tata kelola" },
      ],
    },
    mobilePreview: {
      title: "Nusantara",
      subtitle: "Profil & Layanan",
      items: [
        { label: "Layanan Utama", value: "4 Bidang" },
        { label: "Google Maps", value: "Terhubung" },
        { label: "Konsultasi", value: "WhatsApp" },
      ],
    },
  },
  {
    id: "lumina-clinic-cms",
    title: "Lumina Aesthetic Clinic",
    subtitle: "Website Klinik & Halaman Pengelola Mandiri",
    badge: "Konsep desain",
    packageId: "P05",
    packagePriceLabel: "Mulai Rp3.500.000",
    categories: ["Website jasa profesional", "Website dengan halaman pengelola"],
    description:
      "Contoh dummy website klinik kecantikan & kesehatan pada paket Business Website, dilengkapi halaman pengelola (Dashboard Admin) agar staf bisa memperbarui harga treatment dan promo sendiri.",
    usedFor:
      "Menampilkan daftar treatment, profil dokter, promo bulanan, dan formulir pertanyaan pasien dengan pengelolaan mandiri.",
    suitableFor:
      "Klinik kecantikan/gigi, salon modern, restoran aktif, dan toko yang rutin mengubah harga atau promo.",
    customerCanDo:
      "Mencari jenis perawatan, melihat promo terbaru secara real-time, dan mengirim pertanyaan melalui formulir atau WhatsApp.",
    ownerCanDo:
      "Login ke halaman pengelola dari HP atau laptop untuk menambah treatment, mengubah harga, dan memantau pengunjung (Analytics).",
    relevantPackage: "P05 — Business Website (Mulai Rp3.500.000)",
    highlights: [
      "Halaman pengelola website sendiri (Dashboard Admin) tanpa coding",
      "Sistem login pengelola & penyimpanan data online (Database)",
      "Formulir inquiry, Google Analytics, dokumentasi, & pelatihan tim",
    ],
    disclaimer:
      "Portofolio dummy ilustratif untuk menggambarkan website paket Business Website (mulai Rp3.500.000).",
    accentColor: "#0D9488",
    mockupTheme: "clinic",
    desktopPreview: {
      brand: "Lumina Clinic + Admin",
      nav: ["Treatment", "Dokter", "Promo", "Admin Login"],
      headline: "Perawatan terpercaya dengan katalog layanan selalu terbarui.",
      cta: "Konsultasi Sekarang",
      cards: [
        { title: "Daftar Treatment", meta: "Edit harga mandiri" },
        { title: "Promo Bulanan", meta: "Atur tayang instan" },
        { title: "Data Pengunjung", meta: "Google Analytics" },
      ],
    },
    mobilePreview: {
      title: "Lumina Admin",
      subtitle: "Kelola Tanpa Coding",
      items: [
        { label: "Data Online", value: "Tersinkron" },
        { label: "Ubah Promo", value: "Mandiri" },
        { label: "Login Aman", value: "Aktif" },
      ],
    },
  },
  {
    id: "sagara-private-villa",
    title: "Sagara Private Villa & Resort",
    subtitle: "Website Reservasi Villa & Kalender Ketersediaan",
    badge: "Konsep desain",
    packageId: "P06",
    packagePriceLabel: "Mulai Rp6.500.000",
    categories: ["Website reservasi", "Website profil perusahaan"],
    description:
      "Contoh dummy website hospitality & villa pada paket Digital Management dengan kalender ketersediaan unit, formulir pengajuan menginap, riwayat tamu, dan notifikasi admin.",
    usedFor:
      "Menampilkan galeri unit villa, fasilitas unggulan, cek tanggal kosong, dan menerima pengajuan reservasi online.",
    suitableFor:
      "Villa, penginapan, boutique hotel, glamping, dan penyewaan ruang privat.",
    customerCanDo:
      "Melihat foto unit & fasilitas, mengecek jadwal tersedia di kalender, lalu mengirim pengajuan booking online.",
    ownerCanDo:
      "Menerima notifikasi booking masuk, memperbarui status ketersediaan unit, dan mengelola database tamu dengan beberapa admin.",
    relevantPackage: "P06 — Digital Management (Mulai Rp6.500.000)",
    highlights: [
      "Kalender ketersediaan unit & pengajuan reservasi online",
      "Manajemen status booking, riwayat reservasi, & database tamu",
      "Multi-admin, laporan operasional dasar, & perawatan teknis awal 3 bulan",
    ],
    disclaimer:
      "Portofolio dummy ilustratif untuk paket Digital Management (mulai Rp6.500.000); pembayaran online bersifat opsional.",
    accentColor: "#0F766E",
    mockupTheme: "hospitality",
    desktopPreview: {
      brand: "Sagara Private Villa",
      nav: ["Unit Villa", "Fasilitas", "Kalender", "Reservasi"],
      headline: "Pengalaman menginap tenang dengan reservasi terarah.",
      cta: "Cek Ketersediaan",
      cards: [
        { title: "Ocean Suite", meta: "2 Kamar • Kolam Pribadi" },
        { title: "Kalender Unit", meta: "Cek tanggal kosong" },
        { title: "Status Reservasi", meta: "Konfirmasi pengelola" },
      ],
    },
    mobilePreview: {
      title: "Sagara Villa",
      subtitle: "Pengajuan Reservasi",
      items: [
        { label: "Cek Tanggal", value: "Kalender" },
        { label: "Notifikasi", value: "Aktif" },
        { label: "Data Tamu", value: "Tersimpan" },
      ],
    },
  },
];
