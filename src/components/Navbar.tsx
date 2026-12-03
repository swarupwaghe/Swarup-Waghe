"use client";

import React from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "WORK", href: "#work", active: true },
  { label: "ABOUT", href: "#about", active: false },
  { label: "CONTACT", href: "#contact", active: false },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex w-full items-center justify-between px-6 pt-5 sm:px-10 sm:pt-7 lg:px-14"
    >
      {/* Top-left compact SW/ logo */}
      <a
        href="#"
        aria-label="Swarup Waghe Home"
        className="group inline-flex items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171713]"
      >
        <span className="font-display text-[23px] font-black italic tracking-[-0.03em] text-[#171713] sm:text-[26px] leading-none">
          SW
        </span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[19px] w-[7px] -skew-x-[22deg] bg-[#C4E600] transition-transform duration-200 group-hover:scale-y-110 sm:h-[22px] sm:w-[8px]"
        />
      </a>

      {/* Center horizontal divider with circular crosshair */}
      <div
        aria-hidden="true"
        className="mx-5 hidden flex-1 items-center sm:flex md:mx-8 lg:mx-14"
      >
        <div className="h-[1px] flex-1 bg-[#77776F]/65" />
        <div className="mx-3 flex items-center justify-center">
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
        </div>
        <div className="h-[1px] flex-1 bg-[#77776F]/65" />
      </div>

      {/* Top-right navigation links */}
      <nav aria-label="Primary Navigation">
        <ul className="flex items-center gap-5 sm:gap-8 lg:gap-11">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group relative inline-block font-display text-[15px] font-semibold tracking-[0.14em] text-[#171713] transition-colors duration-200 hover:text-[#171713] sm:text-[17px]"
              >
                {item.label}
                {/* Rough lime underline: visible by default on WORK, slides in on hover for others */}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#C4E600] transition-transform duration-200 ${
                    item.active
                      ? "scale-x-100 -rotate-[1deg]"
                      : "scale-x-0 -rotate-[1deg] group-hover:scale-x-100"
                  }`}
                  style={{
                    clipPath:
                      "polygon(0% 35%, 18% 0%, 45% 25%, 72% 5%, 100% 30%, 96% 100%, 60% 80%, 28% 100%, 2% 85%)",
                  }}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
