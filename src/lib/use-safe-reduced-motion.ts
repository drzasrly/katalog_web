"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hydration-safe wrapper around Framer Motion's `useReducedMotion()`.
 * Always returns `false` on SSR and initial client hydration so server-rendered
 * attributes match client attributes 100%, then immediately reflects the user's
 * `prefers-reduced-motion` OS/browser setting after mount.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReducedMotion);
}
