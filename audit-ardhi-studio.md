# Audit Independen Website Ardhi Studio

**Tanggal pemeriksaan:** 29 Desember 2026  
**Jenis:** pemeriksaan source code, konten, dan interaksi langsung pada build lokal.  
**Batas kerja:** hanya audit dan rekomendasi. Tidak ada source code, harga, konfigurasi, atau konten situs yang diubah.

## A. Executive Summary

Ardhi Studio sudah menjelaskan layanan, harga mulai Rp350.000, target bisnis, enam paket, perbandingan, kalkulator, proses kerja, garansi, syarat kerja sama, FAQ, serta form konsultasi. Wizard lima pertanyaan diuji langsung dan berhasil merekomendasikan P02 untuk kebutuhan katalog sampai 10 item dengan pemesanan melalui WhatsApp. Demo dan mockup juga diberi label yang jujur; tidak ada testimoni palsu yang terlihat.

Dua hambatan terbesar adalah kesiapan kontak dan kepastian total biaya. Pada konfigurasi yang diperiksa, WhatsApp, email dan portfolio resmi masih berupa placeholder; tombol kirim WhatsApp nonaktif. Untuk P05, kalkulator menulis biaya rutin “Perlu dikonfirmasi” tetapi tetap memberi total awal/tahun pertama yang tidak memasukkan biaya cloud yang belum diketahui. Setelah input cloud diisi Rp100.000/bulan, total berubah. Artinya penjumlahan input berfungsi, tetapi angka awal dapat tampak terlalu pasti.

Homepage memuat sekitar 16 section utama; tinggi konten terukur sekitar 32.000 px pada viewport 759 px. Wizard, kartu paket, matriks, edukasi, segmen industri, portfolio, add-on dan FAQ berulang membahas pilihan serupa. Katalog kaya, tetapi berat untuk dipindai.

**Keputusan: Partial Redesign.** Pertahankan palet navy/teal, sistem komponen, wizard dan fitur yang membantu memilih. Tata ulang urutan informasi dan kurangi pengulangan. Tidak ada bukti yang mendukung full visual rebrand.

## B. Scope dan Limitasi

Diperiksa: halaman utama satu halaman, struktur komponen/data di src, paket dan matriks, wizard, kalkulator, portfolio, FAQ, form, metadata, sitemap, robots, motion, dan static export. Browser lokal memuat halaman. Satu viewport sekitar 759 × 620 px diuji; tidak terlihat overflow horizontal. Wizard dijalankan sampai rekomendasi P02. Kalkulator dipilih ke P05, kemudian slider infra diset ke Rp100.000/bulan dan total ikut berubah.

Belum diuji: viewport 320–1920 px, keyboard/screen reader menyeluruh, semua kombinasi kalkulator, PDF/copy clipboard, form submit valid, tautan demo eksternal, UAT pengguna nyata, Lighthouse/Core Web Vitals, trafik publik, deployment produksi, backend/database/auth, serta vulnerability scan. Form tidak dikirim ke pihak lain. Dokumen Ardhi Studio Premium Edition tidak ditemukan pada file proyek.

## C. Skor Keseluruhan

Skor adalah penilaian berdasarkan bukti yang tersedia, bukan hasil survei atau metrik lapangan. Bobot Performance dan Security & Privacy dikeluarkan karena tidak ada bukti yang cukup untuk menilainya.

