import { HomeHeroVisual } from "./home-hero-visual";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#e7e5dc] bg-[#f7f6f0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 size-72 rounded-full bg-[#c4f36a]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-0 size-72 rounded-full bg-[#f6a58b]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-2 px-5 py-5 sm:px-8 sm:py-6 lg:py-7">
        <div className="relative z-10">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#74766c] sm:text-xs">
            Independent creators. Good ideas.
          </p>
          <h1 className="max-w-3xl font-poppins text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#20211d] sm:text-4xl lg:text-[2.75rem]">
            Discover digital goods for your{" "}
            <span className="relative inline-block">
              next big idea.
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 -z-10 h-2 w-full -rotate-1 rounded-full bg-[#c4f36a]"
              />
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#66675e] sm:text-base">
            Explore templates, tools, and downloads made by independent
            creators.
          </p>
        </div>

        <div className="hidden w-28 sm:block sm:w-36 lg:w-44">
          <HomeHeroVisual compact />
        </div>
      </div>
    </section>
  );
}
