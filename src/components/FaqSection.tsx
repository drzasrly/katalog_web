"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { faqCategories, faqItems, type FaqCategory } from "@/data/faq";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MotionFade } from "./ui/MotionFade";
import { SectionHeading } from "./ui/SectionHeading";

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<"Semua" | FaqCategory>(
    "Semua"
  );
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const [showAll, setShowAll] = useState(false);
  const previewCount = 5;
  const canCollapse = activeCategory === "Semua" && !query.trim() && faqItems.length > previewCount;
  const filteredFaqs = faqItems.filter((item) => {
    const matchesCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    const normalized = query.trim().toLowerCase();
    const matchesQuery =
      !normalized ||
      item.question.toLowerCase().includes(normalized) ||
      item.shortAnswer.toLowerCase().includes(normalized) ||
      item.answer.toLowerCase().includes(normalized);
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 lg:py-32 surface-editorial section-rule"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeading
            eyebrow="Pertanyaan yang Sering Ditanyakan"
            title="Jawaban Singkat & Jujur Sebelum Anda Memulai"
            description="Setiap pertanyaan dijawab secara singkat terlebih dahulu, diikuti penjelasan tambahan agar Anda cepat menemukan informasi yang dicari."
            align="center"
          />
        </MotionFade>

        {/* Search */}
        <div className="mt-10 relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan (misal: pemula, logo, domain, harga, garansi)..."
            aria-label="Cari pertanyaan FAQ"
            className="w-full rounded-2xl border border-line-light bg-surface pl-11 pr-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-teal focus:bg-white transition-colors"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {faqCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors",
                  active
                    ? "text-white border-navy"
                    : "bg-white text-ink-muted border-line-light hover:border-teal hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="faqCategoryPill"
                    transition={{
                      duration: MOTION_DURATION.transition,
                      ease: PREMIUM_EASE,
                    }}
                    className="absolute inset-0 -z-0 rounded-xl bg-navy"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Smooth Height Accordion */}
        {filteredFaqs.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-sm font-semibold text-ink">
              Tidak ditemukan pertanyaan yang cocok dengan &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("Semua");
              }}
              className="mt-2 text-xs font-semibold text-teal hover:underline"
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-3">
            {(canCollapse && !showAll ? filteredFaqs.slice(0, previewCount) : filteredFaqs).map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "rounded-2xl border overflow-hidden transition-colors",
                    isOpen
                      ? "border-teal/50 bg-white shadow-soft"
                      : "border-line-light bg-surface/60 hover:border-slate-300"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal block mb-1">
                        {item.category}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-ink">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-ink-muted shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180 text-teal"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: MOTION_DURATION.transition,
                          ease: PREMIUM_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3 border-t border-line-light/70 space-y-2">
                          <p className="text-sm font-semibold text-ink leading-relaxed">
                            {item.shortAnswer}
                          </p>
                          <p className="text-sm text-ink-muted leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
        {canCollapse && (
          <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}
            className="mx-auto mt-6 block rounded-xl border border-teal px-5 py-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
            {showAll ? "Tampilkan lebih sedikit" : `Lihat ${faqItems.length - previewCount} pertanyaan lainnya`}
          </button>
        )}
      </div>
    </section>
  );
}
