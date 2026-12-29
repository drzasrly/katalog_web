"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Info,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { ServicePackage } from "@/data/packages";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import {
  evaluateWizard,
  type WizardAnswers,
  type WizardBooking,
  type WizardBudget,
  type WizardGoal,
  type WizardProductCount,
  type WizardSelfEdit,
} from "@/lib/wizard";
import { cn, formatIDR } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

interface RecommendationWizardProps {
  onViewPackageDetail: (pkg: ServicePackage) => void;
  onApplyToCalculator: (
    packageId: ServicePackage["id"],
    productCount: number
  ) => void;
  onConsultRecommendation: (packageLabel: string, summaryNote: string) => void;
}

const emptyAnswers: WizardAnswers = {
  goal: null,
  selfEdit: null,
  productCount: null,
  booking: null,
  budget: null,
};

const stepsMeta = [
  {
    key: "goal" as const,
    question: "Apa tujuan utama Anda membuat website?",
    helper: "Pilih yang paling menggambarkan kebutuhan bisnis Anda saat ini.",
    options: [
      { value: "introduce" as WizardGoal, label: "Memperkenalkan usaha saya" },
      { value: "showcase_products" as WizardGoal, label: "Menampilkan produk atau menu" },
      { value: "professional_brand" as WizardGoal, label: "Membuat bisnis terlihat lebih profesional" },
      { value: "self_manage" as WizardGoal, label: "Mengubah informasi website sendiri" },
      { value: "booking_reservation" as WizardGoal, label: "Menerima pemesanan atau reservasi" },
      { value: "custom_system" as WizardGoal, label: "Membuat sistem khusus untuk bisnis saya" },
      { value: "unsure" as WizardGoal, label: "Saya belum tahu dan membutuhkan bantuan" },
    ],
  },
  {
    key: "selfEdit" as const,
    question: "Apakah Anda ingin mengubah harga, foto, produk, atau informasi website sendiri?",
    helper: "Jika jarang berubah, Anda bisa menyerahkannya ke developer dengan biaya lebih hemat.",
    options: [
      {
        value: "developer" as WizardSelfEdit,
        label: "Tidak perlu, saya bisa meminta bantuan developer",
      },
      {
        value: "self" as WizardSelfEdit,
        label: "Ya, saya ingin mengelolanya sendiri kapan saja",
      },
      { value: "unsure" as WizardSelfEdit, label: "Saya belum yakin" },
    ],
  },
  {
    key: "productCount" as const,
    question: "Berapa banyak produk, menu, atau layanan yang ingin ditampilkan?",
    helper: "Perkiraan saja sudah cukup—jumlah produk tetap bisa ditambah nanti.",
    options: [
      { value: "none" as WizardProductCount, label: "Tidak ada (hanya profil usaha)" },
      { value: "up_to_10" as WizardProductCount, label: "Maksimal 10 produk / menu" },
      { value: "11_to_20" as WizardProductCount, label: "11–20 produk / menu" },
      { value: "21_to_40" as WizardProductCount, label: "21–40 produk / menu" },
      { value: "over_40" as WizardProductCount, label: "Lebih dari 40 produk / menu" },
      { value: "unsure" as WizardProductCount, label: "Belum tahu" },
    ],
  },
  {
    key: "booking" as const,
    question: "Apakah bisnis Anda membutuhkan sistem pemesanan atau reservasi?",
    helper: "Sebagian besar UMKM cukup memulai dengan tombol pesan WhatsApp.",
    options: [
      { value: "no" as WizardBooking, label: "Tidak membutuhkan pemesanan" },
      { value: "whatsapp" as WizardBooking, label: "Cukup pemesanan melalui WhatsApp" },
      {
        value: "online_reservation" as WizardBooking,
        label: "Ya, saya membutuhkan sistem reservasi online & kalender",
      },
      { value: "unsure" as WizardBooking, label: "Saya belum yakin" },
    ],
  },
  {
    key: "budget" as const,
    question: "Berapa perkiraan anggaran yang Anda siapkan?",
    helper: "Kami akan tetap jujur jika kebutuhan Anda berbeda dengan anggaran agar tidak salah pilih.",
    options: [
      { value: "under_500k" as WizardBudget, label: "Di bawah Rp500.000" },
      { value: "500k_1m" as WizardBudget, label: "Rp500.000 – Rp1.000.000" },
      { value: "1m_2m" as WizardBudget, label: "Rp1.000.000 – Rp2.000.000" },
      { value: "2m_4m" as WizardBudget, label: "Rp2.000.000 – Rp4.000.000" },
      { value: "4m_7m" as WizardBudget, label: "Rp4.000.000 – Rp7.000.000" },
      { value: "over_7m" as WizardBudget, label: "Lebih dari Rp7.000.000" },
      { value: "unsure" as WizardBudget, label: "Saya belum menentukan anggaran" },
    ],
  },
];

