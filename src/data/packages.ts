export type PackageCategory = "standar" | "custom";

export interface ServicePackage {
  id: "P01" | "P02" | "P03" | "P04" | "P05" | "P06";
  code: string;
  name: string;
  benefitHeadline: string;
  importantNotice: string;
  category: PackageCategory;
  shortLabel: string;
  price: number;
  pricePrefix: string; // "" or "Mulai dari"
  isProposed: boolean;
  isRecommended?: boolean;
  recommendedLabel?: string;
  targetAudience: string;
  summary: string;
  features: string[];
  estimationDays: string;
  warrantyDays: number;
  revisionRounds: number;
  limitations: string[];
  initialItemQuota: number; // Max initial products/menu included
  initialPagesLabel: string;
  includesDomainSetup: boolean;
  includesAnalytics: boolean;
  includesInquiryForm: boolean;
  includesFreeMaintenanceMonths: number;
  isDynamic: boolean;
}

export const servicePackages: ServicePackage[] = [
  {
    id: "P01",
    code: "P01",
    name: "Hadir Online",
    benefitHeadline: "Buat usaha Anda mudah ditemukan secara online.",
    importantNotice: "Perubahan isi website dilakukan melalui bantuan developer (belum ada halaman pengelola mandiri).",
    category: "standar",
    shortLabel: "Profil 1 halaman",
    price: 350000,
    pricePrefix: "Mulai dari",
    isProposed: false,
    targetAudience: "Usaha kecil yang ingin memiliki alamat website dan informasi bisnis yang rapi.",
    summary: "Website profil 1 halaman ringkas agar bisnis mudah ditemukan melalui HP dan langsung terhubung ke WhatsApp.",
    features: [
      "Profil usaha singkat dalam 1 halaman website",
      "Informasi alamat dan jam operasional",
      "Informasi kontak lengkap & tombol WhatsApp",
      "Tampilan nyaman dibuka melalui HP, tablet, dan komputer",
      "Penerbitan website melalui Cloudflare Pages",
    ],
    estimationDays: "2–4 hari kerja",
    warrantyDays: 14,
    revisionRounds: 2,
    limitations: [
      "Perubahan isi website dilakukan melalui developer (belum ada halaman pengelola mandiri)",
      "Belum termasuk katalog produk, penyimpanan data online, atau pembayaran online",
      "Pembelian alamat website pribadi (domain) & jasa pengaturannya terpisah",
    ],
    initialItemQuota: 0,
    initialPagesLabel: "1 halaman",
    includesDomainSetup: false,
    includesAnalytics: false,
    includesInquiryForm: false,
    includesFreeMaintenanceMonths: 0,
    isDynamic: false,
  },
  {
    id: "P02",
    code: "P02",
    name: "Katalog Produk",
    benefitHeadline: "Tampilkan produk atau menu tanpa harus mengirim foto satu per satu.",
    importantNotice: "Pemesanan diarahkan ke WhatsApp. Perubahan isi website dilakukan melalui bantuan developer.",
    category: "standar",
    shortLabel: "Profil & katalog",
    price: 650000,
    pricePrefix: "Mulai dari",
    isProposed: false,
    targetAudience: "Toko, restoran, coffee shop, dan usaha yang memiliki produk atau menu.",
    summary: "Menampilkan profil usaha sekaligus katalog hingga 10 produk/menu lengkap dengan foto, harga, dan tombol pesan WhatsApp.",
    features: [
      "Seluruh fitur paket Hadir Online",
      "Katalog hingga 10 produk atau menu awal",
      "Foto, nama, dan harga produk tersaji rapi",
      "Kategori produk sederhana agar mudah dicari",
      "Penyesuaian warna & identitas usaha Anda",
      "Pemesanan langsung melalui WhatsApp",
    ],
    estimationDays: "3–6 hari kerja",
    warrantyDays: 14,
    revisionRounds: 2,
    limitations: [
      "Belum termasuk halaman pengelola mandiri & penyimpanan data online",
      "Belum termasuk keranjang belanja, checkout, atau pembayaran online",
      "Pembelian alamat website pribadi (domain) & jasa pengaturannya terpisah",
    ],
    initialItemQuota: 10,
    initialPagesLabel: "1–2 bagian",
    includesDomainSetup: false,
    includesAnalytics: false,
    includesInquiryForm: false,
    includesFreeMaintenanceMonths: 0,
    isDynamic: false,
  },
  {
    id: "P03",
    code: "P03",
    name: "Usaha Lengkap",
    benefitHeadline: "Perkenalkan bisnis Anda dengan informasi yang lebih lengkap.",
    importantNotice: "Cocok untuk profil & katalog lengkap; perubahan konten masih dibantu oleh developer.",
    category: "standar",
    shortLabel: "Informasi lengkap",
    price: 950000,
    pricePrefix: "Mulai dari",
    isProposed: false,
    targetAudience: "Bisnis yang membutuhkan profil usaha, katalog, galeri foto, dan informasi layanan.",
    summary: "Profil usaha komprehensif hingga 3 halaman/bagian dengan katalog 20 produk, galeri foto, dan pertanyaan umum pelanggan.",
    features: [
      "Maksimal 3 bagian atau halaman informasi",
      "Katalog hingga 20 produk atau menu awal",
      "Profil & keunggulan usaha beserta galeri foto",
      "Informasi cara pemesanan & pertanyaan umum (FAQ)",
      "Optimasi dasar agar lebih mudah ditemukan di Google (SEO dasar)",
      "Pemeriksaan tampilan website lintas perangkat",
    ],
    estimationDays: "5–8 hari kerja",
    warrantyDays: 14,
    revisionRounds: 2,
    limitations: [
      "Belum termasuk halaman pengelola mandiri & akun login pelanggan",
      "Belum termasuk penyimpanan data online, checkout, atau pembayaran online",
      "Pembelian alamat website pribadi (domain) & jasa pengaturannya terpisah",
    ],
    initialItemQuota: 20,
    initialPagesLabel: "Hingga 3 bagian/halaman",
    includesDomainSetup: false,
    includesAnalytics: false,
    includesInquiryForm: false,
    includesFreeMaintenanceMonths: 0,
    isDynamic: false,
  },
  {
    id: "P04",
    code: "P04",
    name: "Digital Presence",
    benefitHeadline: "Bangun identitas digital yang lebih profesional dan sesuai karakter bisnis.",
    importantNotice: "Paket ini belum memiliki halaman pengelolaan konten mandiri (perubahan isi dibantu developer).",
    category: "custom",
    shortLabel: "Branding & marketing",
    price: 1750000,
    pricePrefix: "Mulai dari",
    isProposed: true,
    targetAudience: "Bisnis yang ingin memiliki website dengan desain khusus dan fitur pemasaran lebih lengkap.",
    summary: "Website berdesain khusus dengan katalog hingga 40 item, pencarian & filter, info acara, dan pengaturan alamat website pribadi.",
    features: [
      "Desain khusus sesuai identitas & karakter bisnis",
      "Katalog hingga 40 item awal dengan pencarian & penyaringan",
      "Informasi acara/agenda, paket layanan, fasilitas, & galeri",
      "Integrasi WhatsApp, Google Maps, & media sosial",
      "Optimasi dasar agar mudah ditemukan di Google (SEO dasar)",
      "Jasa pengaturan alamat website pribadi (setup domain)",
    ],
    estimationDays: "7–14 hari kerja",
    warrantyDays: 30,
    revisionRounds: 3,
    limitations: [
      "Belum memiliki halaman pengelolaan konten mandiri (dashboard admin online)",
      "Jasa pengaturan domain termasuk, tetapi pembelian nama domain ditanggung klien",
      "Pembayaran online & integrasi kasir (POS) tidak termasuk",
    ],
    initialItemQuota: 40,
    initialPagesLabel: "Multi-halaman sesuai kesepakatan",
    includesDomainSetup: true,
    includesAnalytics: false,
    includesInquiryForm: false,
    includesFreeMaintenanceMonths: 0,
    isDynamic: false,
  },
  {
    id: "P05",
    code: "P05",
    name: "Business Website",
    benefitHeadline: "Kelola website bisnis Anda sendiri, kapan saja.",
    importantNotice: "Biaya layanan penyimpanan data online pihak ketiga (jika melebihi kuota gratis) diinformasikan terpisah.",
    category: "custom",
    shortLabel: "Kelola mandiri",
    price: 3500000,
    pricePrefix: "Mulai dari",
    isProposed: true,
    isRecommended: true,
    recommendedLabel: "Rekomendasi untuk Bisnis Berkembang",
    targetAudience: "Bisnis yang sering memperbarui harga, produk, foto, atau informasi layanan secara mandiri.",
    summary: "Kelola produk, harga, foto, dan informasi bisnis Anda sendiri melalui halaman pengelola website, tanpa perlu memahami coding.",
    features: [
      "Seluruh fitur paket Digital Presence",
      "Halaman pengelola website sendiri (Dashboard Admin / CMS) tanpa coding",
      "Sistem login pengelola & penyimpanan data bisnis secara online (Database)",
      "Perubahan produk, harga, dan foto langsung tersinkron di semua perangkat",
      "Formulir pertanyaan pelanggan & informasi aktivitas pengunjung (Google Analytics)",
      "Panduan penggunaan & sesi pelatihan untuk tim Anda",
    ],
    estimationDays: "14–25 hari kerja",
    warrantyDays: 60,
    revisionRounds: 3,
    limitations: [
      "Biaya layanan infrastruktur dinamis (penyimpanan data/gambar jika melampaui kuota gratis) terpisah",
      "Sistem reservasi online, pembayaran online, & integrasi POS bersifat opsional melalui penawaran khusus",
    ],
    initialItemQuota: 40,
    initialPagesLabel: "Multi-halaman + Halaman Pengelola",
    includesDomainSetup: true,
    includesAnalytics: true,
    includesInquiryForm: true,
    includesFreeMaintenanceMonths: 0,
    isDynamic: true,
  },
  {
    id: "P06",
    code: "P06",
    name: "Digital Management",
    benefitHeadline: "Kelola website sekaligus aktivitas operasional bisnis Anda.",
    importantNotice: "Pembayaran online (payment gateway) dan integrasi mesin kasir (POS) tidak otomatis termasuk.",
    category: "custom",
    shortLabel: "Operasional & reservasi",
    price: 6500000,
    pricePrefix: "Mulai dari",
    isProposed: true,
    targetAudience: "Bisnis yang membutuhkan pengelolaan reservasi, jadwal ketersediaan, dan informasi pelanggan.",
    summary: "Website lengkap dengan halaman pengelola, pengajuan reservasi online, kalender ketersediaan, data pelanggan, dan laporan dasar.",
    features: [
      "Seluruh fitur paket Business Website",
      "Sistem pengajuan reservasi online & kalender ketersediaan",
      "Pengelolaan status & riwayat reservasi pelanggan",
      "Penyimpanan data pelanggan & pemberitahuan reservasi masuk",
      "Pembagian hak akses untuk beberapa pengelola (multi-admin)",
      "Laporan operasional dasar + perawatan teknis awal 3 bulan sesuai cakupan",
    ],
    estimationDays: "25–40 hari kerja",
    warrantyDays: 90,
    revisionRounds: 3,
    limitations: [
      "Pembayaran online (payment gateway) & integrasi POS tidak otomatis termasuk",
      "Biaya layanan penyimpanan cloud pihak ketiga mengikuti kapasitas pemakaian aktual",
      "Perawatan teknis awal 3 bulan berlaku sesuai ruang lingkup yang disepakati",
    ],
    initialItemQuota: 40,
    initialPagesLabel: "Sistem lengkap + Multi-Pengelola",
    includesDomainSetup: true,
    includesAnalytics: true,
    includesInquiryForm: true,
    includesFreeMaintenanceMonths: 3,
    isDynamic: true,
  },
];

