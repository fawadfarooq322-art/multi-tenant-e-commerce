import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { loadProductFilters } from "@/modules/products/hooks/use-product-filters";
import { loadProductSortOptions } from "@/modules/products/hooks/use-product-sort";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { SearchParams } from "nuqs/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funroad - Home",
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
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView />
    </HydrationBoundary>
  );
}
