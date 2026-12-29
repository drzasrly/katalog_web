"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Compass,
  LayoutDashboard,
  MessageCircle,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";

const heroHighlights = [
  "Harga dan cakupan paket dijelaskan sejak awal",
  "Nyaman dilihat dari ponsel pelanggan",
  "Dibantu dari konsultasi sampai serah terima",
];

export function HeroSection() {
  const prefersReducedMotion = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative overflow-hidden bg-cinematic-grid bg-hero-orbit text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-24"
    >
      {/* Ambient Soft Teal Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[62%] -translate-x-1/2 h-[560px] w-[720px] rounded-full bg-teal/15 blur-[130px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Customer-First Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: PREMIUM_EASE }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-4 py-1.5 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-teal-mint" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal-mint">
                Ardhi Studio • Solusi Website Bisnis
              </span>
              <span className="text-slate-500">•</span>
              <span className="font-mono text-[11px] text-white font-semibold">
                Mulai Rp350.000
              </span>
            </motion.div>

            {/* Clear Plain-Language Headline */}
            <h1 className="text-hero-fluid max-w-2xl font-extrabold text-white">
              Website bisnis yang rapi,{" "}
              <span className="bg-gradient-to-r from-teal-mint via-[#b8f4e8] to-[#f7c5a8] bg-clip-text text-transparent">
                tanpa harus paham teknologi.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-200 leading-relaxed">
              Dari profil usaha dan katalog produk hingga reservasi online. Kami bantu
              memilih bentuk website yang sesuai dengan kebutuhan dan tahap bisnis Anda.
            </p>

            {/* 5 Immediate Customer Benefits */}
            <ul className="mt-7 grid grid-cols-1 gap-3 text-sm text-slate-100">
              {heroHighlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-teal-mint/15 text-teal-mint flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Customer-First CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <motion.a
                href="#pilih-paket"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: MOTION_DURATION.micro }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal px-6 py-4 text-sm font-bold text-white shadow-glow hover:bg-teal-500 transition-colors"
              >
                <Compass className="w-4 h-4" />
                Bantu Saya Memilih Paket
              </motion.a>

              <motion.a
                href="#paket"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: MOTION_DURATION.micro }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.08] border border-white/15 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                Lihat Harga Website
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-teal-mint hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Konsultasi Gratis
              </a>
            </div>
          </div>

          {/* Right High-Craft Mockup Stage */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: mockupY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: PREMIUM_EASE }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none py-4 sm:px-5">
              {/* Laptop Frame */}
              <div className="rounded-2xl bg-navy-deep border border-white/10 p-2.5 shadow-dark-card">
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  </div>
                  <div className="rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] text-slate-300">
                    namabisnisanda.com
                  </div>
                  <span className="font-mono text-[10px] text-teal-mint">Aman</span>
                </div>

                {/* Friendly Business Storefront Preview */}
                <div className="mt-2 rounded-xl bg-white p-4 sm:p-5 text-ink">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-6 rounded-lg bg-navy text-teal-mint font-mono text-[10px] font-bold flex items-center justify-center">
                        AS
                      </span>
                      <span className="font-heading font-bold text-xs text-navy">
                        Website Bisnis Anda
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-3 text-[10px] font-medium text-ink-muted">
                      <span>Profil</span>
                      <span>Menu / Produk</span>
                      <span>Lokasi</span>
                      <span className="rounded-md bg-teal px-2.5 py-1 text-white font-semibold">
                        Pesan WA
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-xl bg-navy p-4 text-white">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-teal-mint">
                      Buka 24 Jam di HP Pelanggan
                    </p>
                    <p className="mt-1.5 font-heading font-bold text-sm sm:text-base leading-snug">
                      Pelanggan mudah melihat produk, harga, lokasi, lalu pesan via WhatsApp.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="rounded-lg bg-teal px-2.5 py-1 text-[10px] font-semibold text-white">
                        Lihat Katalog
                      </span>
                      <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[10px] text-slate-200">
                        Ajukan Reservasi
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-surface border border-line-light p-2.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-teal mb-1" />
                      <p className="text-[10px] font-bold text-navy">Katalog Rapi</p>
                      <p className="text-[9px] text-ink-muted">Foto & harga jelas</p>
                    </div>
                    <div className="rounded-lg bg-surface border border-line-light p-2.5">
                      <LayoutDashboard className="w-3.5 h-3.5 text-navy mb-1" />
                      <p className="text-[10px] font-bold text-navy">Kelola Sendiri</p>
                      <p className="text-[9px] text-ink-muted">Tanpa coding</p>
                    </div>
                    <div className="rounded-lg bg-surface border border-line-light p-2.5">
                      <CalendarCheck2 className="w-3.5 h-3.5 text-teal mb-1" />
                      <p className="text-[10px] font-bold text-navy">Reservasi</p>
                      <p className="text-[9px] text-ink-muted">Jadwal teratur</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smartphone Mockup */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute -bottom-3 right-0 w-44 rounded-2xl bg-navy-surface p-2 border border-white/15 shadow-dark-card"
              >
                <div className="rounded-xl bg-white p-3 text-ink">
                  <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-2.5" />
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-navy inline-flex items-center gap-1">
                      <Smartphone className="w-3 h-3 text-teal" />
                      Tampilan HP
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="flex justify-between rounded-md bg-surface px-2 py-1 text-[9px]">
                      <span className="font-medium text-navy">Kopi Susu</span>
                      <span className="font-mono font-semibold text-teal">Rp25 rb</span>
                    </div>
                    <div className="flex justify-between rounded-md bg-surface px-2 py-1 text-[9px]">
                      <span className="font-medium text-navy">Paket Acara</span>
                      <span className="font-mono font-semibold text-navy">Tersedia</span>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-md bg-teal py-1 text-center text-[9px] font-semibold text-white">
                    Pesan lewat WhatsApp
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Service-Characteristic Trust Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {siteConfig.trustIndicators.map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-mint shrink-0 mt-1" />
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
