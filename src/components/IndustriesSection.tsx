"use client";

import {
  Briefcase,
  Building2,
  CalendarHeart,
  Check,
  Coffee,
  Cpu,
  ShoppingBag,
  Stethoscope,
  Store,
} from "lucide-react";
import { industrySegments, type IndustrySegment } from "@/data/industries";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const iconMap: Record<IndustrySegment["iconName"], typeof Store> = {
  Store,
  Coffee,
  ShoppingBag,
  Building2,
  CalendarHeart,
  Stethoscope,
  Briefcase,
  Cpu,
};

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-24 surface-editorial section-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Segmentasi Industri"
            title="Dirancang untuk Beragam Karakter Bisnis"
            description="Setiap industri memiliki alur pelanggan yang berbeda. Berikut contoh penerapan kebutuhan website pada 8 segmen bisnis yang kami layani."
            align="center"
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industrySegments.map((segment, idx) => {
            const Icon = iconMap[segment.iconName];
            return (
              <MotionFade key={segment.id} delay={idx * 0.04}>
                <article className="h-full flex flex-col rounded-2xl bg-white border border-slate-200/80 p-6 shadow-soft hover:shadow-card hover:border-teal/40 transition-all duration-300">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-teal-50 text-teal flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-navy">
                      Cocok: {segment.recommendedTier}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-navy">{segment.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {segment.summary}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-ink">
                    {segment.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-teal shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </MotionFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
