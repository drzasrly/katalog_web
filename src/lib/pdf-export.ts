import { jsPDF } from "jspdf";
import { addonItems } from "@/data/addons";
import { maintenancePlans } from "@/data/maintenance";
import type { CalculatorInput, CalculatorResult } from "./calculator";
import { formatIDR, formatIDRRange } from "./utils";

export function downloadEstimatePdf(
  input: CalculatorInput,
  result: CalculatorResult
): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  let y = 52;

  // Header Banner
  doc.setFillColor(11, 25, 44); // #0B192C
  doc.rect(0, 0, pageWidth, 96, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("ARDHI STUDIO", margin, 42);

  doc.setTextColor(204, 251, 241); // #CCFBF1
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Estimasi Indikatif Pengembangan Website", margin, 62);

  const dateStr = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  doc.setTextColor(226, 232, 240);
  doc.text(`Tanggal: ${dateStr}`, pageWidth - margin, 42, { align: "right" });
  doc.text("Build Your Digital Presence. Grow Your Business.", pageWidth - margin, 62, {
    align: "right",
  });

  y = 128;

  // Section: Ringkasan Paket
  doc.setTextColor(11, 25, 44);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("1. Konfigurasi Pilihan", margin, y);
  y += 20;

  const maintenancePlan = maintenancePlans.find((m) => m.id === input.maintenancePlanId);
  const domainText =
    input.domainOption === "subdomain"
      ? "Subdomain gratis (.pages.dev) — Rp0"
      : input.domainOption === "dotcom"
        ? `Domain .com (${formatIDRRange(result.domainYear1Min, result.domainYear1Max)} tahun pertama)`
        : "Domain lainnya (mengikuti quotation)";

  const rows: [string, string][] = [
    [
      "Paket Website",
      `${result.selectedPackage.code} — ${result.selectedPackage.name} (${result.selectedPackage.estimationDays})`,
    ],
    [
      "Produk / Menu",
      `${input.productCount} item (kuota paket: ${result.includedProductQuota}, tambahan: ${result.billableExtraProducts} item)`,
    ],
    ["Halaman Tambahan", `${input.extraPages} halaman`],
    ["Domain", domainText],
    [
      "Setup Domain",
      input.domainOption === "subdomain"
        ? "Rp0 (subdomain gratis)"
        : result.domainSetupIncludedInPackage
          ? "Termasuk dalam paket (Rp0)"
          : formatIDR(result.domainSetupCost),
    ],
    [
      "Maintenance Opsional",
      maintenancePlan
        ? `${maintenancePlan.name} (${formatIDR(maintenancePlan.monthlyPrice)}/bln, ${result.maintenanceBillableMonthsYear1} bln ditagihkan thn 1)`
        : "Tanpa maintenance bulanan",
    ],
    ["Estimasi Infrastruktur", `${formatIDR(result.monthlyInfraCost)}/bulan`],
  ];

  doc.setFontSize(10);
  for (const [label, value] of rows) {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(51, 65, 85);
    doc.text(label, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    const wrapped = doc.splitTextToSize(value, pageWidth - margin * 2 - 150);
    doc.text(wrapped, margin + 150, y);
    y += Math.max(18, wrapped.length * 14);
  }

  // Selected Addons
  if (input.selectedAddonIds.length > 0) {
    y += 10;
    doc.setTextColor(11, 25, 44);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Fitur Tambahan Dipilih", margin, y);
    y += 18;

    doc.setFontSize(9.5);
    doc.setFont("helvetica", "normal");
    for (const id of input.selectedAddonIds) {
      const addon = addonItems.find((a) => a.id === id);
      if (!addon) continue;
      const isIncluded = addon.includedInPackages.includes(result.selectedPackage.id);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${addon.name}`, margin + 8, y);
      doc.text(
        isIncluded ? "Sudah termasuk paket (Rp0)" : formatIDR(addon.price),
        pageWidth - margin,
        y,
        { align: "right" }
      );
      y += 16;
    }
  }

  // Divider
  y += 14;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 24;

  // Section: Rincian Biaya
  doc.setTextColor(11, 25, 44);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("2. Rincian Estimasi Biaya", margin, y);
  y += 22;

  const costRows: [string, string, boolean][] = [
    ["Biaya Paket Website", formatIDR(result.packageCost), false],
    ["Biaya Tambahan (Produk, Halaman & Add-on)", formatIDR(result.totalAddonsCost), false],
    [
      "Estimasi Domain Tahun Pertama",
      result.domainIsQuotation
        ? "Sesuai quotation"
        : formatIDRRange(result.domainYear1Min, result.domainYear1Max),
      false,
    ],
    ["Biaya Setup Domain", formatIDR(result.domainSetupCost), false],
    [
      "TOTAL BIAYA AWAL",
      `${formatIDRRange(result.initialCostMin, result.initialCostMax)}${result.domainIsQuotation ? " (+ domain)" : ""}`,
      true,
    ],
    ["Biaya Bulanan Berulang (Maintenance + Infra)", `${formatIDR(result.monthlyRecurringCost)}/bulan`, false],
    [
      "ESTIMASI TOTAL TAHUN PERTAMA",
      `${formatIDRRange(result.firstYearCostMin, result.firstYearCostMax)}${result.domainIsQuotation ? " (+ domain)" : ""}${result.requiresInfraQuote ? " (belum termasuk biaya cloud; perlu dikonfirmasi)" : ""}`,
      true,
    ],
    [
      "Estimasi Perpanjangan Tahun Berikutnya",
      `${formatIDR(result.nextYearRenewalCost)}/tahun${result.domainIsQuotation ? " (+ domain)" : ""}`,
      false,
    ],
  ];

  for (const [label, value, highlight] of costRows) {
    if (highlight) {
      doc.setFillColor(240, 253, 250);
      doc.rect(margin - 6, y - 13, pageWidth - margin * 2 + 12, 22, "F");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(13, 148, 136);
    } else {
      doc.setFont("helvetica", "normal");
      doc.setTextColor(51, 65, 85);
    }
    doc.setFontSize(10);
    doc.text(label, margin, y);
    doc.text(value, pageWidth - margin, y, { align: "right" });
    y += 22;
  }

  // Disclaimer Box
  y += 16;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 74, 6, 6, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(11, 25, 44);
  doc.text("Catatan & Disclaimer", margin + 14, y + 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  const disclaimerText =
    "Dokumen ini merupakan hasil simulasi kalkulator biaya Ardhi Studio dan BUKAN quotation resmi. " +
    (result.requiresInfraQuote
      ? "Total belum mencakup biaya infrastruktur cloud untuk website dinamis; nilainya perlu dikonfirmasi. "
      : "") +
    "Seluruh tarif bersifat indikatif; paket custom dan layanan tambahan baru merupakan tarif usulan. " +
    "Penawaran final, jadwal pengerjaan, dan biaya pihak ketiga dikonfirmasi secara tertulis setelah analisis kebutuhan.";
  const wrappedDisclaimer = doc.splitTextToSize(disclaimerText, pageWidth - margin * 2 - 28);
  doc.text(wrappedDisclaimer, margin + 14, y + 34);

  doc.save(`Estimasi-Ardhi-Studio-${result.selectedPackage.code}.pdf`);
}
