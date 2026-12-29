# Ardhi Studio — Website Katalog Jasa Profesional

> **Build Your Digital Presence. Grow Your Business.**  
> Solusi website untuk setiap tahap pertumbuhan bisnis.

Website katalog jasa profesional untuk **Ardhi Studio**, dibangun dengan arsitektur **static-first** menggunakan Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Zod, dan jsPDF.

---

## Fitur Utama

1. **Identitas & Hero Modern**: Tampilan digital agency premium dengan mockup desktop & mobile interaktif, floating cards, serta indikator layanan transparan.
2. **Paket Website & Harga (P01–P06)**: Segmented tabs (*Website Standar* & *Website Custom*), modal detail fitur, batasan paket, dan penanda tarif indikatif/usulan.
3. **Matriks Perbandingan 6 Paket**: Tabel 21 baris dengan *sticky header* & kolom fitur, dilengkapi mode perbandingan 2 paket berdampingan pada layar mobile.
4. **Portofolio & Demo Interaktif**: Filter kategori (*Semua, F&B, Retail, Company Profile, Dashboard Admin, Sistem Reservasi*) dengan demo live **HANAKA Social Space** berlabel jelas *Independent Demo / Concept Project*.
5. **Custom Development & Add-On**: 11 layanan custom + 4 tahap penentuan harga serta 15 layanan tambahan terfilter.
6. **Kalkulator Estimasi Biaya Real-Time**:
   - Menghitung Biaya Awal, Bulanan, Tahun Pertama, dan Estimasi Perpanjangan Tahun Berikutnya.
   - Mencegah *double charging* (kuota produk paket, setup domain P04–P06, fitur yang sudah termasuk paket, serta potongan 3 bulan maintenance gratis pada P06 Digital Management).
   - Mendukung **Reset**, **Salin Ringkasan**, **Unduh PDF** (via `jsPDF`), dan **Kirim via WhatsApp** (aktif otomatis saat nomor dikonfigurasi).
7. **Infografis Infrastruktur, Maintenance (Bulanan/Tahunan), Teknologi & Keamanan, Proses 10 Tahap, Ketentuan Kerja Sama, dan 14 FAQ Pencarian Interaktif**.
8. **Formulir Konsultasi Tervalidasi (Zod)**: Menyusun draf pesan konsultasi terformat dan menonaktifkan tombol kirim WhatsApp langsung apabila nomor resmi belum dikonfigurasi.
9. **Arsitektur Siap Dashboard Admin (Tahap Lanjutan)**: Skema database PostgreSQL + RLS tersedia di `src/lib/supabase/schema.sql` dan tipe di `src/types/admin.ts`.

---

## Struktur Folder

```text
├── src/
│   ├── app/
│   │   ├── globals.css          # Konfigurasi Tailwind & utilitas visual
│   │   ├── layout.tsx           # Font (Plus Jakarta Sans & Inter), SEO, OG, JSON-LD
│   │   ├── not-found.tsx        # Halaman 404
│   │   ├── page.tsx             # Halaman utama katalog
│   │   ├── robots.ts            # Generator robots.txt
│   │   └── sitemap.ts           # Generator sitemap.xml
│   ├── components/              # Komponen UI modular per bagian
│   ├── data/                    # Data terpisah dari UI (mudah diperbarui)
│   │   ├── site-config.ts       # Identitas brand, navigasi, konfigurasi kontak/WA
│   │   ├── packages.ts          # Data P01–P06 & baris matriks perbandingan
│   │   ├── addons.ts            # 15 layanan tambahan & aturan anti double-charge
│   │   ├── maintenance.ts       # 3 paket maintenance & ketentuan cakupan
│   │   ├── portfolio.ts         # HANAKA demo & konsep desain ilustratif
│   │   ├── industries.ts        # 8 segmen industri
│   │   ├── process-and-terms.ts # Custom dev, keamanan, proses 10 tahap, ketentuan
│   │   └── faq.ts               # 14 pertanyaan umum
│   ├── lib/
│   │   ├── calculator.ts        # Mesin perhitungan biaya & format ringkasan
│   │   ├── pdf-export.ts        # Generator file PDF estimasi (jsPDF)
│   │   ├── utils.ts             # Helper class & format Rupiah
│   │   └── supabase/schema.sql  # Skema database & RLS untuk Admin tahap lanjutan
│   └── types/
│       └── admin.ts             # Interface TypeScript untuk Admin Dashboard
├── .env.example                 # Template konfigurasi environment
├── next.config.ts               # Konfigurasi static export
└── tailwind.config.ts           # Palet warna & tipografi Ardhi Studio
```

---

## Instalasi & Menjalankan Secara Lokal

### Prasyarat
- Node.js 20+ dan npm 10+

### Langkah Instalasi

```bash
# 1. Install dependencies
npm install

# 2. Salin template environment (opsional untuk mengisi nomor WhatsApp & kontak resmi)
cp .env.example .env.local

# 3. Jalankan server pengembangan
npm run dev
```

Buka `http://localhost:3000` di browser.

