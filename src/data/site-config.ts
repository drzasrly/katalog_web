const DEFAULT_WHATSAPP_NUMBER = "6289512849403";
const DEFAULT_PORTFOLIO_URL = "https://avenoraporto.vercel.app/";

function normalizeWhatsappNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

const rawWhatsapp = normalizeWhatsappNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "");
const resolvedWhatsapp = rawWhatsapp.length >= 10 ? rawWhatsapp : DEFAULT_WHATSAPP_NUMBER;
const rawEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
const rawPortfolio = (process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "").trim();
const resolvedPortfolio = rawPortfolio.startsWith("http") ? rawPortfolio : DEFAULT_PORTFOLIO_URL;
const rawInstagram = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "@ardhi.pngoding").trim();
const instagramConfirmed = process.env.NEXT_PUBLIC_INSTAGRAM_CONFIRMED === "true";

const isWhatsAppConfigured = resolvedWhatsapp.length >= 10;
const resolvedEmail = rawEmail.includes("@") ? rawEmail : "ardhistudio1@gmail.com";
const cleanInstagramHandle = rawInstagram.replace(/^@+/, "");

export const siteConfig = {
  brandName: "Ardhi Studio",
  tagline: "Website yang rapi untuk bisnis yang terus berkembang.",
  supportingTagline: "Solusi website untuk setiap tahap pertumbuhan bisnis.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ardhistudio.pages.dev").replace(/\/$/, ""),
  description:
    "Ardhi Studio membantu UMKM, restoran, coffee shop, retail, jasa profesional, event space, dan perusahaan memiliki website profesional tanpa perlu paham teknologi.",
  contact: {
    whatsappNumber: resolvedWhatsapp,
    isWhatsAppConfigured,
    whatsappDisplay: `+${resolvedWhatsapp}`,
    whatsappHref: isWhatsAppConfigured ? `https://wa.me/${resolvedWhatsapp}` : null,
    email: resolvedEmail,
    isEmailConfigured: resolvedEmail.includes("@"),
    emailDisplay: resolvedEmail,
    emailHref: `mailto:${resolvedEmail}`,
    portfolioUrl: resolvedPortfolio,
    isPortfolioConfigured: resolvedPortfolio.startsWith("http"),
    portfolioDisplay: resolvedPortfolio,
    instagramHandle: rawInstagram,
    isInstagramConfirmed: instagramConfirmed,
    instagramDisplay: instagramConfirmed
      ? rawInstagram
      : `${rawInstagram}`,
    instagramHref: cleanInstagramHandle
      ? `https://instagram.com/${cleanInstagramHandle}`
      : null,
  },
  navItems: [
    { label: "Beranda", href: "#beranda" },
    { label: "Contoh Website", href: "#portofolio" },
    { label: "Harga & Paket", href: "#paket" },
    { label: "Pilihan Website", href: "#pilih-paket" },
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