export function RecommendationWizard({
  onViewPackageDetail,
  onApplyToCalculator,
  onConsultRecommendation,
}: RecommendationWizardProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>(emptyAnswers);
  const [showResult, setShowResult] = useState(false);

  const currentStep = stepsMeta[stepIndex];
  const currentValue = answers[currentStep.key];
  const progressPercent = showResult
    ? 100
    : Math.round(((stepIndex + 1) / stepsMeta.length) * 100);

  const handleSelectOption = (value: string) => {
    const nextAnswers = { ...answers, [currentStep.key]: value } as WizardAnswers;
    setAnswers(nextAnswers);

    if (stepIndex < stepsMeta.length - 1) {
      setTimeout(() => setStepIndex((prev) => prev + 1), 160);
    } else {
      setTimeout(() => setShowResult(true), 160);
    }
  };

  const handleReset = () => {
    setAnswers(emptyAnswers);
    setStepIndex(0);
    setShowResult(false);
  };

  const recommendation = showResult ? evaluateWizard(answers) : null;

  return (
    <section
      id="pilih-paket"
      className="py-20 sm:py-28 surface-editorial section-rule"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Bantu Saya Memilih Paket"
            title="Temukan Paket Website yang Paling Cocok dalam 1 Menit"
            description="Jawab 5 pertanyaan sederhana tentang bisnis Anda—tanpa istilah teknis. Kami akan merekomendasikan paket yang benar-benar sesuai kebutuhan Anda."
            align="center"
          />
        </MotionFade>

        <div className="mt-10 rounded-3xl bg-white border border-line-light shadow-card overflow-hidden">
          {/* Progress Header */}
          <div className="bg-navy text-white px-6 sm:px-8 py-5">
            <div className="flex items-center justify-between gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-2 text-teal-mint">
                <Compass className="w-4 h-4" />
                {showResult
                  ? "Rekomendasi Siap"
                  : `Pertanyaan ${stepIndex + 1} dari ${stepsMeta.length}`}
              </span>
              <span className="text-slate-300">{progressPercent}%</span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-teal-mint rounded-full"
                animate={{ width: `${progressPercent}%` }}
                transition={{
                  duration: MOTION_DURATION.transition,
                  ease: PREMIUM_EASE,
                }}
              />
            </div>
          </div>

          {/* Step Body or Result */}
          <div className="p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key={currentStep.key}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
                  transition={{
                    duration: MOTION_DURATION.transition,
                    ease: PREMIUM_EASE,
                  }}
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-ink">
                    {currentStep.question}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    {currentStep.helper}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentStep.options.map((opt) => {
                      const selected = currentValue === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectOption(opt.value)}
                          className={cn(
                            "text-left rounded-2xl border p-4 text-sm font-semibold transition-all flex items-center justify-between gap-3",
                            selected
                              ? "bg-teal-50 border-teal text-ink shadow-soft ring-1 ring-teal/30"
                              : "bg-surface/60 border-line-light text-ink-body hover:bg-white hover:border-teal/60 hover:text-ink"
                          )}
                        >
                          <span>{opt.label}</span>
                          <span
                            className={cn(
                              "h-5 w-5 rounded-full border flex items-center justify-center shrink-0",
                              selected
                                ? "bg-teal border-teal text-white"
                                : "border-slate-300 bg-white"
                            )}
                          >
                            {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step Footer Controls */}
                  <div className="mt-7 pt-5 border-t border-line-light flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={stepIndex === 0}
                      onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line-light px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Sebelumnya
                    </button>

                    {currentValue && (
                      <button
                        type="button"
                        onClick={() =>
                          stepIndex < stepsMeta.length - 1
                            ? setStepIndex((p) => p + 1)
                            : setShowResult(true)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal transition-colors"
                      >
                        {stepIndex < stepsMeta.length - 1
                          ? "Lanjut"
                          : "Lihat Rekomendasi"}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                recommendation && (
                  <motion.div
                    key="wizard-result"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: MOTION_DURATION.transition,
                      ease: PREMIUM_EASE,
                    }}
                    className="space-y-6"
                  >
                    {/* Recommended Package Highlight */}
                    <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-[11px] font-semibold text-white mb-3">
                        <Sparkles className="w-3.5 h-3.5" />
                        Paket yang Paling Sesuai
                      </div>
                      <h3 className="text-2xl font-bold text-ink">
                        {recommendation.headline}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-teal-700">
                        {recommendation.recommendedPackage.benefitHeadline}
                      </p>
                      <p className="mt-3 font-mono text-lg font-bold text-ink">
                        Estimasi Harga: {recommendation.estimatedPriceLabel}
                      </p>
                    </div>

                    {/* Honest Budget Gap Notice (if budget < needs) */}
                    {recommendation.budgetGapNotice && (
                      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3 leading-relaxed">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">
                            Catatan Perbedaan Kebutuhan & Anggaran
                          </p>
                          <p className="mt-1">{recommendation.budgetGapNotice}</p>
                        </div>
                      </div>
                    )}

                    {/* Reasons & Benefits */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="rounded-2xl bg-surface border border-line-light p-5">
                        <h4 className="text-sm font-bold text-ink mb-2.5">
                          Alasan Rekomendasi
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-ink-body">
                          {recommendation.reasons.map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl bg-surface border border-line-light p-5">
                        <h4 className="text-sm font-bold text-ink mb-2.5">
                          Manfaat yang Akan Anda Peroleh
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-ink-body">
                          {recommendation.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Missing Features, Additional Costs & Alternative */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                      <div className="rounded-2xl border border-line-light p-5">
                        <h4 className="font-bold text-ink mb-2">
                          Yang Belum Tercakup dalam Paket Ini
                        </h4>
                        <ul className="space-y-1.5 text-ink-muted list-disc pl-4">
                          {recommendation.missingFeatures.map((m) => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-line-light p-5 space-y-3">
                        <div>
                          <h4 className="font-bold text-ink mb-1.5">
                            Estimasi Biaya Tambahan (Jika Diperlukan)
                          </h4>
                          <ul className="space-y-1.5 text-ink-muted list-disc pl-4">
                            {recommendation.additionalCostNotes.map((n) => (
                              <li key={n}>{n}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-2.5 border-t border-line-light">
                          <span className="font-bold text-ink">Alternatif Paket: </span>
                          <span className="text-ink-muted">
                            {recommendation.alternativePackage.code} —{" "}
                            {recommendation.alternativePackage.name} (
                            {formatIDR(recommendation.alternativePackage.price)})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 4 Action Buttons */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onApplyToCalculator(
                            recommendation.recommendedPackage.id,
                            recommendation.suggestedProductCountForCalc
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal px-4 py-3 text-xs font-semibold text-white hover:bg-teal-700 transition-colors"
                      >
                        <Calculator className="w-4 h-4" />
                        Hitung Estimasi Biaya
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onConsultRecommendation(
                            recommendation.isCustomQuotation
                              ? "Custom Development / Quotation Khusus"
                              : `${recommendation.recommendedPackage.code} — ${recommendation.recommendedPackage.name}`,
                            `Rekomendasi wizard: ${recommendation.headline} (${recommendation.estimatedPriceLabel}).`
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white hover:bg-teal transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Konsultasikan Rekomendasi
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onViewPackageDetail(recommendation.recommendedPackage)
                        }
                        className="inline-flex items-center justify-center rounded-xl border border-line-light bg-white px-4 py-3 text-xs font-semibold text-ink hover:bg-surface transition-colors"
                      >
                        Lihat Detail Paket
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-light bg-surface px-4 py-3 text-xs font-semibold text-ink-muted hover:text-ink transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Ulangi Pemilihan
                      </button>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
