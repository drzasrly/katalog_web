export interface ServiceShowcaseItem {
  id: string;
  title: string;
  description: string;
  usageExample: string;
  ctaLabel: string;
  targetSection: "paket" | "custom-dev" | "maintenance";
  recommendedCategory?: "standar" | "custom";
  iconName:
    | "Globe"
    | "ShoppingBag"
    | "Building2"
    | "Code2"
    | "LayoutDashboard"
    | "CalendarCheck2"
    | "ShieldCheck";
}

export const serviceShowcaseItems: ServiceShowcaseItem[] = [
  {
    id: "business-website",
    title: "Business Website",
    description:
      "Website dinamis profesional yang memadukan identitas brand kuat dengan pengelolaan konten mandiri.",
    usageExample: "Contoh: Restoran multi-menu, brand retail berkembang, dan usaha jasa.",
    ctaLabel: "Lihat Paket Business",
    targetSection: "paket",
    recommendedCategory: "custom",
    iconName: "Globe",
  },
  {
    id: "product-catalog",
    title: "Product Catalog",
    description:
      "Etalase digital terstruktur lengkap dengan foto, kategori, pencarian, harga, dan tombol pesan WhatsApp.",
    usageExample: "Contoh: Coffee shop, toko kue, fashion lokal, dan UMKM retail.",
    ctaLabel: "Lihat Paket Katalog",
    targetSection: "paket",
    recommendedCategory: "standar",
    iconName: "ShoppingBag",
  },
  {
    id: "company-profile",
    title: "Company Profile",
    description:
      "Pusat informasi resmi yang membangun kredibilitas perusahaan, layanan, portofolio, dan kontak B2B.",
    usageExample: "Contoh: Konsultan, klinik, kontraktor, dan organisasi profesional.",
    ctaLabel: "Lihat Paket Profil",
    targetSection: "paket",
    recommendedCategory: "custom",
    iconName: "Building2",
  },
  {
    id: "custom-development",
    title: "Custom Development",
    description:
      "Pengembangan fitur khusus, integrasi API, payment gateway, hingga sistem internal sesuai alur kerja bisnis.",
    usageExample: "Contoh: E-commerce custom, integrasi CRM/POS, dan otomasi formulir.",
    ctaLabel: "Pelajari Custom Dev",
    targetSection: "custom-dev",
    iconName: "Code2",
  },
  {
    id: "dashboard-cms",
    title: "Dashboard & CMS",
    description:
      "Panel admin online berbasis autentikasi server-side untuk memperbarui produk, agenda, dan harga kapan saja.",
    usageExample: "Contoh: Bisnis dengan promo mingguan atau daftar menu yang dinamis.",
    ctaLabel: "Lihat Paket CMS",
    targetSection: "paket",
    recommendedCategory: "custom",
    iconName: "LayoutDashboard",
  },
  {
    id: "booking-reservation",
    title: "Booking & Reservation",
    description:
      "Sistem pengajuan reservasi online dengan kalender ketersediaan, status booking, dan database pelanggan.",
    usageExample: "Contoh: Villa, hotel, social space, ruang meeting, dan klinik.",
    ctaLabel: "Lihat Digital Management",
    targetSection: "paket",
    recommendedCategory: "custom",
    iconName: "CalendarCheck2",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    description:
      "Dukungan pemeliharaan opsional untuk update konten rutin, monitoring berkala, backup, dan laporan analytics.",
    usageExample: "Contoh: Tim bisnis tanpa staf IT internal yang butuh pendampingan rutin.",
    ctaLabel: "Lihat Paket Maintenance",
    targetSection: "maintenance",
    iconName: "ShieldCheck",
  },
];
