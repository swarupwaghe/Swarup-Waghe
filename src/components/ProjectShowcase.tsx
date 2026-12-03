"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  MotionValue,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectChapter, ProjectItem } from "@/data/projects";
import { Magnetic } from "./Magnetic";
import { usePointerMotion } from "./MotionContext";
import { ProjectChapterDivider } from "./ProjectChapterDivider";

function getChapterWindow(index: number, total: number) {
  const seg = 1 / total;
  const overlap = 0.08;
  const start = index * seg;
  const end = (index + 1) * seg;

  return {
    enterStart: index === 0 ? 0 : Math.max(0, start - overlap),
    enterEnd: index === 0 ? 0.001 : Math.min(1, start + overlap),
    exitStart: index === total - 1 ? 0.999 : Math.max(0, end - overlap),
    exitEnd: index === total - 1 ? 1 : Math.min(1, end + overlap),
  };
}

function StickyChapterVisual({
  chapter,
  index,
  total,
  progress,
  prefersReducedMotion,
}: {
  chapter: ProjectChapter;
  index: number;
  total: number;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean;
}) {
  const { enterStart, enterEnd, exitStart, exitEnd } = getChapterWindow(
    index,
    total
  );

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, exitStart, exitEnd]
      : isLast
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const scale = useTransform(
    progress,
    isFirst
      ? [0, exitStart, exitEnd]
      : isLast
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    isFirst
      ? [1, 1, 1.025]
      : isLast
      ? [0.96, 1, 1]
      : [0.96, 1, 1, 1.025]
  );

  const y = useTransform(
    progress,
    isFirst
      ? [0, exitStart, exitEnd]
      : isLast
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    isFirst ? [0, 0, -22] : isLast ? [26, 0, 0] : [26, 0, 0, -22]
  );

  return (
    <motion.div
      style={{
        opacity,
        scale: prefersReducedMotion ? 1 : scale,
        y: prefersReducedMotion ? 0 : y,
      }}
      className="absolute inset-0 flex items-center justify-center p-2 sm:p-3"
    >
      <Image
        src={chapter.image}
        alt={chapter.alt}
        width={chapter.width}
        height={chapter.height}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </motion.div>
  );
}

function StickyChapterCaption({
  chapter,
  index,
  total,
  progress,
  prefersReducedMotion,
}: {
  chapter: ProjectChapter;
  index: number;
  total: number;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean;
}) {
  const { enterStart, enterEnd, exitStart, exitEnd } = getChapterWindow(
    index,
    total
  );

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, exitStart, exitEnd]
      : isLast
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    isFirst
      ? [0, exitStart, exitEnd]
      : isLast
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    isFirst ? [0, 0, -10] : isLast ? [12, 0, 0] : [12, 0, 0, -10]
  );

  return (
    <motion.div
      style={{
        opacity,
        y: prefersReducedMotion ? 0 : y,
      }}
      className="absolute inset-0 flex flex-col justify-start"
    >
      <div className="flex items-center gap-2.5">
        <span className="font-display text-[13px] font-bold tracking-[0.16em] text-[#171713] uppercase">
          {chapter.step} / {chapter.label}
        </span>
      </div>
      <p className="mt-2 font-sans text-sm leading-relaxed text-[#383832]">
        {chapter.caption}
      </p>
    </motion.div>
  );
}

