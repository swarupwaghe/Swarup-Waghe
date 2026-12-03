"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePointerMotion } from "./MotionContext";

interface ProjectChapterDividerProps {
  fromNumber: string;
  toNumber: string;
  nextLabel: string;
}

export function ProjectChapterDivider({
  fromNumber,
  toNumber,
  nextLabel,
}: ProjectChapterDividerProps) {
  const { prefersReducedMotion } = usePointerMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.15, 0.65], [0, 1]);
  const limeSweepX = useTransform(scrollYProgress, [0.1, 0.8], ["-18%", "12%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 overflow-hidden px-6 py-14 sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="relative flex items-center justify-between gap-4">
          {/* Oversized animated chapter numbering */}
          <motion.div
            style={{ y: prefersReducedMotion ? 0 : numberY }}
            className="flex items-baseline gap-2 font-display text-[36px] font-black italic tracking-tight text-[#171713]/80 sm:text-[48px]"
          >
            <span className="text-[#77776F]">{fromNumber}</span>
            <span className="text-[20px] not-italic text-[#77776F]">/</span>
            <span className="text-[#171713]">{toNumber}</span>
          </motion.div>

          {/* Horizontal editorial divider with lime sweep */}
          <div className="relative h-[1px] flex-1 bg-[#D8D5CB]">
            <motion.div
              style={{ scaleX: prefersReducedMotion ? 1 : lineScale }}
              className="h-full w-full origin-left bg-[#171713]/65"
            />
            <motion.div
              style={{ x: prefersReducedMotion ? 0 : limeSweepX }}
              className="absolute -top-[3px] left-1/3 h-[7px] w-14 -skew-x-[22deg] bg-[#C4E600]"
            />
          </div>

          {/* Short chapter reveal */}
          <motion.span
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[13px] font-bold tracking-[0.18em] text-[#77776F] uppercase sm:text-[14px]"
          >
            {nextLabel}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
