"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { PREMIUM_EASE } from "@/lib/motion";

interface AnimatedNumberProps {
  value: number;
  formatter: (val: number) => string;
  className?: string;
}

export function AnimatedNumber({
  value,
  formatter,
  className,
}: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const previousRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      previousRef.current = value;
      return;
    }

    const from = previousRef.current;
    const controls = animate(from, value, {
      duration: 0.42,
      ease: PREMIUM_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    previousRef.current = value;
    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  return <span className={className}>{formatter(display)}</span>;
}
