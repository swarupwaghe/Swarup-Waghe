"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { usePointerMotion } from "./MotionContext";

export function HeroFooter() {
  const { prefersReducedMotion } = usePointerMotion();
  const { scrollY } = useScroll();

  // Oversized 01 responds smoothly to scroll
  const zeroOneY = useTransform(scrollY, [0, 500], [0, -45]);
  const zeroOneScale = useTransform(scrollY, [0, 500], [1, 1.06]);
  const locationY = useTransform(scrollY, [0, 500], [0, -18]);

  return (
    <footer className="relative z-20 mt-auto w-full px-6 pb-6 pt-4 sm:px-10 sm:pb-7 lg:px-14">
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        {/* Bottom-left: Location strip + partially cropped 01 graphic */}
        <motion.div
          initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-start"
        >
          {/* Torn lime-green paper strip location badge */}
          <motion.div
            style={{ y: prefersReducedMotion ? 0 : locationY }}
            className="torn-shadow relative -ml-8 -rotate-[2.5deg] pl-8 pr-6 py-2 sm:-ml-12 sm:pl-12"
          >
            <svg
              viewBox="0 0 240 48"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 2,6 L 35,3 L 85,5 L 140,2 L 195,5 L 234,3 L 238,14 L 233,27 L 237,39 L 228,45 L 178,43 L 122,46 L 68,42 L 18,45 L 3,41 L 1,24 Z"
                fill="#C4E600"
              />
            </svg>
            <div className="relative z-10 flex items-center gap-2">
              <MapPin
                className="h-4 w-4 text-[#171713] stroke-[1.75]"
                aria-hidden="true"
              />
              <span className="font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-[#171713] sm:text-[14px]">
                MUMBAI, INDIA
              </span>
            </div>
          </motion.div>

          {/* Large partially cropped 01 graphic + subtle diagonal stripes */}
          <motion.div
            aria-hidden="true"
            style={{
              y: prefersReducedMotion ? 0 : zeroOneY,
              scale: prefersReducedMotion ? 1 : zeroOneScale,
            }}
            className="pointer-events-none relative -mb-6 mt-2 flex origin-bottom-left items-end select-none sm:-mb-7"
          >
            <span className="font-display text-[104px] font-black italic leading-[0.68] tracking-[-0.04em] text-[#C5E600] sm:text-[148px] lg:text-[178px]">
              01
            </span>
            <div className="mb-1 ml-2 flex items-end gap-2 sm:ml-4 sm:gap-2.5">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="inline-block h-[22px] w-[8px] -skew-x-[24deg] bg-[#9E9C93]/55 sm:h-[30px] sm:w-[11px]"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom-center: Scroll to explore with magnetic pull */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 self-center md:order-2 md:mb-1"
        >
          <Magnetic strength={0.22}>
            <a
              href="#work"
              className="group inline-flex items-center gap-1.5 px-2 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-[#171713] transition-opacity hover:opacity-80 sm:text-[13px]"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </motion.div>

        {/* Bottom-right: Slightly torn-paper social link panel */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 self-stretch sm:self-end md:order-3 md:mb-3"
        >
          <div className="torn-shadow-soft relative -rotate-[0.8deg] px-6 py-4 sm:px-8 sm:py-5">
            {/* Torn off-white paper card background */}
            <svg
              viewBox="0 0 340 76"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 4,4 L 42,2 L 96,4 L 160,1 L 228,4 L 290,2 L 336,5 L 338,24 L 335,46 L 338,68 L 325,73 L 265,71 L 204,74 L 138,71 L 72,74 L 16,72 L 2,67 L 4,40 L 1,18 Z"
                fill="#EFECE2"
              />
              <path
                d="M 4,4 L 42,2 L 96,4 L 160,1 L 228,4 L 290,2 L 336,5"
                fill="none"
                stroke="#FAF8F2"
                strokeWidth="1.5"
                opacity="0.85"
              />
            </svg>

            <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-7">
              <Magnetic strength={0.22}>
                <a
                  href="https://github.com/swarupwaghe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-1 font-display text-[17px] font-bold tracking-[0.06em] text-[#171713] sm:text-[19px]"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight
                    className="h-4 w-4 stroke-[1.8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#C4E600] transition-transform duration-200 group-hover:scale-x-105"
                    style={{
                      clipPath:
                        "polygon(0% 45%, 22% 10%, 52% 35%, 80% 5%, 100% 30%, 95% 95%, 55% 80%, 20% 100%, 2% 85%)",
                    }}
                  />
                </a>
              </Magnetic>

              <span
                aria-hidden="true"
                className="h-6 w-[1px] bg-[#77776F]/60"
              />

              <Magnetic strength={0.22}>
                <a
                  href="https://www.linkedin.com/in/swarup-waghe-b366a0305/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-1 font-display text-[17px] font-bold tracking-[0.06em] text-[#171713] sm:text-[19px]"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight
                    className="h-4 w-4 stroke-[1.8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#C4E600] transition-transform duration-200 group-hover:scale-x-105"
                    style={{
                      clipPath:
                        "polygon(0% 35%, 26% 5%, 58% 30%, 84% 10%, 100% 35%, 94% 95%, 50% 80%, 18% 100%, 2% 85%)",
                    }}
                  />
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
