"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  Compass,
  CreditCard,
  Eye,
  FileSignature,
  FolderOpen,
  Info,
  MessageSquare,
  Palette,
  Rocket,
} from "lucide-react";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

const simpleOrderSteps = [
  {
    number: "01",
    title: "Ceritakan kebutuhan bisnis Anda",
    description:
      "Sampaikan jenis usaha, tujuan website, dan contoh tampilan yang Anda sukai tanpa perlu bahasa teknis.",
    output: "Ringkasan kebutuhan bisnis",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Kami membantu memilih paket",
    description:
      "Kami merekomendasikan paket yang paling pas dengan kebutuhan serta anggaran Anda.",
    output: "Rekomendasi paket & estimasi",
    icon: Compass,
  },
  {
    number: "03",
    title: "Sepakati harga dan fitur",
    description:
      "Semua rincian fitur, harga, batas revisi, dan lama pengerjaan dikonfirmasi tertulis sebelum mulai.",
    output: "Penawaran tertulis (quotation) disetujui",
    icon: FileSignature,
  },
  {
    number: "04",
    title: "Kirim materi bisnis & pembayaran awal",
    description:
      "Anda mengirimkan foto, daftar harga, kontak usaha, serta pembayaran awal (DP 50%).",
    output: "Materi siap & jadwal mulai tercatat",
    icon: FolderOpen,
  },
  {
    number: "05",
    title: "Kami membuat website Anda",
    description:
      "Tim kami merancang dan membangun website yang rapi di HP maupun komputer sesuai kesepakatan.",
    output: "Versi pratinjau website",
    icon: Palette,
  },
  {
    number: "06",
    title: "Periksa hasil & ajukan revisi",
    description:
      "Anda memeriksa tampilan website (User Acceptance Test) dan mengajukan revisi ringan sesuai paket.",
    output: "Hasil website disetujui Anda",
    icon: Eye,
  },
  {
    number: "07",
    title: "Selesaikan pembayaran",
    description:
      "Pelunasan dilakukan setelah Anda merasa cocok dengan hasil pratinjau sebelum website diterbitkan.",
    output: "Konfirmasi pelunasan proyek",
    icon: CreditCard,
  },
  {
    number: "08",
    title: "Website siap digunakan",
    description:
      "Website diterbitkan online, file utama & akses diserahkan kepada Anda, lengkap dengan masa garansi.",
    output: "Website aktif + panduan + garansi",
    icon: Rocket,
  },
];

const preparationChecklist = [
  "Nama bisnis / usaha Anda",
  "Logo usaha (jika sudah tersedia)",
  "Foto produk atau suasana tempat usaha",
  "Daftar produk/menu beserta harganya",
  "Alamat lengkap & jam operasional",
  "Nomor WhatsApp & akun media sosial",
  "Informasi layanan atau cara pemesanan",
];

export function ProcessSection() {
  const prefersReducedMotion = useSafeReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="cara-pemesanan"
      className="py-12 sm:py-16 bg-white section-rule"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Cara Pemesanan"
            title="8 Langkah Sederhana dari Ide hingga Website Siap Pakai"
            description="Konsultasi gratis, persetujuan harga dan DP 50%, pembuatan, revisi, lalu pelunasan sebelum website diterbitkan."
            align="center"
          />
        </MotionFade>

        <details className="mt-6">
          <summary className="cursor-pointer text-center font-semibold text-teal-700">
            Lihat 8 tahap dan daftar materi yang perlu disiapkan
          </summary>
          <div ref={timelineRef} className="mt-14 relative">
            <div
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-2 bottom-2 w-0.5 bg-line-light -translate-x-1/2"
            />
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: lineScaleY, transformOrigin: "top" }
              }
              className="absolute left-5 md:left-1/2 top-2 bottom-2 w-0.5 bg-teal -translate-x-1/2"
            />

            <div className="space-y-6 md:space-y-8">
              {simpleOrderSteps.map((step, idx) => {
                const Icon = step.icon;
                const isLeft = idx % 2 === 0;

                return (
                  <div
                    key={step.number}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 items-center"
                  >
                    <div className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-navy text-teal-mint border-4 border-surface shadow-soft font-mono text-xs font-bold">
                      {step.number}
                    </div>

                    <div
                      className={
                        isLeft
                          ? "pl-14 md:pl-0 md:pr-8 md:text-right"
                          : "pl-14 md:pl-8 md:col-start-2"
                      }
                    >
                      <MotionFade delay={0.03}>
                        <div className="rounded-2xl bg-white border border-line-light p-6 shadow-soft hover:border-teal/40 transition-colors">
                          <div
                            className={`flex items-center gap-3 mb-2 ${
                              isLeft ? "md:flex-row-reverse" : ""
                            }`}
                          >
                            <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-ink">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm text-ink-muted leading-relaxed">
                            {step.description}
                          </p>
                          <div
                            className={`mt-3 pt-3 border-t border-line-light/80 flex items-center gap-1.5 font-mono text-[11px] text-teal-700 ${
                              isLeft ? "md:justify-end" : ""
                            }`}
                          >
                            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                            <span>Hasil tahap ini: {step.output}</span>
                          </div>
                        </div>
                      </MotionFade>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Materi yang Perlu Disiapkan Card */}
          <MotionFade delay={0.1}>
            <div className="mt-14 rounded-3xl bg-white border border-line-light p-7 sm:p-9 shadow-soft">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal font-semibold mb-2">
                    Persiapan Materi
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-ink">
                    Materi yang Perlu Disiapkan
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                    Agar pengerjaan berjalan cepat dan tepat waktu, Anda dapat menyiapkan
                    beberapa informasi dasar bisnis berikut.
                  </p>
                  <div className="mt-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 p-3.5 text-xs text-ink flex items-start gap-2 leading-relaxed">
                    <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <p>
                      <strong>Belum memiliki seluruh materi atau belum punya logo?</strong>{" "}
                      Tidak perlu khawatir—Anda tetap bisa berkonsultasi terlebih dahulu dan
                      kami bantu arahkan langkahnya.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {preparationChecklist.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-surface border border-line-light px-4 py-3 text-sm font-medium text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionFade>
        </details>
      </div>
    </section>
  );
}