| Aspek | Bobot | Skor | Dasar |
|---|---:|---:|---|
| Brand Identity | 5% | 70 | Konsisten, tetapi monogram AS, navy/teal, grid dan gaya agency cukup umum; tagline/closing CTA Inggris di situs Indonesia. |
| Visual Design | 10% | 72 | Hierarchy hero jelas; banyak card, border, label kecil dan pola visual berulang. |
| User Experience | 10% | 68 | CTA dan interaksi jelas; panjang dan banyaknya pilihan meningkatkan beban. |
| Customer-Friendly | 10% | 75 | Bahasa pemula, analogi dan limitasi paket membantu; istilah CMS, SEO, database, UAT masih tersebar. |
| Information Architecture | 5% | 68 | Satu halaman mencakup kebutuhan luas, tapi pengulangan dan urutannya kurang ringkas. |
| Content Completeness | 10% | 73 | Proses, garansi, ownership dan FAQ cukup luas; kontak dan bukti proyek aktual belum terkonfirmasi. |
| Pricing Transparency | 5% | 60 | Biaya terpisah dijelaskan; tarif P04–P06 masih usulan dan biaya infra dinamis tidak masuk total jika belum diketahui. |
| Animation Quality | 5% | 65 | Motion tokens dan reduced motion tersedia; seluruh animasi belum diuji pada semua device. |
| Responsive Design | 5% | 56 | Tidak overflow pada 759 px; breakpoint lain belum diuji. |
| Conversion Optimization | 5% | 50 | Ada CTA dan form, tapi kontak utama belum aktif dan bukti kredibilitas terbatas. |
| Functional Quality | 10% | 62 | Wizard dan kalkulator dasar berjalan; PDF, form valid dan edge cases belum diuji lengkap. |
| Performance | 5% | Not Evaluated | Tidak ada Lighthouse, Web Vitals atau network trace. |
| Accessibility | 5% | 58 | Skip link, form label dan reduced motion ada; keyboard, kontras dan screen reader belum diverifikasi penuh. |
| SEO | 3% | 70 | Metadata, sitemap, robots dan JSON-LD tersedia; hanya satu URL. |
| Security and Privacy | 3% | Not Evaluated | Pemeriksaan frontend tidak dapat membuktikan keamanan server/backend. |
| Maintainability | 4% | 75 | TypeScript dan data terpusat; satu halaman client-heavy menambah kompleksitas perubahan. |

**Skor sementara ternormalisasi: 66,8/100. Cakupan bobot aspek yang dinilai: 92%.** Angka cakupan adalah bobot aspek yang diberi skor, bukan persentase fitur yang telah diuji.

## D. Kekuatan yang Layak Dipertahankan

- Hero menjelaskan layanan dan harga mulai dari awal.
- Wizard punya bahasa sederhana, menunjukkan rekomendasi, alasan dan limitasi. Skenario katalog 10 item + WhatsApp + budget Rp500 ribu–Rp1 juta menghasilkan P02.
- Data paket, matriks dan kalkulator punya hubungan yang cukup konsisten. Kode menghindari penagihan add-on yang sudah termasuk, menjaga kuota produk dan memberi tiga bulan maintenance awal P06.
- Revisi, garansi, pembayaran, ownership, scope creep dan biaya vendor dibahas.
- Portfolio memisahkan demo independen, design concept dan illustrative mockup.
- Skip link, validasi Zod, label form dan dukungan reduced motion ada.
- Next static export sesuai kebutuhan katalog publik. Belum ada alasan untuk migrasi framework.

## E. Temuan Prioritas

### AS-01 — Kanal konsultasi resmi belum siap (P1, High)

**Bukti:** .env.example membiarkan nomor WhatsApp, email dan portfolio kosong. Browser menampilkan placeholder “belum dikonfirmasi”; tombol Kirim WhatsApp disabled. Form pada konfigurasi ini hanya menyusun draf lokal.

**Dampak:** calon pelanggan yang ingin bertanya tidak mempunyai jalur langsung yang meyakinkan. Lead dapat hilang.

**Rekomendasi:** konfirmasi dan isi minimal satu kanal yang benar-benar dipantau; uji tautan pada build produksi dan hilangkan placeholder publik.

**Effort:** rendah, bergantung data kontak bisnis.  
**Acceptance criteria:** tidak ada placeholder; nomor/email benar dan diuji; pengguna mengerti hasil tindakan form.

### AS-02 — Total kalkulator tampak pasti saat biaya dinamis belum diketahui (P1, High)

