import React from "react";
import { PointerProvider } from "@/components/MotionContext";
import { FluidCursor } from "@/components/FluidCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PaperTextureLayer } from "@/components/PaperTextureLayer";
import { TopographicContours } from "@/components/TopographicContours";
import { Navbar } from "@/components/Navbar";
import { HeroIdentity } from "@/components/HeroIdentity";
import { HeroFooter } from "@/components/HeroFooter";
import { ProjectsIntro } from "@/components/ProjectsIntro";
import { ProjectShowcase } from "@/components/ProjectShowcase";

export default function Home() {
  return (
    <PointerProvider>
      <ScrollProgress />
      <FluidCursor />
      <div className="relative flex w-full flex-col overflow-x-clip bg-[#F5F3EB] text-[#171713]">
        <PaperTextureLayer />
        <TopographicContours />

        {/* Full-viewport Editorial Hero */}
        <main className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-hidden">
          <Navbar />
          <HeroIdentity />
          <HeroFooter />
        </main>

        {/* Phase 2: Scroll-Driven Editorial Projects Exhibition */}
        <ProjectsIntro />
        <ProjectShowcase />
      </div>
    </PointerProvider>
  );
}
