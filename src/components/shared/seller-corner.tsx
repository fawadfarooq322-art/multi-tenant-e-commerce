import { ArrowRight, ChevronUp, Store } from "lucide-react";
import Link from "next/link";

export function SellerCorner() {
  return (
    <details className="group fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <summary className="flex h-14 cursor-pointer list-none items-center gap-2.5 rounded-full bg-[#20211d] px-5 text-sm font-semibold text-white shadow-[0_12px_36px_-12px_rgba(25,27,21,0.55)] outline-none transition hover:bg-[#3b3d34] focus-visible:ring-2 focus-visible:ring-[#9acb42] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#c4f36a] text-[#25261f]">
          <Store className="size-4" />
        </span>
        <span>Sell on TenantFlow</span>
        <ChevronUp className="size-4 transition-transform group-open:rotate-180" />
      </summary>

      <div className="absolute bottom-full right-0 mb-3 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-[#e7e5dc] bg-white p-5 shadow-[0_24px_70px_-24px_rgba(25,27,21,0.35)]">
        <p className="font-poppins text-lg font-semibold text-[#20211d]">
          Have something to share?
        </p>
        <p className="mt-1 text-sm leading-6 text-[#71736a]">
          Open a store and bring your digital products to a new audience.
        </p>
        <Link
          href="/sign-up"
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#c4f36a] px-4 text-sm font-semibold text-[#20211d] transition hover:bg-[#b5e85a]"
        >
          Become a seller
          <ArrowRight className="size-4" />
        </Link>
        <p className="mt-3 text-center text-xs text-[#77786f]">
          Already have a store?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-[#30312b] underline underline-offset-2"
          >
            Sign in
          </Link>
        </p>
      </div>
    </details>
  );
}
