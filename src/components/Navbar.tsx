"use client";

import React from "react";
import { motion } from "framer-motion";
import { Magnetic } from "./Magnetic";
import { usePointerMotion } from "./MotionContext";

const NAV_ITEMS = [
  { label: "WORK", href: "#work", active: true },
  { label: "ABOUT", href: "#about", active: false },
  { label: "CONTACT", href: "#contact", active: false },
];

export function Navbar() {
  const { prefersReducedMotion } = usePointerMotion();

  return (
    <motion.header
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex w-full items-center justify-between px-6 pt-5 sm:px-10 sm:pt-7 lg:px-14"
    >
      {/* Top-left compact SW/ logo with subtle magnetic attraction */}
      <Magnetic strength={0.22}>
        <a
          href="#"
          aria-label="Swarup Waghe Home"
          className="group inline-flex items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171713]"
        >
          <span className="font-display text-[23px] font-black italic tracking-[-0.03em] text-[#171713] sm:text-[26px] leading-none transition-transform duration-200 group-hover:translate-x-[1px]">
            SW
          </span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[19px] w-[7px] -skew-x-[22deg] bg-[#C4E600] transition-transform duration-200 group-hover:scale-y-110 group-hover:skew-x-[-26deg] sm:h-[22px] sm:w-[8px]"
          />
        </a>
      </Magnetic>

      {/* Center horizontal divider with circular crosshair */}
      <div
        aria-hidden="true"
        className="mx-5 hidden flex-1 items-center sm:flex md:mx-8 lg:mx-14"
      >
        <motion.div
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] flex-1 origin-left bg-[#77776F]/65"
        />
        <motion.div
          initial={{ opacity: 0, rotate: prefersReducedMotion ? 0 : -45 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-3 flex items-center justify-center"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            className="text-[#4A4A43]"
          >
            <circle
              cx="11"
              cy="11"
              r="5.5"
              stroke="currentColor"
              strokeWidth="0.95"
            />
            <path
              d="M11 1.5V20.5M1.5 11H20.5"
              stroke="currentColor"
              strokeWidth="0.95"
              strokeLinecap="square"
            />
            <circle cx="11" cy="11" r="1.1" fill="currentColor" />
          </svg>
        </motion.div>
        <motion.div
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] flex-1 origin-right bg-[#77776F]/65"
        />
      </div>

      {/* Top-right navigation links with magnetic hover & animated underline */}
      <nav aria-label="Primary Navigation">
        <ul className="flex items-center gap-5 sm:gap-8 lg:gap-11">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Magnetic strength={0.2}>
                <a
                  href={item.href}
                  className="group relative inline-block font-display text-[15px] font-semibold tracking-[0.14em] text-[#171713] transition-transform duration-200 hover:-translate-y-[1px] sm:text-[17px]"
                >
                  {item.label}
                  {/* Rough lime underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#C4E600] transition-transform duration-250 ease-out ${
                      item.active
                        ? "scale-x-100 -rotate-[1deg] group-hover:scale-x-105"
                        : "scale-x-0 -rotate-[1deg] group-hover:scale-x-100"
                    }`}
                    style={{
                      clipPath:
                        "polygon(0% 35%, 18% 0%, 45% 25%, 72% 5%, 100% 30%, 96% 100%, 60% 80%, 28% 100%, 2% 85%)",
                    }}
                  />
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
