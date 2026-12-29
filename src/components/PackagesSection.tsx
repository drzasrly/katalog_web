"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  GitCompareArrows,
  Info,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  servicePackages,
  type PackageCategory,
  type ServicePackage,
} from "@/data/packages";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { cn, formatIDR } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

interface PackagesSectionProps {
  activeCategory: PackageCategory;
  onCategoryChange: (cat: PackageCategory) => void;
  onSelectForCalculator: (packageId: ServicePackage["id"]) => void;
  onConsultPackage: (packageLabel: string) => void;
  onComparePackage: (packageId: ServicePackage["id"]) => void;
}

export function PackagesSection({
  activeCategory,
  onCategoryChange,
  onSelectForCalculator,
  onConsultPackage,
  onComparePackage,
}: PackagesSectionProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [detailPkg, setDetailPkg] = useState<ServicePackage | null>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const visiblePackages = servicePackages.filter(
    (pkg) => pkg.category === activeCategory
  );

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="paket"
      className="py-20 sm:py-28 lg:py-32 bg-white border-t border-line-light"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Harga & Paket Website"
            title="Pilih Paket Sesuai Manfaat untuk Bisnis Anda"
            description="Setiap paket dijelaskan dengan bahasa sederhana agar Anda langsung tahu apa yang didapat, apa yang belum termasuk, berapa biayanya, dan berapa lama selesai."
            align="center"
          />
        </MotionFade>

        {/* Animated Segmented Control */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Kategori paket website"
            className="relative inline-flex rounded-2xl bg-surface p-1.5 border border-line-light"
          >
            {(
              [
                { id: "standar", label: "Website Standar (Rp350–950 rb)" },
                { id: "custom", label: "Website Custom (Mulai Rp1,75 jt)" },
              ] as { id: PackageCategory; label: string }[]
            ).map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab.id)}
                  className={cn(
                    "relative z-10 rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors",
                    active ? "text-white" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="pricingTabPill"
                      transition={{
                        duration: MOTION_DURATION.transition,
                        ease: PREMIUM_EASE,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-navy shadow-soft"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Plain-Language Explanation */}
        <div className="mt-6 max-w-3xl mx-auto rounded-2xl bg-surface border border-line-light px-4 py-3 text-xs sm:text-sm text-ink-body flex items-start gap-2.5">
          <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
          <p>
            {activeCategory === "standar" ? (
              <>
                <strong className="text-ink">Website Standar:</strong> Pilihan praktis dan
                terjangkau untuk mulai hadir online. Jika ada perubahan harga atau foto di
                kemudian hari, Anda cukup menghubungi tim kami untuk dibantu perbarui.
              </>
            ) : (
              <>
                <strong className="text-ink">Website Custom (Tarif Usulan):</strong> Untuk
                bisnis yang ingin desain khusus, halaman pengelola mandiri tanpa coding,
                atau sistem reservasi. Harga bersifat <em>indikatif/usulan</em> dan
                dikonfirmasi tertulis sebelum pengerjaan.
              </>
            )}
          </p>
        </div>

        {/* Pricing Cards Grid — Structured around the 5 Customer Questions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{
              duration: MOTION_DURATION.transition,
              ease: PREMIUM_EASE,
            }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
          >
            {visiblePackages.map((pkg) => {
              const isExpanded = Boolean(expandedCards[pkg.id]);
              const visibleFeatures = isExpanded
                ? pkg.features
                : pkg.features.slice(0, 5);
              const hiddenCount = pkg.features.length - 5;

              return (
                <article
                  key={pkg.id}
                  className={cn(
                    "relative flex flex-col rounded-[1.75rem] border p-6 sm:p-7 transition-all duration-300",
                    pkg.isRecommended
                      ? "bg-[#f0f8f5] border-teal/60 shadow-card ring-1 ring-teal/15 lg:-translate-y-2"
                      : "bg-[#fffefa] border-line-light shadow-soft hover:-translate-y-1 hover:shadow-card hover:border-teal/40"
                  )}
                >
                  {pkg.isRecommended && (
                    <div className="mb-3 inline-flex self-start items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-[11px] font-semibold text-white">
                      <Sparkles className="w-3.5 h-3.5" />
                      {pkg.recommendedLabel ?? "Rekomendasi"}
                    </div>
                  )}

                  {/* 1. Nama Paket */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-muted bg-surface border border-line-light px-2.5 py-1 rounded-lg">
                      {pkg.code} • {pkg.shortLabel}
                    </span>
                    {pkg.isProposed && (
                      <span className="rounded-full bg-coral-soft border border-coral/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-coral-dark">
                        Tarif Usulan
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-ink">{pkg.name}</h3>

                  {/* 2. Deskripsi Manfaat */}
                  <p className="mt-1.5 text-sm font-semibold text-teal-700 leading-relaxed">
                    “{pkg.benefitHeadline}”
                  </p>

                  {/* 3. Harga */}
                  <div className="mt-4 pb-5 border-b border-line-light">
                    <p className="text-xs font-medium text-ink-muted">
                      {pkg.pricePrefix}
                    </p>
                    <p className="font-mono text-3xl sm:text-[34px] font-bold text-ink tracking-tight mt-0.5">
                      {formatIDR(pkg.price)}
                    </p>

                    {/* 4. Cocok Untuk */}
                    <p className="mt-2.5 text-xs text-ink-body leading-relaxed">
                      <strong className="text-ink">Cocok untuk:</strong>{" "}
                      {pkg.targetAudience}
                    </p>
                  </div>

                  {/* 5. Fitur Utama (Apa yang didapat) */}
                  <div className="mt-5 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3">
                      Yang Anda Dapatkan:
                    </p>
                    <ul className="space-y-2.5 text-sm text-ink-body">
                      {visibleFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(pkg.id)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal hover:text-teal-700"
                      >
                        <span>
                          {isExpanded
                            ? "Ringkas fitur"
                            : `Lihat +${hiddenCount} fitur lainnya`}
                        </span>
                        <ChevronDown
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-200",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    )}
                  </div>

                  {/* 6. Informasi Penting (Apa yang belum termasuk) */}
                  <div className="mt-5 rounded-2xl bg-[#f6f5f0] border border-line-light p-4 text-xs text-ink-muted leading-relaxed">
                    <p className="font-bold text-ink mb-1 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      Perlu Diketahui (Belum Termasuk)
                    </p>
                    <p>{pkg.importantNotice}</p>
                  </div>

                  {/* 7 & 8. Estimasi Pengerjaan & Garansi */}
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-line-light px-2.5 py-1 text-ink">
                      <Clock className="w-3.5 h-3.5 text-teal" />
                      {pkg.estimationDays}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-line-light px-2.5 py-1 text-ink">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal" />
                      Garansi {pkg.warrantyDays} hari
                    </span>
                  </div>

                  {/* 9 & 10. Tombol Pilih Paket & Lihat Detail Lengkap */}
                  <div className="mt-6 space-y-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => onSelectForCalculator(pkg.id)}
                      className={cn(
                        "w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                        pkg.isRecommended
                          ? "bg-teal text-white hover:bg-teal-700 shadow-glow"
                          : "bg-navy text-white hover:bg-teal"
                      )}
                    >
                      <Calculator className="w-4 h-4" />
                      Pilih Paket
                    </motion.button>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setDetailPkg(pkg)}
                        className="rounded-xl border border-line-light bg-white px-2 py-2.5 text-xs font-semibold text-ink hover:bg-surface transition-colors"
                      >
                        Detail Lengkap
                      </button>
                      <button
                        type="button"
                        onClick={() => onComparePackage(pkg.id)}
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-line-light bg-white px-2 py-2.5 text-xs font-semibold text-ink hover:bg-surface transition-colors"
                      >
                        <GitCompareArrows className="w-3.5 h-3.5 text-teal" />
                        Bandingkan
                      </button>
                      <button
                        type="button"
                        onClick={() => onConsultPackage(`${pkg.code} — ${pkg.name}`)}
                        className="inline-flex items-center justify-center rounded-xl border border-teal/40 bg-white px-2 py-2.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 transition-colors"
                      >
                        Konsultasi
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Package Detail Modal */}
      <AnimatePresence>
        {detailPkg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pkg-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/65 backdrop-blur-sm p-4"
            onClick={() => setDetailPkg(null)}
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
                  <span className="inline-block rounded-lg bg-teal-50 px-2.5 py-1 font-mono text-xs font-semibold text-teal-700">
                    {detailPkg.code} •{" "}
                    {detailPkg.category === "standar"
                      ? "Website Standar"
                      : "Website Custom"}
                  </span>
                  <h3
                    id="pkg-modal-title"
                    className="mt-2 text-2xl font-bold text-ink"
                  >
                    {detailPkg.name}
                  </h3>
                  <p className="text-sm font-semibold text-teal-700 mt-1">
                    “{detailPkg.benefitHeadline}”
                  </p>
                  <p className="font-mono text-xl font-bold text-ink mt-1.5">
                    {detailPkg.pricePrefix} {formatIDR(detailPkg.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailPkg(null)}
                  aria-label="Tutup detail paket"
                  className="rounded-xl p-2 text-ink-muted hover:bg-surface hover:text-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-surface border border-line-light p-3">
                  <p className="text-[11px] text-ink-muted">Estimasi Selesai</p>
                  <p className="font-mono text-xs font-bold text-ink mt-0.5">
                    {detailPkg.estimationDays}
                  </p>
                </div>
                <div className="rounded-xl bg-surface border border-line-light p-3">
                  <p className="text-[11px] text-ink-muted">Garansi Perbaikan</p>
                  <p className="font-mono text-xs font-bold text-ink mt-0.5">
                    {detailPkg.warrantyDays} hari
                  </p>
                </div>
                <div className="rounded-xl bg-surface border border-line-light p-3">
                  <p className="text-[11px] text-ink-muted">Revisi Ringan</p>
                  <p className="font-mono text-xs font-bold text-ink mt-0.5">
                    {detailPkg.revisionRounds} putaran
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-ink mb-2.5">
                  Yang Anda Dapatkan
                </h4>
                <ul className="space-y-2 text-sm text-ink-body">
                  {detailPkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl bg-surface border border-line-light p-4">
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink mb-2">
                  Yang Belum Termasuk & Catatan Penting
                </h4>
                <ul className="space-y-1.5 text-xs text-ink-muted list-disc pl-4">
                  {detailPkg.limitations.map((lim) => (
                    <li key={lim}>{lim}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = detailPkg.id;
                    setDetailPkg(null);
                    onSelectForCalculator(id);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-teal transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  Hitung Estimasi Biaya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const label = `${detailPkg.code} — ${detailPkg.name}`;
                    setDetailPkg(null);
                    onConsultPackage(label);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-teal text-teal-700 px-4 py-3 text-sm font-semibold hover:bg-teal-50 transition-colors"
                >
                  Konsultasikan Paket Ini
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
