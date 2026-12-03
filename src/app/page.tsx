import React from "react";
import { PaperTextureLayer } from "@/components/PaperTextureLayer";
import { TopographicContours } from "@/components/TopographicContours";
import { Navbar } from "@/components/Navbar";
import { HeroIdentity } from "@/components/HeroIdentity";
import { HeroFooter } from "@/components/HeroFooter";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#F5F3EB] text-[#171713]">
      <PaperTextureLayer />
      <TopographicContours />
      <Navbar />
      <HeroIdentity />
      <HeroFooter />
    </main>
  );
}
