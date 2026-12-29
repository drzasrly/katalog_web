"use client";

import { Fragment, useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  GitCompareArrows,
  HelpCircle,
  Minus,
} from "lucide-react";
import {
  comparisonGroups,
  comparisonRows,
  servicePackages,
  type ComparisonGroupId,
  type MatrixCellValue,
  type ServicePackage,
} from "@/data/packages";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const simpleRows: {
  feature: string;
  tooltip?: string;
  values: Record<ServicePackage["id"], MatrixCellValue>;
}[] = [
  {
    feature: "Bisa menampilkan profil usaha",
    values: { P01: "yes", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Bisa menampilkan produk / menu",
    values: { P01: "no", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Bisa menerima pemesanan WhatsApp",
    values: { P01: "yes", P02: "yes", P03: "yes", P04: "yes", P05: "yes", P06: "yes" },
  },
  {
    feature: "Bisa mengubah isi website sendiri",
    tooltip: "Melalui halaman pengelola website (Dashboard Admin) tanpa perlu coding.",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "yes", P06: "yes" },
  },
  {
    feature: "Bisa menerima reservasi online",
    tooltip: "Pelanggan mengajukan jadwal reservasi beserta kalender ketersediaan.",
    values: { P01: "no", P02: "no", P03: "no", P04: "no", P05: "optional", P06: "yes" },
  },
  {
    feature: "Jumlah produk yang dapat ditampilkan",
    values: {
      P01: "Profil saja",
      P02: "Hingga 10",
      P03: "Hingga 20",
      P04: "Hingga 40",
      P05: "Hingga 40+",
      P06: "Hingga 40+",
    },
  },
  {
    feature: "Estimasi waktu pengerjaan",
    values: {
      P01: "2–4 hari",
      P02: "3–6 hari",
      P03: "5–8 hari",
      P04: "7–14 hari",
      P05: "14–25 hari",
      P06: "25–40 hari",
    },
  },
  {
    feature: "Harga (Indikatif)",
    values: {
      P01: "Rp350 rb",
      P02: "Rp650 rb",
      P03: "Rp950 rb",
      P04: "Mulai Rp1,75 jt*",
      P05: "Mulai Rp3,5 jt*",
      P06: "Mulai Rp6,5 jt*",
    },
  },
];

function renderExplicitCell(val: MatrixCellValue) {
  if (val === "yes") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 whitespace-nowrap">
        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
        Termasuk
      </span>
    );
  }
  if (val === "no") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 whitespace-nowrap">
        <Minus className="w-3.5 h-3.5" />
        Tidak termasuk
      </span>
    );
  }
  if (val === "optional") {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 whitespace-nowrap">
        Bisa ditambahkan
      </span>
    );
  }
  return (
    <span className="font-mono text-xs font-semibold text-ink whitespace-nowrap">
      {val}
    </span>
  );
}

interface ComparisonMatrixProps {
  highlightedPackageId?: ServicePackage["id"] | null;
}

