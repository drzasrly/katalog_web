export interface CustomDevService {
  title: string;
  description: string;
  iconName:
    | "ShoppingCart"
    | "CreditCard"
    | "MonitorSmartphone"
    | "Users"
    | "CalendarCheck"
    | "BarChart3"
    | "Building"
    | "Plug"
    | "DatabaseBackup"
    | "Languages"
    | "Blocks";
}

export const customDevServices: CustomDevService[] = [
  {
    title: "E-Commerce",
    description: "Keranjang belanja, alur checkout, manajemen pesanan, dan stok sesuai kebutuhan toko.",
    iconName: "ShoppingCart",
  },
  {
    title: "Payment Gateway",
    description: "Integrasi pembayaran online sesuai dokumentasi vendor (akun & biaya transaksi vendor terpisah).",
    iconName: "CreditCard",
  },
  {
    title: "Integrasi POS",
    description: "Sinkronisasi data katalog atau pesanan dengan sistem kasir apabila API vendor tersedia.",
    iconName: "MonitorSmartphone",
  },
  {
    title: "CRM & Database Pelanggan",
    description: "Pencatatan data prospek, riwayat interaksi, dan segmentasi pelanggan secara terpusat.",
    iconName: "Users",
  },
  {
    title: "Sistem Reservasi Khusus",
    description: "Kalender ketersediaan, batas kapasitas ruang/unit, persetujuan admin, dan notifikasi.",
    iconName: "CalendarCheck",
  },
  {
    title: "Dashboard Analytics",
    description: "Ringkasan metrik operasional, grafik tren inquiry, dan ekspor laporan terstruktur.",
    iconName: "BarChart3",
  },
  {
    title: "Sistem Internal Perusahaan",
    description: "Aplikasi web internal untuk pencatatan operasional, persetujuan dokumen, atau inventaris.",
    iconName: "Building",
  },
  {
    title: "Integrasi API Pihak Ketiga",
    description: "Koneksi dengan layanan email, logistik, WhatsApp gateway, atau sistem eksternal lainnya.",
    iconName: "Plug",
  },
  {
    title: "Migrasi Data & Website",
    description: "Pemindahan konten, database, dan pengaturan redirect dari platform lama dengan aman.",
    iconName: "DatabaseBackup",
  },
  {
    title: "Website Multibahasa",
    description: "Struktur konten multi-bahasa untuk menjangkau pasar lokal maupun internasional.",
    iconName: "Languages",
  },
  {
    title: "Pengembangan Modul Custom",
    description: "Fitur spesifik di luar paket standar yang dirancang khusus mengikuti alur bisnis Anda.",
    iconName: "Blocks",
  },
];

export const customPricingStages = [
  {
    step: "01",
    title: "Analisis Kebutuhan",
    output: "Pemetaan tujuan bisnis, user flow, struktur data, dan batasan fitur.",
  },
  {
    step: "02",
    title: "Estimasi Teknis",
    output: "Perhitungan jam kerja, kompleksitas, kebutuhan vendor pihak ketiga, dan pengujian.",
  },
  {
    step: "03",
    title: "Quotation Resmi",
    output: "Dokumen tertulis berisi scope, deliverable, acceptance criteria, biaya, dan jadwal.",
  },
  {
    step: "04",
    title: "Manajemen Perubahan",
    output: "Setiap penambahan di luar scope disepakati melalui penawaran tambahan sebelum dikerjakan.",
  },
];

export interface TechSecurityItem {
  title: string;
  description: string;
  iconName:
    | "Smartphone"
    | "Lock"
    | "Image"
    | "Search"
    | "KeyRound"
    | "ShieldCheck"
    | "UserCheck"
    | "HardDriveDownload"
    | "EyeOff"
    | "Layers";
}

