import React from "react";
import { PointerProvider } from "@/components/MotionContext";
import { FluidCursor } from "@/components/FluidCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PaperTextureLayer } from "@/components/PaperTextureLayer";
import { TopographicContours } from "@/components/TopographicContours";
import { Navbar } from "@/components/Navbar";
import { HeroIdentity } from "@/components/HeroIdentity";
import { HeroFooter } from "@/components/HeroFooter";

export default function Home() {
  return (
    <PointerProvider>
      <ScrollProgress />
      <FluidCursor />
      <div className="relative flex min-h-[140dvh] w-full flex-col bg-[#F5F3EB] text-[#171713]">
        <PaperTextureLayer />
        <TopographicContours />

        {/* Sticky full-viewport editorial hero driven by natural browser scroll */}
        <main className="sticky top-0 z-10 flex h-dvh w-full flex-col justify-between overflow-hidden">
          <Navbar />
          <HeroIdentity />
          <HeroFooter />
        </main>
      </div>
    </PointerProvider>
  );
}
