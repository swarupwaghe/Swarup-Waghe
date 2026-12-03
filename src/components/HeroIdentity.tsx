"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePointerMotion } from "./MotionContext";

export function HeroIdentity() {
  const { smoothNormX, smoothNormY, isFinePointer, prefersReducedMotion } =
    usePointerMotion();
  const { scrollY } = useScroll();

  // Coordinated scroll-linked parallax speeds for hero layers
  const taglineScrollY = useTransform(scrollY, [0, 600], [0, -32]);
  const identityScrollY = useTransform(scrollY, [0, 600], [0, -18]);
  const limeShapeScrollY = useTransform(scrollY, [0, 600], [0, -42]);
  const heroOpacity = useTransform(scrollY, [0, 520], [1, 0.25]);

  // Subtle pointer depth on the slanted lime accent
  const limePointerX = useTransform(smoothNormX, [-1, 1], [-5, 5]);
  const limePointerY = useTransform(smoothNormY, [-1, 1], [-4, 4]);

  return (
    <motion.section
      aria-label="Introduction and Identity"
      style={{ opacity: prefersReducedMotion ? 1 : heroOpacity }}
      className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 py-8 sm:px-10 md:py-4 lg:px-14"
    >
      {/* Upper-left introductory tagline */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : taglineScrollY }}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 max-w-[320px] sm:mb-12 md:mb-6 md:ml-[5%] lg:ml-[7%]"
      >
        <p className="font-display text-[21px] font-bold italic leading-[1.12] tracking-[0.02em] text-[#171713] sm:text-[25px] lg:text-[27px]">
          INDEPENDENTLY CURIOUS.
          <br />
          CONSTANTLY{" "}
          <span className="relative inline-block px-1">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.45,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-0 bottom-0.5 top-1 -z-10 origin-left -rotate-[1.2deg] bg-[#C4E600]"
              style={{
                clipPath:
                  "polygon(2% 14%, 25% 4%, 60% 10%, 98% 2%, 100% 88%, 74% 96%, 35% 90%, 0% 96%)",
              }}
            />
            BUILDING.
          </span>
        </p>

        {/* Small hand-drawn curved arrow drawing in toward the central lockup */}
        <div className="mt-2.5 pl-[130px] sm:pl-[175px] md:pl-[195px]">
          <svg
            width="62"
            height="46"
            viewBox="0 0 62 46"
            fill="none"
            aria-hidden="true"
            className="text-[#171713]"
          >
            <motion.path
              d="M3 4 C 24 6, 44 18, 56 41"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: 0.55, delay: 0.38, ease: "easeOut" },
                opacity: { duration: 0.2, delay: 0.38 },
              }}
            />
            <motion.path
              d="M 46 37 L 56.5 42 L 57.5 30.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.72 }}
            />
          </svg>
        </div>
      </motion.div>

      {/* Main central identity lockup */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : identityScrollY }}
        className="mx-auto flex w-full max-w-[920px] flex-col items-start justify-center gap-6 md:flex-row md:items-center md:gap-8 lg:gap-10"
      >
        {/* Name + Slanted Lime Geometric Shape */}
        <div className="relative inline-flex items-center pr-6 sm:pr-8">
          {/* Slanted lime-green parallelogram with scroll & subtle pointer parallax */}
          <motion.div
            aria-hidden="true"
            style={{
              x: isFinePointer ? limePointerX : 0,
              y: prefersReducedMotion ? 0 : limeShapeScrollY,
            }}
            initial={{
              opacity: prefersReducedMotion ? 1 : 0,
              x: prefersReducedMotion ? 0 : 18,
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute -bottom-3 right-0 top-[-14px] w-[108px] sm:w-[126px] lg:w-[138px]"
          >
            <motion.div
              style={{ y: isFinePointer ? limePointerY : 0 }}
              className="h-full w-full -skew-x-[22deg] bg-[#C5E600]"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 font-display text-[42px] font-black italic uppercase leading-[0.88] tracking-[-0.015em] text-[#171713] sm:text-[48px] lg:text-[54px]"
          >
            SWARUP
            <br />
            WAGHE
          </motion.h1>
        </div>

        {/* Thin vertical divider (horizontal on mobile) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleY: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] w-16 origin-top bg-[#77776F]/70 md:h-[54px] md:w-[1px]"
        />

        {/* Supporting role + discipline tags + checkered accent */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-5 sm:gap-7"
        >
          <div>
            <p className="font-display text-[19px] font-bold uppercase leading-[1.08] tracking-[0.045em] text-[#171713] sm:text-[21px] lg:text-[23px]">
              SOFTWARE ENGINEERING STUDENT
            </p>
            <p className="mt-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2F2F2A] sm:text-[11.5px]">
              TECHNOLOGY &middot; AI &middot; CREATIVE PROBLEM-SOLVING
            </p>
          </div>

          {/* Small motorsport checkered graphic */}
          <div
            aria-hidden="true"
            className="grid grid-cols-3 gap-0 -skew-x-[22deg] opacity-90"
          >
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            <span className="h-[8px] w-[11px] bg-transparent" />
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            <span className="h-[8px] w-[11px] bg-transparent" />
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            <span className="h-[8px] w-[11px] bg-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
