"use client";

import React from "react";
import { motion } from "framer-motion";

export function HeroIdentity() {
  return (
    <section
      aria-label="Introduction and Identity"
      className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 py-8 sm:px-10 md:py-4 lg:px-14"
    >
      {/* Upper-left introductory tagline */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 max-w-[320px] sm:mb-12 md:mb-6 md:ml-[5%] lg:ml-[7%]"
      >
        <p className="font-display text-[21px] font-bold italic leading-[1.12] tracking-[0.02em] text-[#171713] sm:text-[25px] lg:text-[27px]">
          INDEPENDENTLY CURIOUS.
          <br />
          CONSTANTLY{" "}
          <span className="relative inline-block px-1">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0.5 top-1 -z-10 -rotate-[1.2deg] bg-[#C4E600]"
              style={{
                clipPath:
                  "polygon(2% 14%, 25% 4%, 60% 10%, 98% 2%, 100% 88%, 74% 96%, 35% 90%, 0% 96%)",
              }}
            />
            BUILDING.
          </span>
        </p>

        {/* Small hand-drawn curved arrow pointing toward the central lockup */}
        <div className="mt-2.5 pl-[130px] sm:pl-[175px] md:pl-[195px]">
          <svg
            width="62"
            height="46"
            viewBox="0 0 62 46"
            fill="none"
            aria-hidden="true"
            className="text-[#171713]"
          >
            <path
              d="M3 4 C 24 6, 44 18, 56 41"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d="M 46 37 L 56.5 42 L 57.5 30.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>

      {/* Main central identity lockup */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-[920px] flex-col items-start justify-center gap-6 md:flex-row md:items-center md:gap-8 lg:gap-10"
      >
        {/* Name + Slanted Lime Geometric Shape */}
        <div className="relative inline-flex items-center pr-6 sm:pr-8">
          {/* Slanted lime-green parallelogram behind right portion of name */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 right-0 top-[-14px] w-[108px] -skew-x-[22deg] bg-[#C5E600] sm:w-[126px] lg:w-[138px]"
          />

          <h1 className="relative z-10 font-display text-[42px] font-black italic uppercase leading-[0.88] tracking-[-0.015em] text-[#171713] sm:text-[48px] lg:text-[54px]">
            SWARUP
            <br />
            WAGHE
          </h1>
        </div>

        {/* Thin vertical divider (horizontal on mobile) */}
        <div
          aria-hidden="true"
          className="h-[1px] w-16 bg-[#77776F]/70 md:h-[54px] md:w-[1px]"
        />

        {/* Supporting role + discipline tags + checkered accent */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-7">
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
            {/* Row 1 */}
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            <span className="h-[8px] w-[11px] bg-transparent" />
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            {/* Row 2 */}
            <span className="h-[8px] w-[11px] bg-transparent" />
            <span className="h-[8px] w-[11px] bg-[#171713]" />
            <span className="h-[8px] w-[11px] bg-transparent" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