export function ComparisonMatrix({ highlightedPackageId }: ComparisonMatrixProps) {
  const [viewMode, setViewMode] = useState<"simple" | "detail">("simple");
  const [compareTwoMode, setCompareTwoMode] = useState(false);
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [leftPkg, setLeftPkg] = useState<ServicePackage["id"]>("P02");
  const [rightPkg, setRightPkg] = useState<ServicePackage["id"]>("P05");
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<ComparisonGroupId, boolean>
  >({
    ringkasan: false,
    "tampilan-konten": false,
    "dinamis-admin": false,
    "reservasi-operasional": false,
    "dukungan-garansi": false,
  });

  useEffect(() => {
    if (highlightedPackageId) {
      setLeftPkg(highlightedPackageId);
      if (highlightedPackageId === rightPkg) {
        setRightPkg(highlightedPackageId === "P05" ? "P06" : "P05");
      }
    }
  }, [highlightedPackageId, rightPkg]);

  const activePackages = compareTwoMode
    ? servicePackages.filter((p) => p.id === leftPkg || p.id === rightPkg)
    : servicePackages;

  const toggleGroup = (id: ComparisonGroupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="perbandingan"
      className="py-20 sm:py-28 bg-surface border-t border-line-light"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Perbandingan Paket"
              title="Bandingkan 6 Paket dengan Cara yang Mudah Dipahami"
              description="Gunakan Mode Sederhana untuk melihat perbedaan inti secara cepat, atau pindah ke Mode Detail untuk seluruh rincian teknis katalog."
            />

            {/* Mode Switcher: Sederhana vs Detail */}
            <div className="inline-flex self-start rounded-2xl bg-white border border-line-light p-1.5 shadow-soft">
              <button
                type="button"
                onClick={() => setViewMode("simple")}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors",
                  viewMode === "simple"
                    ? "bg-navy text-white"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                Mode Sederhana
              </button>
              <button
                type="button"
                onClick={() => setViewMode("detail")}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors",
                  viewMode === "detail"
                    ? "bg-navy text-white"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                Mode Detail (Teknis)
              </button>
            </div>
          </div>
        </MotionFade>

        {/* Toolbar */}
        <div className="mt-8 rounded-2xl bg-white border border-line-light p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 cursor-pointer rounded-xl border border-line-light bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:border-teal transition-colors">
              <input
                type="checkbox"
                checked={showDifferencesOnly}
                onChange={(e) => setShowDifferencesOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal focus:ring-teal"
              />
              <span>Tampilkan perbedaan saja</span>
            </label>

            <button
              type="button"
              onClick={() => setCompareTwoMode((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                compareTwoMode
                  ? "bg-navy text-white border-navy"
                  : "bg-surface text-ink border-line-light hover:border-teal"
              )}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              {compareTwoMode ? "Mode: 2 Paket Berdampingan" : "Bandingkan 2 Paket"}
            </button>
          </div>

          <p className="text-xs text-ink-muted">
            Geser ke kanan pada layar kecil untuk melihat semua paket.
          </p>
        </div>

        {/* 2-Package Selector Bar */}
        {compareTwoMode && (
          <div className="mt-3 rounded-2xl bg-teal-50/70 border border-teal-200/80 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs font-semibold text-ink">
              Pilih Paket Pertama
              <select
                value={leftPkg}
                onChange={(e) => setLeftPkg(e.target.value as ServicePackage["id"])}
                className="rounded-xl border border-line-light bg-white px-3.5 py-2.5 text-xs font-semibold text-ink"
              >
                {servicePackages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} — {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-ink">
              Pilih Paket Kedua
              <select
                value={rightPkg}
                onChange={(e) => setRightPkg(e.target.value as ServicePackage["id"])}
                className="rounded-xl border border-line-light bg-white px-3.5 py-2.5 text-xs font-semibold text-ink"
              >
                {servicePackages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} — {p.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        {/* Comparison Table */}
        <div className="mt-6 rounded-3xl bg-white border border-line-light shadow-card overflow-hidden">
          <div className="overflow-x-auto max-h-[720px] custom-scrollbar">
            <table
              className={cn(
                "w-full text-left border-collapse",
                compareTwoMode ? "min-w-[520px]" : "min-w-[880px] lg:min-w-full"
              )}
            >
              <thead className="sticky top-0 z-20 bg-navy text-white">
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-30 bg-navy px-5 py-4 text-xs font-bold uppercase tracking-wider text-teal-mint min-w-[230px] border-r border-white/10"
                  >
                    {viewMode === "simple" ? "Kebutuhan Bisnis" : "Fitur & Cakupan"}
                  </th>
                  {activePackages.map((pkg) => (
                    <th
                      key={pkg.id}
                      scope="col"
                      className={cn(
                        "px-4 py-4 text-center align-top",
                        pkg.isRecommended && "bg-teal-700/60"
                      )}
                    >
                      <div className="font-mono text-[11px] font-semibold text-teal-mint">
                        {pkg.code}
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5 whitespace-nowrap">
                        {pkg.name}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {viewMode === "simple"
                  ? simpleRows
                      .filter((r) => {
                        if (!showDifferencesOnly) return true;
                        const vals = activePackages.map((p) => r.values[p.id]);
                        return new Set(vals).size > 1;
                      })
                      .map((row, rIdx) => (
                        <tr
                          key={row.feature}
                          className={cn(
                            "hover:bg-teal-50/40 transition-colors",
                            rIdx % 2 === 1 && "bg-surface/60"
                          )}
                        >
                          <th
                            scope="row"
                            className={cn(
                              "sticky left-0 z-10 px-5 py-4 text-xs sm:text-sm font-semibold text-ink border-r border-line-light",
                              rIdx % 2 === 1 ? "bg-surface" : "bg-white"
                            )}
                          >
                            <div className="flex items-center gap-1.5">
                              <span>{row.feature}</span>
                              {row.tooltip && (
                                <span
                                  title={row.tooltip}
                                  aria-label={row.tooltip}
                                  className="text-ink-muted hover:text-teal cursor-help shrink-0"
                                >
                                  <HelpCircle className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                          </th>
                          {activePackages.map((pkg) => (
                            <td
                              key={pkg.id}
                              className={cn(
                                "px-4 py-4 text-center",
                                pkg.isRecommended && "bg-teal-50/25"
                              )}
                            >
                              {renderExplicitCell(row.values[pkg.id])}
                            </td>
                          ))}
                        </tr>
                      ))
                  : comparisonGroups.map((group) => {
                      const groupRows = comparisonRows
                        .filter((r) => r.group === group.id)
                        .filter((r) => {
                          if (!showDifferencesOnly) return true;
                          const vals = activePackages.map((p) => r.values[p.id]);
                          return new Set(vals).size > 1;
                        });

                      if (groupRows.length === 0) return null;
                      const isCollapsed = collapsedGroups[group.id];

                      return (
                        <Fragment key={group.id}>
                          <tr className="bg-slate-100/90">
                            <td colSpan={activePackages.length + 1} className="p-0">
                              <button
                                type="button"
                                onClick={() => toggleGroup(group.id)}
                                aria-expanded={!isCollapsed}
                                className="w-full flex items-center justify-between px-5 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-slate-200/60 transition-colors"
                              >
                                <span>
                                  {group.label} ({groupRows.length})
                                </span>
                                <ChevronDown
                                  className={cn(
                                    "w-4 h-4 text-ink-muted transition-transform duration-200",
                                    !isCollapsed && "rotate-180 text-teal"
                                  )}
                                />
                              </button>
                            </td>
                          </tr>
                          {!isCollapsed &&
                            groupRows.map((row, rIdx) => (
                              <tr
                                key={row.feature}
                                className={cn(
                                  "hover:bg-teal-50/40 transition-colors",
                                  rIdx % 2 === 1 && "bg-surface/60"
                                )}
                              >
                                <th
                                  scope="row"
                                  className={cn(
                                    "sticky left-0 z-10 px-5 py-3.5 text-xs sm:text-sm font-semibold text-ink border-r border-line-light",
                                    rIdx % 2 === 1 ? "bg-surface" : "bg-white"
                                  )}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <span>{row.feature}</span>
                                    {row.tooltip && (
                                      <span
                                        title={row.tooltip}
                                        aria-label={row.tooltip}
                                        className="text-ink-muted hover:text-teal cursor-help shrink-0"
                                      >
                                        <HelpCircle className="w-3.5 h-3.5" />
                                      </span>
                                    )}
                                  </div>
                                  {row.note && (
                                    <p className="text-[11px] font-normal text-ink-muted mt-0.5">
                                      {row.note}
                                    </p>
                                  )}
                                </th>
                                {activePackages.map((pkg) => (
                                  <td
                                    key={pkg.id}
                                    className={cn(
                                      "px-4 py-3.5 text-center",
                                      pkg.isRecommended && "bg-teal-50/25"
                                    )}
                                  >
                                    {renderExplicitCell(row.values[pkg.id])}
                                  </td>
                                ))}
                              </tr>
                            ))}
                        </Fragment>
                      );
                    })}
              </tbody>
            </table>
          </div>
          <div className="bg-surface border-t border-line-light px-5 py-3 text-xs text-ink-muted">
            * Harga paket custom (P04–P06) merupakan tarif usulan indikatif. Jasa pengaturan
            alamat website (setup domain) pada P04–P06 belum termasuk biaya pembelian nama
            domain.
          </div>
        </div>
      </div>
    </section>
  );
}
