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

function MoreInfo({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="catalog-details border-b border-line-light bg-white">
      <summary className="mx-auto flex max-w-[1360px] cursor-pointer items-center justify-between gap-4 px-5 py-5 font-semibold text-ink hover:text-teal-700 sm:px-8">
        {title}
        <span aria-hidden="true" className="text-2xl font-normal text-teal">+</span>
      </summary>
      {children}
    </details>
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const panel = el.closest("details");
    if (panel) panel.open = true;
    el.scrollIntoView({ block: "start" });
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
  const [consultation, setConsultation] = useState<{
    packageLabel: string;
    note: string;
  } | null>(null);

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
    setConsultation({ packageLabel, note });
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
          <HeroSection />
          <PortfolioSection
            onSimulatePackage={(id) => handleSelectPackageForCalculator(id)}
          />

          <PackagesSection
            activeCategory={activePackageCategory}
            onCategoryChange={setActivePackageCategory}
            onSelectForCalculator={(id) => handleSelectPackageForCalculator(id)}
            onConsultPackage={(label) => handleConsultPackage(label)}
            onComparePackage={handleComparePackage}
          />

          <MoreInfo title="Bandingkan fitur keenam paket">
            <ComparisonMatrix highlightedPackageId={highlightedComparePkg} />
          </MoreInfo>
          <RecommendationWizard
            onViewPackageDetail={handleViewPackageFromWizard}
            onApplyToCalculator={handleSelectPackageForCalculator}
            onConsultRecommendation={handleConsultPackage}
          />

          <PricingCalculator
            input={calcInput}
            onChange={setCalcInput}
            onReset={() => setCalcInput(defaultCalculatorInput)}
            onConsultEstimate={handleConsultPackage}
          />

          <MoreInfo title="Fitur tambahan dan pengembangan khusus">
            <AddonsSection
              selectedAddonIds={calcInput.selectedAddonIds}
              onToggleAddonInCalculator={handleToggleAddonInCalculator}
            />
            <CustomDevSection
              onRequestQuotation={() =>
                handleConsultPackage("Custom Development / Quotation Khusus")
              }
            />
          </MoreInfo>
          <MoreInfo title="Biaya perawatan website">
            <MaintenanceSection
              selectedPlanId={calcInput.maintenancePlanId}
              onSelectPlan={handleSelectMaintenancePlan}
            />
          </MoreInfo>
          <ProcessSection />
          <MoreInfo title="Ketentuan kerja sama">
            <TermsSection />
          </MoreInfo>
          <MoreInfo title="Panduan website untuk pemula">
            <BeginnerGuideSection />
          </MoreInfo>
          <MoreInfo title="Tentang Ardhi Studio dan jenis usaha yang kami bantu">
            <AboutSection />
            <IndustriesSection />
          </MoreInfo>
          <FaqSection />
          <ContactSection consultation={consultation} />
        </main>

        <Footer onSelectCategory={setActivePackageCategory} />
        <MobileBottomNav />
      </div>
    </MotionConfig>
  );
}
