"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePointerMotion } from "./MotionContext";

function CrosshairMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.5 0V13M0 6.5H13"
        stroke="#6B6A62"
        strokeWidth="0.85"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function PaperTextureLayer() {
  const { smoothNormX, smoothNormY, isFinePointer, prefersReducedMotion } =
    usePointerMotion();
  const { scrollY } = useScroll();

  const limeStripY = useTransform(scrollY, [0, 700], [0, -28]);
  const limeStripPointerY = useTransform(smoothNormY, [-1, 1], [-5, 5]);
  const crosshairX = useTransform(smoothNormX, [-1, 1], [-3, 3]);
  const crosshairY = useTransform(smoothNormY, [-1, 1], [-3, 3]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none transform-gpu"
    >
      {/* Warm paper base & subtle vignette (kept stable) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #F8F6F0 0%, #F3F0E6 65%, #EAE6DA 100%)",
        }}
      />

      {/* Diagonal torn-paper sheet layers (lightweight paths without expensive full-screen SVG filters) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {/* Subtle upper-right torn paper ridge */}
        <path
          d="M 520,380 L 580,355 L 645,332 L 710,305 L 775,282 L 835,256 L 900,235 L 965,204 L 1030,178 L 1095,152 L 1160,136 L 1225,112 L 1295,108 L 1365,92 L 1440,68 L 1440,0 L 0,0 L 0,748 Z"
          fill="#F5F3EB"
          fillOpacity="0.55"
        />
        {/* Soft shadow lip under upper-right tear */}
        <path
          d="M 540,375 L 585,356 L 645,335 L 710,308 L 775,285 L 835,259 L 900,238 L 965,207 L 1030,181 L 1095,155 L 1160,139 L 1225,115 L 1295,111 L 1365,95 L 1440,71"
          fill="none"
          stroke="#171713"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.045"
        />
        <path
          d="M 540,372 L 585,353 L 645,332 L 710,305 L 775,282 L 835,256 L 900,235 L 965,204 L 1030,178 L 1095,152 L 1160,136 L 1225,112 L 1295,108 L 1365,92 L 1440,68"
          fill="none"
          stroke="#FCFBF7"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />

        {/* Subtle diagonal crease from top-center towards upper-right */}
        <path
          d="M 725,44 L 830,105 L 960,180"
          fill="none"
          stroke="#DEDAD0"
          strokeWidth="1.2"
          opacity="0.65"
        />

        {/* Main diagonal torn-paper band across lower-middle */}
        <path
          d="M 0,762 L 65,750 L 130,736 L 195,725 L 265,716 L 335,698 L 410,694 L 485,682 L 560,670 L 635,672 L 710,654 L 785,638 L 860,624 L 930,602 L 995,568 L 1065,528 L 1135,495 L 1205,462 L 1275,425 L 1350,390 L 1440,342 L 1440,0 L 0,0 Z"
          fill="#F6F4EC"
          fillOpacity="0.45"
        />
        {/* Soft shadow lip under main diagonal tear */}
        <path
          d="M 0,766 L 65,754 L 130,740 L 195,729 L 265,720 L 335,702 L 410,698 L 485,686 L 560,674 L 635,676 L 710,658 L 785,642 L 860,628 L 930,606 L 995,572 L 1065,532 L 1135,499 L 1205,466 L 1275,429 L 1350,394 L 1440,346"
          fill="none"
          stroke="#171713"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.055"
        />
        <path
          d="M 0,762 L 65,750 L 130,736 L 195,725 L 265,716 L 335,698 L 410,694 L 485,682 L 560,670 L 635,672 L 710,654 L 785,638 L 860,624 L 930,602 L 995,568 L 1065,528 L 1135,495 L 1205,462 L 1275,425 L 1350,390 L 1440,342"
          fill="none"
          stroke="#FDFCF8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </svg>

      {/* Far-left peeking torn acid-lime paper strip with gentle scroll & pointer response */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : limeStripY,
        }}
        className="absolute left-0 top-[11%] h-[34%] w-[22px] sm:w-[34px] will-change-transform"
      >
        <motion.svg
          viewBox="0 0 60 360"
          preserveAspectRatio="none"
          style={{ y: isFinePointer ? limeStripPointerY : 0 }}
          className="h-full w-full torn-shadow"
        >
          <path
            d="M0,0 L42,8 L36,38 L46,72 L38,110 L44,152 L34,195 L28,238 L18,278 L12,320 L0,355 Z"
            fill="#C2E400"
          />
          <path
            d="M42,8 L36,38 L46,72 L38,110 L44,152 L34,195 L28,238 L18,278 L12,320 L0,355"
            fill="none"
            stroke="#E4F56E"
            strokeWidth="2"
            opacity="0.7"
          />
        </motion.svg>
      </motion.div>

      {/* Stable paper grain overlay */}
      <div className="paper-grain absolute inset-0 opacity-90" />

      {/* Four corner L-shaped registration marks */}
      <div className="absolute left-3 top-3 h-3 w-3 border-l border-t border-[#5E5E56]/70 sm:left-4 sm:top-4" />
      <div className="absolute right-3 top-3 h-3 w-3 border-r border-t border-[#5E5E56]/70 sm:right-4 sm:top-4" />
      <div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#5E5E56]/70 sm:bottom-4 sm:left-4" />
      <div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#5E5E56]/70 sm:bottom-4 sm:right-4" />

      {/* Restrained crosshair registration marks with subtle pointer drift */}
      <motion.div
        style={{
          x: isFinePointer ? crosshairX : 0,
          y: isFinePointer ? crosshairY : 0,
        }}
        className="absolute inset-0 will-change-transform"
      >
        <CrosshairMark className="absolute left-[7%] top-[17%] hidden sm:block" />
        <CrosshairMark className="absolute left-[12%] top-[58%] hidden md:block" />
        <CrosshairMark className="absolute left-[16.5%] top-[72%] hidden md:block" />
        <CrosshairMark className="absolute right-[20%] top-[35%] hidden md:block" />
        <CrosshairMark className="absolute right-[2.2%] top-[24%] hidden sm:block" />
        <CrosshairMark className="absolute right-[2.2%] top-[71%] hidden sm:block" />
      </motion.div>
    </div>
  );
}
