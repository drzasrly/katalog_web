export type FaqCategory =
  | "Pemula & Persiapan"
  | "Harga"
  | "Domain & Hosting"
  | "Proses Pengerjaan"
  | "Kepemilikan"
  | "Maintenance"
  | "Pengembangan Lanjutan";

export interface FaqItem {
  id: string;
  question: string;
  shortAnswer: string;
  answer: string;
  category: FaqCategory;
}

export const faqCategories: ("Semua" | FaqCategory)[] = [
  "Semua",
  "Pemula & Persiapan",
  "Harga",
  "Domain & Hosting",
  "Proses Pengerjaan",
  "Kepemilikan",
  "Maintenance",
  "Pengembangan Lanjutan",
];

export const faqItems: FaqItem[] = [
  {
    id: "tidak-paham-website",
    question: "Saya tidak paham website atau teknologi, apakah tetap bisa memesan?",
    shortAnswer: "Tentu bisa. Anda tidak perlu memahami istilah teknis atau coding sama sekali.",
    answer:
      "Cukup ceritakan jenis usaha dan tujuan Anda—tim kami akan memandu mulai dari memilih paket yang tepat, menyusun tampilan, hingga website siap dibagikan ke pelanggan.",
    category: "Pemula & Persiapan",
  },
  {
    id: "paket-cocok",
    question: "Paket mana yang cocok untuk usaha saya?",
    shortAnswer: "Tergantung tujuan usaha, jumlah produk, dan apakah Anda ingin mengubah isi website sendiri.",
    answer:
      "Gunakan fitur 'Bantu Saya Memilih Paket' di bagian atas halaman untuk mendapatkan rekomendasi instan dalam 5 pertanyaan singkat, atau konsultasikan langsung secara gratis.",
    category: "Pemula & Persiapan",
  },
  {
    id: "buka-di-hp",
    question: "Apakah website bisa dibuka dengan nyaman melalui HP?",
    shortAnswer: "Ya, seluruh paket dirancang agar tampil rapi dan mudah disentuh di layar HP.",
    answer:
      "Sebagian besar pelanggan membuka tautan dari Instagram atau WhatsApp melalui HP. Karena itu setiap website kami uji di layar ponsel, tablet, maupun komputer sebelum diterbitkan.",
    category: "Pemula & Persiapan",
  },
  {
    id: "bayar-bulanan",
    question: "Apakah saya harus membayar setiap bulan?",
    shortAnswer: "Tidak wajib. Biaya pembuatan website dibayar sesuai proyek (satu kali pengerjaan).",
    answer:
      "Pengeluaran rutin hanya berlaku jika Anda memakai alamat website sendiri (.com diperpanjang per tahun), memilih layanan perawatan (maintenance) bulanan opsional, atau memakai layanan penyimpanan data berbayar pada website dinamis berskala besar.",
    category: "Harga",
  },
  {
    id: "beli-domain",
    question: "Apakah saya harus membeli alamat website (domain) sendiri?",
    shortAnswer: "Opsional. Anda bisa memakai alamat gratis dulu atau langsung membeli domain .com atas nama bisnis Anda.",
    answer:
      "Untuk mulai hemat, website statis bisa memakai alamat gratis seperti namausaha.pages.dev (Rp0). Jika ingin tampil lebih profesional dengan namabisnis.com, estimasi biaya domain sekitar Rp110.000–Rp210.000 di tahun pertama dan sekitar Rp210.000/tahun untuk perpanjangan.",
    category: "Domain & Hosting",
  },
  {
    id: "ubah-harga-sendiri",
    question: "Apakah saya bisa mengubah harga produk atau foto sendiri?",
    shortAnswer: "Bisa pada paket Business Website (P05) dan Digital Management (P06).",
    answer:
      "Kedua paket tersebut dilengkapi halaman pengelola website (Dashboard Admin) sehingga Anda dapat menambah produk, mengubah harga, dan mengganti foto sendiri tanpa coding. Pada paket P01–P04, pembaruan isi website dibantu oleh tim developer (mulai Rp25.000/permintaan atau melalui paket perawatan).",
    category: "Pengembangan Lanjutan",
  },
  {
    id: "pelanggan-langsung-pesan",
    question: "Apakah pelanggan bisa langsung memesan dari website?",
    shortAnswer: "Bisa. Pada paket standar & katalog, pelanggan langsung memesan lewat tombol WhatsApp.",
    answer:
      "Pada paket Digital Management (P06), pelanggan juga dapat mengirim pengajuan reservasi online lengkap dengan kalender ketersediaan. Jika Anda membutuhkan pembayaran otomatis (transfer/QRIS/kartu di dalam website), fitur tersebut dapat ditambahkan melalui penawaran khusus.",
    category: "Pengembangan Lanjutan",
  },
  {
    id: "milik-sendiri",
    question: "Apakah website dan alamat domain menjadi milik saya?",
    shortAnswer: "Ya, alamat website, tempat penyimpanan (hosting), dan file utama diserahkan kepada Anda.",
    answer:
      "Akun domain dan hosting didaftarkan atas nama klien. Setelah pelunasan selesai, file utama pembentuk website (source code), akses akun, dan panduan diserahkan penuh sesuai kesepakatan.",
    category: "Kepemilikan",
  },
  {
    id: "lama-selesai",
    question: "Berapa lama website selesai dibuat?",
    shortAnswer: "Mulai dari 2–4 hari kerja untuk paket Hadir Online, hingga 25–40 hari kerja untuk sistem reservasi.",
    answer:
      "Rincian estimasi setelah materi lengkap dan pembayaran awal (DP): Hadir Online (2–4 hari), Katalog Produk (3–6 hari), Usaha Lengkap (5–8 hari), Digital Presence (7–14 hari), Business Website (14–25 hari), dan Digital Management (25–40 hari kerja).",
    category: "Proses Pengerjaan",
  },
  {
    id: "materi-disiapkan",
    question: "Apa saja materi yang harus saya siapkan?",
    shortAnswer: "Nama bisnis, daftar produk/harga, foto usaha/produk, alamat, jam buka, dan nomor WhatsApp.",
    answer:
      "Jika belum semuanya siap, Anda tetap dapat berkonsultasi terlebih dahulu. Kami akan membantu memberikan panduan sederhana tentang materi apa saja yang perlu dikumpulkan sebelum pengerjaan dimulai.",
    category: "Pemula & Persiapan",
  },
  {
    id: "belum-punya-logo",
    question: "Bagaimana jika saya belum memiliki logo?",
    shortAnswer: "Tidak masalah. Website tetap bisa dibuat dengan tulisan nama brand yang rapi dan elegan.",
    answer:
      "Anda dapat memulai menggunakan nama bisnis dengan tipografi bersih (wordmark) yang disesuaikan warna usaha Anda, lalu menggantinya kapan saja ketika logo resmi sudah tersedia.",
    category: "Pemula & Persiapan",
  },
  {
    id: "website-bermasalah",
    question: "Bagaimana jika website mengalami masalah setelah selesai?",
    shortAnswer: "Setiap paket dilengkapi garansi perbaikan masalah (bug) antara 14 hingga 90 hari.",
    answer:
      "Selama masa garansi, error teknis dari hasil pengerjaan sesuai kesepakatan akan kami perbaiki tanpa biaya tambahan. Setelah masa garansi selesai, Anda dapat memakai layanan perawatan bulanan atau bantuan satuan.",
    category: "Maintenance",
  },
  {
    id: "tambah-fitur-nanti",
    question: "Apakah saya bisa menambah fitur di kemudian hari saat bisnis berkembang?",
    shortAnswer: "Bisa. Website dapat dimulai secara sederhana lalu ditingkatkan bertahap.",
    answer:
      "Anda dapat menambah jumlah produk, menambah halaman baru, menghubungkan alamat domain pribadi, hingga meningkatkan website ke paket yang memiliki halaman pengelola mandiri atau sistem reservasi.",
    category: "Pengembangan Lanjutan",
  },
  {
    id: "maintenance-wajib",
    question: "Apakah layanan perawatan bulanan (maintenance) wajib?",
    shortAnswer: "Tidak wajib. Layanan perawatan bersifat opsional sesuai kebutuhan Anda.",
    answer:
      "Tanpa berlangganan perawatan pun, website tetap aktif dan garansi perbaikan sesuai paket tetap berlaku. Layanan perawatan (mulai Rp75.000/bulan) cocok jika Anda rutin ingin dibantu memperbarui harga, foto, atau mengecek kesehatan website.",
    category: "Maintenance",
  },
  {
    id: "muncul-google",
    question: "Apakah website saya langsung muncul di halaman pertama Google?",
    shortAnswer: "Kami menyiapkan fondasi agar mudah dibaca Google, namun peringkat tidak dapat dijamin.",
    answer:
      "Kami membantu menerapkan pengaturan dasar pencarian (SEO dasar) agar website rapi dan ramah mesin pencari. Namun waktu tampil dan urutan peringkat di Google bergantung pada persaingan kata kunci, isi konten, dan faktor lain di luar kendali pembuat website.",
    category: "Domain & Hosting",
  },
];
