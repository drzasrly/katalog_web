"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, FileText } from "lucide-react";
import { cooperationTerms } from "@/data/process-and-terms";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

export function TermsSection() {
  const [openId, setOpenId] = useState<string>("standar");

  return (
    <section className="py-20 sm:py-24 bg-surface border-t border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Ketentuan Kerja Sama"
            title="Aturan Main yang Jelas Sejak Awal"
            description="Seluruh poin pembayaran, revisi, garansi, dan kepemilikan aset menjadi dasar quotation tertulis sebelum pengerjaan dimulai."
            align="center"
          />
        </MotionFade>

        <div className="mt-10 space-y-3.5">
          {cooperationTerms.map((term) => {
            const isOpen = openId === term.id;
            return (
              <div
                key={term.id}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-soft overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : term.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700">
                      {term.badge}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-navy">
                      {term.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-ink-muted shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180 text-teal"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                    <ul className="space-y-2.5 text-sm text-ink">
                      {term.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl bg-navy text-white p-5 flex items-start gap-3">
          <FileText className="w-5 h-5 text-teal-200 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            <strong className="text-white">Serah Terima Proyek:</strong> Mencakup tautan
            website aktif, file/source code, akses akun, dan dokumentasi sesuai paket. Pada
            sistem dinamis, mencakup akses database yang disepakati, panduan admin, dan
            pelatihan. Data sensitif diserahkan melalui kanal aman.
          </p>
        </div>
      </div>
    </section>
  );
}
