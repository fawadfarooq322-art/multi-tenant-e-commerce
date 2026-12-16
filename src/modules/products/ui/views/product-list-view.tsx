import { Suspense } from "react";
import { ProductFilters } from "../components/product-filters";
import { ProductListSkeleton } from "../components/product-list";
import { ProductSort } from "../components/product-sort";
import { ProductListContainer } from "../components/product-list-container";

interface Props {
  category?: string;
  tenantSlug?: string;
}

export function ProductListView({ category, tenantSlug }: Props) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#71736a]">
            {tenantSlug ? "The collection" : "Made by independent creators"}
          </p>
          <h2 className="font-poppins text-3xl font-semibold tracking-tight sm:text-4xl">
            {tenantSlug ? "Explore the store" : "Find your next favorite"}
          </h2>
        </div>
        <ProductSort />
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <ProductFilters />
        </div>

        <div className="lg:col-span-10">
          <Suspense fallback={<ProductListSkeleton />}>
            <ProductListContainer category={category} tenantSlug={tenantSlug} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
