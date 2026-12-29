const rawWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const rawEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
const rawPortfolio = (process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "").trim();
const rawInstagram = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "@ardhi.pngoding").trim();
const instagramConfirmed = process.env.NEXT_PUBLIC_INSTAGRAM_CONFIRMED === "true";

const isWhatsAppConfigured = rawWhatsapp.length >= 10;
const resolvedEmail = rawEmail.includes("@") ? rawEmail : "062023107725@mhs.itats.ac.id";
const cleanInstagramHandle = rawInstagram.replace(/^@+/, "");

export const siteConfig = {
  brandName: "Ardhi Studio",
  tagline: "Website yang rapi untuk bisnis yang terus berkembang.",
  supportingTagline: "Solusi website untuk setiap tahap pertumbuhan bisnis.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ardhistudio.pages.dev").replace(/\/$/, ""),
  description:
    "Ardhi Studio membantu UMKM, restoran, coffee shop, retail, jasa profesional, event space, dan perusahaan memiliki website profesional tanpa perlu paham teknologi.",
  contact: {
    whatsappNumber: rawWhatsapp,
    isWhatsAppConfigured,
    whatsappDisplay: isWhatsAppConfigured ? `+${rawWhatsapp}` : "089",
    whatsappHref: isWhatsAppConfigured ? `https://wa.me/${rawWhatsapp}` : null,
    email: rawEmail,
    isEmailConfigured: rawEmail.includes("@"),
    emailDisplay: resolvedEmail,
    emailHref: `mailto:${resolvedEmail}`,
    portfolioUrl: rawPortfolio,
    isPortfolioConfigured: rawPortfolio.startsWith("http"),
    portfolioDisplay: rawPortfolio.startsWith("http")
      ? rawPortfolio
      : "[Tautan resmi — belum dikonfirmasi]",
    instagramHandle: rawInstagram,
    isInstagramConfirmed: instagramConfirmed,
    instagramDisplay: instagramConfirmed
      ? rawInstagram
      : `${rawInstagram} (perlu dikonfirmasi)`,
    instagramHref: cleanInstagramHandle
      ? `https://instagram.com/${cleanInstagramHandle}`
      : null,
  },
  navItems: [
    { label: "Beranda", href: "#beranda" },
    { label: "Pilihan Website", href: "#pilih-paket" },
    { label: "Harga & Paket", href: "#paket" },
    { label: "Contoh Website", href: "#portofolio" },
    { label: "Hitung Biaya", href: "#kalkulator" },
    { label: "Cara Pemesanan", href: "#cara-pemesanan" },
    { label: "FAQ", href: "#faq" },
  ],
  trustIndicators: [
    {
      title: "Nyaman Dibuka di HP",
      description: "Tampilan rapi di ponsel, tablet, maupun komputer pelanggan.",
    },
    {
      title: "Pilihan Sesuai Kebutuhan",
      description: "Mulai dari profil usaha sederhana hingga sistem kelola mandiri.",
    },
    {
      title: "Biaya Transparan",
      description: "Rincian biaya pembuatan & biaya rutin jelas sejak awal.",
    },
    {
      title: "Website Milik Anda",
      description: "Alamat website, tempat penyimpanan, & file utama atas nama klien.",
    },
    {
      title: "Dibantu Hingga Siap Pakai",
      description: "Pendampingan dari konsultasi awal hingga garansi perbaikan.",
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  if (!siteConfig.contact.isWhatsAppConfigured) return null;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
