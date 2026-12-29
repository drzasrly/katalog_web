export type MaintenancePlanId = "none" | "basic" | "business" | "managed";

export interface MaintenancePlan {
  id: Exclude<MaintenancePlanId, "none">;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  tagline: string;
  isHighlighted?: boolean;
  updateQuota: string;
  monitoring: string;
  backup: string;
  analytics: string;
  responseTarget: string;
  features: string[];
}

export const maintenancePlans: MaintenancePlan[] = [
  {
    id: "basic",
    name: "Basic Care",
    monthlyPrice: 75000,
    annualPrice: 900000,
    tagline: "Cocok untuk website profil & katalog yang jarang berubah.",
    updateQuota: "2 permintaan update ringan / bulan",
    monitoring: "Tidak termasuk",
    backup: "Tidak termasuk",
    analytics: "Tidak termasuk",
    responseTarget: "2 hari kerja",
    features: [
      "2 permintaan update ringan per bulan (teks, harga, atau foto)",
      "Target respons dalam 2 hari kerja",
      "Pemeriksaan tampilan dasar setelah update",
    ],
  },
  {
    id: "business",
    name: "Business Care",
    monthlyPrice: 150000,
    annualPrice: 1800000,
    tagline: "Ideal untuk bisnis aktif dengan pembaruan konten rutin.",
    isHighlighted: true,
    updateQuota: "4 permintaan update ringan / bulan",
    monitoring: "Monitoring bulanan",
    backup: "Backup database bulanan*",
    analytics: "Tidak termasuk",
    responseTarget: "1 hari kerja",
    features: [
      "4 permintaan update ringan per bulan",
      "Monitoring kesehatan website bulanan",
      "Backup database bulanan (apabila sistem mendukung)",
      "Target respons dalam 1 hari kerja",
    ],
  },
  {
    id: "managed",
    name: "Managed Service",
    monthlyPrice: 300000,
    annualPrice: 3600000,
    tagline: "Pendampingan menyeluruh untuk website dinamis & operasional.",
    updateQuota: "8 permintaan update ringan / bulan",
    monitoring: "Monitoring mingguan",
    backup: "Backup database mingguan*",
    analytics: "Laporan analytics bulanan*",
    responseTarget: "1 hari kerja",
    features: [
      "8 permintaan update ringan per bulan",
      "Monitoring teknis mingguan",
      "Backup database mingguan (apabila sistem mendukung)",
      "Laporan analytics bulanan (apabila analytics aktif)",
      "Target respons dalam 1 hari kerja",
    ],
  },
];

export const maintenanceNotes = [
  "Layanan maintenance bersifat opsional. Garansi bug sesuai paket tetap berlaku selama masa garansi tanpa kewajiban berlangganan maintenance.",
  "Update ringan mencakup perubahan teks, harga, atau foto pada struktur halaman yang sudah ada. Kuota bulanan tidak diakumulasi ke bulan berikutnya.",
  "Pengembangan fitur baru, redesign, insiden besar, serta biaya vendor pihak ketiga ditagihkan terpisah sesuai quotation.",
  "Target respons dihitung pada hari kerja dan merupakan target waktu tanggap awal, bukan jaminan waktu penyelesaian.",
  "Paket Digital Management (P06) sudah mencakup maintenance teknis awal 3 bulan sesuai cakupan quotation — tidak ada penagihan ganda untuk periode & cakupan yang sama.",
];
