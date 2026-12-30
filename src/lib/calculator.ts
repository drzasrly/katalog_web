import { addonItems } from "@/data/addons";
import { maintenancePlans, type MaintenancePlanId } from "@/data/maintenance";
import { servicePackages, type ServicePackage } from "@/data/packages";
import { formatIDR, formatIDRRange } from "./utils";

export type DomainOption = "subdomain" | "dotcom" | "other";

export interface CalculatorInput {
  packageId: ServicePackage["id"];
  productCount: number;
  extraPages: number;
  selectedAddonIds: string[];
  domainOption: DomainOption;
  maintenancePlanId: MaintenancePlanId;
  monthlyInfraCost: number;
}

export interface CalculatorResult {
  selectedPackage: ServicePackage;
  packageCost: number;
  includedProductQuota: number;
  billableExtraProducts: number;
  extraProductsCost: number;
  extraPagesCost: number;
  selectedAddonsCost: number;
  skippedIncludedAddons: string[];
  totalAddonsCost: number;
  domainYear1Min: number;
  domainYear1Max: number;
  domainRenewalEstimate: number;
  domainIsQuotation: boolean;
  domainSetupCost: number;
  domainSetupIncludedInPackage: boolean;
  initialCostMin: number;
  initialCostMax: number;
  maintenanceMonthly: number;
  maintenanceBillableMonthsYear1: number;
  maintenanceFreeMonthsApplied: number;
  maintenanceYear1Cost: number;
  maintenanceAnnualCost: number;
  monthlyInfraCost: number;
  annualInfraCost: number;
  monthlyRecurringCost: number;
  requiresInfraQuote: boolean;
  firstYearCostMin: number;
  firstYearCostMax: number;
  nextYearRenewalCost: number;
}

export const DOMAIN_DOTCOM_YEAR1_MIN = 110000;
export const DOMAIN_DOTCOM_YEAR1_MAX = 210000;
export const DOMAIN_DOTCOM_RENEWAL = 210000;
export const DOMAIN_SETUP_PRICE = 75000;
export const EXTRA_PRODUCT_PRICE = 5000;
export const EXTRA_PAGE_PRICE = 75000;

export const defaultCalculatorInput: CalculatorInput = {
  packageId: "P03",
  productCount: 20,
  extraPages: 0,
  selectedAddonIds: [],
  domainOption: "dotcom",
  maintenancePlanId: "none",
  monthlyInfraCost: 0,
};

export function calculateEstimate(input: CalculatorInput): CalculatorResult {
  const selectedPackage =
    servicePackages.find((p) => p.id === input.packageId) ?? servicePackages[0];

  const packageCost = selectedPackage.price;

  // Extra products above initial quota (no double charging)
  const safeProductCount = Math.max(0, Math.floor(input.productCount || 0));
  const includedProductQuota = selectedPackage.initialItemQuota;
  const billableExtraProducts = Math.max(0, safeProductCount - includedProductQuota);
  const extraProductsCost = billableExtraProducts * EXTRA_PRODUCT_PRICE;

  // Extra pages
  const safeExtraPages = Math.max(0, Math.floor(input.extraPages || 0));
  const extraPagesCost = safeExtraPages * EXTRA_PAGE_PRICE;

  // Selected add-ons (skip any already included in the selected package)
  let selectedAddonsCost = 0;
  const skippedIncludedAddons: string[] = [];

  for (const addonId of input.selectedAddonIds) {
    const addon = addonItems.find((a) => a.id === addonId && a.calculatorSelectable);
    if (!addon) continue;
    if (addon.includedInPackages.includes(selectedPackage.id)) {
      skippedIncludedAddons.push(addon.name);
      continue;
    }
    selectedAddonsCost += addon.price;
  }

  const totalAddonsCost = extraProductsCost + extraPagesCost + selectedAddonsCost;

  // Domain & setup domain (never double-charge setup on P04-P06)
  let domainYear1Min = 0;
  let domainYear1Max = 0;
  let domainRenewalEstimate = 0;
  let domainIsQuotation = false;
  let domainSetupCost = 0;
  const domainSetupIncludedInPackage = selectedPackage.includesDomainSetup;

  if (input.domainOption === "dotcom") {
    domainYear1Min = DOMAIN_DOTCOM_YEAR1_MIN;
    domainYear1Max = DOMAIN_DOTCOM_YEAR1_MAX;
    domainRenewalEstimate = DOMAIN_DOTCOM_RENEWAL;
    domainSetupCost = domainSetupIncludedInPackage ? 0 : DOMAIN_SETUP_PRICE;
  } else if (input.domainOption === "other") {
    domainIsQuotation = true;
    domainSetupCost = domainSetupIncludedInPackage ? 0 : DOMAIN_SETUP_PRICE;
  }

  // Initial cost = package + add-ons + domain + setup
  const initialCostMin = packageCost + totalAddonsCost + domainYear1Min + domainSetupCost;
  const initialCostMax = packageCost + totalAddonsCost + domainYear1Max + domainSetupCost;

  // Maintenance (deduct 3 free months for P06 Digital Management in year 1)
  const maintenancePlan =
    input.maintenancePlanId === "none"
      ? null
      : maintenancePlans.find((m) => m.id === input.maintenancePlanId) ?? null;

  const maintenanceMonthly = maintenancePlan ? maintenancePlan.monthlyPrice : 0;
  const maintenanceFreeMonthsApplied =
    maintenancePlan && selectedPackage.includesFreeMaintenanceMonths > 0
      ? selectedPackage.includesFreeMaintenanceMonths
      : 0;
  const maintenanceBillableMonthsYear1 = maintenancePlan
    ? Math.max(0, 12 - maintenanceFreeMonthsApplied)
    : 0;
  const maintenanceYear1Cost = maintenanceMonthly * maintenanceBillableMonthsYear1;
  const maintenanceAnnualCost = maintenanceMonthly * 12;

  // Infrastructure
  const monthlyInfraCost = Math.max(0, Math.floor(input.monthlyInfraCost || 0));
  const annualInfraCost = monthlyInfraCost * 12;
  const requiresInfraQuote = selectedPackage.isDynamic && monthlyInfraCost === 0;

  // Totals
  const monthlyRecurringCost = maintenanceMonthly + monthlyInfraCost;
  const firstYearCostMin = initialCostMin + maintenanceYear1Cost + annualInfraCost;
  const firstYearCostMax = initialCostMax + maintenanceYear1Cost + annualInfraCost;
  const nextYearRenewalCost = domainRenewalEstimate + maintenanceAnnualCost + annualInfraCost;

  return {
    selectedPackage,
    packageCost,
    includedProductQuota,
    billableExtraProducts,
    extraProductsCost,
    extraPagesCost,
    selectedAddonsCost,
    skippedIncludedAddons,
    totalAddonsCost,
    domainYear1Min,
    domainYear1Max,
    domainRenewalEstimate,
    domainIsQuotation,
    domainSetupCost,
    domainSetupIncludedInPackage,
    initialCostMin,
    initialCostMax,
    maintenanceMonthly,
    maintenanceBillableMonthsYear1,
    maintenanceFreeMonthsApplied,
    maintenanceYear1Cost,
    maintenanceAnnualCost,
    monthlyInfraCost,
    annualInfraCost,
    monthlyRecurringCost,
    requiresInfraQuote,
    firstYearCostMin,
    firstYearCostMax,
    nextYearRenewalCost,
  };
}