### Build Produksi (Static Export)

```bash
npm run build
```

Hasil build statis siap publikasi akan tersimpan di folder `out/`.

---

## Panduan Konfigurasi Kontak & WhatsApp

Edit file `.env.local` (atau Environment Variables di Cloudflare Pages / Vercel):

```env
NEXT_PUBLIC_SITE_URL=https://domain-anda.com
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
NEXT_PUBLIC_CONTACT_EMAIL=halo@ardhistudio.id
NEXT_PUBLIC_PORTFOLIO_URL=https://portfolio.ardhistudio.id
NEXT_PUBLIC_INSTAGRAM_HANDLE=@ardhi.pngoding
NEXT_PUBLIC_INSTAGRAM_CONFIRMED=true
```

- Jika `NEXT_PUBLIC_WHATSAPP_NUMBER` dikosongkan, seluruh tombol pengiriman langsung ke WhatsApp otomatis dinonaktifkan agar pengunjung tidak diarahkan ke nomor tidak valid.
- **Keamanan:** Jangan pernah menaruh secret key, API key privat, atau `SUPABASE_SERVICE_ROLE_KEY` pada variabel berawalan `NEXT_PUBLIC_`.

---

## Panduan Deployment (Cloudflare Pages)

1. Push repository ini ke GitHub / GitLab.
2. Masuk ke **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Gunakan pengaturan build:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Tambahkan variabel environment (`NEXT_PUBLIC_*`) pada tab **Settings → Environment variables**.
5. Klik **Save and Deploy**.

---

## Panduan Perubahan Harga & Konten

Seluruh konten bisnis dipisahkan dari komponen tampilan agar mudah diperbarui tanpa menyentuh kode layout:

| Yang ingin diubah | File tujuan |
| --- | --- |
| Harga paket P01–P06, fitur, estimasi, garansi, matriks | `src/data/packages.ts` |
| Daftar add-on, harga, & status "Harga Usulan" | `src/data/addons.ts` |
| Harga & cakupan maintenance | `src/data/maintenance.ts` |
| Portofolio, demo live, & label status | `src/data/portfolio.ts` |
| Segmen industri | `src/data/industries.ts` |
| Custom dev, keamanan, proses 10 tahap, ketentuan | `src/data/process-and-terms.ts` |
| Daftar FAQ | `src/data/faq.ts` |
| Tagline, navigasi, kontak & trust indicators | `src/data/site-config.ts` |
| Formula harga domain & kalkulator | `src/lib/calculator.ts` |

---

## Arsitektur Tahap Lanjutan: Dashboard Admin

Jika Ardhi Studio ingin mengelola paket, harga, portofolio, FAQ, dan data inquiry secara mandiri melalui Dashboard Admin:
1. Hapus `output: "export"` pada `next.config.ts` untuk beralih ke mode SSR.
2. Buat proyek Supabase lalu jalankan SQL pada `src/lib/supabase/schema.sql` (sudah dilengkapi *Row Level Security* dan pemisahan peran admin).
3. Gunakan **Supabase Auth** server-side (`@supabase/ssr`) untuk proteksi route `/admin/*`. Jangan gunakan `localStorage` untuk autentikasi maupun penyimpanan data produksi.

---

## Checklist Pengujian Sebelum Publikasi

- [ ] Seluruh menu navigasi desktop & hamburger menu mobile mengarah ke section yang tepat.
- [ ] Tampilan responsif teruji di viewport Mobile (375px), Tablet (768px), dan Desktop (1280px+).
- [ ] Tab *Website Standar* dan *Website Custom* serta modal *Lihat Detail* berfungsi.
- [ ] Matriks perbandingan dapat di-scroll horizontal dan mode *Bandingkan 2* berfungsi di mobile.
- [ ] Filter portofolio berfungsi dan tautan demo **HANAKA Social Space** (`https://ardhi-hanaka-preview.pages.dev/`) terbuka di tab baru dengan label *Independent Demo / Concept Project*.
- [ ] Kalkulator biaya menghitung dengan benar tanpa *double charging*:
  - [ ] P03 (Rp950.000) + Domain .com (Rp110–210 rb) + Setup (Rp75.000) = Biaya Awal Rp1.135.000–Rp1.235.000.
  - [ ] P05 (Rp3.500.000) + Domain .com = Setup Domain Rp0 (termasuk), Google Analytics Rp0 (termasuk).
  - [ ] P06 (Rp6.500.000) + Managed Service (Rp300.000/bln) = Maintenance Tahun 1 ditagihkan 9 bulan (Rp2.700.000).
- [ ] Tombol **Reset**, **Salin Ringkasan**, dan **Unduh PDF** pada kalkulator berfungsi.
- [ ] Validasi Zod pada Formulir Konsultasi menolak input kosong/tidak valid dan mewajibkan centang persetujuan privasi.
- [ ] Nomor WhatsApp, email, portofolio, dan Instagram resmi sudah diperbarui di environment sebelum *go-live*.
- [ ] `npm run build` selesai tanpa error TypeScript maupun ESLint.
