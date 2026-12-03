"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface PointerContextValue {
  /** Raw viewport X in px */
  clientX: MotionValue<number>;
  /** Raw viewport Y in px */
  clientY: MotionValue<number>;
  /** Normalized [-1, 1] X from viewport center */
  normX: MotionValue<number>;
  /** Normalized [-1, 1] Y from viewport center */
  normY: MotionValue<number>;
  /** Smoothed normalized [-1, 1] X */
  smoothNormX: MotionValue<number>;
  /** Smoothed normalized [-1, 1] Y */
  smoothNormY: MotionValue<number>;
  /** True on desktop fine-pointer devices when reduced-motion is off */
  isFinePointer: boolean;
  /** True when user prefers reduced motion */
  prefersReducedMotion: boolean;
}

const PointerContext = createContext<PointerContextValue | null>(null);

export function PointerProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isFinePointer, setIsFinePointer] = useState(false);

  const clientX = useMotionValue(-100);
  const clientY = useMotionValue(-100);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothNormX = useSpring(normX, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });
  const smoothNormY = useSpring(normY, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const updatePointerCapability = () => {
      setIsFinePointer(mediaQuery.matches && !prefersReducedMotion);
    };

    updatePointerCapability();
    mediaQuery.addEventListener("change", updatePointerCapability);

    return () => {
      mediaQuery.removeEventListener("change", updatePointerCapability);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      clientX.set(e.clientX);
      clientY.set(e.clientY);

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      normX.set((e.clientX / vw) * 2 - 1);
      normY.set((e.clientY / vh) * 2 - 1);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [isFinePointer, clientX, clientY, normX, normY]);

  return (
    <PointerContext.Provider
      value={{
        clientX,
        clientY,
        normX,
        normY,
        smoothNormX,
        smoothNormY,
        isFinePointer,
        prefersReducedMotion,
      }}
    >
      {children}
    </PointerContext.Provider>
  );
}

export function usePointerMotion() {
  const ctx = useContext(PointerContext);
  if (!ctx) {
    throw new Error("usePointerMotion must be used within a PointerProvider");
  }
  return ctx;
}
