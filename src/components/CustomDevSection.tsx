"use client";

import {
  ArrowRight,
  BarChart3,
  Blocks,
  Building,
  CalendarCheck,
  CreditCard,
  DatabaseBackup,
  Languages,
  MonitorSmartphone,
  Plug,
  ShoppingCart,
  Users,
} from "lucide-react";
import {
  customDevServices,
  customPricingStages,
  type CustomDevService,
} from "@/data/process-and-terms";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const iconMap: Record<CustomDevService["iconName"], typeof ShoppingCart> = {
  ShoppingCart,
  CreditCard,
  MonitorSmartphone,
  Users,
  CalendarCheck,
  BarChart3,
  Building,
  Plug,
  DatabaseBackup,
  Languages,
  Blocks,
};

interface CustomDevSectionProps {
  onRequestQuotation: () => void;
}

export function CustomDevSection({ onRequestQuotation }: CustomDevSectionProps) {
  return (
    <section
      id="custom-dev"
      className="py-20 sm:py-28 lg:py-32 bg-cinematic-grid text-white relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        <MotionFade>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Custom Development"
              title="Pengembangan Sistem & Integrasi Khusus"
              description="Untuk kebutuhan di luar paket standar, kami merancang modul custom berdasarkan analisis alur bisnis, kompleksitas teknis, estimasi jam kerja, dan biaya pihak ketiga."
              dark
            />
            <button
              type="button"
              onClick={onRequestQuotation}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:bg-teal-500 transition-colors"
            >
              Request Custom Quotation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </MotionFade>

        {/* 11 Custom Services Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {customDevServices.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div
                key={service.title}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 hover:bg-white/[0.08] hover:border-teal/50 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-teal/20 text-teal-100 flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{service.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* How Custom Pricing Works */}
        <div className="mt-12 rounded-3xl bg-white/[0.06] border border-white/10 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Cara Penentuan Harga Custom Development
            </h3>
            <p className="text-xs text-teal-100">
              Transparan berdasarkan kebutuhan, kompleksitas, estimasi jam kerja, & biaya vendor.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {customPricingStages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl bg-navy/60 border border-white/10 p-4"
              >
                <span className="text-xs font-extrabold text-teal-200">
                  TAHAP {stage.step}
                </span>
                <h4 className="mt-1 text-sm font-bold text-white">{stage.title}</h4>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {stage.output}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Catatan: Integrasi pihak ketiga bergantung pada izin API, ketersediaan dokumentasi,
            akun vendor milik klien, dan biaya aktual vendor. Tidak ada akses pihak ketiga yang
            dijamin sebelum validasi teknis.
          </p>
        </div>
      </div>
    </section>
  );
}