**Bukti langsung:** P05 terpilih menghasilkan total tahun pertama Rp3.610.000–Rp3.710.000 sementara biaya rutin bertuliskan “Perlu dikonfirmasi”. Setelah infra diset Rp100.000/bulan, total berubah menjadi Rp4.810.000–Rp4.910.000. Source calculator memakai default infra Rp0 dalam penjumlahan total.

**Dampak:** pelanggan dapat mengira angka total lebih final/rendah daripada keadaan sebenarnya.

**Rekomendasi:** ketika P05/P06 belum memiliki nilai infra, nyatakan total sebagai belum lengkap/perlu quotation, atau tampilkan rentang asumsi yang bisa dijelaskan. Samakan status di UI, salin dan PDF.

**Effort:** sedang; perlu aturan estimasi bisnis.  
**Acceptance criteria:** biaya tidak diketahui tidak dihitung diam-diam sebagai Rp0; UI, salin dan PDF memberi status sama.

### AS-03 — Harga P04–P06 masih tarif usulan (P1 sebelum promosi aktif)

Data paket menandai P04–P06 sebagai usulan. Tidak tersedia dasar jam kerja, kompleksitas, vendor dan margin yang membuktikan harga minimum. Tetapkan harga jual atau rentang resmi melalui costing internal, jelaskan deliverable yang masuk harga mulai dan faktor yang mengubah quotation. Jangan mengubah harga tanpa data.

**Effort:** sedang.  
**Acceptance criteria:** pembeli memahami apakah angka harga adalah tarif resmi; quotation punya scope, biaya vendor, timeline dan perubahan pekerjaan.

### AS-04 — Katalog terlalu panjang dan berulang (P1, High)

Urutan halaman memuat wizard, value, 8 segmen, 6 paket, matriks, panduan, portfolio, kalkulator, add-on, custom development, maintenance, proses, terms, 15 FAQ dan form. Tinggi section total sekitar 32.000 px pada satu viewport yang diperiksa.

**Dampak:** informasi penting harus dipindai di antara pengulangan paket/fitur.

**Rekomendasi:** alur inti Hero → pilih kebutuhan → paket/perbandingan ringkas → estimasi → bukti → proses/FAQ → kontak. Jadikan edukasi teknis dan terms detail sebagai informasi opsional. Satukan segmen industri dengan portfolio jika tidak menambah keputusan.

**Effort:** sedang–tinggi.  
**Acceptance criteria:** tiap bagian punya tujuan unik; paket, harga, scope dan CTA mudah ditemukan di mobile.

### AS-05 — Belum ada bukti kerja klien aktual yang bisa diverifikasi (P1/P2)

Portfolio jujur menyebut demo/concept/mockup, tetapi pelanggan perusahaan belum dapat menilai proyek produksi, stabilitas, pengalaman kerja atau hasil nyata.

**Rekomendasi:** jika tersedia, tambahkan case study dengan izin dan bukti; jika belum, perjelas demo serta walkthrough fitur tanpa klaim klien.

**Effort:** sedang, bergantung aset proyek.  
**Acceptance criteria:** status setiap contoh tampak jelas dan semua klaim dapat diverifikasi.

## F. Audit Section dan Temuan Lain