export const techSecurityItems: TechSecurityItem[] = [
  {
    title: "Responsive Design",
    description: "Tata letak adaptif yang diuji di layar ponsel, tablet, hingga monitor desktop.",
    iconName: "Smartphone",
  },
  {
    title: "Enkripsi HTTPS / SSL",
    description: "Koneksi terenkripsi standar industri untuk menjaga keamanan pertukaran data di browser.",
    iconName: "Lock",
  },
  {
    title: "Optimasi Gambar & Aset",
    description: "Kompresi gambar, lazy loading, dan pemuatan aset efisien agar halaman terasa ringan.",
    iconName: "Image",
  },
  {
    title: "SEO Teknis Dasar",
    description: "Struktur heading semantik, metadata, Open Graph, sitemap, dan robots.txt yang rapi.",
    iconName: "Search",
  },
  {
    title: "Autentikasi Admin",
    description: "Sistem login server-side pada website dinamis untuk melindungi panel pengelolaan konten.",
    iconName: "KeyRound",
  },
  {
    title: "Validasi Input",
    description: "Pemeriksaan format data pada formulir untuk mengurangi input tidak valid atau berisiko.",
    iconName: "ShieldCheck",
  },
  {
    title: "Pengelolaan Hak Akses",
    description: "Pembatasan akses sesuai peran admin (role-based) pada sistem multi-pengguna.",
    iconName: "UserCheck",
  },
  {
    title: "Backup & Pemulihan Data",
    description: "Jadwal pencadangan dan retensi data diatur sesuai kapabilitas layanan dan kontrak.",
    iconName: "HardDriveDownload",
  },
  {
    title: "Privasi Pelanggan",
    description: "Minimalisasi pengambilan data pribadi dan persetujuan eksplisit pada formulir kontak.",
    iconName: "EyeOff",
  },
  {
    title: "Skalabilitas Sistem",
    description: "Arsitektur modular sehingga website statis dapat ditingkatkan ke sistem dinamis saat dibutuhkan.",
    iconName: "Layers",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
  iconName:
    | "MessageSquare"
    | "FileSpreadsheet"
    | "FileSignature"
    | "FolderOpen"
    | "Palette"
    | "Eye"
    | "ClipboardCheck"
    | "Rocket"
    | "KeyRound"
    | "LifeBuoy";
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Konsultasi Kebutuhan",
    description: "Diskusi tujuan bisnis, target pengguna, prioritas fitur, referensi visual, dan anggaran indikatif.",
    output: "Brief kebutuhan & rekomendasi paket",
    iconName: "MessageSquare",
  },
  {
    number: "02",
    title: "Analisis & Quotation",
    description: "Penyusunan rincian scope pekerjaan, estimasi waktu, biaya awal, serta biaya berulang secara tertulis.",
    output: "Dokumen quotation & estimasi jadwal",
    iconName: "FileSpreadsheet",
  },
  {
    number: "03",
    title: "Kesepakatan Scope & DP",
    description: "Persetujuan quotation dan pembayaran uang muka (DP 50%) sebagai tanda dimulainya proyek.",
    output: "Invoice DP & konfirmasi slot pengerjaan",
    iconName: "FileSignature",
  },
  {
    number: "04",
    title: "Pengumpulan Materi",
    description: "Klien menyerahkan logo, foto produk/usaha, daftar harga, teks profil, dan informasi kontak valid.",
    output: "Folder materi tervalidasi siap produksi",
    iconName: "FolderOpen",
  },
  {
    number: "05",
    title: "Desain & Pengembangan",
    description: "Perancangan tampilan dan pembangunan kode website sesuai ruang lingkup yang disepakati.",
    output: "Build staging website & progres berkala",
    iconName: "Palette",
  },
  {
    number: "06",
    title: "Preview & Revisi",
    description: "Klien meninjau tautan preview dan memberikan masukan revisi ringan sesuai kuota paket.",
    output: "Tautan preview & daftar penyesuaian",
    iconName: "Eye",
  },
  {
    number: "07",
    title: "User Acceptance Test (UAT)",
    description: "Pengujian fungsi, responsivitas mobile/desktop, formulir, dan dashboard admin sebelum rilis.",
    output: "Checklist UAT disetujui klien",
    iconName: "ClipboardCheck",
  },
  {
    number: "08",
    title: "Pelunasan & Publikasi",
    description: "Setelah hasil disetujui dan pelunasan selesai, website dipublikasikan ke domain tujuan.",
    output: "Website live aktif dengan HTTPS",
    iconName: "Rocket",
  },
  {
    number: "09",
    title: "Serah Terima Aset",
    description: "Penyerahan tautan aktif, source code, akses akun, dokumentasi, dan pelatihan admin (sesuai paket).",
    output: "Source code, akses akun & panduan",
    iconName: "KeyRound",
  },
  {
    number: "10",
    title: "Garansi & Maintenance",
    description: "Dukungan garansi bug pasca rilis sesuai paket serta opsi layanan maintenance rutin.",
    output: "Masa garansi aktif & opsi dukungan",
    iconName: "LifeBuoy",
  },
];

export interface TermsSectionItem {
  id: string;
  title: string;
  badge: string;
  points: string[];
}

export const cooperationTerms: TermsSectionItem[] = [
  {
    id: "standar",
    title: "Ketentuan Paket Website Standar (P01 – P03)",
    badge: "Standar",
    points: [
      "Pembayaran DP 50% di awal sebelum pengerjaan dimulai.",
      "Pelunasan 50% dilakukan setelah persetujuan hasil preview, sebelum publikasi final atau serah terima.",
      "Termasuk maksimal 2 putaran revisi ringan (perubahan teks, warna minor, atau penyesuaian tata letak kecil).",
      "Garansi perbaikan bug selama 14 hari kalender sejak tanggal serah terima.",
    ],
  },
  {
    id: "custom",
    title: "Ketentuan Paket Website Custom (P04 – P06)",
    badge: "Custom",
    points: [
      "Pembayaran DP 50% di awal sebelum pengerjaan dimulai.",
      "Pembayaran termin kedua sebesar 30% setelah fitur utama selesai dan dipresentasikan.",
      "Pelunasan 20% setelah User Acceptance Test (UAT) disetujui, sebelum publikasi final dan serah terima.",
      "Termasuk maksimal 3 putaran revisi ringan sesuai ruang lingkup yang disepakati.",
      "Garansi bug sesuai paket: 30 hari (Digital Presence), 60 hari (Business Website), atau 90 hari (Digital Management).",
    ],
  },
  {
    id: "umum",
    title: "Ketentuan Umum, Kepemilikan & Serah Terima",
    badge: "Umum",
    points: [
      "Seluruh materi (foto, logo, teks, daftar harga, dan keabsahan informasi) disediakan dan divalidasi oleh klien.",
      "Perubahan konsep besar atau penambahan fitur di luar scope awal memerlukan persetujuan tertulis dan penawaran biaya tambahan.",
      "Akun domain dan hosting didaftarkan atas nama klien untuk menjamin kendali penuh atas aset digital.",
      "Source code, tautan website, dokumentasi, dan akses akun diserahkan setelah pelunasan sesuai kesepakatan melalui kanal aman.",
      "Biaya pihak ketiga (domain, cloud database, email service, payment gateway, dll.) diinformasikan secara transparan di awal.",
      "Penggunaan software, font, atau layanan pihak ketiga mengikuti ketentuan lisensi masing-masing penyedia.",
      "Garansi bug hanya mencakup perbaikan kesalahan fungsi dari ruang lingkup proyek, tidak mencakup fitur baru, perubahan konten, atau gangguan dari pihak ketiga.",
    ],
  },
];
