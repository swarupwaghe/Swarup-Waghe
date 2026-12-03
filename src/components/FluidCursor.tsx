"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerMotion } from "./MotionContext";

export function FluidCursor() {
  const { clientX, clientY, isFinePointer } = usePointerMotion();
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);

  // Motion values updated in rAF for velocity-based organic squash & stretch
  const angleMV = useMotionValue(0);
  const scaleXMV = useMotionValue(1);
  const scaleYMV = useMotionValue(1);

  const smoothAngle = useSpring(angleMV, { stiffness: 320, damping: 28 });
  const smoothScaleX = useSpring(scaleXMV, { stiffness: 300, damping: 22 });
  const smoothScaleY = useSpring(scaleYMV, { stiffness: 300, damping: 22 });

  // Tight spring for primary lime cursor dot
  const dotX = useSpring(clientX, { stiffness: 820, damping: 38, mass: 0.2 });
  const dotY = useSpring(clientY, { stiffness: 820, damping: 38, mass: 0.2 });

  // Smooth spring-lagged secondary trailing fluid membrane
  const ringX = useSpring(clientX, { stiffness: 155, damping: 20, mass: 0.6 });
  const ringY = useSpring(clientY, { stiffness: 155, damping: 20, mass: 0.6 });

  const stateRef = useRef({
    prevX: 0,
    prevY: 0,
    vx: 0,
    vy: 0,
    speed: 0,
    phase: 0,
  });

  useEffect(() => {
    if (!isFinePointer) return;

    document.documentElement.classList.add("cursor-none");
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      const s = stateRef.current;
      const dx = e.clientX - s.prevX;
      const dy = e.clientY - s.prevY;
      s.prevX = e.clientX;
      s.prevY = e.clientY;
      s.vx = s.vx * 0.55 + dx * 0.45;
      s.vy = s.vy * 0.55 + dy * 0.45;
      s.speed = Math.min(36, Math.hypot(s.vx, s.vy));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], [data-cursor='interactive']")
      );
      setIsInteractive(interactive);
    };

    const tick = () => {
      const s = stateRef.current;
      s.phase += 0.045;
      s.vx *= 0.86;
      s.vy *= 0.86;
      s.speed *= 0.88;

      // Velocity-driven squash & stretch along pointer direction
      if (s.speed > 0.6) {
        const angleDeg = (Math.atan2(s.vy, s.vx) * 180) / Math.PI;
        const stretch = Math.min(0.42, s.speed * 0.016);
        angleMV.set(angleDeg);
        scaleXMV.set(1 + stretch);
        scaleYMV.set(1 - stretch * 0.48);
      } else {
        // Gentle organic idle breathing
        const breathe = Math.sin(s.phase) * 0.035;
        scaleXMV.set(1 + breathe);
        scaleYMV.set(1 - breathe);
      }

      // Medium-intensity SVG liquid distortion
      if (displacementRef.current && turbulenceRef.current) {
        const warpScale = 3.5 + s.speed * 0.68;
        const freq = 0.03 + Math.sin(s.phase * 0.7) * 0.005;
        displacementRef.current.setAttribute("scale", warpScale.toFixed(2));
        turbulenceRef.current.setAttribute(
          "baseFrequency",
          `${freq.toFixed(4)} ${(freq * 1.18).toFixed(4)}`
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerenter", handleEnter);
    document.addEventListener("mouseover", handleOver, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("cursor-none");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerenter", handleEnter);
      document.removeEventListener("mouseover", handleOver);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, visible, angleMV, scaleXMV, scaleYMV]);

  if (!isFinePointer) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* SVG liquid distortion filter */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter
            id="cursor-liquid-filter"
            x="-45%"
            y="-45%"
            width="190%"
            height="190%"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.03 0.035"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="3.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Secondary trailing fluid membrane with velocity squash/stretch */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          rotate: smoothAngle,
          scaleX: smoothScaleX,
          scaleY: smoothScaleY,
          filter: "url(#cursor-liquid-filter)",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isInteractive ? 1.45 : 1,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: "spring", stiffness: 260, damping: 20 },
        }}
        className="fixed left-0 top-0 h-11 w-11"
      >
        <svg viewBox="0 0 44 44" className="h-full w-full overflow-visible">
          <path
            d="M22 3 C 33 2.5, 41.5 11, 41 22 C 40.5 33, 32 41.5, 22 41 C 11 40.5, 2.5 32, 3 22 C 3.5 11, 11 3.5, 22 3 Z"
            fill="rgba(196, 230, 0, 0.14)"
            stroke="rgba(23, 23, 19, 0.52)"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>

      {/* Primary small lime cursor */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isInteractive ? 0.6 : 1,
        }}
        transition={{
          opacity: { duration: 0.15 },
          scale: { type: "spring", stiffness: 360, damping: 24 },
        }}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#B9D900] ring-1 ring-[#171713]/45"
      />
    </div>
  );
}
