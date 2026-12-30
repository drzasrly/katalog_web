"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Globe,
  Info,
  Instagram,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";

const consultationSchema = z.object({
  name: z.string().trim().min(2, "Mohon isi nama Anda (minimal 2 karakter)."),
  businessName: z
    .string()
    .trim()
    .min(2, "Mohon isi nama bisnis/usaha Anda (minimal 2 karakter)."),
  whatsapp: z
    .string()
    .trim()
    .regex(
      /^[0-9+\-\s]{9,18}$/,
      "Masukkan nomor WhatsApp aktif yang valid (9–18 digit)."
    ),
  packageMode: z.enum(["known", "need_recommendation"]),
  interestedPackage: z.string().trim(),
  requirements: z
    .string()
    .trim()
    .min(10, "Ceritakan sedikit kebutuhan website Anda (minimal 10 karakter)."),
  email: z
    .string()
    .trim()
    .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Format email tidak valid.",
    }),
  budgetRange: z.string().trim(),
  targetTimeline: z.string().trim(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Centang persetujuan penggunaan data untuk melanjutkan.",
    }),
  }),
});

type ConsultationFormValues = {
  name: string;
  businessName: string;
  whatsapp: string;
  packageMode: "known" | "need_recommendation";
  interestedPackage: string;
  requirements: string;
  email: string;
  budgetRange: string;
  targetTimeline: string;
  privacyConsent: boolean;
};

interface ContactSectionProps {
  consultation: { packageLabel: string; note: string } | null;
}

const initialValues: ConsultationFormValues = {
  name: "",
  businessName: "",
  whatsapp: "",
  packageMode: "need_recommendation",
  interestedPackage: "P02 — Katalog Produk",
  requirements: "",
  email: "",
  budgetRange: "",
  targetTimeline: "",
  privacyConsent: false,
};

