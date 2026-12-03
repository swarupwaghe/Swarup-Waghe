"use client";

import React from "react";
import { motion } from "framer-motion";

export function TopographicContours() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Upper-right topographic contour lines */}
      <motion.svg
        viewBox="0 0 380 280"
        fill="none"
        className="absolute -right-6 top-[9%] w-[200px] sm:w-[270px] lg:w-[340px] opacity-65"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M 15,28 C 35,88 78,132 135,168 C 192,204 228,255 315,268 C 355,274 375,255 385,230"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M 48,18 C 70,74 108,118 162,150 C 216,182 250,232 325,244 C 358,250 375,232 385,205"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M 85,10 C 106,62 142,102 192,130 C 242,158 272,205 335,216 C 362,220 378,200 385,175"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M 124,4 C 144,48 175,85 220,110 C 265,135 292,178 345,186 C 366,189 378,172 385,150"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M 168,0 C 185,36 212,68 250,88 C 288,108 310,145 352,152 C 368,154 378,140 385,120"
          stroke="#5A5951"
          strokeWidth="0.8"
        />
        <path
          d="M 216,0 C 232,26 254,50 284,65 C 314,80 330,110 362,115"
          stroke="#5A5951"
          strokeWidth="0.75"
        />
      </motion.svg>

      {/* Lower-left topographic contour lines */}
      <motion.svg
        viewBox="0 0 240 280"
        fill="none"
        className="absolute -left-4 top-[47%] w-[130px] sm:w-[175px] lg:w-[215px] opacity-65"
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M -10,15 C 38,12 88,28 112,68 C 136,108 115,138 142,168 C 169,198 158,242 108,262 C 62,280 18,268 -10,252"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M -10,40 C 32,38 72,50 92,84 C 112,118 96,144 120,170 C 144,196 134,230 92,246 C 54,260 15,250 -10,236"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M -10,66 C 26,64 56,74 72,102 C 88,130 76,152 96,174 C 116,196 108,220 74,232 C 42,242 10,234 -10,220"
          stroke="#5A5951"
          strokeWidth="0.85"
        />
        <path
          d="M -10,94 C 18,92 40,100 52,122 C 64,144 56,162 72,180 C 88,198 80,212 54,218 C 28,224 5,216 -10,204"
          stroke="#5A5951"
          strokeWidth="0.8"
        />
        <path
          d="M -10,124 C 12,122 26,128 34,144 C 42,160 36,174 48,186 C 60,198 50,204 32,206 C 14,208 0,200 -10,190"
          stroke="#5A5951"
          strokeWidth="0.75"
        />
      </motion.svg>

      {/* Bottom-right subtle topographic contour lines */}
      <motion.svg
        viewBox="0 0 360 120"
        fill="none"
        className="absolute -bottom-2 -right-4 w-[190px] sm:w-[270px] lg:w-[340px] opacity-55"
        animate={{ x: [0, -2, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M 10,125 C 65,78 135,58 205,65 C 265,71 315,52 365,24"
          stroke="#5A5951"
          strokeWidth="0.8"
        />
        <path
          d="M 55,125 C 102,88 158,74 220,80 C 272,85 318,70 365,45"
          stroke="#5A5951"
          strokeWidth="0.8"
        />
        <path
          d="M 105,125 C 142,98 188,88 238,94 C 280,98 320,86 365,68"
          stroke="#5A5951"
          strokeWidth="0.75"
        />
        <path
          d="M 155,125 C 185,108 220,102 258,106 C 292,110 326,102 365,90"
          stroke="#5A5951"
          strokeWidth="0.7"
        />
      </motion.svg>
    </div>
  );
}