function ProjectChapterSection({ project }: { project: ProjectItem }) {
  const { prefersReducedMotion } = usePointerMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  // Gentle parallax on the oversized decorative project number
  const bgNumY = useTransform(smoothProgress, [0, 1], [35, -35]);
  // Progressive reveal of contribution & live link as reader advances
  const detailOpacity = useTransform(smoothProgress, [0.15, 0.5], [0.55, 1]);

  const heightClass =
    project.chapters.length >= 3 ? "lg:h-[290vh]" : "lg:h-[220vh]";

  return (
    <article
      ref={sectionRef}
      aria-label={`Project ${project.number}: ${project.title}`}
      className={`relative z-10 w-full ${heightClass}`}
    >
      {/* DESKTOP STICKY EXHIBITION STAGE */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-full lg:items-center lg:px-14">
        <div className="relative mx-auto grid w-full max-w-[1360px] grid-cols-12 items-center gap-10">
          {/* Subtle oversized decorative number */}
          <motion.span
            aria-hidden="true"
            style={{ y: prefersReducedMotion ? 0 : bgNumY }}
            className="pointer-events-none absolute -left-4 -top-16 select-none font-display text-[150px] font-black italic leading-none text-[#77776F]/10"
          >
            {project.number}
          </motion.span>

          {/* Left Narrative Column */}
          <div className="col-span-5 flex flex-col justify-center">
            {/* Project index & category */}
            <div className="flex items-center gap-3">
              <span className="inline-block h-3 w-1.5 -skew-x-[22deg] bg-[#C4E600]" />
              <span className="font-display text-[13px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
                PROJECT {project.number} &mdash; {project.category}
              </span>
            </div>

            {/* Project Title with slanted lime accent */}
            <div className="relative mt-3 inline-flex w-fit items-center pr-6">
              <div
                aria-hidden="true"
                className="absolute -bottom-1 right-0 top-0 w-[86px] -skew-x-[22deg] bg-[#C4E600]"
              />
              <h3 className="relative z-10 font-display text-[52px] font-black italic uppercase leading-[0.88] tracking-[-0.015em] text-[#171713] xl:text-[60px]">
                {project.title}
              </h3>
            </div>

            {/* Short description */}
            <p className="mt-5 font-sans text-[14.5px] font-medium leading-relaxed text-[#2F2F2A]">
              {project.description}
            </p>

            {/* Scroll-linked project progress indicator */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-display text-[11px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
                <span>CHAPTER PROGRESS</span>
                <span>
                  01 &mdash; 0{project.chapters.length}
                </span>
              </div>
              <div className="mt-2 h-[3px] w-full bg-[#D8D5CB]">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left bg-[#B9D900]"
                />
              </div>
            </div>

            {/* Scroll-driven chapter narrative beats */}
            <div className="relative mt-5 h-[96px]">
              {project.chapters.map((chapter, idx) => (
                <StickyChapterCaption
                  key={chapter.id}
                  chapter={chapter}
                  index={idx}
                  total={project.chapters.length}
                  progress={smoothProgress}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>

            {/* Contribution, Team (if applicable) & Live Link */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : detailOpacity }}
              className="mt-4 border-t border-[#D8D5CB] pt-4"
            >
              <p className="font-display text-[12px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
                {project.contributionLabel}
              </p>
              <p className="mt-1 font-sans text-[13.5px] font-medium text-[#171713]">
                {project.contributionText}
              </p>

              {project.team && (
                <div className="mt-3">
                  <p className="font-display text-[12px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
                    HACKATHON TEAM
                  </p>
                  <p className="mt-1 font-sans text-[13px] font-medium text-[#353530]">
                    {project.team.join(" · ")}
                  </p>
                </div>
              )}

              <div className="mt-5">
                <Magnetic strength={0.2}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-1.5 font-display text-[16px] font-bold tracking-[0.1em] text-[#171713] uppercase"
                  >
                    <span>VISIT LIVE SITE</span>
                    <ArrowUpRight
                      className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#C4E600] transition-transform duration-200 group-hover:scale-x-105"
                      style={{
                        clipPath:
                          "polygon(0% 40%, 22% 10%, 52% 35%, 80% 5%, 100% 30%, 95% 95%, 55% 80%, 20% 100%, 2% 85%)",
                      }}
                    />
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Right Sticky Visual Exhibition Frame */}
          <div className="col-span-7">
            <div className="relative">
              {/* Subtle editorial corner registration ticks */}
              <div
                aria-hidden="true"
                className="absolute -left-2 -top-2 h-3 w-3 border-l border-t border-[#5E5E56]/70"
              />
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-2 h-3 w-3 border-r border-t border-[#5E5E56]/70"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 h-3 w-3 border-b border-l border-[#5E5E56]/70"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 h-3 w-3 border-b border-r border-[#5E5E56]/70"
              />

              <div
                className={`relative w-full ${project.aspectClass} overflow-hidden border border-[#171713]/20 bg-[#11110F] shadow-[0_18px_40px_rgba(23,23,19,0.12)]`}
              >
                {project.chapters.map((chapter, idx) => (
                  <StickyChapterVisual
                    key={chapter.id}
                    chapter={chapter}
                    index={idx}
                    total={project.chapters.length}
                    progress={smoothProgress}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET NATURAL VERTICAL FLOW */}
      <div className="px-6 py-10 sm:px-10 sm:py-14 lg:hidden">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-3 w-1.5 -skew-x-[22deg] bg-[#C4E600]" />
              <span className="font-display text-[12px] font-bold tracking-[0.15em] text-[#77776F] uppercase sm:text-[13px]">
                PROJECT {project.number} &mdash; {project.category}
              </span>
            </div>

            <div className="relative mt-2.5 inline-flex items-center pr-5">
              <div
                aria-hidden="true"
                className="absolute -bottom-1 right-0 top-0 w-[68px] -skew-x-[22deg] bg-[#C4E600]"
              />
              <h3 className="relative z-10 font-display text-[40px] font-black italic uppercase leading-[0.88] tracking-[-0.015em] text-[#171713] sm:text-[48px]">
                {project.title}
              </h3>
            </div>

            <p className="mt-4 font-sans text-sm font-medium leading-relaxed text-[#2F2F2A]">
              {project.description}
            </p>
          </motion.div>

          {/* Stacked visual chapters */}
          <div className="mt-8 space-y-8">
            {project.chapters.map((chapter) => (
              <motion.figure
                key={chapter.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <div
                  className={`relative w-full ${project.aspectClass} overflow-hidden border border-[#171713]/20 bg-[#11110F] p-1.5 shadow-[0_12px_28px_rgba(23,23,19,0.1)]`}
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.alt}
                    width={chapter.width}
                    height={chapter.height}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption>
                  <span className="font-display text-[12px] font-bold tracking-[0.16em] text-[#171713] uppercase">
                    {chapter.step} / {chapter.label}
                  </span>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#383832] sm:text-sm">
                    {chapter.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Contribution, Team & Live Link */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border-t border-[#D8D5CB] pt-5"
          >
            <p className="font-display text-[12px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
              {project.contributionLabel}
            </p>
            <p className="mt-1 font-sans text-sm font-medium text-[#171713]">
              {project.contributionText}
            </p>

            {project.team && (
              <div className="mt-3">
                <p className="font-display text-[12px] font-bold tracking-[0.16em] text-[#77776F] uppercase">
                  HACKATHON TEAM
                </p>
                <p className="mt-1 font-sans text-xs font-medium text-[#353530] sm:text-sm">
                  {project.team.join(" · ")}
                </p>
              </div>
            )}

            <div className="mt-5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-1.5 font-display text-[16px] font-bold tracking-[0.1em] text-[#171713] uppercase"
              >
                <span>VISIT LIVE SITE</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#C4E600]"
                  style={{
                    clipPath:
                      "polygon(0% 40%, 22% 10%, 52% 35%, 80% 5%, 100% 30%, 95% 95%, 55% 80%, 20% 100%, 2% 85%)",
                  }}
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  return (
    <section aria-label="Featured Projects Exhibition" className="relative z-10">
      {PROJECTS.map((project, index) => (
        <React.Fragment key={project.id}>
          <ProjectChapterSection project={project} />
          {index < PROJECTS.length - 1 && (
            <ProjectChapterDivider
              fromNumber={project.number}
              toNumber={PROJECTS[index + 1].number}
              nextLabel={`NEXT CHAPTER // ${PROJECTS[index + 1].title}`}
            />
          )}
        </React.Fragment>
      ))}

      {/* Smooth closing editorial transition toward upcoming sections */}
      <ProjectChapterDivider
        fromNumber="02"
        toNumber="03"
        nextLabel="NEXT SECTION // ABOUT"
      />
    </section>
  );
}