| Section | Kondisi / kelebihan | Masalah dan rekomendasi | Prioritas / keputusan |
|---|---|---|---|
| Hero / brand | Headline, harga dan CTA langsung; palette konsisten. | Identitas navy/teal/grid generik; closing Inggris. Pertajam bahasa dan aset pembeda, jangan tambah dekorasi. | P2 / REFINE |
| Wizard | 5 langkah bahasa sederhana; rekomendasi P02 teruji. | Hubungkan output lebih jelas ke biaya dan CTA konsultasi setelah konfigurasi. | P1 / KEEP + REFINE |
| Value dan industri | Menjelaskan manfaat, skala dan 8 segmen. | Isi cukup panjang dan overlap dengan portfolio/paket. Gabungkan kebutuhan industri dengan contoh terkait. | P2 / MERGE |
| Paket dan comparison matrix | Harga, kuota, timeline, garansi dan beda paket tersedia. | Informasi berulang dan tabel melebar di mobile; sederhanakan default, simpan detail di disclosure. | P1 / RESTRUCTURE |
| Beginner guide | Membantu pemula memahami domain, hosting, database, maintenance. | Banyak istilah teknis setelah analogi. Jadikan opsional dekat FAQ. | P2 / REFINE |
| Portfolio | Label demo/mockup jujur; HANAKA diberi konteks. | Minim bukti produksi nyata; seluruh filter/tautan belum diuji. | P1/P2 / KEEP + ADD |
| Calculator | Memisahkan biaya awal/berulang; nilai infra berubah sesuai slider. | Total dinamis tidak lengkap saat infra tidak diketahui; PDF dan edge cases belum diuji. | P1 / REFINE |
| Add-ons/custom | Cakupan tambahan dan vendor dijelaskan. | Banyak add-on memperpanjang katalog; beberapa harga usulan. Ringkas berdasarkan tahap kebutuhan. | P2 / RESTRUCTURE |
| Maintenance | Kuota dan target respons diuraikan; garansi dibedakan. | Backup “apabila sistem mendukung”, retensi dan pemulihan belum spesifik. Definisikan tanggung jawab. | P2 / REFINE |
| Process/terms | Pembayaran, revisi, ownership, serah terima jelas. | Detail panjang sebelum/di sekitar FAQ. Jadikan summary dan detail expandable. | P2 / RESTRUCTURE |
| FAQ | Pencarian, kategori dan 15 tanya jawab. | Mengulang penjelasan section sebelumnya. Sisakan pertanyaan yang menjawab keberatan baru. | P2 / MERGE |
| Contact/footer | Ada form, consent dan validasi di source. | Kontak placeholder dan WhatsApp nonaktif di konfigurasi ini. Konfirmasi sebelum publikasi. | P1 / REFINE |
| SEO | Metadata, sitemap, robots dan structured data tersedia. | Satu URL dan siteUrl default domain pages.dev; pastikan domain produksi. | P2 / REFINE |
| Architecture | Static-first, TypeScript, data terpusat. | State utama dibungkus client component; jangan pecah/migrasi tanpa profiling. | P3 / KEEP |

**Temuan tambahan:**

- **AS-06 Brand (P2):** monogram AS, navy/teal, grid dan monospace tidak unik. Pertahankan jika sesuai tetapi gunakan copy Bahasa Indonesia dan ciri visual dari karya nyata.
- **AS-07 Comparison (P1/P2):** kartu, wizard dan matrix saling mengulang. Buat ringkasan yang membandingkan kebutuhan, kontrol konten, batas kuota, harga dan waktu.
- **AS-08 Scope (P2):** definisi “halaman/bagian”, revisi ringan, bahan klien dan kompleksitas harga mulai perlu checklist operasional di quotation.
- **AS-09 Maintenance (P2):** target respons ada, tetapi bukan waktu selesai; tulis itu konsisten. Jelaskan backup, retensi, tanggung jawab dan pemulihan.
- **AS-10 Privacy (P1/P2):** ada persetujuan penggunaan data. Pastikan kebijakan privasi menerangkan penerima, tujuan, retensi dan tindakan form sesuai keadaan sebenarnya.
- **AS-11 Responsive (P2):** tidak overflow pada 759 px; 320–1920 px serta sticky calculator, bottom nav, tabel, modal dan target sentuh belum diuji.
- **AS-12 Motion/accessibility (P2):** Framer Motion memiliki reduced-motion support; uji seluruh reveal, fokus, kontras, modal, accordion, zoom dan error announcement secara manual.
- **AS-13 SEO (P2):** sitemap hanya satu URL, sesuai single page; canonical dan OG harus memakai domain produksi. Halaman tambahan hanya bila punya konten berbeda yang substansial.
- **AS-14 Security (belum dinilai):** tidak ada backend aktif yang diperiksa. Sebelum admin diluncurkan, audit auth, authorization, RLS, secrets, backup, recovery, data retention dan spam. Jangan klaim aman hanya dari frontend.
- **AS-15 PDF (P2, belum diuji):** jsPDF ada. Uji daftar add-on panjang dan teks panjang; source yang dibaca belum menunjukkan pagination dinamis yang jelas, sehingga risiko teks terpotong perlu verifikasi.

