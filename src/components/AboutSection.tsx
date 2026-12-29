"use client";

import {
  ArrowRight,
  CheckCircle2,
  Compass,
  KeyRound,
  Layers,
  LayoutDashboard,
  Megaphone,
  Palette,
  ReceiptText,
  Workflow,
} from "lucide-react";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const businessBenefits = [
  {
    icon: CheckCircle2,
    title: "Meningkatkan Kredibilitas",
    detail: "Tampilan rapi dengan alamat domain profesional membuat usaha lebih meyakinkan sejak kesan pertama.",
  },
  {
    icon: Compass,
    title: "Informasi Mudah Ditemukan",
    detail: "Lokasi, jam operasional, katalog, harga, dan kontak WhatsApp tersaji dalam satu tautan yang jelas.",
  },
  {
    icon: Megaphone,
    title: "Mendukung Pemasaran Digital",
    detail: "Menjadi tujuan utama dari iklan media sosial, tautan bio Instagram, Google Maps, maupun QR code.",
  },
  {
    icon: LayoutDashboard,
    title: "Mempermudah Pengelolaan Konten",
    detail: "Pada paket dinamis, tim bisnis dapat memperbarui menu, harga, atau agenda mandiri dari satu dashboard.",
  },
  {
    icon: Workflow,
    title: "Mengembangkan Proses Operasional",
    detail: "Mendukung alur pengajuan reservasi, kalender ketersediaan, dan pencatatan inquiry secara terstruktur.",
  },
];

const journeySteps = [
  { step: "01", title: "Temukan", detail: "Media sosial, Google, tautan langsung, atau QR code." },
  { step: "02", title: "Kenali", detail: "Profil usaha, foto, manfaat, menu, dan harga yang rapi." },
  { step: "03", title: "Pilih", detail: "Filter produk, ruang, layanan, atau jadwal bila tersedia." },
  { step: "04", title: "Hubungi", detail: "WhatsApp atau form inquiry langsung ke tim bisnis." },
  { step: "05", title: "Kelola", detail: "Dashboard & sistem reservasi pada paket yang mendukung." },
];

export function AboutSection() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 surface-editorial section-rule">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Brand Value • Ardhi Studio"
            title="Lebih dari sekadar website."
            description="Ardhi Studio merancang sistem digital berdasarkan tujuan nyata bisnis Anda—bukan sekadar jumlah halaman. Mulai sederhana dengan biaya transparan, lalu kembangkan bertahap seiring pertumbuhan usaha."
          />
        </MotionFade>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Editorial 5 Business Value Pillars */}
          <MotionFade delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-surface border border-line-light p-7 sm:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal font-semibold mb-4">
                Dampak Nyata untuk Bisnis
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                {businessBenefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white border border-line-light text-teal flex items-center justify-center shrink-0 mt-0.5 shadow-soft">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                        <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionFade>

          {/* Card 2: Interactive Website & Dashboard Preview Card (Dark Contrast) */}
          <MotionFade delay={0.1} className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-navy text-white p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-teal/20 blur-3xl"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint">
                    Scalable Architecture
                  </span>
                  <Layers className="w-4 h-4 text-teal-mint" />
                </div>
                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white leading-snug">
                  Website dapat dikembangkan secara bertahap.
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Mulai dari halaman statis cepat tanpa database, lalu tambahkan
                  dashboard admin dan reservasi ketika operasional bisnis meningkat.
                </p>
              </div>

              {/* Clean Custom SVG Growth Architecture Graphic */}
              <div className="mt-6 rounded-2xl bg-navy-deep border border-white/10 p-4">
                <svg
                  viewBox="0 0 360 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  aria-label="Ilustrasi evolusi bertahap dari website statis ke sistem dinamis"
                >
                  <line x1="48" y1="48" x2="312" y2="48" stroke="#1E3A5F" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="48" cy="48" r="18" fill="#172B40" stroke="#5EEAD4" strokeWidth="1.5" />
                  <text x="48" y="52" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="monospace">P01</text>
                  <text x="48" y="82" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">Profil</text>

                  <circle cx="136" cy="48" r="18" fill="#172B40" stroke="#0D9488" strokeWidth="1.5" />
                  <text x="136" y="52" textAnchor="middle" fill="#CCFBF1" fontSize="10" fontFamily="monospace">P03</text>
                  <text x="136" y="82" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">Katalog</text>

                  <circle cx="224" cy="48" r="18" fill="#0D9488" />
                  <text x="224" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">P05</text>
                  <text x="224" y="82" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="sans-serif">Admin CMS</text>

                  <circle cx="312" cy="48" r="18" fill="#172B40" stroke="#5EEAD4" strokeWidth="1.5" />
                  <text x="312" y="52" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="monospace">P06</text>
                  <text x="312" y="82" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">Reservasi</text>
                </svg>
              </div>
            </div>
          </MotionFade>

          {/* Bottom Row: 3 Precision Pillars (Identity, Pricing Transparency, Client-Owned Assets) */}
          <MotionFade delay={0.12} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-white border border-line-light p-7 hover:border-teal/40 transition-colors">
              <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal flex items-center justify-center mb-4">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-ink">Desain Sesuai Identitas</h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Warna, tipografi, dan tata letak diselaraskan dengan karakter brand—bukan
                sekadar menempel teks pada template generik.
              </p>
            </div>
          </MotionFade>

          <MotionFade delay={0.16} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-white border border-line-light p-7 hover:border-teal/40 transition-colors">
              <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal flex items-center justify-center mb-4">
                <ReceiptText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-ink">Harga & Scope Transparan</h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Rincian biaya jasa, domain, batas revisi, hingga biaya berulang
                disampaikan tertulis sebelum pengerjaan dimulai.
              </p>
            </div>
          </MotionFade>

          <MotionFade delay={0.2} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-teal-50/60 border border-teal-200/70 p-7">
              <div className="h-10 w-10 rounded-xl bg-navy text-teal-mint flex items-center justify-center mb-4">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-ink">Aset Digital Milik Klien</h3>
              <p className="mt-2 text-sm text-ink-body leading-relaxed">
                Domain & hosting terdaftar atas nama klien. Source code serta akses
                diserahkan setelah pelunasan sesuai kesepakatan.
              </p>
            </div>
          </MotionFade>
        </div>

        {/* Editorial Strip: Dari Pengunjung Menjadi Pelanggan */}
        <MotionFade delay={0.18}>
          <div className="mt-12 rounded-3xl border border-line-light bg-surface p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal mb-1.5">
                  Customer Flow
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-ink">
                  Dari Pengunjung Menjadi Pelanggan
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md">
                Informasi lebih rapi dan peluang inquiry lebih mudah ditindaklanjuti.
                Hasil penjualan maupun peringkat Google tidak dijamin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {journeySteps.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-white border border-line-light p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-semibold text-teal bg-teal-50 px-2.5 py-1 rounded-lg">
                      {item.step}
                    </span>
                    {idx < journeySteps.length - 1 && (
                      <ArrowRight className="hidden lg:block w-4 h-4 text-slate-300" />
                    )}
                  </div>
                  <h4 className="text-base font-bold text-ink">{item.title}</h4>
                  <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}
