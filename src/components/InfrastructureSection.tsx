"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  Cloud,
  Database,
  Globe,
  HardDrive,
  Info,
  KeyRound,
  Layers,
  Lock,
  Mail,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { PREMIUM_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const archNodes = [
  { icon: Users, title: "Visitor", sub: "Pengunjung", x: 90 },
  { icon: Globe, title: "Domain", sub: "bisnisanda.com", x: 270 },
  { icon: Cloud, title: "Hosting", sub: "CDN & SSL", x: 450 },
  { icon: Zap, title: "Website", sub: "UI & Katalog", x: 630 },
  { icon: Database, title: "Database", sub: "Dinamis / CMS", x: 810 },
];

const corePillars = [
  {
    icon: Globe,
    title: "Domain",
    desc: "Alamat unik terdaftar atas nama klien (.com estimasi Rp110–210 rb/thn 1, perpanjangan ~Rp210 rb/thn).",
  },
  {
    icon: Cloud,
    title: "Hosting",
    desc: "Website statis dapat memakai Cloudflare Pages Free; website dinamis mengikuti kebutuhan kapasitas vendor.",
  },
  {
    icon: Database,
    title: "Database",
    desc: "Penyimpanan terpusat pada paket dinamis untuk sinkronisasi produk, inquiry, dan data reservasi.",
  },
  {
    icon: KeyRound,
    title: "Authentication",
    desc: "Login admin berbasis server-side dengan pengelolaan hak akses sesuai peran pengguna.",
  },
  {
    icon: Lock,
    title: "SSL / HTTPS",
    desc: "Enkripsi koneksi standar industri untuk melindungi pertukaran data di browser pengunjung.",
  },
  {
    icon: HardDrive,
    title: "Backup",
    desc: "Jadwal pencadangan dan retensi data ditetapkan sesuai kemampuan layanan serta kesepakatan proyek.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    desc: "Validasi input, minimasi data pribadi, dan kontrol akses—tanpa klaim keamanan absolut 100%.",
  },
  {
    icon: Layers,
    title: "Scalability",
    desc: "Arsitektur modular sehingga website statis dapat ditingkatkan ke sistem dinamis saat dibutuhkan.",
  },
];

export function InfrastructureSection() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-cinematic-grid text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-teal/15 blur-[130px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Technology & Infrastructure"
            title="Arsitektur Modern yang Jelas & Transparan"
            description="Pahami bagaimana pengunjung terhubung ke website Anda, perbedaan website statis dan dinamis, serta komponen teknis yang menjaga performa dan keamanan."
            align="center"
            dark
          />
        </MotionFade>

        {/* Animated SVG Architecture Diagram: Visitor -> Domain -> Hosting -> Website -> Database */}
        <div className="mt-14 rounded-3xl bg-navy-deep/90 border border-white/10 p-6 sm:p-10 shadow-dark-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint">
              System Flow Architecture
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Visitor → Domain → Hosting → Website → Database
            </span>
          </div>

          {/* Desktop Animated SVG Connector Layer */}
          <div className="hidden lg:block relative">
            <svg
              viewBox="0 0 900 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-28"
              aria-label="Diagram alur koneksi Visitor ke Domain, Hosting, Website, dan Database"
            >
              {[0, 1, 2, 3].map((i) => {
                const startX = archNodes[i].x + 36;
                const endX = archNodes[i + 1].x - 36;
                const isDynamicLink = i === 3;
                return (
                  <g key={i}>
                    <line
                      x1={startX}
                      y1={55}
                      x2={endX}
                      y2={55}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="2"
                      strokeDasharray={isDynamicLink ? "5 5" : undefined}
                    />
                    <motion.path
                      d={`M ${startX} 55 L ${endX} 55`}
                      stroke={isDynamicLink ? "#5EEAD4" : "#0D9488"}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={isDynamicLink ? "5 5" : undefined}
                      initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{
                        duration: 0.65,
                        delay: i * 0.22,
                        ease: PREMIUM_EASE,
                      }}
                    />
                  </g>
                );
              })}

              {archNodes.map((node, idx) => (
                <g key={node.title}>
                  <motion.circle
                    cx={node.x}
                    cy={55}
                    r="28"
                    fill="#172B40"
                    stroke={idx === 4 ? "#5EEAD4" : "#0D9488"}
                    strokeWidth="2"
                    initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.14,
                      ease: PREMIUM_EASE,
                    }}
                  />
                  <text
                    x={node.x}
                    y={59}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    0{idx + 1}
                  </text>
                </g>
              ))}
            </svg>

            <div className="grid grid-cols-5 gap-4 mt-2 text-center">
              {archNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div key={node.title} className="px-2">
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                      <Icon className="w-4 h-4 text-teal-mint" />
                      {node.title}
                    </div>
                    <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {node.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical Architecture Flow */}
          <div className="lg:hidden space-y-3">
            {archNodes.map((node, idx) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="flex items-center gap-4 rounded-2xl bg-navy-surface/80 border border-white/10 p-4"
                >
                  <div className="h-10 w-10 rounded-xl bg-teal/20 text-teal-mint flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      <span className="font-mono text-teal-mint mr-1.5">
                        0{idx + 1}
                      </span>
                      {node.title}
                    </p>
                    <p className="text-xs text-slate-400">{node.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Static vs Dynamic Visual Comparison */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MotionFade delay={0.08}>
            <div className="h-full rounded-3xl bg-navy-deep border border-white/10 p-7 sm:p-8">
              <span className="inline-flex rounded-full bg-teal/20 px-3 py-1 font-mono text-[11px] font-semibold text-teal-mint">
                Website Statis (P01 – P04)
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">
                Cepat, Ringan, & Tanpa Biaya Hosting Bulanan
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Disajikan langsung dari jaringan CDN Cloudflare Pages Free (sesuai syarat
                layanan Cloudflare) tanpa memerlukan server database aktif.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                  <p className="font-mono text-lg font-bold text-teal-mint">Rp0</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Cloudflare Free</p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                  <p className="font-mono text-lg font-bold text-teal-mint">Rp0</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">.pages.dev</p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                  <p className="font-mono text-lg font-bold text-teal-mint">Rp0</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">SSL / HTTPS</p>
                </div>
              </div>
            </div>
          </MotionFade>

          <MotionFade delay={0.12}>
            <div className="h-full rounded-3xl bg-navy-deep border border-teal/30 p-7 sm:p-8">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-teal-mint">
                Website Dinamis (P05 – P06 & Custom)
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">
                Dashboard Admin, Database & Operasional
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Membutuhkan layanan cloud seperti database, autentikasi, object storage,
                serverless functions, email service, dan backup sesuai skala pemakaian.
              </p>
              <div className="mt-5 rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-slate-300 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-teal-mint shrink-0 mt-0.5" />
                <p>
                  Kami tidak menjanjikan infrastruktur dinamis gratis selamanya. Apabila
                  pemakaian melewati kuota gratis vendor, biaya aktual cloud/database
                  diinformasikan secara transparan kepada klien.
                </p>
              </div>
            </div>
          </MotionFade>
        </div>

        {/* 8 Core Infrastructure & Security Pillars */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionFade key={pillar.title} delay={idx * 0.03}>
                <div className="h-full rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:border-teal/40 transition-colors">
                  <div className="h-9 w-9 rounded-xl bg-teal/20 text-teal-mint flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </MotionFade>
            );
          })}
        </div>

        {/* Extra Technical Transparency Line */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-teal-mint" />
            Stack dipilih sesuai kebutuhan & quotation
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-teal-mint" />
            Tidak menjanjikan uptime 100%, keamanan mutlak, atau peringkat #1 Google
          </span>
        </div>
      </div>
    </section>
  );
}
