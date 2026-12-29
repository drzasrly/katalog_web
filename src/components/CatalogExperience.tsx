"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import type { MaintenancePlanId } from "@/data/maintenance";
import {
  servicePackages,
  type PackageCategory,
  type ServicePackage,
} from "@/data/packages";
import {
  defaultCalculatorInput,
  type CalculatorInput,
} from "@/lib/calculator";
import { AboutSection } from "./AboutSection";
import { AddonsSection } from "./AddonsSection";
import { BeginnerGuideSection } from "./BeginnerGuideSection";
import { ComparisonMatrix } from "./ComparisonMatrix";
import { ContactSection } from "./ContactSection";
import { CustomDevSection } from "./CustomDevSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { IndustriesSection } from "./IndustriesSection";
import { MaintenanceSection } from "./MaintenanceSection";
import { MobileBottomNav } from "./MobileBottomNav";
import { Navbar } from "./Navbar";
import { PackagesSection } from "./PackagesSection";
import { PortfolioSection } from "./PortfolioSection";
import { PricingCalculator } from "./PricingCalculator";
import { ProcessSection } from "./ProcessSection";
import { RecommendationWizard } from "./RecommendationWizard";
import { TermsSection } from "./TermsSection";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function CatalogExperience() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activePackageCategory, setActivePackageCategory] =
    useState<PackageCategory>("standar");
  const [highlightedComparePkg, setHighlightedComparePkg] = useState<
    ServicePackage["id"] | null
  >(null);
  const [calcInput, setCalcInput] = useState<CalculatorInput>(
    defaultCalculatorInput
  );
  const [preselectedPackage, setPreselectedPackage] = useState<string>("");
  const [prefillNote, setPrefillNote] = useState<string>("");

  const handleSelectPackageForCalculator = (
    pkgId: ServicePackage["id"],
    customProductCount?: number
  ) => {
    const pkg = servicePackages.find((p) => p.id === pkgId);
    setCalcInput((prev) => ({
      ...prev,
      packageId: pkgId,
      productCount:
        typeof customProductCount === "number"
          ? customProductCount
          : pkg
            ? pkg.initialItemQuota
            : prev.productCount,
    }));
    scrollToSection("kalkulator");
  };

  const handleConsultPackage = (packageLabel: string, note = "") => {
    setPreselectedPackage(packageLabel);
    if (note) setPrefillNote(note);
    scrollToSection("kontak");
  };

  const handleComparePackage = (pkgId: ServicePackage["id"]) => {
    setHighlightedComparePkg(pkgId);
    scrollToSection("perbandingan");
  };

  const handleViewPackageFromWizard = (pkg: ServicePackage) => {
    setActivePackageCategory(pkg.category);
    scrollToSection("paket");
  };

  const handleToggleAddonInCalculator = (addonId: string) => {
    setCalcInput((prev) => {
      const exists = prev.selectedAddonIds.includes(addonId);
      return {
        ...prev,
        selectedAddonIds: exists
          ? prev.selectedAddonIds.filter((id) => id !== addonId)
          : [...prev.selectedAddonIds, addonId],
      };
    });
    scrollToSection("kalkulator");
  };

  const handleSelectMaintenancePlan = (
    planId: Exclude<MaintenancePlanId, "none">
  ) => {
    setCalcInput((prev) => ({
      ...prev,
      maintenancePlanId: planId,
    }));
    scrollToSection("kalkulator");
  };

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? "always" : "never"}>
      <div className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>

        <Navbar onConsultClick={() => scrollToSection("kontak")} />

        <main id="main-content" className="flex-1">
          {/* 1. Customer-First Hero */}
          <HeroSection />

          {/* 2. Interactive Website Recommendation Wizard ("Bantu Saya Memilih Paket") */}
          <RecommendationWizard
            onViewPackageDetail={handleViewPackageFromWizard}
            onApplyToCalculator={handleSelectPackageForCalculator}
            onConsultRecommendation={handleConsultPackage}
          />

          {/* Show packages while the visitor is still in the decision flow. */}
          <PackagesSection
            activeCategory={activePackageCategory}
            onCategoryChange={setActivePackageCategory}
            onSelectForCalculator={(id) => handleSelectPackageForCalculator(id)}
            onConsultPackage={(label) => handleConsultPackage(label)}
            onComparePackage={handleComparePackage}
          />

          {/* Keep comparison immediately beside package choices. */}
          <ComparisonMatrix highlightedPackageId={highlightedComparePkg} />

          {/* Show examples before technical education and add-ons. */}
          <PortfolioSection
            onSimulatePackage={(id) => handleSelectPackageForCalculator(id)}
          />

          <AboutSection />
          <IndustriesSection />
          <BeginnerGuideSection />

          {/* Continue to cost estimation after package and example context. */}
          <PricingCalculator
            input={calcInput}
            onChange={setCalcInput}
            onReset={() => setCalcInput(defaultCalculatorInput)}
            onConsultEstimate={handleConsultPackage}
          />

          {/* Optional extensions stay after the base estimate. */}
          <AddonsSection
            selectedAddonIds={calcInput.selectedAddonIds}
            onToggleAddonInCalculator={handleToggleAddonInCalculator}
          />
          <CustomDevSection
            onRequestQuotation={() =>
              handleConsultPackage("Custom Development / Quotation Khusus")
            }
          />

          {/* Maintenance Plans */}
          <MaintenanceSection
            selectedPlanId={calcInput.maintenancePlanId}
            onSelectPlan={handleSelectMaintenancePlan}
          />

          {/* Ordering Flow & Preparation Checklist */}
          <ProcessSection />

          {/* Cooperation Terms */}
          <TermsSection />

          {/* Customer-Oriented FAQ */}
          <FaqSection />

          {/* Consultation Form */}
          <ContactSection
            preselectedPackage={preselectedPackage}
            prefillNote={prefillNote}
          />
        </main>

        <Footer />
        <MobileBottomNav />
      </div>
    </MotionConfig>
  );
}
