"use client";

import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";

function HeroArtworkFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative flex size-[68%] items-center justify-center rounded-full bg-[#eeece2]">
        <div className="absolute size-[72%] rounded-full border-[14px] border-[#f28b70] opacity-80" />
        <div className="relative size-[48%] rotate-[-12deg] rounded-[2rem] bg-[#c4f36a] shadow-[18px_22px_0_#565dc8]">
          <div className="absolute left-[18%] top-[22%] h-2 w-1/2 rounded-full bg-[#25261f]/80" />
          <div className="absolute left-[18%] top-[34%] h-2 w-2/3 rounded-full bg-[#25261f]/25" />
          <div className="absolute bottom-[18%] right-[16%] size-10 rounded-full bg-[#f28b70]" />
        </div>
      </div>
    </div>
  );
}

const HeroScene = dynamic(() => import("./home-hero-scene"), {
  ssr: false,
  loading: () => <HeroArtworkFallback />,
});

export function HomeHeroVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto aspect-square w-full ${
        compact ? "max-w-[220px]" : "max-w-[540px]"
      }`}
    >
      <div className="absolute inset-[8%] rounded-full bg-[#eeece2]" />
      <HeroScene />

      {!compact && (
        <>
          <div className="absolute left-[1%] top-[18%] rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_12px_36px_-18px_rgba(27,29,22,0.35)] backdrop-blur">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#85867d]">
              Made by creators
            </p>
            <p className="mt-1 text-sm font-semibold text-[#25261f]">
              Ideas worth keeping
            </p>
          </div>

          <div className="absolute bottom-[16%] right-[2%] flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_12px_36px_-18px_rgba(27,29,22,0.35)] backdrop-blur">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#c4f36a] text-[#28311b]">
              <Sparkles className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#25261f]">
                Your next great find
              </p>
              <p className="mt-0.5 text-[11px] text-[#77786f]">
                Just around the corner
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
