"use client";

import {
  EyeOff,
  HardDriveDownload,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { techSecurityItems, type TechSecurityItem } from "@/data/process-and-terms";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const iconMap: Record<TechSecurityItem["iconName"], typeof Smartphone> = {
  Smartphone,
  Lock,
  Image: ImageIcon,
  Search,
  KeyRound,
  ShieldCheck,
  UserCheck,
  HardDriveDownload,
  EyeOff,
  Layers,
};

export function TechSecuritySection() {
  return (
    <section className="py-20 sm:py-24 bg-surface border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Teknologi & Keamanan"
            title="Standar Teknis yang Rapi, Terukur, dan Realistis"
            description="Setiap proyek menerapkan fondasi performa, privasi, dan keamanan yang disesuaikan dengan arsitektur serta kebutuhan bisnis Anda."
            align="center"
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {techSecurityItems.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            return (
              <MotionFade key={item.title} delay={idx * 0.03}>
                <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-5 shadow-soft hover:border-teal/40 transition-colors">
                  <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </MotionFade>
            );
          })}
        </div>

        {/* Honest Baseline Notice */}
        <div className="mt-8 rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 text-xs text-ink-muted flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-navy shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-navy">Komitmen Transparansi Teknis:</strong> Implementasi
            teknologi, framework, dan database dipilih sesuai kebutuhan serta quotation proyek.
            Keamanan, kapasitas, dan uptime bergantung pada implementasi serta layanan vendor
            yang digunakan—kami tidak membuat klaim keamanan 100%, uptime 100%, maupun jaminan
            peringkat pertama di Google.
          </p>
        </div>
      </div>
    </section>
  );
}
