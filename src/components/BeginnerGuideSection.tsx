"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  ChevronDown,
  Cloud,
  Database,
  Globe,
  Info,
  LayoutDashboard,
  Store,
  Wrench,
} from "lucide-react";
import { PREMIUM_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const beginnerAnalogies = [
  {
    icon: Globe,
    term: "Alamat Website (Domain)",
    analogy: "Seperti alamat toko Anda, tetapi di internet.",
    detail:
      "Contoh: namabisnis.com. Pelanggan cukup mengetik alamat ini untuk langsung membuka website Anda.",
  },
  {
    icon: Cloud,
    term: "Tempat Penyimpanan Website (Hosting)",
    analogy: "Seperti tempat menyimpan website agar bisa dikunjungi pelanggan.",
    detail:
      "Untuk website profil & katalog standar, kami bisa memakai Cloudflare Pages Free (Rp0 sesuai ketentuan penyedia).",
  },
  {
    icon: Store,
    term: "Website",
    analogy: "Seperti toko atau ruang informasi digital yang buka 24 jam.",
    detail:
      "Di luar jam buka pun, calon pelanggan tetap bisa melihat profil, menu, harga, dan lokasi bisnis Anda dari HP.",
  },
  {
    icon: LayoutDashboard,
    term: "Halaman Pengelola (Dashboard Admin)",
    analogy: "Seperti ruang pengelola untuk memperbarui produk, harga, dan informasi.",
    detail:
      "Tersedia pada paket Business Website & Digital Management agar Anda bisa mengubah isi website sendiri tanpa coding.",
  },
  {
    icon: Database,
    term: "Penyimpanan Data Online (Database)",
    analogy: "Seperti lemari penyimpanan data digital yang dipakai oleh website.",
    detail:
      "Menyimpan daftar produk, data pelanggan, atau jadwal reservasi sehingga selalu tersinkron di HP dan komputer.",
  },
  {
    icon: Wrench,
    term: "Perawatan (Maintenance)",
    analogy: "Seperti layanan perawatan agar website tetap berjalan dan informasinya relevan.",
    detail:
      "Bersifat opsional. Cocok jika Anda ingin dibantu memperbarui harga/foto secara rutin tanpa repot mengurus sendiri.",
  },
];

export function BeginnerGuideSection() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [showTechDetails, setShowTechDetails] = useState(false);

  return (
    <section className="py-20 sm:py-28 bg-cinematic-grid bg-hero-orbit text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[360px] w-[720px] rounded-full bg-teal/15 blur-[130px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Panduan Singkat untuk Pemula"
            title="Baru pertama kali membuat website? Tidak perlu khawatir."
            description="Anda tidak perlu menghafal istilah teknis. Berikut penjelasan sederhana tentang cara kerja website dengan analogi sehari-hari."
            align="center"
            dark
          />
        </MotionFade>

        {/* Simple Animated SVG Flow Diagram */}
        <div className="mt-12 rounded-3xl bg-navy-deep/90 border border-white/10 p-6 sm:p-8 shadow-dark-card">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint text-center mb-5">
            Bagaimana Pelanggan Mengunjungi Website Anda?
          </p>
          <div className="hidden md:block">
            <svg
              viewBox="0 0 840 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-24"
              aria-label="Alur sederhana: Pelanggan mengetik alamat website, menuju tempat penyimpanan, lalu melihat isi website bisnis Anda"
            >
              {[130, 340, 550].map((x, idx) => (
                <g key={x}>
                  <line
                    x1={x}
                    y1={45}
                    x2={x + 110}
                    y2={45}
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2"
                  />
                  <motion.path
                    d={`M ${x} 45 L ${x + 110} 45`}
                    stroke="#5EEAD4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.22,
                      ease: PREMIUM_EASE,
                    }}
                  />
                </g>
              ))}
              {[
                { cx: 80, label: "Pelanggan" },
                { cx: 290, label: "Alamat (Domain)" },
                { cx: 500, label: "Tempat (Hosting)" },
                { cx: 710, label: "Website Anda" },
              ].map((n) => (
                <g key={n.label}>
                  <rect
                    x={n.cx - 64}
                    y={24}
                    width={128}
                    height={42}
                    rx={12}
                    fill="#172B40"
                    stroke="#0D9488"
                    strokeWidth="1.5"
                  />
                  <text
                    x={n.cx}
                    y={49}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <p className="md:hidden text-center text-xs text-slate-300">
            Pelanggan → Alamat Website (Domain) → Tempat Penyimpanan (Hosting) → Toko Digital (Website Anda)
          </p>
        </div>

        {/* 6 Plain-Language Analogy Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {beginnerAnalogies.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionFade key={item.term} delay={idx * 0.04}>
                <div className="h-full rounded-2xl bg-white/[0.04] border border-white/10 p-6 hover:border-teal/40 transition-colors">
                  <div className="h-10 w-10 rounded-xl bg-teal/20 text-teal-mint flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{item.term}</h3>
                  <p className="mt-1.5 text-sm font-medium text-teal-200">
                    “{item.analogy}”
                  </p>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </MotionFade>
            );
          })}
        </div>

        {/* Progressive Disclosure for Technical / Static vs Dynamic Details */}
        <div className="mt-8 rounded-2xl bg-navy-deep/90 border border-white/10 overflow-hidden">
          <button
            type="button"
            aria-expanded={showTechDetails}
            onClick={() => setShowTechDetails((v) => !v)}
            className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <Info className="w-4 h-4 text-teal-mint shrink-0" />
              <span>
                Ingin tahu perbedaan teknis Website Statis vs Dinamis & keamanan? (Opsional)
              </span>
            </div>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200",
                showTechDetails && "rotate-180 text-teal-mint"
              )}
            />
          </button>

          {showTechDetails && (
            <div className="px-6 pb-6 pt-2 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-300 leading-relaxed">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <p className="font-bold text-teal-mint mb-1.5">
                  Website Statis (Paket P01–P04)
                </p>
                <p>
                  Sangat ringan dan cepat karena tidak memerlukan server database aktif.
                  Dapat diterbitkan menggunakan Cloudflare Pages Free (Rp0 biaya hosting
                  bulanan, sudah termasuk perlindungan koneksi SSL/HTTPS, mengikuti syarat
                  layanan Cloudflare). Cocok untuk profil dan katalog yang tidak sering
                  diubah setiap hari.
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <p className="font-bold text-teal-mint mb-1.5">
                  Website Dinamis (Paket P05–P06 & Custom)
                </p>
                <p>
                  Dilengkapi halaman pengelola (Dashboard Admin), sistem login pengelola
                  (Authentication), penyimpanan data online (Database), dan cadangan data
                  (Backup). Apabila pemakaian melewati kuota gratis vendor cloud, biaya
                  aktual layanan pihak ketiga diinformasikan transparan kepada klien—kami
                  tidak menjanjikan infrastruktur dinamis gratis selamanya maupun jaminan
                  keamanan/uptime 100%.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
