"use client";

import dynamic from "next/dynamic";

function HeroArtworkFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative flex size-[68%] items-center justify-center rounded-full bg-white/[0.05]">
        <div className="absolute size-[72%] rounded-full border-[14px] border-[#c8ff62]/60" />
        <div className="relative size-[48%] rotate-[-12deg] rounded-[2rem] bg-[#c8ff62] shadow-[18px_22px_0_#565dc8]" />
      </div>
    </div>
  );
}

const HeroScene = dynamic(() => import("./home-hero-scene"), {
  ssr: false,
  loading: () => <HeroArtworkFallback />,
});

export function HomeHeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[520px]"
    >
      <div className="absolute inset-[8%] rounded-full border border-white/10 bg-white/[0.025] shadow-[0_0_100px_rgba(200,255,98,0.08)]" />
      <HeroScene />
    </div>
  );
}
