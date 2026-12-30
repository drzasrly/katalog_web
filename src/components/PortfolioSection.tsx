"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Eye,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import type { ServicePackage } from "@/data/packages";
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

interface PortfolioSectionProps {
  onSimulatePackage: (packageId: ServicePackage["id"]) => void;
}

export function PortfolioSection({ onSimulatePackage }: PortfolioSectionProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("Semua");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!activeItem) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeItem]);

  const featuredProject = portfolioItems[0];
  const filteredItems =
    selectedCategory === "Semua"
      ? portfolioItems
      : portfolioItems.filter((item) =>
          item.categories.includes(selectedCategory)
        );

  const showFeatured =
    selectedCategory === "Semua" ||
    featuredProject.categories.includes(selectedCategory);

  const gridItems = showFeatured
    ? filteredItems.filter((item) => item.id !== featuredProject.id)
    : filteredItems;

  return (
    <section
      id="portofolio"
      className="py-12 sm:py-20 bg-white border-t border-line-light"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Contoh Website & Demo Interaktif"
            title="Seperti apa website untuk usaha Anda?"
            description="Keenam contoh ini memakai bisnis dan data fiktif. Coba demo AVENORA atau lihat lima konsep desain untuk membandingkan fitur dan harga."
            align="center"
          />
        </MotionFade>

        <select
          aria-label="Filter contoh berdasarkan jenis usaha"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value as PortfolioCategory)}
          className="mt-6 w-full rounded-xl border border-line-light bg-surface p-3 text-ink sm:hidden"
        >
          {portfolioCategories.map((cat) => (
            <option key={cat} value={cat}>{cat === "Semua" ? "Semua jenis usaha" : cat}</option>
          ))}
        </select>
        <div className="mt-8 hidden sm:flex flex-wrap justify-center gap-2">
          {portfolioCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                aria-pressed={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors border",
                  active
                    ? "text-white border-navy"
                    : "bg-white text-ink-muted border-line-light hover:border-teal hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{
                      duration: MOTION_DURATION.transition,
                      ease: PREMIUM_EASE,
                    }}
                    className="absolute inset-0 -z-0 rounded-full bg-navy"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Dummy Portfolio: Paket Rp6,5 Jt (P06 — Digital Management) */}
        {showFeatured && (
          <MotionFade delay={0.08} className="mt-6 sm:mt-10">
            <article className="group rounded-3xl bg-navy text-white border border-navy-700 overflow-hidden shadow-card">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                {/* Visual Stage */}
                <div className="lg:col-span-7 p-6 sm:p-10 bg-gradient-to-br from-navy-deep via-navy to-[#0F2F3D] relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      <Sparkles className="w-3 h-3" />
                      {featuredProject.badge}
                    </span>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                      <Monitor className="w-3.5 h-3.5" />
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Desktop & HP</span>
                    </div>
                  </div>

                  {/* Large Desktop + Mobile Mockup */}
                  <div className="relative pr-0 sm:pr-20 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <div className="rounded-2xl bg-white p-4 sm:p-5 text-ink shadow-dark-card">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="font-heading font-bold text-xs text-navy">
                          {featuredProject.desktopPreview.brand}
                        </span>
                        <div className="hidden sm:flex gap-3 text-[10px] text-ink-muted">
                          {featuredProject.desktopPreview.nav.map((n) => (
                            <span key={n}>{n}</span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 rounded-xl bg-navy p-4 text-white">
                        <p className="font-mono text-[9px] uppercase tracking-widest text-teal-mint">
                          Digital Management • Paket Mulai Rp6.500.000
                        </p>
                        <p className="mt-1.5 font-heading font-bold text-base sm:text-lg leading-snug">
                          {featuredProject.desktopPreview.headline}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="inline-block rounded-lg bg-teal px-3 py-1 text-[10px] font-semibold text-white">
                            {featuredProject.desktopPreview.cta}
                          </span>
                          <span className="inline-block rounded-lg bg-white/10 px-3 py-1 text-[10px] font-medium text-teal-100">
                            Cek Kalender Ruang
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {featuredProject.desktopPreview.cards.map((c) => (
                          <div
                            key={c.title}
                            className="rounded-xl bg-surface border border-line-light p-2.5"
                          >
                            <p className="text-[10px] font-bold text-ink truncate">
                              {c.title}
                            </p>
                            <p className="text-[9px] text-ink-muted truncate mt-0.5">
                              {c.meta}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mobile Frame */}
                    <div className="hidden sm:block absolute -bottom-3 right-0 w-36 rounded-2xl bg-navy-surface p-2 border border-white/15 shadow-dark-card">
                      <div className="rounded-xl bg-white p-2.5 text-ink">
                        <div className="w-8 h-1 rounded-full bg-slate-200 mx-auto mb-2" />
                        <p className="text-[9px] font-bold text-navy">
                          {featuredProject.mobilePreview.title}
                        </p>
                        <div className="mt-1.5 space-y-1">
                          {featuredProject.mobilePreview.items.map((mi) => (
                            <div
                              key={mi.label}
                              className="flex justify-between gap-1 text-[8px] bg-surface rounded px-1.5 py-1"
                            >
                              <span className="text-ink truncate">{mi.label}</span>
                              <span className="font-mono font-semibold text-teal shrink-0">
                                {mi.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Editorial Details Side */}
                <div className="lg:col-span-5 p-7 sm:p-9 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint">
                        Contoh reservasi
                      </span>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {featuredProject.packagePriceLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                      {featuredProject.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-teal-200">
                      Paket relevan: {featuredProject.relevantPackage}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-200">
                    Pelanggan bisa melihat ruangan, mengecek jadwal, dan mengajukan
                    reservasi. Pemilik usaha mengelola permintaan dari satu dasbor.
                  </p>

                  <p className="text-[11px] text-slate-400 border-t border-white/10 pt-3">
                    {featuredProject.disclaimer}
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-500 transition-colors"
                      >
                        Coba Demo
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSimulatePackage(featuredProject.packageId)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                    >
                      <Calculator className="w-4 h-4" />
                      Simulasikan Rp6,5 Jt
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveItem(featuredProject)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/15 hover:text-white transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </MotionFade>
        )}

        {/* Project Grid */}
        {selectedCategory === "Semua" && (
          <div className="mt-6 text-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className="rounded-xl border border-line-light px-5 py-3 text-sm font-semibold text-ink hover:border-teal hover:text-teal-700"
            >
              {expanded ? "Tutup konsep desain" : "Lihat 5 konsep desain lainnya"}
            </button>
          </div>
        )}
        {(expanded || selectedCategory !== "Semua") && gridItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                className="group flex flex-col rounded-3xl border border-line-light bg-white overflow-hidden shadow-soft hover:shadow-card hover:border-teal/40 transition-all duration-300"
              >
                {/* Visual Stage */}
                <div className="relative bg-gradient-to-br from-navy via-navy-deep to-navy-surface p-5 pb-6 overflow-hidden">
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-mint">
                      {item.badge}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Monitor className="w-3.5 h-3.5" />
                      <Smartphone className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="relative pr-12 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <div className="rounded-xl bg-white p-3 shadow-lg">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <span className="text-[10px] font-bold text-ink truncate">
                          {item.desktopPreview.brand}
                        </span>
                        <div className="flex gap-1.5 text-[8px] text-ink-muted">
                          {item.desktopPreview.nav.slice(0, 3).map((n) => (
                            <span key={n}>{n}</span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-[11px] font-bold text-ink leading-snug line-clamp-2">
                        {item.desktopPreview.headline}
                      </p>
                      <div className="mt-2 inline-block rounded-md bg-teal px-2 py-0.5 text-[9px] font-semibold text-white">
                        {item.desktopPreview.cta}
                      </div>
                      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                        {item.desktopPreview.cards.map((c) => (
                          <div
                            key={c.title}
                            className="rounded-md bg-surface border border-line-light p-1.5"
                          >
                            <p className="text-[8px] font-bold text-ink truncate">
                              {c.title}
                            </p>
                            <p className="text-[7px] text-ink-muted truncate">
                              {c.meta}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="absolute -bottom-2 right-0 w-24 rounded-xl bg-navy-surface p-1.5 shadow-xl border border-white/15">
                      <div className="rounded-lg bg-white p-2">
                        <div className="w-6 h-0.5 rounded-full bg-slate-200 mx-auto mb-1.5" />
                        <p className="text-[8px] font-bold text-ink truncate">
                          {item.mobilePreview.title}
                        </p>
                        <div className="mt-1.5 space-y-1">
                          {item.mobilePreview.items.slice(0, 2).map((mi) => (
                            <div
                              key={mi.label}
                              className="flex justify-between gap-1 text-[7px] bg-surface rounded px-1 py-0.5"
                            >
                              <span className="text-ink truncate">{mi.label}</span>
                              <span className="font-mono font-semibold text-teal shrink-0">
                                {mi.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col">
                  <span className="self-start rounded-md bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 mb-2">
                    {item.relevantPackage}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs text-ink-body leading-relaxed">
                    <strong className="text-ink">Cocok untuk:</strong> {item.suitableFor}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted leading-relaxed flex-1">
                    <strong className="text-ink">Manfaat utama:</strong> {item.usedFor}
                  </p>

                  <div className="mt-5 pt-4 border-t border-line-light grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-light px-3 py-2.5 text-xs font-semibold text-ink hover:bg-surface hover:border-teal/50 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-teal" />
                      Detail
                    </button>
                    <button
                      type="button"
                      onClick={() => onSimulatePackage(item.packageId)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3 py-2.5 text-xs font-semibold text-white hover:bg-teal transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      Hitung Biaya
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/65 backdrop-blur-sm p-4"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: PREMIUM_EASE }}
              className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-line-light"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-teal-50 border border-teal-200 px-3 py-1 font-mono text-[11px] font-semibold text-teal-700">
                    {activeItem.badge}
                  </span>
                  <h3
                    id="portfolio-modal-title"
                    className="mt-2.5 text-2xl font-bold text-ink"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="text-xs font-semibold text-teal mt-0.5">
                    Paket relevan: {activeItem.relevantPackage}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  autoFocus
                  aria-label="Tutup detail portofolio"
                  className="rounded-xl p-2 text-ink-muted hover:bg-surface hover:text-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <dl className="mt-5 space-y-3 text-sm text-ink-body">
                <div className="rounded-xl bg-surface border border-line-light p-3.5">
                  <dt className="text-xs font-bold text-ink">Digunakan untuk apa?</dt>
                  <dd className="mt-0.5 text-xs text-ink-muted">{activeItem.usedFor}</dd>
                </div>
                <div className="rounded-xl bg-surface border border-line-light p-3.5">
                  <dt className="text-xs font-bold text-ink">Siapa yang cocok menggunakannya?</dt>
                  <dd className="mt-0.5 text-xs text-ink-muted">{activeItem.suitableFor}</dd>
                </div>
                <div className="rounded-xl bg-surface border border-line-light p-3.5">
                  <dt className="text-xs font-bold text-ink">Apa yang bisa dilakukan pelanggan?</dt>
                  <dd className="mt-0.5 text-xs text-ink-muted">{activeItem.customerCanDo}</dd>
                </div>
                <div className="rounded-xl bg-surface border border-line-light p-3.5">
                  <dt className="text-xs font-bold text-ink">Apa yang bisa dilakukan pemilik bisnis?</dt>
                  <dd className="mt-0.5 text-xs text-ink-muted">{activeItem.ownerCanDo}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink mb-2">
                  Fitur Utama yang Ditampilkan
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-ink-body">
                  {activeItem.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-2xl bg-surface border border-line-light p-3.5 text-xs text-ink-muted leading-relaxed">
                <strong className="text-ink">Keterangan Status:</strong>{" "}
                {activeItem.disclaimer}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                {activeItem.liveUrl && (
                  <a
                    href={activeItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
                  >
                    Coba Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const pkgId = activeItem.packageId;
                    setActiveItem(null);
                    onSimulatePackage(pkgId);
                  }}
                  className={cn(
                    "flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    activeItem.liveUrl
                      ? "bg-navy text-white hover:bg-teal"
                      : "bg-teal text-white hover:bg-teal-700"
                  )}
                >
                  <Calculator className="w-4 h-4" />
                  Simulasikan Paket Ini
                </button>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="inline-flex items-center justify-center rounded-xl border border-line-light px-4 py-3 text-sm font-semibold text-ink hover:bg-surface transition-colors"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