export function recurringLabels(result: CalculatorResult) {
  const pending = "Perlu dikonfirmasi";
  return {
    infra: result.requiresInfraQuote ? pending : `${formatIDR(result.monthlyInfraCost)}/bulan`,
    monthly: result.requiresInfraQuote ? pending : `${formatIDR(result.monthlyRecurringCost)}/bulan`,
    renewal: result.requiresInfraQuote || result.domainIsQuotation
      ? pending
      : `${formatIDR(result.nextYearRenewalCost)}/tahun`,
  };
}

export function buildEstimateSummaryText(
  input: CalculatorInput,
  result: CalculatorResult
): string {
  const domainLabel =
    input.domainOption === "subdomain"
      ? "Subdomain gratis (.pages.dev) — Rp0"
      : input.domainOption === "dotcom"
        ? `Domain .com (${formatIDRRange(result.domainYear1Min, result.domainYear1Max)} thn 1)`
        : "Domain lainnya (sesuai quotation)";

  const maintenancePlan = maintenancePlans.find((m) => m.id === input.maintenancePlanId);
  const maintenanceLabel = maintenancePlan
    ? `${maintenancePlan.name} (${formatIDR(maintenancePlan.monthlyPrice)}/bln × ${result.maintenanceBillableMonthsYear1} bln ditagihkan${
        result.maintenanceFreeMonthsApplied > 0
          ? `, gratis ${result.maintenanceFreeMonthsApplied} bln awal`
          : ""
      })`
    : "Tanpa maintenance bulanan (Rp0)";

  const selectedAddonNames = input.selectedAddonIds
    .map((id) => addonItems.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) =>
      a.includedInPackages.includes(result.selectedPackage.id)
        ? `- ${a.name} (Sudah termasuk paket)`
        : `- ${a.name} (${formatIDR(a.price)})`
    );

  const costs = recurringLabels(result);
  const lines = [
    "ESTIMASI BIAYA WEBSITE — ARDHI STUDIO",
    "========================================",
    `Paket dipilih: ${result.selectedPackage.code} — ${result.selectedPackage.name} (${formatIDR(result.packageCost)})`,
    `Jumlah produk/menu: ${input.productCount} item (kuota paket: ${result.includedProductQuota}, tambahan: ${result.billableExtraProducts} item = ${formatIDR(result.extraProductsCost)})`,
    `Halaman tambahan: ${input.extraPages} halaman (${formatIDR(result.extraPagesCost)})`,
    `Domain: ${domainLabel}`,
    `Setup domain: ${
      input.domainOption === "subdomain"
        ? "Rp0 (subdomain gratis)"
        : result.domainSetupIncludedInPackage
          ? "Termasuk dalam paket (Rp0)"
          : formatIDR(result.domainSetupCost)
    }`,
    `Maintenance: ${maintenanceLabel}`,
    `Estimasi infrastruktur: ${costs.infra}`,
  ];

  if (selectedAddonNames.length > 0) {
    lines.push("Fitur tambahan:", ...selectedAddonNames);
  }

  lines.push(
    "----------------------------------------",
    `Biaya Awal: ${formatIDRRange(result.initialCostMin, result.initialCostMax)}${result.domainIsQuotation ? " (+ biaya domain)" : ""}`,
    `Biaya Bulanan Berulang: ${costs.monthly}`,
    `Total Estimasi Tahun Pertama: ${formatIDRRange(result.firstYearCostMin, result.firstYearCostMax)}${result.domainIsQuotation ? " (+ biaya domain)" : ""}${result.requiresInfraQuote ? " (belum termasuk biaya cloud; perlu dikonfirmasi)" : ""}`,
    `Estimasi Perpanjangan Tahun Berikutnya: ${costs.renewal}`,
    "----------------------------------------",
    "Catatan: Hasil kalkulator bersifat estimasi indikatif dan bukan quotation resmi. Penawaran final dikonfirmasi secara tertulis setelah konsultasi kebutuhan."
  );

  return lines.join("\n");
}
