"use client";

import { useState } from "react";
import type { PackageCategory } from "@/data/packages";
import { X } from "lucide-react";
import { siteConfig } from "@/data/site-config";

type LegalModalType = "privacy" | "terms" | null;

export function Footer({ onSelectCategory }: { onSelectCategory: (category: PackageCategory) => void }) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#beranda" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-white font-heading font-extrabold text-sm">
                AS
              </span>
              <span className="font-heading font-bold text-lg text-white tracking-tight">
                ARDHI <span className="text-teal">/</span> STUDIO
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {siteConfig.tagline} Penyedia layanan pengembangan website profesional dan
              solusi digital untuk UMKM, F&B, retail, hospitality, event space, jasa
              profesional, dan perusahaan.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Seluruh tarif bersifat indikatif. Penawaran final dikonfirmasi secara tertulis
              setelah konsultasi kebutuhan.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-4">
              Layanan Utama
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#paket" onClick={() => onSelectCategory("standar")} className="hover:text-white transition-colors">
                  Website Standar (P01 – P03)
                </a>
              </li>
              <li>
                <a href="#paket" onClick={() => onSelectCategory("custom")} className="hover:text-white transition-colors">
                  Website Custom & CMS (P04 – P06)
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-white transition-colors">
                  Kalkulator Estimasi Biaya
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-white transition-colors">
                  Demo & Konsep Website
                </a>
              </li>
              <li>
                <a href="#maintenance" className="hover:text-white transition-colors">
                  Maintenance & Dukungan Rutin
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-4">
              Informasi Kontak
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-slate-400 block text-xs">WhatsApp</span>
                {siteConfig.contact.whatsappHref ? (
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-teal-mint hover:underline transition-colors"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                ) : (
                  <span className="text-white">{siteConfig.contact.whatsappDisplay}</span>
                )}
              </li>
              <li>
                <span className="text-slate-400 block text-xs">Email</span>
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-white hover:text-teal-mint hover:underline transition-colors break-all"
                >
                  {siteConfig.contact.emailDisplay}
                </a>
              </li>
              <li>
                <span className="text-slate-400 block text-xs">Instagram</span>
                {siteConfig.contact.instagramHref ? (
                  <a
                    href={siteConfig.contact.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-teal-mint hover:underline transition-colors"
                  >
                    {siteConfig.contact.instagramDisplay}
                  </a>
                ) : (
                  <span className="text-white">{siteConfig.contact.instagramDisplay}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} {siteConfig.brandName}. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="hover:text-white transition-colors"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="hover:text-white transition-colors"
            >
              Ketentuan Layanan
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-white text-ink p-6 sm:p-8 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 id="legal-modal-title" className="text-xl font-bold text-navy">
                {legalModal === "privacy"
                  ? "Kebijakan Privasi"
                  : "Ketentuan Layanan"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Tutup dialog"
                className="rounded-xl p-2 text-ink-muted hover:bg-slate-100 hover:text-navy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === "privacy" ? (
              <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
                <p>
                  Ardhi Studio menghormati privasi calon pelanggan. Katalog website ini
                  menggunakan arsitektur static-first dan tidak menyimpan data formulir
                  konsultasi Anda ke server tanpa persetujuan serta integrasi backend resmi.
                </p>
                <p>
                  Informasi yang Anda masukkan pada Kalkulator Biaya dan Formulir Konsultasi
                  diproses secara lokal di browser untuk membantu menyusun ringkasan estimasi
                  PDF atau draf pesan konsultasi WhatsApp.
                </p>
                <p>
                  Kami tidak menjual, menyewakan, atau membagikan data bisnis maupun kontak
                  Anda kepada pihak ketiga di luar kebutuhan penyusunan penawaran proyek.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
                <p>
                  Seluruh harga paket, layanan tambahan, dan hasil Kalkulator Biaya pada
                  website ini bersifat indikatif. Tarif paket custom dan add-on baru
                  merupakan usulan tarif yang perlu dikonfirmasi dalam quotation tertulis.
                </p>
                <p>
                  Pengerjaan proyek dimulai setelah kesepakatan ruang lingkup (scope),
                  pembayaran DP, dan kelengkapan materi dari klien. Kepemilikan domain,
                  hosting, serta penyerahan source code mengikuti ketentuan pada quotation.
                </p>
                <p>
                  Contoh desain dan demo interaktif ditampilkan sebagai ilustrasi
                  kemampuan teknis dan gambaran paket, bukan klaim proyek klien resmi,
                  jaminan hasil penjualan, uptime 100%, maupun peringkat mesin pencari.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full rounded-xl bg-navy py-2.5 text-sm font-semibold text-white hover:bg-teal transition-colors"
            >
              Saya Mengerti
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
