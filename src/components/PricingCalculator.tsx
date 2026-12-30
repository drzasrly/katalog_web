"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calculator,
  Check,
  Copy,
  Download,
  Info,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { addonItems } from "@/data/addons";
import { maintenancePlans, type MaintenancePlanId } from "@/data/maintenance";
import { servicePackages, type ServicePackage } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site-config";
import {
  buildEstimateSummaryText,
  calculateEstimate,
  type CalculatorInput,
  type DomainOption,
} from "@/lib/calculator";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { downloadEstimatePdf } from "@/lib/pdf-export";
import { cn, formatIDR } from "@/lib/utils";
import { AnimatedNumber } from "./ui/AnimatedNumber";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

interface PricingCalculatorProps {
  input: CalculatorInput;
  onChange: (next: CalculatorInput) => void;
  onReset: () => void;
  onConsultEstimate: (packageLabel: string, summaryText: string) => void;
}

export function PricingCalculator({
  input,
  onChange,
  onReset,
  onConsultEstimate,
}: PricingCalculatorProps) {
  const [copied, setCopied] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const result = useMemo(() => calculateEstimate(input), [input]);
  const summaryText = useMemo(
    () => buildEstimateSummaryText(input, result),
    [input, result]
  );

  const selectableAddons = useMemo(
    () => addonItems.filter((a) => a.calculatorSelectable),
    []
  );

  const breakdown = useMemo(() => {
    const total = Math.max(1, result.firstYearCostMax);
    const pkgPct = (result.packageCost / total) * 100;
    const addonPct = (result.totalAddonsCost / total) * 100;
    const domainSetupPct =
      ((result.domainYear1Max + result.domainSetupCost) / total) * 100;
    const recurringPct =
      ((result.maintenanceYear1Cost + result.annualInfraCost) / total) * 100;
    return { pkgPct, addonPct, domainSetupPct, recurringPct };
  }, [result]);

  const handlePackageChange = (pkgId: ServicePackage["id"]) => {
    const pkg = servicePackages.find((p) => p.id === pkgId);
    onChange({
      ...input,
      packageId: pkgId,
      productCount: pkg ? pkg.initialItemQuota : input.productCount,
    });
  };

  const toggleAddon = (addonId: string) => {
    const exists = input.selectedAddonIds.includes(addonId);
    const nextIds = exists
      ? input.selectedAddonIds.filter((id) => id !== addonId)
      : [...input.selectedAddonIds, addonId];
    onChange({ ...input, selectedAddonIds: nextIds });
  };

  const handleSaveEstimate = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadPdf = () => {
    setDownloadingPdf(true);
    try {
      downloadEstimatePdf(input, result);
    } finally {
      setTimeout(() => setDownloadingPdf(false), 400);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Halo Ardhi Studio, saya ingin berkonsultasi mengenai estimasi website berikut:\n\n${summaryText}`
  );

  return (
    <section
      id="kalkulator"
      className="py-20 sm:py-28 lg:py-32 bg-white border-t border-line-light"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Hitung Estimasi Biaya"
            title="Perkirakan Biaya Website Anda dalam 5 Langkah Mudah"
            description="Pilih jenis website dan kebutuhan bisnis Anda. Kalkulator langsung memisahkan biaya pembuatan satu kali dan biaya rutin, tanpa menagihkan fitur yang sudah termasuk paket."
            align="center"
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Steps 1 - 4 */}
          <div className="lg:col-span-7 space-y-6">
            {/* Langkah 1 — Pilih jenis website */}
            <div className="rounded-3xl bg-surface border border-line-light p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-base font-bold text-ink">
                  <span className="font-mono text-teal mr-2">Langkah 1</span>
                  Pilih jenis website
                </h3>
                <span className="font-mono text-xs text-teal font-medium">
                  {result.selectedPackage.estimationDays}
                </span>
              </div>
              <p className="text-xs text-ink-muted mb-4">
                Pilih paket yang paling sesuai dengan tujuan usaha Anda.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {servicePackages.map((pkg) => {
                  const active = input.packageId === pkg.id;
                  return (
                    <motion.button
                      key={pkg.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handlePackageChange(pkg.id)}
                      className={cn(
                        "text-left rounded-2xl border p-4 transition-all",
                        active
                          ? "bg-navy text-white border-navy shadow-soft"
                          : "bg-white text-ink border-line-light hover:border-teal/60"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-mono text-[11px] font-semibold uppercase tracking-wider",
                            active ? "text-teal-mint" : "text-ink-muted"
                          )}
                        >
                          {pkg.code} • {pkg.shortLabel}
                        </span>
                        {active && <Check className="w-4 h-4 text-teal-mint" />}
                      </div>
                      <p
                        className={cn(
                          "mt-1 text-sm font-bold",
                          active ? "text-white" : "text-ink"
                        )}
                      >
                        {pkg.name}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 font-mono text-sm font-bold",
                          active ? "text-teal-200" : "text-teal"
                        )}
                      >
                        {formatIDR(pkg.price)}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Langkah 2 — Tambahkan kebutuhan bisnis */}
            <div className="rounded-3xl bg-surface border border-line-light p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="text-base font-bold text-ink">
                  <span className="font-mono text-teal mr-2">Langkah 2</span>
                  Tambahkan kebutuhan bisnis (Opsional)
                </h3>
                <p className="text-xs text-ink-muted mt-1">
                  Sesuaikan jumlah produk/menu, halaman ekstra, atau fitur tambahan jika
                  diperlukan.
                </p>
              </div>

              {/* Product Count */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="calc-products" className="font-semibold text-ink">
                    Jumlah produk atau menu yang ingin ditampilkan
                  </label>
                  <span className="font-mono font-bold text-teal">
                    {input.productCount} item
                  </span>
                </div>
                <input
                  id="calc-products"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={input.productCount}
                  onChange={(e) =>
                    onChange({ ...input, productCount: Number(e.target.value) })
                  }
                  className="w-full accent-teal cursor-pointer"
                />
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>
                    Sudah termasuk dalam paket:{" "}
                    <strong className="font-mono text-ink">
                      {result.includedProductQuota} item
                    </strong>
                  </span>
                  <span>
                    Tambahan di atas kuota:{" "}
                    <strong className="font-mono text-ink">
                      {result.billableExtraProducts} item (
                      {formatIDR(result.extraProductsCost)})
                    </strong>
                  </span>
                </div>
              </div>

              {/* Extra Pages */}
              <div className="pt-4 border-t border-line-light flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-ink">Halaman informasi tambahan</p>
                  <p className="text-xs text-ink-muted">
                    Mulai Rp75.000/halaman di luar cakupan paket.
                  </p>
                </div>
                <div className="inline-flex items-center gap-3 self-start sm:self-auto bg-white border border-line-light rounded-xl p-1">
                  <button
                    type="button"
                    aria-label="Kurangi halaman tambahan"
                    onClick={() =>
                      onChange({
                        ...input,
                        extraPages: Math.max(0, input.extraPages - 1),
                      })
                    }
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-ink hover:bg-surface"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-bold text-ink">
                    {input.extraPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah halaman tambahan"
                    onClick={() =>
                      onChange({
                        ...input,
                        extraPages: Math.min(20, input.extraPages + 1),
                      })
                    }
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-ink hover:bg-surface"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add-on Checkboxes */}
              <details className="pt-4 border-t border-line-light">
                <summary className="cursor-pointer text-sm font-bold text-teal-700 mb-3">
                  Fitur tambahan opsional ({input.selectedAddonIds.length} dipilih)
                </summary>
                <p className="mb-3 text-xs text-ink-muted">Fitur yang sudah termasuk paket tidak dikenakan biaya lagi.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectableAddons.map((addon) => {
                    const included = addon.includedInPackages.includes(
                      result.selectedPackage.id
                    );
                    const checked =
                      included || input.selectedAddonIds.includes(addon.id);

                    return (
                      <label
                        key={addon.id}
                        className={cn(
                          "flex items-start gap-3 rounded-xl border p-3 text-xs cursor-pointer transition-colors",
                          included
                            ? "bg-teal-50/70 border-teal-200 cursor-default"
                            : checked
                              ? "bg-white border-teal shadow-soft"
                              : "bg-white border-line-light hover:border-slate-300"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={included}
                          onChange={() => !included && toggleAddon(addon.id)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal focus:ring-teal"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="font-semibold text-ink block truncate">
                            {addon.name}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px]">
                            {included ? (
                              <span className="text-teal-700 font-semibold">
                                Sudah termasuk paket
                              </span>
                            ) : (
                              <span className="text-ink-muted">
                                {addon.unitLabel}
                              </span>
                            )}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </details>
            </div>

            {/* Langkah 3 — Pilih alamat website */}
            <div className="rounded-3xl bg-surface border border-line-light p-6 sm:p-7">
              <h3 className="text-base font-bold text-ink">
                <span className="font-mono text-teal mr-2">Langkah 3</span>
                Pilih alamat website (Domain)
              </h3>
              <p className="text-xs text-ink-muted mt-1 mb-4">
                Apakah Anda ingin memiliki alamat website sendiri, seperti{" "}
                <strong className="text-ink">namabisnis.com</strong>?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: "subdomain",
                      title: "Pakai Alamat Gratis Dulu",
                      price: "Rp0",
                      sub: "namausaha.pages.dev",
                    },
                    {
                      id: "dotcom",
                      title: "Ya, Alamat .com Sendiri",
                      price: "Rp110–210 rb",
                      sub: "Estimasi tahun pertama",
                    },
                    {
                      id: "other",
                      title: "Alamat Lain (.id / .co.id)",
                      price: "Perlu dikonfirmasi",
                      sub: "Sesuai harga registrar",
                    },
                  ] as { id: DomainOption; title: string; price: string; sub: string }[]
                ).map((opt) => {
                  const active = input.domainOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ ...input, domainOption: opt.id })}
                      className={cn(
                        "rounded-2xl border p-3.5 text-left transition-all",
                        active
                          ? "bg-navy text-white border-navy"
                          : "bg-white text-ink border-line-light hover:border-teal"
                      )}
                    >
                      <p className={cn("text-xs font-bold", active ? "text-white" : "text-ink")}>
                        {opt.title}
                      </p>
                      <p
                        className={cn(
                          "mt-1 font-mono text-xs sm:text-sm font-bold",
                          active ? "text-teal-mint" : "text-teal"
                        )}
                      >
                        {opt.price}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 text-[11px]",
                          active ? "text-slate-300" : "text-ink-muted"
                        )}
                      >
                        {opt.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
              {input.domainOption !== "subdomain" && (
                <p className="mt-2.5 text-xs text-ink-muted">
                  {result.domainSetupIncludedInPackage
                    ? `Jasa pengaturan alamat website sudah termasuk pada paket ${result.selectedPackage.code}.`
                    : "Jasa pengaturan alamat website (setup domain) Rp75.000 otomatis ditambahkan pada biaya pembuatan."}
                </p>
              )}
            </div>

            {/* Langkah 4 — Pilih bantuan perawatan */}
            <div className="rounded-3xl bg-surface border border-line-light p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="text-base font-bold text-ink">
                  <span className="font-mono text-teal mr-2">Langkah 4</span>
                  Pilih bantuan perawatan bulanan (Opsional)
                </h3>
                <p className="text-xs text-ink-muted mt-1">
                  Apakah Anda membutuhkan bantuan untuk memperbarui harga, foto, dan
                  informasi website setiap bulan?
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => onChange({ ...input, maintenancePlanId: "none" })}
                  className={cn(
                    "rounded-2xl border p-3 text-left transition-all",
                    input.maintenancePlanId === "none"
                      ? "bg-navy text-white border-navy"
                      : "bg-white border-line-light hover:border-teal"
                  )}
                >
                  <p
                    className={cn(
                      "text-xs font-bold",
                      input.maintenancePlanId === "none" ? "text-white" : "text-ink"
                    )}
                  >
                    Tidak Perlu Dulu
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-mono text-xs font-bold",
                      input.maintenancePlanId === "none" ? "text-teal-mint" : "text-teal"
                    )}
                  >
                    Rp0/bln
                  </p>
                </button>
                {maintenancePlans.map((plan) => {
                  const active = input.maintenancePlanId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...input,
                          maintenancePlanId: plan.id as MaintenancePlanId,
                        })
                      }
                      className={cn(
                        "rounded-2xl border p-3 text-left transition-all",
                        active
                          ? "bg-navy text-white border-navy"
                          : "bg-white border-line-light hover:border-teal"
                      )}
                    >
                      <p className={cn("text-xs font-bold", active ? "text-white" : "text-ink")}>
                        {plan.name}
                      </p>
                      <p
                        className={cn(
                          "mt-1 font-mono text-xs font-bold",
                          active ? "text-teal-mint" : "text-teal"
                        )}
                      >
                        {formatIDR(plan.monthlyPrice)}/bln
                      </p>
                    </button>
                  );
                })}
              </div>

              {result.maintenanceFreeMonthsApplied > 0 && (
                <p className="rounded-xl bg-teal-50 border border-teal-200 px-3 py-2 text-xs text-teal-800">
                  Paket <strong>Digital Management (P06)</strong> sudah termasuk{" "}
                  <strong>3 bulan perawatan teknis awal</strong>, sehingga tahun pertama
                  hanya menghitung 9 bulan perawatan berbayar.
                </p>
              )}

              {/* Third-party cloud infrastructure cost for dynamic sites */}
              <div className="pt-4 border-t border-line-light">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label htmlFor="calc-infra" className="text-xs sm:text-sm font-bold text-ink">
                    Perkiraan biaya layanan penyimpanan cloud pihak ketiga (Opsional)
                  </label>
                  <span className="font-mono text-xs sm:text-sm font-bold text-teal">
                    {result.selectedPackage.isDynamic && input.monthlyInfraCost === 0
                      ? "Perlu dikonfirmasi"
                      : `${formatIDR(input.monthlyInfraCost)}/bln`}
                  </span>
                </div>
                <input
                  id="calc-infra"
                  type="range"
                  min={0}
                  max={1000000}
                  step={25000}
                  value={input.monthlyInfraCost}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      monthlyInfraCost: Number(e.target.value),
                    })
                  }
                  className="w-full accent-teal cursor-pointer"
                />
                <p className="mt-1.5 text-xs text-ink-muted">
                  Website standar (P01–P04) umumnya Rp0 di Cloudflare Pages Free. Untuk
                  website dinamis (P05–P06), biaya penyimpanan data pihak ketiga bergantung
                  pada jumlah pengunjung & kapasitas—kami tidak menganggapnya selalu gratis.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Langkah 5 — Lihat Estimasi Biaya (3 Clear Categories) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-dark-card border border-white/10">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-teal/20 text-teal-mint flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-teal-mint">
                      Langkah 5 • Estimasi Biaya
                    </p>
                    <h3 className="text-base font-bold text-white">
                      {result.selectedPackage.code} — {result.selectedPackage.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ubah Pilihan
                </button>
              </div>

              {/* Visual Cost Breakdown Bar */}
              <div className="mt-5">
                <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden flex">
                  <motion.div
                    className="h-full bg-teal"
                    animate={{ width: `${breakdown.pkgPct}%` }}
                    transition={{ duration: MOTION_DURATION.transition, ease: PREMIUM_EASE }}
                  />
                  <motion.div
                    className="h-full bg-teal-mint"
                    animate={{ width: `${breakdown.addonPct}%` }}
                    transition={{ duration: MOTION_DURATION.transition, ease: PREMIUM_EASE }}
                  />
                  <motion.div
                    className="h-full bg-sky-400"
                    animate={{ width: `${breakdown.domainSetupPct}%` }}
                    transition={{ duration: MOTION_DURATION.transition, ease: PREMIUM_EASE }}
                  />
                  <motion.div
                    className="h-full bg-slate-400"
                    animate={{ width: `${breakdown.recurringPct}%` }}
                    transition={{ duration: MOTION_DURATION.transition, ease: PREMIUM_EASE }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-[10px] text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-teal" /> Pembuatan
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-teal-mint" /> Tambahan
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-sky-400" /> Alamat/Setup
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-slate-400" /> Rutin
                  </span>
                </div>
              </div>

              {/* Category 1: Biaya pembuatan website (dibayar satu kali) */}
              <div className="mt-6 rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-2 text-xs sm:text-sm">
                <p className="font-mono text-[10px] uppercase tracking-wider text-teal-mint font-semibold">
                  1. Biaya Pembuatan Website (Dibayar Satu Kali)
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>Paket {result.selectedPackage.name}</span>
                  <span className="font-mono text-white font-semibold">
                    <AnimatedNumber value={result.packageCost} formatter={formatIDR} />
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Tambahan produk / halaman / fitur</span>
                  <span className="font-mono text-white font-semibold">
                    <AnimatedNumber value={result.totalAddonsCost} formatter={formatIDR} />
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Alamat website (tahun 1) & setup</span>
                  <span className="font-mono text-white font-semibold">
                    {result.domainIsQuotation
                      ? "Perlu dikonfirmasi"
                      : result.domainYear1Min === result.domainYear1Max
                        ? formatIDR(result.domainYear1Min + result.domainSetupCost)
                        : `${formatIDR(result.domainYear1Min + result.domainSetupCost)}–${formatIDR(result.domainYear1Max + result.domainSetupCost)}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-teal-mint">
                  <span>Total Biaya Awal</span>
                  <span className="font-mono">
                    <AnimatedNumber value={result.initialCostMin} formatter={formatIDR} />
                    {result.initialCostMax !== result.initialCostMin && (
                      <>
                        –
                        <AnimatedNumber value={result.initialCostMax} formatter={formatIDR} />
                      </>
                    )}
                    {result.domainIsQuotation && " + domain"}
                  </span>
                </div>
              </div>

              {/* Category 2: Biaya rutin (bulanan / tahunan) */}
              <div className="mt-3.5 rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-2 text-xs sm:text-sm">
                <p className="font-mono text-[10px] uppercase tracking-wider text-teal-mint font-semibold">
                  2. Biaya Rutin (Bulanan atau Tahunan)
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>Perawatan & layanan bulanan</span>
                  <span className="font-mono text-white font-semibold">
                    {result.requiresInfraQuote
                      ? "Perlu dikonfirmasi"
                      : `${formatIDR(result.monthlyRecurringCost)}/bln`}
                  </span>
                </div>
                {result.requiresInfraQuote && (
                  <p className="rounded-xl border border-amber-200/20 bg-amber-100/10 px-3 py-2 text-[11px] leading-relaxed text-amber-100">
                    Total belum mencakup biaya layanan cloud. Nilainya bergantung pada pemakaian dan perlu dikonfirmasi sebelum penawaran final.
                  </p>
                )}
                <div className="flex justify-between text-slate-300">
                  <span>Perpanjangan tahun berikutnya</span>
                  <span className="font-mono text-white font-semibold">
                    {result.domainIsQuotation || result.requiresInfraQuote
                      ? "Perlu dikonfirmasi"
                      : `${formatIDR(result.nextYearRenewalCost)}/thn`}
                  </span>
                </div>
              </div>

              {/* Category 3: Total perkiraan tahun pertama */}
              <div className="mt-3.5 rounded-2xl bg-teal/20 border border-teal/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-teal-mint font-semibold">
                  3. Estimasi Biaya Tahun Pertama
                </p>
                <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-white">
                  <AnimatedNumber
                    value={result.firstYearCostMin}
                    formatter={formatIDR}
                  />
                  {result.firstYearCostMax !== result.firstYearCostMin && (
                    <>
                      –
                      <AnimatedNumber
                        value={result.firstYearCostMax}
                        formatter={formatIDR}
                      />
                    </>
                  )}
                  {result.domainIsQuotation && (
                    <span className="text-xs font-normal text-teal-100">
                      {" "}
                      (+ domain perlu dikonfirmasi)
                    </span>
                  )}
                </div>
                {result.requiresInfraQuote && (
                  <p className="mt-2 text-xs leading-relaxed text-amber-100">
                    Belum termasuk biaya penyimpanan cloud. Total akhir dikonfirmasi setelah kebutuhan dan pemakaian diperkirakan.
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSaveEstimate}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-teal-mint" />
                        Tersimpan!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Simpan Estimasi
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-navy px-3 py-2.5 text-xs font-semibold hover:bg-teal-50 transition-colors disabled:opacity-60"
                  >
                    <Download className="w-4 h-4 text-teal" />
                    {downloadingPdf ? "Menyiapkan..." : "Unduh Ringkasan PDF"}
                  </motion.button>
                </div>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-500 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Konsultasikan Estimasi via WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onConsultEstimate(
                        `${result.selectedPackage.code} — ${result.selectedPackage.name}`,
                        summaryText
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-500 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Konsultasikan Estimasi Ini
                  </button>
                )}
              </div>

              {/* Official Disclaimer */}
              <div className="mt-4 rounded-xl bg-white/[0.04] border border-white/10 p-3 text-[11px] text-slate-300 flex items-start gap-2 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <p>
                  Hasil kalkulator ini adalah <strong>estimasi awal</strong> dan{" "}
                  <strong>bukan penawaran resmi (quotation)</strong>. Penawaran final
                  dikonfirmasi tertulis setelah kami memahami detail kebutuhan bisnis Anda.
                </p>
              </div>
              {!whatsappUrl && (
                <p className="mt-2 text-[11px] text-slate-400 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 text-teal-mint shrink-0 mt-0.5" />
                  Nomor WhatsApp resmi belum dikonfigurasi; tombol di atas akan mengisi
                  formulir konsultasi di bagian bawah secara otomatis.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
