import type { ServicePackage } from "./packages";

export type AddonCategory =
  | "Konten & Halaman"
  | "SEO & Analytics"
  | "Integrasi & Teknis"
  | "Desain & Pelatihan";

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  unitLabel: string;
  category: AddonCategory;
  description: string;
  isProposedPrice: boolean;
  /** Packages where this add-on is already included so the calculator never double-charges. */
  includedInPackages: ServicePackage["id"][];
  /** Whether selectable as a boolean checkbox in the pricing calculator (products & pages have dedicated counters). */
  calculatorSelectable: boolean;
}

export const addonItems: AddonItem[] = [
  {
    id: "extra-product",
    name: "Produk Tambahan",
    price: 5000,
    unitLabel: "mulai Rp5.000/item",
    category: "Konten & Halaman",
    description: "Input foto, nama, dan harga produk atau menu di atas kuota awal paket.",
    isProposedPrice: false,
    includedInPackages: [],
    calculatorSelectable: false, // Handled by product quantity input
  },
  {
    id: "extra-page",
    name: "Halaman Tambahan",
    price: 75000,
    unitLabel: "mulai Rp75.000/halaman",
    category: "Konten & Halaman",
    description: "Penambahan halaman informasi baru sesuai struktur desain yang disepakati.",
    isProposedPrice: false,
    includedInPackages: [],
    calculatorSelectable: false, // Handled by extra page stepper
  },
  {
    id: "simple-order-form",
    name: "Form Pemesanan Sederhana",
    price: 100000,
    unitLabel: "mulai Rp100.000",
    category: "Konten & Halaman",
    description: "Formulir detail pesanan atau inquiry yang diteruskan ke WhatsApp/email.",
    isProposedPrice: false,
    includedInPackages: ["P05", "P06"],
    calculatorSelectable: true,
  },
  {
    id: "content-update",
    name: "Update Konten Satuan",
    price: 25000,
    unitLabel: "mulai Rp25.000/permintaan",
    category: "Konten & Halaman",
    description: "Perubahan teks, harga, atau foto per permintaan di luar paket maintenance.",
    isProposedPrice: false,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "domain-setup",
    name: "Setup Domain Pribadi",
    price: 75000,
    unitLabel: "mulai Rp75.000",
    category: "Integrasi & Teknis",
    description: "Konfigurasi DNS, koneksi domain ke hosting, dan verifikasi SSL/HTTPS (belum termasuk pembelian domain).",
    isProposedPrice: false,
    includedInPackages: ["P04", "P05", "P06"],
    calculatorSelectable: false, // Handled automatically by domain selection
  },
  {
    id: "google-analytics",
    name: "Setup Google Analytics",
    price: 150000,
    unitLabel: "mulai Rp150.000",
    category: "SEO & Analytics",
    description: "Integrasi tracking dasar pengunjung website melalui Google Analytics 4.",
    isProposedPrice: true,
    includedInPackages: ["P05", "P06"],
    calculatorSelectable: true,
  },
  {
    id: "search-console",
    name: "Google Search Console",
    price: 100000,
    unitLabel: "mulai Rp100.000",
    category: "SEO & Analytics",
    description: "Verifikasi kepemilikan domain dan pengajuan sitemap ke Google Search Console.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "copywriting",
    name: "Copywriting Halaman",
    price: 100000,
    unitLabel: "mulai Rp100.000/halaman",
    category: "Konten & Halaman",
    description: "Penyusunan teks persuasif dan terstruktur untuk 1 halaman sesuai brief bisnis.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "multilingual",
    name: "Website Multibahasa",
    price: 350000,
    unitLabel: "mulai Rp350.000",
    category: "Integrasi & Teknis",
    description: "Struktur navigasi & switch multibahasa (biaya terjemahan konten terpisah).",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "page-redesign",
    name: "Redesign Halaman",
    price: 250000,
    unitLabel: "mulai Rp250.000",
    category: "Desain & Pelatihan",
    description: "Penyegaran tata letak dan visual untuk satu halaman website eksisting.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "payment-gateway",
    name: "Integrasi Payment Gateway",
    price: 750000,
    unitLabel: "mulai Rp750.000",
    category: "Integrasi & Teknis",
    description: "Integrasi pembayaran online dasar sesuai dokumentasi vendor (biaya transaksi & akun vendor terpisah).",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "admin-module",
    name: "Modul Dashboard Tambahan",
    price: 350000,
    unitLabel: "mulai Rp350.000",
    category: "Integrasi & Teknis",
    description: "Penambahan modul pengelolaan data sederhana pada dashboard admin.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "api-integration",
    name: "Integrasi API Pihak Ketiga",
    price: 500000,
    unitLabel: "mulai Rp500.000",
    category: "Integrasi & Teknis",
    description: "Koneksi data dengan layanan eksternal sesuai izin API, dokumentasi, dan scope.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "website-migration",
    name: "Migrasi Website",
    price: 250000,
    unitLabel: "mulai Rp250.000",
    category: "Integrasi & Teknis",
    description: "Pemindahan file, konten, dan konfigurasi domain ke infrastruktur baru.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
  {
    id: "extra-training",
    name: "Training Tambahan",
    price: 150000,
    unitLabel: "mulai Rp150.000/sesi",
    category: "Desain & Pelatihan",
    description: "Sesi pengenalan dan pelatihan operasional tambahan untuk tim admin klien.",
    isProposedPrice: true,
    includedInPackages: [],
    calculatorSelectable: true,
  },
];
