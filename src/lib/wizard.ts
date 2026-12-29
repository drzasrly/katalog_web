import { servicePackages, type ServicePackage } from "@/data/packages";

export type WizardGoal =
  | "introduce"
  | "showcase_products"
  | "professional_brand"
  | "self_manage"
  | "booking_reservation"
  | "custom_system"
  | "unsure";

export type WizardSelfEdit = "developer" | "self" | "unsure";

export type WizardProductCount =
  | "none"
  | "up_to_10"
  | "11_to_20"
  | "21_to_40"
  | "over_40"
  | "unsure";

export type WizardBooking = "no" | "whatsapp" | "online_reservation" | "unsure";

export type WizardBudget =
  | "under_500k"
  | "500k_1m"
  | "1m_2m"
  | "2m_4m"
  | "4m_7m"
  | "over_7m"
  | "unsure";

export interface WizardAnswers {
  goal: WizardGoal | null;
  selfEdit: WizardSelfEdit | null;
  productCount: WizardProductCount | null;
  booking: WizardBooking | null;
  budget: WizardBudget | null;
}

export interface WizardRecommendation {
  isCustomQuotation: boolean;
  recommendedPackage: ServicePackage;
  alternativePackage: ServicePackage;
  headline: string;
  reasons: string[];
  benefits: string[];
  estimatedPriceLabel: string;
  missingFeatures: string[];
  additionalCostNotes: string[];
  budgetGapNotice: string | null;
  suggestedProductCountForCalc: number;
}

const budgetMaxMap: Record<WizardBudget, number | null> = {
  under_500k: 500000,
  "500k_1m": 1000000,
  "1m_2m": 2000000,
  "2m_4m": 4000000,
  "4m_7m": 7000000,
  over_7m: 20000000,
  unsure: null,
};

function getPkg(id: ServicePackage["id"]): ServicePackage {
  return servicePackages.find((p) => p.id === id) ?? servicePackages[0];
}

