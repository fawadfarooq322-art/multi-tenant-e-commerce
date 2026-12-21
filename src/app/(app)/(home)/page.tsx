import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { loadProductFilters } from "@/modules/products/hooks/use-product-filters";
import { loadProductSortOptions } from "@/modules/products/hooks/use-product-sort";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { SearchParams } from "nuqs/server";
import { Metadata } from "next";
import { Suspense } from "react";
import {
  SearchFilters,
  SearchFiltersSkeleton,
} from "@/components/shared/search-filters";
import { HomeHero } from "@/modules/home/ui/components/home-hero";

export const metadata: Metadata = {
  title: "TenantFlow | Digital goods from independent creators",
  description:
    "Discover useful digital products from independent creators, or open a store of your own.",
};

interface Props {
  searchParams: Promise<SearchParams>;
}

export default async function Page({ searchParams }: Props) {
  const filters = await loadProductFilters(searchParams);
  const sortOptions = await loadProductSortOptions(searchParams);

  const queryClient = getQueryClient();
  void queryClient.prefetchInfiniteQuery(
    trpc.products.getMany.infiniteQueryOptions({
      ...filters,
      sort: sortOptions.sort,
    })
  );

  return (
    <>
      <HomeHero />

      <section id="discover" className="scroll-mt-24 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
          <Suspense fallback={<SearchFiltersSkeleton />}>
            <SearchFilters />
          </Suspense>
        </div>

        <HydrationBoundary state={dehydrate(queryClient)}>
          <ProductListView />
        </HydrationBoundary>
      </section>
    </>
  );
}
