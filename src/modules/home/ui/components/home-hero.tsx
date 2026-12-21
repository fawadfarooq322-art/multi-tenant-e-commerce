import { HomeHeroVisual } from "./home-hero-visual";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#171812] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-[-16rem] size-[34rem] rounded-full bg-[#c8ff62]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 bottom-[-18rem] size-[38rem] rounded-full bg-[#8b7cff]/20 blur-[120px]"
      />

      <div className="relative mx-auto grid min-h-[520px] max-w-[1240px] items-center gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-10">
        <div className="relative z-10 max-w-[650px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold text-[#dcdfd2] backdrop-blur">
            <Sparkles className="size-3.5 text-[#c8ff62]" />
            Curated digital goods from independent sellers
          </div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#c8ff62]">
            The marketplace for useful digital work
          </p>
          <h1 className="font-poppins text-5xl font-semibold leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-[4.8rem]">
            Find the tools
            <br />
            <span className="text-[#c8ff62]">to make it happen.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#c0c2b8] sm:text-lg">
            Explore products listed by sellers across every category. Discover
            templates, systems, guides, and downloads for your next project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#discover"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#c8ff62] px-6 text-sm font-bold text-[#171812] transition hover:bg-white"
            >
              Explore products
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
            >
              Start selling
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-2 text-xs font-medium text-[#9fa197]">
            <ShieldCheck className="size-4 text-[#c8ff62]" />
            Secure checkout • Instant digital access
          </div>
        </div>

        <HomeHeroVisual />
      </div>
    </section>
  );
}