export function evaluateWizard(answers: WizardAnswers): WizardRecommendation {
  let targetId: ServicePackage["id"] = "P01";
  let isCustomQuotation = false;
  const reasons: string[] = [];
  const additionalCostNotes: string[] = [];

  // Step 1: Determine minimum package that ACTUALLY fulfills the user's stated needs
  // (Never downgrade below functional requirements just to match a lower budget)
  if (answers.goal === "custom_system") {
    targetId = "P06";
    isCustomQuotation = true;
    reasons.push(
      "Anda membutuhkan sistem khusus sesuai alur kerja bisnis, sehingga memerlukan analisis kebutuhan dan pengembangan modul khusus."
    );
  } else if (
    answers.goal === "booking_reservation" ||
    answers.booking === "online_reservation"
  ) {
    targetId = "P06";
    reasons.push(
      "Bisnis Anda membutuhkan sistem pengajuan reservasi online, kalender ketersediaan, dan pengelolaan status pesanan."
    );
  } else if (answers.goal === "self_manage" || answers.selfEdit === "self") {
    targetId = "P05";
    reasons.push(
      "Anda ingin mengubah harga, foto, produk, atau informasi website sendiri kapan saja tanpa bergantung pada developer."
    );
  } else if (
    answers.goal === "professional_brand" ||
    answers.productCount === "21_to_40" ||
    answers.productCount === "over_40"
  ) {
    targetId = "P04";
    reasons.push(
      "Kebutuhan desain khusus sesuai karakter bisnis atau jumlah produk lebih dari 20 item paling sesuai ditangani oleh Digital Presence."
    );
  } else if (answers.productCount === "11_to_20") {
    targetId = "P03";
    reasons.push(
      "Anda ingin menampilkan 11–20 produk/menu sekaligus informasi usaha yang lebih lengkap seperti galeri dan FAQ."
    );
  } else if (
    answers.goal === "showcase_products" ||
    answers.productCount === "up_to_10" ||
    answers.booking === "whatsapp"
  ) {
    targetId = "P02";
    reasons.push(
      "Anda ingin menampilkan produk/menu lengkap dengan foto, harga, kategori, dan tombol pemesanan langsung melalui WhatsApp."
    );
  } else {
    targetId = "P01";
    reasons.push(
      "Anda membutuhkan website profil usaha yang ringkas, cepat jadi, dan mudah ditemukan pelanggan melalui HP."
    );
  }

  // Extra context reasons
  if (answers.goal === "unsure") {
    reasons.push(
      "Karena Anda masih mengeksplorasi pilihan, paket ini menjadi titik awal paling aman dan tetap bisa dikembangkan di kemudian hari."
    );
  }

  if (answers.productCount === "over_40") {
    additionalCostNotes.push(
      "Jumlah produk di atas 40 item dikenakan biaya input tambahan mulai Rp5.000/item (atau dapat Anda input mandiri pada paket Business Website / Digital Management)."
    );
  }

  if (answers.selfEdit === "unsure" && ["P01", "P02", "P03", "P04"].includes(targetId)) {
    additionalCostNotes.push(
      "Jika suatu saat Anda ingin memperbarui konten sendiri secara rutin, website dapat ditingkatkan ke paket Business Website."
    );
  }

  if (["P01", "P02", "P03"].includes(targetId)) {
    additionalCostNotes.push(
      "Jika ingin memakai alamat website sendiri seperti namabisnis.com, siapkan estimasi domain Rp110.000–Rp210.000/tahun + setup Rp75.000 (atau mulai gratis dengan subdomain .pages.dev)."
    );
  } else {
    additionalCostNotes.push(
      "Jasa pengaturan (setup) alamat website sudah termasuk, namun pembelian nama domain (.com sekitar Rp110.000–Rp210.000 tahun pertama) dibayarkan terpisah atas nama Anda."
    );
  }

  const recommendedPackage = getPkg(targetId);

  // Pick a helpful alternative package
  const altMap: Record<ServicePackage["id"], ServicePackage["id"]> = {
    P01: "P02",
    P02: "P03",
    P03: "P04",
    P04: "P05",
    P05: "P04",
    P06: "P05",
  };
  const alternativePackage = getPkg(altMap[targetId]);

  // Budget gap transparency check (never lie or recommend an incapable package)
  let budgetGapNotice: string | null = null;
  if (answers.budget && answers.budget !== "unsure") {
    const budgetCeiling = budgetMaxMap[answers.budget];
    if (budgetCeiling !== null && recommendedPackage.price > budgetCeiling) {
      const starterSuggestion =
        budgetCeiling < 500000
          ? "Hadir Online (Rp350.000)"
          : budgetCeiling <= 1000000
            ? "Katalog Produk (Rp650.000) atau Usaha Lengkap (Rp950.000)"
            : budgetCeiling <= 2000000
              ? "Digital Presence (mulai Rp1.750.000)"
              : "Business Website (mulai Rp3.500.000)";

      budgetGapNotice = `Kebutuhan yang Anda pilih paling tepat dipenuhi oleh paket ${recommendedPackage.name} (mulai Rp${recommendedPackage.price.toLocaleString("id-ID")}), yang berada di atas anggaran pilihan Anda saat ini. Kami tidak merekomendasikan paket lebih rendah untuk fitur yang sama agar ekspektasi Anda tetap realistis. Sebagai solusi bertahap, Anda dapat memulai lebih dulu dari ${starterSuggestion}, lalu menambah fitur secara bertahap ketika bisnis berkembang.`;
    }
  }

  const suggestedProductCountMap: Record<WizardProductCount, number> = {
    none: 0,
    up_to_10: 10,
    "11_to_20": 20,
    "21_to_40": 40,
    over_40: 50,
    unsure: recommendedPackage.initialItemQuota,
  };

  const suggestedProductCountForCalc = answers.productCount
    ? suggestedProductCountMap[answers.productCount]
    : recommendedPackage.initialItemQuota;

  return {
    isCustomQuotation,
    recommendedPackage,
    alternativePackage,
    headline: isCustomQuotation
      ? "Pengembangan Khusus (Custom Development) / Digital Management"
      : `${recommendedPackage.code} — ${recommendedPackage.name}`,
    reasons,
    benefits: recommendedPackage.features.slice(0, 5),
    estimatedPriceLabel: isCustomQuotation
      ? "Perlu dikonfirmasi (mulai Rp6.500.000 sesuai analisis kebutuhan)"
      : `${recommendedPackage.pricePrefix} Rp${recommendedPackage.price.toLocaleString("id-ID")}${
          recommendedPackage.isProposed ? " (Tarif Usulan)" : ""
        }`,
    missingFeatures: recommendedPackage.limitations,
    additionalCostNotes,
    budgetGapNotice,
    suggestedProductCountForCalc,
  };
}
