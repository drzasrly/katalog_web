export interface IndustrySegment {
  id: string;
  title: string;
  iconName:
    | "Store"
    | "Coffee"
    | "ShoppingBag"
    | "Building2"
    | "CalendarHeart"
    | "Stethoscope"
    | "Briefcase"
    | "Cpu";
  summary: string;
  examples: string[];
  recommendedTier: string;
}

export const industrySegments: IndustrySegment[] = [
  {
    id: "umkm",
    title: "UMKM & Usaha Mikro",
    iconName: "Store",
    summary: "Hadir online dengan rapi agar pelanggan mudah menemukan lokasi, jam buka, dan langsung memesan.",
    examples: ["Profil usaha ringkas", "Daftar produk & harga", "Tombol pesan WhatsApp"],
    recommendedTier: "P01 – P03",
  },
  {
    id: "fnb",
    title: "Coffee Shop & Restoran",
    iconName: "Coffee",
    summary: "Tampilkan menu visual, promo musiman, lokasi cabang, hingga paket gathering atau reservasi meja.",
    examples: ["Katalog menu + filter", "Paket acara & catering", "Integrasi Google Maps"],
    recommendedTier: "P02 – P06",
  },
  {
    id: "retail",
    title: "Retail & Katalog Produk",
    iconName: "ShoppingBag",
    summary: "Permudah calon pembeli menelusuri variasi produk, kategori, dan spesifikasi sebelum menghubungi admin.",
    examples: ["Katalog terstruktur", "Pencarian & kategori", "Manajemen stok/harga mandiri"],
    recommendedTier: "P02 – P05",
  },
  {
    id: "hospitality",
    title: "Hotel, Villa & Hospitality",
    iconName: "Building2",
    summary: "Sajikan galeri kamar, fasilitas unggulan, kalender ketersediaan, dan alur pengajuan reservasi.",
    examples: ["Galeri unit & fasilitas", "Kalender ketersediaan", "Form pengajuan reservasi"],
    recommendedTier: "P04 – P06",
  },
  {
    id: "event-space",
    title: "Event Organizer & Social Space",
    iconName: "CalendarHeart",
    summary: "Kelola informasi kapasitas ruangan, agenda acara publik, paket sewa, dan jadwal pemakaian.",
    examples: ["Agenda event & musik", "Detail ruang & kapasitas", "Simulasi & manajemen booking"],
    recommendedTier: "P04 – P06",
  },
  {
    id: "clinic-pro",
    title: "Klinik & Jasa Profesional",
    iconName: "Stethoscope",
    summary: "Bangun kredibilitas layanan medis, konsultan, salon, atau studio dengan jadwal dan informasi jelas.",
    examples: ["Daftar layanan & dokter/tim", "FAQ & edukasi pasien", "Form janji temu / inquiry"],
    recommendedTier: "P03 – P06",
  },
  {
    id: "corporate",
    title: "Perusahaan & Organisasi",
    iconName: "Briefcase",
    summary: "Pusat informasi resmi perusahaan, portofolio proyek, publikasi berita, dan kanal kontak B2B.",
    examples: ["Company profile multi-halaman", "CMS kelola berita/artikel", "SEO teknis & analytics"],
    recommendedTier: "P04 – P05",
  },
  {
    id: "internal-system",
    title: "Bisnis dengan Sistem Internal",
    iconName: "Cpu",
    summary: "Digitalisasi alur kerja operasional melalui dashboard khusus, database terpusat, dan integrasi API.",
    examples: ["Multi-role admin dashboard", "Database pelanggan & laporan", "Integrasi sistem custom"],
    recommendedTier: "P06 / Custom",
  },
];
