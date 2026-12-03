"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { usePointerMotion } from "./MotionContext";

export function ProjectsIntro() {
  const { prefersReducedMotion } = usePointerMotion();

  return (
    <section
      id="work"
      aria-label="Selected Work Introduction"
      className="relative z-10 w-full border-t border-[#D8D5CB] px-6 pb-14 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:px-14 lg:pt-32"
    >
      <div className="relative mx-auto max-w-[1360px]">
        {/* Subtle decorative background index */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 0.14, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[110px] font-black italic leading-none text-[#77776F] sm:text-[150px] lg:text-[190px]"
        >
          02
        </motion.span>

        {/* Small label + hairline */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3.5"
        >
          <span className="inline-block h-3.5 w-1.5 -skew-x-[22deg] bg-[#C4E600]" />
          <span className="font-display text-[13px] font-bold tracking-[0.18em] text-[#77776F] uppercase sm:text-[14px]">
            02 / SELECTED WORK
          </span>
          <motion.div
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1px] max-w-[260px] flex-1 origin-left bg-[#D8D5CB]"
          />
        </motion.div>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-[46px] font-black italic uppercase leading-[0.9] tracking-[-0.015em] text-[#171713] sm:text-[62px] lg:text-[74px]"
        >
          THINGS I&apos;VE{" "}
          <span className="relative inline-block px-1">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-0 bottom-1 top-2 -z-10 origin-left -rotate-[1deg] bg-[#C4E600]"
              style={{
                clipPath:
                  "polygon(2% 14%, 25% 4%, 60% 10%, 98% 2%, 100% 88%, 74% 96%, 35% 90%, 0% 96%)",
              }}
            />
            BUILT.
          </span>
        </motion.h2>

        {/* Supporting text & scroll cue */}
        <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <motion.p
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-lg font-sans text-sm font-medium leading-relaxed text-[#383832] sm:text-base"
          >
            Ideas, experiments and projects brought to life through code,
            curiosity and collaboration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-[#77776F]"
          >
            <span>SCROLL THROUGH CHAPTERS</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#171713]" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
