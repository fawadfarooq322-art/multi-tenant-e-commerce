import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { LibraryProductListContainer } from "../components/library-product-list-container";
import { Suspense } from "react";
import { ProductListSkeleton } from "@/modules/products/ui/components/product-list";

export function LibraryView() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="p-4 bg-[#F4F4F0] w-full border-b">
        <Link href={"/"} className="flex items-center gap-2">
          <ArrowLeftIcon className="size-4" />
          <span className="font-medium">Continue Shopping</span>
        </Link>
      </nav>

      <header className="py-8 bg-[#F4F4F0] border-b">
        <div className="max-w-(--breakpoint-xl) mx-auto px-4 lg:px-12 flex flex-col gap-y-4">
          <h1 className="text-[40px] font-medium">Library</h1>
          <p className="text-muted-foreground">Your purchases and reviews</p>
        </div>
      </header>

      <section className="py-10 px-4 lg:px-12 max-w-(--breakpoint-xl) mx-auto">
        <Suspense fallback={<ProductListSkeleton />}>
          <LibraryProductListContainer />
        </Suspense>
      </section>
    </div>
  );
}
