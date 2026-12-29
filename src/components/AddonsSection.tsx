"use client";

import { useState } from "react";
import { Check, Info, Plus } from "lucide-react";
import { addonItems, type AddonCategory } from "@/data/addons";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const categories: ("Semua" | AddonCategory)[] = [
  "Semua",
  "Konten & Halaman",
  "SEO & Analytics",
  "Integrasi & Teknis",
  "Desain & Pelatihan",
];

interface AddonsSectionProps {
  selectedAddonIds: string[];
  onToggleAddonInCalculator: (addonId: string) => void;
}

export function AddonsSection({
  selectedAddonIds,
  onToggleAddonInCalculator,
}: AddonsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"Semua" | AddonCategory>(
    "Semua"
  );

  const filtered =
    activeCategory === "Semua"
      ? addonItems
      : addonItems.filter((a) => a.category === activeCategory);

  return (
    <section className="py-20 sm:py-24 bg-surface border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Layanan Tambahan (Add-On)"
            title="Tambah Fitur Kapan Saja Sesuai Kebutuhan"
            description="Tidak wajib. Pilih hanya modul tambahan yang relevan. Fitur yang sudah termasuk pada paket pilihan Anda tidak akan ditagihkan ganda."
            align="center"
          />
        </MotionFade>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors",
                activeCategory === cat
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-ink-muted border-slate-200 hover:border-teal hover:text-navy"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Add-on Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((addon) => {
            const isSelected = selectedAddonIds.includes(addon.id);
            return (
              <div
                key={addon.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 p-5 shadow-soft hover:border-teal/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                      {addon.category}
                    </span>
                    {addon.isProposedPrice && (
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        Harga Usulan
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-bold text-navy">
                    {addon.name}
                  </h3>
                  <p className="mt-1 text-lg font-extrabold text-teal">
                    {addon.unitLabel}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                    {addon.description}
                  </p>

                  {addon.includedInPackages.length > 0 && (
                    <p className="mt-2.5 text-[11px] font-medium text-teal-700 bg-teal-50/80 rounded-lg px-2.5 py-1 inline-block">
                      Sudah termasuk pada: {addon.includedInPackages.join(", ")}
                    </p>
                  )}
                </div>

                {addon.calculatorSelectable ? (
                  <button
                    type="button"
                    onClick={() => onToggleAddonInCalculator(addon.id)}
                    className={cn(
                      "mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors",
                      isSelected
                        ? "bg-teal text-white border-teal"
                        : "bg-surface text-navy border-slate-200 hover:border-teal hover:text-teal"
                    )}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Dipilih di Kalkulator
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Tambah ke Kalkulator
                      </>
                    )}
                  </button>
                ) : (
                  <a
                    href="#kalkulator"
                    className="mt-4 w-full inline-flex items-center justify-center rounded-xl bg-surface border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy hover:border-teal hover:text-teal transition-colors"
                  >
                    Atur Jumlah di Kalkulator
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl bg-white border border-slate-200/80 p-4 text-xs text-ink-muted flex items-start gap-2.5">
          <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
          <p>
            Tarif yang bertanda <strong className="text-navy">Harga Usulan</strong> merupakan
            tarif tambahan baru yang perlu dikonfirmasi pada quotation tertulis. Pekerjaan
            kompleks dan biaya vendor pihak ketiga dihitung terpisah.
          </p>
        </div>
      </div>
    </section>
  );
}
