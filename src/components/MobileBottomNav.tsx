"use client";

import { Calculator, Home, MessageCircle, Package } from "lucide-react";

const bottomItems = [
  { label: "Beranda", href: "#beranda", icon: Home },
  { label: "Paket", href: "#paket", icon: Package },
  { label: "Hitung Biaya", href: "#kalkulator", icon: Calculator },
  { label: "Konsultasi", href: "#kontak", icon: MessageCircle },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="pb-[env(safe-area-inset-bottom)] md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-line-light shadow-[0_-6px_24px_rgba(8,19,33,0.08)]"
    >
      <div className="grid grid-cols-4 h-16 px-1">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isCta = item.href === "#kontak";
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                isCta ? "text-teal-700" : "text-ink-muted hover:text-ink"
              }`}
            >
              <Icon className={`w-5 h-5 ${isCta ? "text-teal" : ""}`} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