export function ContactSection({
  consultation,
}: ContactSectionProps) {
  const [values, setValues] = useState<ConsultationFormValues>(initialValues);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ConsultationFormValues, string>>
  >({});
  const [formattedMessage, setFormattedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Keep estimates separate from the visitor's own notes.
  const [summary, setSummary] = useState("");
  useEffect(() => {
    if (!consultation) return;
    setValues((prev) => ({
      ...prev,
      packageMode: "known",
      interestedPackage: consultation.packageLabel,
    }));
    setSummary(consultation.note);
    setFormattedMessage(null);
    setCopied(false);
    setErrors({});
  }, [consultation]);

  const handleFieldChange = <K extends keyof ConsultationFormValues>(
    field: K,
    value: ConsultationFormValues[K]
  ) => {
    if (values[field] === value) return;
    if (field === "packageMode" || field === "interestedPackage") {
      setSummary("");
    }
    setFormattedMessage(null);
    setCopied(false);
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = consultationSchema.safeParse({
      ...values,
      requirements: [summary, values.requirements.trim()].filter(Boolean).join("\n\n"),
    });

    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ConsultationFormValues, string>> =
        {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ConsultationFormValues;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setFormattedMessage(null);
      return;
    }

    const d = parsed.data;
    const pkgText =
      d.packageMode === "known"
        ? d.interestedPackage
        : "Membutuhkan rekomendasi paket dari Ardhi Studio";

    const lines = [
      "Halo Ardhi Studio, saya ingin berkonsultasi mengenai pembuatan website:",
      "",
      `• Nama: ${d.name}`,
      `• Nama Bisnis: ${d.businessName}`,
      `• Nomor WhatsApp: ${d.whatsapp}`,
      `• Pilihan Paket: ${pkgText}`,
    ];

    if (d.email) lines.push(`• Email: ${d.email}`);
    if (d.budgetRange) lines.push(`• Perkiraan Anggaran: ${d.budgetRange}`);
    if (d.targetTimeline) lines.push(`• Target Waktu: ${d.targetTimeline}`);

    lines.push("• Kebutuhan Website:", d.requirements);

    const message = lines.join("\n");
    setErrors({});
    setFormattedMessage(message);

    const waUrl = buildWhatsAppUrl(message);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = formattedMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const waConfigured = siteConfig.contact.isWhatsAppConfigured;
  const readyWaUrl = formattedMessage ? buildWhatsAppUrl(formattedMessage) : null;

  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-cinematic-grid text-white py-20 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-teal/20 blur-[140px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Closing CTA Header */}
        <MotionFade>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-mint" />
              Konsultasi Gratis
            </span>
            <h2 className="text-section-fluid font-extrabold text-white">
              Mari mulai dari kebutuhan bisnis Anda.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Belum yakin mulai dari mana? Ceritakan bisnis Anda secara singkat—kami
              bantu memilihkan solusi website yang paling sesuai dengan tujuan dan
              anggaran Anda.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: MOTION_DURATION.micro }}
                onClick={() => nameInputRef.current?.focus()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:bg-teal-500 transition-colors"
              >
                Mulai Konsultasi
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <a
                href="#kalkulator"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.06] border border-white/15 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Calculator className="w-4 h-4 text-teal-mint" />
                Hitung Estimasi Biaya
              </a>
            </div>
          </div>
        </MotionFade>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-navy-deep/90 border border-white/10 p-7 shadow-dark-card">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-mint">
                Kontak Ardhi Studio
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Siap Membantu Tanpa Bahasa yang Rumit
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Konsultasi awal gratis dan tanpa kewajiban memesan. Anda akan menerima
                penawaran tertulis yang jelas sebelum pekerjaan dimulai.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <MessageCircle className="w-5 h-5 text-teal-mint shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] text-teal-200">WhatsApp Resmi</p>
                    {siteConfig.contact.whatsappHref ? (
                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-teal-mint font-medium hover:underline mt-0.5"
                      >
                        {siteConfig.contact.whatsappDisplay}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-sm text-white font-medium mt-0.5">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <Mail className="w-5 h-5 text-teal-mint shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] text-teal-200">Email Resmi</p>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="inline-flex items-center gap-1 text-sm text-teal-mint font-medium hover:underline mt-0.5 break-all"
                    >
                      {siteConfig.contact.emailDisplay}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <Globe className="w-5 h-5 text-teal-mint shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] text-teal-200">Contoh Website & Demo Interaktif</p>
                    {siteConfig.contact.isPortfolioConfigured ? (
                      <a
                        href={siteConfig.contact.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-teal-mint font-medium hover:underline mt-0.5"
                      >
                        Buka demo website
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-sm text-white font-medium mt-0.5">
                        {siteConfig.contact.portfolioDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <Instagram className="w-5 h-5 text-teal-mint shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] text-teal-200">Instagram</p>
                    {siteConfig.contact.instagramHref ? (
                      <a
                        href={siteConfig.contact.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-teal-mint font-medium hover:underline mt-0.5"
                      >
                        {siteConfig.contact.instagramDisplay}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-sm text-white font-medium mt-0.5">
                        {siteConfig.contact.instagramDisplay}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {!waConfigured && (
              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 text-xs text-amber-100 flex items-start gap-2.5 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Mode Konfigurasi Kontak:</strong> Nomor
                  WhatsApp resmi belum dikonfigurasi. Formulir akan menyusun draf pesan
                  rapi yang dapat Anda salin tanpa mengirim data ke server.
                </p>
              </div>
            )}
          </div>

          {/* Right: Simplified 4-Field Consultation Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white text-ink border border-white/10 p-6 sm:p-8 shadow-dark-card space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold text-ink">
                  Formulir Konsultasi Singkat
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Cukup isi 4 informasi utama di bawah ini—hanya butuh kurang dari 1 menit.
                </p>
              </div>

              {/* 2-Choice Mode Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleFieldChange("packageMode", "need_recommendation")}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all",
                    values.packageMode === "need_recommendation"
                      ? "bg-teal-50 border-teal text-ink ring-1 ring-teal/30"
                      : "bg-surface border-line-light text-ink-muted hover:text-ink"
                  )}
                >
                  Saya membutuhkan rekomendasi paket
                </button>
                <button
                  type="button"
                  onClick={() => handleFieldChange("packageMode", "known")}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all",
                    values.packageMode === "known"
                      ? "bg-teal-50 border-teal text-ink ring-1 ring-teal/30"
                      : "bg-surface border-line-light text-ink-muted hover:text-ink"
                  )}
                >
                  Saya sudah tahu paket yang saya inginkan
                </button>
              </div>

              {values.packageMode === "known" && (
                <div>
                  <label
                    htmlFor="c-pkg"
                    className="block text-xs font-bold text-ink mb-1.5"
                  >
                    Pilih Paket yang Diinginkan
                  </label>
                  <select
                    id="c-pkg"
                    value={values.interestedPackage}
                    onChange={(e) =>
                      handleFieldChange("interestedPackage", e.target.value)
                    }
                    className="w-full rounded-xl border border-line-light bg-surface px-3.5 py-2.5 text-sm text-ink focus:bg-white focus:border-teal"
                  >
                    <option>P01 — Hadir Online</option>
                    <option>P02 — Katalog Produk</option>
                    <option>P03 — Usaha Lengkap</option>
                    <option>P04 — Digital Presence</option>
                    <option>P05 — Business Website</option>
                    <option>P06 — Digital Management</option>
                    <option>Custom Development / Quotation Khusus</option>
                  </select>
                </div>
              )}

              {/* Primary 4 Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-bold text-ink mb-1.5"
                  >
                    Nama Anda *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="c-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder="Contoh: Ibu Rina / Pak Budi"
                    className="w-full rounded-xl border border-line-light bg-surface px-3.5 py-2.5 text-sm text-ink transition-all focus:bg-white focus:border-teal focus:ring-2 focus:ring-teal/20"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-biz"
                    className="block text-xs font-bold text-ink mb-1.5"
                  >
                    Nama Bisnis / Usaha *
                  </label>
                  <input
                    id="c-biz"
                    type="text"
                    value={values.businessName}
                    onChange={(e) =>
                      handleFieldChange("businessName", e.target.value)
                    }
                    placeholder="Contoh: Warung Kopi Sore"
                    className="w-full rounded-xl border border-line-light bg-surface px-3.5 py-2.5 text-sm text-ink transition-all focus:bg-white focus:border-teal focus:ring-2 focus:ring-teal/20"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-wa"
                  className="block text-xs font-bold text-ink mb-1.5"
                >
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  id="c-wa"
                  type="tel"
                  value={values.whatsapp}
                  onChange={(e) => handleFieldChange("whatsapp", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full rounded-xl border border-line-light bg-surface px-3.5 py-2.5 text-sm text-ink transition-all focus:bg-white focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-xs text-rose-600">{errors.whatsapp}</p>
                )}
              </div>

              {summary && (
                <div className="rounded-xl border border-teal/30 bg-teal-50 p-4 text-sm text-ink">
                  <details>
                    <summary className="cursor-pointer font-semibold">
                      Ringkasan untuk WhatsApp · {values.interestedPackage}
                    </summary>
                    <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed">{summary}</p>
                  </details>
                  <button
                    type="button"
                    className="mt-2 text-teal-700 underline"
                    onClick={() => {
                      setSummary("");
                      setFormattedMessage(null);
                      setCopied(false);
                    }}
                  >
                    Hapus ringkasan
                  </button>
                </div>
              )}
              <div>
                <label
                  htmlFor="c-req"
                  className="block text-xs font-bold text-ink mb-1.5"
                >
                  {summary ? "Catatan tambahan (opsional)" : "Kebutuhan Website *"}
                </label>
                <textarea
                  id="c-req"
                  rows={3}
                  value={values.requirements}
                  onChange={(e) =>
                    handleFieldChange("requirements", e.target.value)
                  }
                  placeholder="Ceritakan sedikit tentang bisnis Anda dan website yang Anda inginkan."
                  className="w-full rounded-xl border border-line-light bg-surface px-3.5 py-2.5 text-sm text-ink transition-all focus:bg-white focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
                {errors.requirements && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.requirements}
                  </p>
                )}
              </div>

              {/* Optional Details Progressive Disclosure */}
              <div className="border-t border-line-light pt-3">
                <button
                  type="button"
                  onClick={() => setShowOptionalFields((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal"
                >
                  <span>
                    {showOptionalFields
                      ? "Sembunyikan info tambahan"
                      : "+ Tambahkan info opsional (anggaran, email, target waktu)"}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform",
                      showOptionalFields && "rotate-180"
                    )}
                  />
                </button>

                {showOptionalFields && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="c-email" className="block text-[11px] font-bold text-ink mb-1">
                        Email (Opsional)
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        placeholder="email@usaha.com"
                        className="w-full rounded-xl border border-line-light bg-surface px-3 py-2 text-xs text-ink"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] text-rose-600">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="c-budget" className="block text-[11px] font-bold text-ink mb-1">
                        Perkiraan Anggaran
                      </label>
                      <select
                        id="c-budget"
                        value={values.budgetRange}
                        onChange={(e) => handleFieldChange("budgetRange", e.target.value)}
                        className="w-full rounded-xl border border-line-light bg-surface px-3 py-2 text-xs text-ink"
                      >
                        <option value="">Belum ditentukan</option>
                        <option>Di bawah Rp500.000</option>
                        <option>Rp500.000 – Rp1.000.000</option>
                        <option>Rp1.000.000 – Rp2.000.000</option>
                        <option>Rp2.000.000 – Rp4.000.000</option>
                        <option>Rp4.000.000 – Rp7.000.000</option>
                        <option>Lebih dari Rp7.000.000</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-time" className="block text-[11px] font-bold text-ink mb-1">
                        Target Selesai
                      </label>
                      <select
                        id="c-time"
                        value={values.targetTimeline}
                        onChange={(e) => handleFieldChange("targetTimeline", e.target.value)}
                        className="w-full rounded-xl border border-line-light bg-surface px-3 py-2 text-xs text-ink"
                      >
                        <option value="">Fleksibel</option>
                        <option>Secepatnya (1–2 minggu)</option>
                        <option>2–4 minggu ke depan</option>
                        <option>1–2 bulan ke depan</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy Consent */}
              <div>
                <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={values.privacyConsent}
                    onChange={(e) =>
                      handleFieldChange("privacyConsent", e.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal focus:ring-teal"
                  />
                  <span>
                    Saya menyetujui penggunaan data di atas hanya untuk keperluan
                    konsultasi dan penyusunan penawaran bersama Ardhi Studio.
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.privacyConsent}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.985 }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white hover:bg-teal transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {waConfigured
                    ? "Lanjutkan ke WhatsApp"
                    : "Susun Draf Pesan Konsultasi"}
                </motion.button>

                {!waConfigured && (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-surface border border-line-light px-4 py-3.5 text-xs font-semibold text-slate-400 cursor-not-allowed"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Kirim WhatsApp (Nonaktif)
                  </button>
                )}
              </div>

              {formattedMessage && (
                <div className="mt-4 rounded-2xl bg-teal-50/80 border border-teal-200 p-4 space-y-3">
                  <div className="flex items-start gap-2 text-xs text-ink">
                    <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <p>
                      {waConfigured ? (
                        <>
                          <strong>Draf pesan siap dikirim.</strong> Klik tombol di bawah
                          jika WhatsApp belum terbuka otomatis.
                        </>
                      ) : (
                        <>
                          <strong>Formulir tervalidasi (belum terkirim otomatis).</strong>{" "}
                          Data tidak dikirim ke server karena nomor WhatsApp resmi belum
                          dikonfigurasi. Salin draf pesan di bawah untuk konsultasi Anda.
                        </>
                      )}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl bg-white border border-line-light p-3 text-xs text-ink-body font-sans leading-relaxed max-h-48 overflow-y-auto">
                    {formattedMessage}
                  </pre>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-teal transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Pesan Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Salin Pesan Konsultasi
                        </>
                      )}
                    </button>

                    {readyWaUrl && (
                      <a
                        href={readyWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Buka WhatsApp Sekarang
                      </a>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