## G. Customer Journey (simulasi, bukan riset pengguna)

| Persona | Yang membantu | Friction yang ditemukan |
|---|---|---|
| Warung, anggaran rendah, pertama kali | Harga mulai Rp350 ribu, analogi dan P01/P02. | Domain/setup adalah biaya tambahan; tidak ada kontak langsung terverifikasi. |
| Coffee shop, menu + WhatsApp | P02 menjelaskan kuota 10 item dan WA; mockup dekat kebutuhan. | Beda P02/P03 tersebar di beberapa tampilan; contoh bukan case study klien. |
| Retail yang ingin edit mandiri | P05 menyebut CMS/dashboard dan konsep visual admin. | Harga mulai dan biaya infra tidak pasti; angka kalkulator butuh label incomplete. |
| Restoran/event butuh reservasi | P06 menjelaskan kalender/status/data; custom tersedia. | P05 menandai reservasi optional; scope kapasitas, notifikasi, deposit harus diperinci. |
| Perusahaan | P04/P05, multi-page, ownership, UAT, termin. | Belum ada case study/tim/kontak perusahaan terverifikasi. |
| Belum tahu kebutuhan | Wizard menerima “belum tahu” dan budget gap. | Alternatif bertahap perlu menegaskan fitur yang diminta belum tersedia pada paket starter. |
| Membandingkan developer | Scope, garansi, DP dan ownership menjadi pembanding. | Kontak placeholder dan ketiadaan bukti kerja aktual menurunkan kepastian. |

## H. First Impression dan Design Evaluation

| Waktu | Kesan yang didapat | Yang belum jelas |
|---|---|---|
| 5 detik | Jasa website bisnis, tidak perlu paham teknologi, mulai Rp350.000. | Bukti kerja aktual dan kontak bisnis. |
| 15 detik | Profil sampai sistem mandiri; CTA pilih dan lihat harga. | Hero memuat beberapa hasil sekaligus; contoh mockup bukan bukti live klien. |
| 30 detik | Wizard menanyakan tujuan, edit mandiri dan kuota katalog. | Belum tahu jalur kontak sesudah memilih. |
| 60 detik | Paket dan limitasi mulai terlihat. | Banyak section membuat biaya dan tindakan berikutnya tersebar. |

Secara visual, situs cukup profesional untuk studio kecil, bukan proyek latihan yang belum selesai. Namun pembeda brand belum kuat dan banyak kartu/border/label menciptakan pola monoton. Pertahankan palet dan grid bila diinginkan; kurangi kepadatan, besarkan keterbacaan label kecil, dan utamakan bukti daripada dekorasi.

## I. Alternatif Arah Desain

| Arah | Kelebihan | Kekurangan/effort | Kesesuaian |
|---|---|---|---|
| Customer-Friendly Service Catalog (rekomendasi) | Memudahkan UMKM memilih lewat manfaat, ringkasan, estimasi dan CTA. | Perlu menyatukan konten, effort sedang. | Tinggi. |
| Minimal Editorial | Kredibel untuk B2B; hierarchy dan case study kuat. | Kurang cocok bila harga/paket kecil harus mendominasi; effort sedang. | Baik sebagai jalur B2B terpisah. |
| Premium Digital Agency | Bisa mengangkat nilai jika karya produksi kuat. | Bukti klien belum ada; berisiko tidak konsisten dengan layanan UMKM terjangkau; effort tinggi. | Rendah saat ini. |

