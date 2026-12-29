"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { MOTION_DURATION, PREMIUM_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onConsultClick: () => void;
}

export function Navbar({ onConsultClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#beranda");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = siteConfig.navItems.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: PREMIUM_EASE }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-line-light/90 shadow-soft"
          : "bg-navy-midnight/35 backdrop-blur-[2px] border-b border-white/[0.06]"
      )}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-[height] duration-300",
            scrolled ? "h-16" : "h-20"
          )}
        >
          {/* Brand Logo */}
          <a
            href="#beranda"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Ardhi Studio — Beranda"
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl font-heading font-extrabold text-sm tracking-tight transition-colors duration-200",
                scrolled
                  ? "bg-navy text-white group-hover:bg-teal"
                  : "bg-teal text-white group-hover:bg-teal-500"
              )}
            >
              AS
            </span>
            <div className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-heading font-bold text-base tracking-tight transition-colors",
                  scrolled ? "text-navy" : "text-white"
                )}
              >
                ARDHI <span className="text-teal-mint">/</span> STUDIO
              </span>
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.14em] mt-0.5 transition-colors",
                  scrolled ? "text-ink-muted" : "text-slate-400"
                )}
              >
                Solusi Website Bisnis
              </span>
            </div>
          </a>

          {/* Simple, Jargon-Free Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden xl:flex items-center gap-1"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors",
                    scrolled
                      ? isActive
                        ? "text-navy font-semibold"
                        : "text-ink-muted hover:text-navy"
                      : isActive
                        ? "text-white font-semibold"
                        : "text-slate-300 hover:text-white"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        duration: MOTION_DURATION.transition,
                        ease: PREMIUM_EASE,
                      }}
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
                        scrolled ? "bg-teal" : "bg-teal-mint"
                      )}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: MOTION_DURATION.micro }}
              onClick={onConsultClick}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                scrolled
                  ? "bg-navy text-white hover:bg-teal shadow-soft"
                  : "bg-teal text-white hover:bg-teal-500 shadow-glow"
              )}
            >
              Konsultasi Gratis
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className={cn(
              "xl:hidden inline-flex items-center justify-center rounded-xl border p-2 transition-colors",
              scrolled
                ? "border-line-light bg-white text-navy hover:bg-surface"
                : "border-white/15 bg-white/[0.06] text-white hover:bg-white/15"
            )}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: MOTION_DURATION.transition, ease: PREMIUM_EASE }}
            className="xl:hidden overflow-hidden border-t border-line-light bg-white shadow-card"
          >
            <nav
              aria-label="Navigasi mobile"
              className="max-w-[1360px] mx-auto px-4 py-4 flex flex-col gap-1"
            >
              {siteConfig.navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-semibold transition-colors flex items-center justify-between",
                      isActive
                        ? "bg-teal-50 text-teal-700"
                        : "text-ink hover:bg-surface"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                    )}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-line-light">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onConsultClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3.5 text-sm font-semibold text-white hover:bg-teal transition-colors"
                >
                  Konsultasi Gratis
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
