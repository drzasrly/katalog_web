import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-surface px-6 py-24">
      <div className="max-w-md w-full text-center bg-white rounded-3xl border border-slate-200 p-10 shadow-card">
        <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-teal-50 text-teal flex items-center justify-center">
          <Compass className="w-7 h-7" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-wider text-teal mb-2">
          404 • Halaman Tidak Ditemukan
        </p>
        <h1 className="text-2xl font-bold text-navy mb-3">
          Tautan yang Anda tuju tidak tersedia
        </h1>
        <p className="text-sm text-ink-muted mb-8 leading-relaxed">
          Kembali ke halaman utama Katalog Layanan Ardhi Studio untuk melihat paket website,
          kalkulator estimasi biaya, dan informasi konsultasi.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-secondary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