## J. Recommended Design Decision

**Partial Redesign** pada arsitektur informasi dan blok konversi; bukan rebrand penuh. Tata ulang Hero, cara memilih, kartu/perbandingan, kalkulator, kredibilitas, kontak. Satukan output wizard dengan paket dan estimasi. Simpan edukasi teknis, terms lengkap dan rincian maintenance dalam detail opsional.

Manfaatnya adalah lebih cepat menemukan paket, harga dan konsultasi; juga mengurangi mismatch scope. Risiko utamanya adalah kehilangan detail jika konten dipangkas sembarang. Effort sedang–tinggi untuk penataan dan QA responsive. Jika tidak dilakukan, situs tetap kaya informasi tetapi sebagian calon pelanggan dapat lelah sebelum bertindak.

## K. Content Improvement Plan

1. Konfirmasi kanal kontak resmi serta jelaskan apa yang terjadi ketika form diproses.
2. Pisahkan biaya jasa, biaya awal, recurring, dan nilai yang harus dikutip; biaya tidak diketahui jangan tampak Rp0.
3. Definisikan halaman/item, revisi ringan, materi klien, kompleksitas harga mulai, target respons, backup dan batas vendor.
4. Tambahkan case study asli dengan izin; jika belum ada, gunakan walkthrough demo yang jelas.
5. Ringkas pengulangan antara wizard, package card, matrix, edukasi, industri dan FAQ.
6. Selaraskan tagline dan CTA dengan bahasa pengunjung.

## L. Functional Test Status

| Fitur | Status | Hasil |
|---|---|---|
| Home render | PASS | Katalog dan kontrol utama tampil di localhost. |
| Wizard | PASS (contoh) | Lima langkah menghasilkan P02 pada skenario katalog/WA/budget yang diuji; limitasi tampil. |
| Package category/matrix | PARTIAL | Kontrol tersedia; semua mode dan viewport belum diuji. |
| Calculator | PARTIAL | P05 dan slider Rp100 ribu mengubah total; Rp0 awal tidak dimasukkan sebagai biaya tidak diketahui. Nilai negatif/ekstrem dan semua kombinasi belum dites. |
| WhatsApp/contact | FAIL untuk konfigurasi saat ini | Nomor kosong, tombol WhatsApp disabled, form lokal hanya draf. |
| Form validation/draft | PARTIAL | Schema Zod dan consent ada di source; submit valid/copy belum diuji. |
| PDF export | NOT TESTED | Implementasi jsPDF ada, hasil file belum diperiksa. |
| Portfolio filters/demo | PARTIAL | Filter dan link ada, seluruh target belum diverifikasi. |
| Maintenance/FAQ/terms toggles | PARTIAL | Source dan kontrol tersedia, semua state belum dijalankan. |
| Admin/backend | NOT AVAILABLE | Tidak ada backend aktif yang diperiksa; Supabase merupakan rencana lanjutan. |
| SEO | PARTIAL | Source metadata/sitemap/robots tersedia; deployment/indexability publik belum diuji. |

Tidak ditemukan P0 yang terverifikasi.

## M. Technical Improvement Plan

- **Performance:** belum dinilai. Ukur production build pada mobile dan desktop dengan Lighthouse, Web Vitals lab dan network trace; cek gambar, font eksternal, Framer Motion dan initial JS. Seluruh file chunk di out berjumlah sekitar 2,0 MB di disk, bukan ukuran transfer awal atau metrik performa.
- **Accessibility:** keyboard/focus/zoom manual; kontras teal dan teks kecil; modal, matrix, accordion, form errors, menu mobile dan reduced motion.
- **SEO:** pastikan site URL, canonical, sitemap dan OG memakai domain live. Tambah halaman intent hanya jika informasi cukup dan berbeda.
- **Security/privacy:** frontend tidak membuktikan backend aman. Sebelum admin diluncurkan, periksa auth/RLS, secret, backup, retention, form abuse dan permissions.
- **Maintainability:** pertahankan static-first; satu sumber harga harus selaras di kartu, wizard, matrix, kalkulator, PDF dan copy.