export type MatrixCellValue = "yes" | "no" | "optional" | string;

export type ComparisonGroupId =
  | "ringkasan"
  | "tampilan-konten"
  | "dinamis-admin"
  | "reservasi-operasional"
  | "dukungan-garansi";

export interface ComparisonRow {
  feature: string;
  group: ComparisonGroupId;
  tooltip?: string;
  note?: string;
  values: Record<ServicePackage["id"], MatrixCellValue>;
}

export const comparisonGroups: { id: ComparisonGroupId; label: string }[] = [
  { id: "ringkasan", label: "Ringkasan & Kapasitas Awal" },
  { id: "tampilan-konten", label: "Tampilan, Katalog & SEO" },
  { id: "dinamis-admin", label: "Sistem Dinamis, Admin & Analytics" },
  { id: "reservasi-operasional", label: "Reservasi & Operasional Bisnis" },
  { id: "dukungan-garansi", label: "Pelatihan, Garansi & Timeline" },
];

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Harga Jasa (Indikatif)",
    group: "ringkasan",
    tooltip: "Biaya jasa pengembangan proyek (belum termasuk pembelian domain atau vendor pihak ketiga).",
    values: {
      P01: "Rp350 rb",
      P02: "Rp650 rb",
      P03: "Rp950 rb",
      P04: "Mulai Rp1,75 jt*",
      P05: "Mulai Rp3,5 jt*",
      P06: "Mulai Rp6,5 jt*",
    },
  },
  {
    feature: "Jumlah Konten Awal",
    group: "ringkasan",
    tooltip: "Jumlah item produk, menu, atau layanan awal yang kami bantu input saat peluncuran.",
    values: {
      P01: "Profil usaha",
      P02: "Hingga 10 item",
      P03: "Hingga 20 item",
      P04: "Hingga 40 item",
      P05: "Hingga 40 item",
      P06: "Hingga 40 item",
    },
  },
  {
    feature: "Halaman Informasi",
    group: "ringkasan",
    values: {
      P01: "1 halaman",
      P02: "1–2 bagian",
      P03: "Hingga 3 halaman",
      P04: "Multi-halaman",
      P05: "Multi-halaman",
      P06: "Multi-halaman",
    },
  },
  {
    feature: "Desain Responsif",
    group: "tampilan-konten",
    tooltip: "Tampilan otomatis menyesuaikan layar ponsel, tablet, maupun desktop.",
    values: { P01: "yes", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Integrasi WhatsApp",
    group: "tampilan-konten",
    values: { P01: "yes", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Katalog Produk / Menu",
    group: "tampilan-konten",
    values: { P01: "no", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Galeri Foto",
    group: "tampilan-konten",
    values: { P01: "optional", P02: "optional", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Filter & Pencarian",
    group: "tampilan-konten",
    tooltip: "Memudahkan pengunjung menyaring produk/menu berdasarkan kategori atau kata kunci.",
    values: { P01: "no", P02: "optional", P03: "optional", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Desain Custom",
    group: "tampilan-konten",
    tooltip: "Struktur layout dan arah visual dirancang khusus mengikuti identitas brand Anda.",
    values: { P01: "no", P02: "no", P03: "no", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Agenda Acara / Layanan",
    group: "tampilan-konten",
    note: "Modul disesuaikan dengan kebutuhan & kesepakatan.",
    values: { P01: "no", P02: "optional", P03: "optional", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "SEO Teknis Dasar",
    group: "tampilan-konten",
    tooltip: "Struktur heading semantik, metadata, Open Graph, dan sitemap agar mudah dibaca mesin pencari.",
    values: { P01: "optional", P02: "optional", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Dashboard Admin Online",
    group: "dinamis-admin",
    tooltip: "Panel login khusus untuk menambah/mengubah produk, harga, dan konten secara mandiri.",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "yes", P06: "yes" },
  },
  {
    feature: "Database Online Terpusat",
    group: "dinamis-admin",
    tooltip: "Data tersimpan terpusat dan tersinkronisasi lintas perangkat secara real-time.",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "yes", P06: "yes" },
  },
  {
    feature: "Google Analytics",
    group: "dinamis-admin",
    tooltip: "Pelacakan dasar jumlah kunjungan dan halaman populer melalui Google Analytics.",
    values: { P01: "optional", P02: "optional", P03: "optional", P04: "optional", P05: "yes", P06: "yes" },
  },
  {
    feature: "Reservasi Online",
    group: "reservasi-operasional",
    tooltip: "Form pengajuan reservasi dengan status booking (pembayaran online opsional).",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "optional", P06: "yes" },
  },
  {
    feature: "Kalender Ketersediaan",
    group: "reservasi-operasional",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "optional", P06: "yes" },
  },
  {
    feature: "Database Pelanggan",
    group: "reservasi-operasional",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "optional", P06: "yes" },
  },
  {
    feature: "Hak Akses Multi-Admin",
    group: "reservasi-operasional",
    tooltip: "Pembagian peran akses beberapa admin sesuai tanggung jawab operasional.",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "optional", P06: "yes" },
  },
  {
    feature: "Pelatihan Admin",
    group: "dukungan-garansi",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "yes", P06: "yes" },
  },
  {
    feature: "Garansi Bug",
    group: "dukungan-garansi",
    tooltip: "Perbaikan error fungsi sesuai ruang lingkup awal sejak tanggal serah terima.",
    values: {
      P01: "14 hari",
      P02: "14 hari",
      P03: "14 hari",
      P04: "30 hari",
      P05: "60 hari",
      P06: "90 hari",
    },
  },
  {
    feature: "Estimasi Pengerjaan",
    group: "dukungan-garansi",
    values: {
      P01: "2–4 hari kerja",
      P02: "3–6 hari kerja",
      P03: "5–8 hari kerja",
      P04: "7–14 hari kerja",
      P05: "14–25 hari kerja",
      P06: "25–40 hari kerja",
    },
  },
];
