"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Code2,
  Globe,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import {
  serviceShowcaseItems,
  type ServiceShowcaseItem,
} from "@/data/services";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const iconMap: Record<ServiceShowcaseItem["iconName"], typeof Globe> = {
  Globe,
  ShoppingBag,
  Building2,
  Code2,
  LayoutDashboard,
  CalendarCheck2,
  ShieldCheck,
};

interface ServicesShowcaseProps {
  onExploreService: (item: ServiceShowcaseItem) => void;
}

export function ServicesShowcase({ onExploreService }: ServicesShowcaseProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section
      id="layanan"
      className="py-20 sm:py-28 lg:py-32 bg-surface border-t border-line-light"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Services Showcase"
            title="Layanan Digital yang Terukur untuk Setiap Kebutuhan"
            description="Tujuh kapabilitas utama Ardhi Studio—dari etalase UMKM yang cepat diluncurkan hingga sistem manajemen operasional dan dukungan pemeliharaan."
          />
        </MotionFade>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceShowcaseItems.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            const isWide = idx === serviceShowcaseItems.length - 1;

            return (
              <MotionFade
                key={service.id}
                delay={idx * 0.05}
                className={isWide ? "md:col-span-2 lg:col-span-3" : undefined}
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  transition={{
                    duration: MOTION_DURATION.hover,
                    ease: PREMIUM_EASE,
                  }}
                  className="group h-full rounded-3xl bg-white border border-line-light p-7 sm:p-8 hover:border-teal/50 hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-surface border border-line-light text-navy group-hover:bg-teal-50 group-hover:text-teal group-hover:border-teal-200 transition-colors flex items-center justify-center">
                        <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {service.description}
                    </p>
                    <p className="mt-3 text-xs text-ink-body bg-surface rounded-xl px-3.5 py-2.5 border border-line-light/80">
                      {service.usageExample}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-line-light/80">
                    <button
                      type="button"
                      onClick={() => onExploreService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-teal transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              </MotionFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