## N. Impact vs Effort Roadmap

| Prioritas | Tugas | Dampak | Effort/dependensi |
|---|---|---|---|
| P0 | Tidak ada temuan terverifikasi. | — | — |
| P1 quick wins | Aktifkan kontak; ubah status total dinamis belum lengkap; finalisasi status harga usulan. | Tinggi pada kepercayaan, inquiry dan keputusan biaya. | Rendah–sedang; perlu keputusan bisnis. |
| P1 major | Susun ulang katalog; tambahkan bukti kerja asli jika ada. | Tinggi pada pemilihan paket dan kualitas lead. | Sedang–tinggi; konten dan QA. |
| P2 | Perjelas scope paket, revisi, maintenance, backup, biaya vendor. | Mengurangi salah pilih, scope creep dan risiko margin. | Sedang; keputusan operasional. |
| P2 quick wins | Konsistenkan bahasa CTA dan status demo/domain. | Memperjelas pemahaman. | Rendah. |
| P2 major | QA responsive/accessibility dan PDF seluruh kombinasi. | Mengurangi hambatan dan dokumen rusak. | Sedang; device/browser test. |
| P3 | Penyempurnaan spacing, micro-interactions dan motion. | Dampak kenyamanan kecil. | Rendah–sedang. |
| P4 reconsider | CMS/blog atau migrasi besar. | Belum ada kebutuhan terbukti. | Tinggi; tinjau setelah ada alasan bisnis. |

## O. Expected Outcomes

Perubahan diharapkan menjadikan harga lebih mudah ditafsirkan, kontak lebih meyakinkan, pelanggan lebih cepat menemukan paket, serta scope awal lebih jelas bagi kedua pihak. Tidak ada angka peningkatan conversion/traffic/performa yang dapat dijanjikan sebelum data dan eksperimen tersedia.

## P. Final Verdict

- **Profesional?** Cukup untuk katalog studio kecil; belum matang sebagai kanal penjualan sebelum kontak dan harga usulan dibereskan.
- **Mudah untuk pelanggan awam?** Section-nya ramah; keseluruhan halaman terlalu panjang untuk dipindai cepat.
- **Informasi lengkap?** Luas dan cukup transparan; bukti kerja, kontak dan sebagian batas scope kurang.
- **Harga jelas?** Paket dasar cukup mudah; P04–P06 masih usulan dan total biaya dinamis berisiko kurang lengkap.
- **Animasi elegan/fungsional?** Kodenya punya motion tokens dan reduced motion; audit visual penuh belum dilakukan. Tidak perlu menambah animasi.
- **Meyakinkan?** Sebagian, karena proses/terms jelas dan demo jujur; placeholder kontak dan minim case study menurunkan keyakinan.
- **Siap dipublikasikan?** Halaman dapat dimuat, tetapi kontak belum siap sebagai kanal penjualan. Selesaikan AS-01/02 dan finalisasi harga sebelum publikasi untuk akuisisi lead.
- **Perlu desain ulang?** Ya, partial redesign struktur dan conversion journey.
- **Lima perbaikan utama:** konfigurasi kontak; tampilkan ketidakpastian biaya dinamis; finalisasi tarif/scope P04–P06; ringkas alur katalog; tambahkan bukti kerja terverifikasi.
- **Keputusan akhir:** pertahankan katalog yang jujur dan fondasi visualnya, rapikan alur, ungkap biaya belum diketahui, lalu sepakati scope tertulis sebelum pengerjaan.

Laporan audit selesai. Tidak ada perubahan pada website. Persetujuan akan diminta sebelum rekomendasi diimplementasikan.

