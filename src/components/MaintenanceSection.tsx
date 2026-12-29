"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Check, Clock, Info } from "lucide-react";
import {
  maintenanceNotes,
  maintenancePlans,
  type MaintenancePlanId,
} from "@/data/maintenance";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { cn, formatIDR } from "@/lib/utils";
import { AnimatedNumber } from "./ui/AnimatedNumber";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

interface MaintenanceSectionProps {
  selectedPlanId: MaintenancePlanId;
  onSelectPlan: (planId: Exclude<MaintenancePlanId, "none">) => void;
}

export function MaintenanceSection({
  selectedPlanId,
  onSelectPlan,
}: MaintenanceSectionProps) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">(
    "monthly"
  );

  return (
    <section
      id="maintenance"
      className="py-20 sm:py-28 lg:py-32 surface-editorial section-rule"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Maintenance & Support"
            title="Pemeliharaan Rutin yang Fleksibel & Opsional"
            description="Jaga website tetap mutakhir tanpa perlu merekrut tim teknis internal. Garansi bug tetap berlaku sesuai paket meskipun Anda tidak berlangganan maintenance."
            align="center"
          />
        </MotionFade>

        {/* Smooth Monthly / Yearly Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="relative inline-flex items-center rounded-2xl bg-surface p-1.5 border border-line-light">
            {(
              [
                { id: "monthly", label: "Bulanan" },
                { id: "annual", label: "Tahunan (12 Bulan)" },
              ] as const
            ).map((opt) => {
              const active = billingPeriod === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBillingPeriod(opt.id)}
                  className={cn(
                    "relative z-10 rounded-xl px-5 py-2 text-xs sm:text-sm font-semibold transition-colors",
                    active ? "text-white" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="maintenanceBillingPill"
                      transition={{
                        duration: MOTION_DURATION.transition,
                        ease: PREMIUM_EASE,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-navy shadow-soft"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Clean Maintenance Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {maintenancePlans.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const displayPrice =
              billingPeriod === "monthly" ? plan.monthlyPrice : plan.annualPrice;
            const periodLabel = billingPeriod === "monthly" ? "/bulan" : "/tahun";

            return (
              <article
                key={plan.id}
                className={cn(
                  "flex flex-col rounded-3xl border p-7 sm:p-8 transition-all",
                  plan.isHighlighted
                    ? "bg-teal-50/40 border-teal shadow-card ring-1 ring-teal/20"
                    : "bg-white border-line-light shadow-soft hover:border-slate-300"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
                  {plan.isHighlighted && (
                    <span className="rounded-full bg-teal px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      Populer
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {plan.tagline}
                </p>

                <div className="mt-5 pb-5 border-b border-line-light">
                  <div className="flex items-baseline gap-1">
                    <AnimatedNumber
                      value={displayPrice}
                      formatter={formatIDR}
                      className="font-mono text-3xl font-bold text-ink"
                    />
                    <span className="text-xs font-medium text-ink-muted">
                      {periodLabel}
                    </span>
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-teal-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-teal" />
                    Target respons: {plan.responseTarget}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-ink-body flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onSelectPlan(plan.id)}
                  className={cn(
                    "mt-7 w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    isSelected
                      ? "bg-teal text-white"
                      : plan.isHighlighted
                        ? "bg-teal text-white hover:bg-teal-700"
                        : "bg-navy text-white hover:bg-teal"
                  )}
                >
                  <Calculator className="w-4 h-4" />
                  {isSelected ? "Aktif di Kalkulator" : "Simulasikan di Kalkulator"}
                </motion.button>
              </article>
            );
          })}
        </div>

        {/* Scope & Disclaimer */}
        <div className="mt-10 rounded-3xl bg-surface border border-line-light p-6 sm:p-7">
          <h4 className="text-sm font-bold text-ink flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-teal" />
            Ketentuan Cakupan Maintenance
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-ink-muted leading-relaxed list-disc pl-4">
            {maintenanceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
