"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { useProductFilters } from "../../hooks/use-product-filters";
import { useProductSortOptions } from "../../hooks/use-product-sort";
import { ProductList } from "./product-list";

interface Props {
  category?: string;
  tenantSlug?: string;
}

export function ProductListContainer({ category, tenantSlug }: Props) {
  const [filters] = useProductFilters();
  const [sortOptions] = useProductSortOptions();

  const trpc = useTRPC();
  const {
    data: products,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useSuspenseInfiniteQuery(
    trpc.products.getMany.infiniteQueryOptions(
      {
        category,
        tenantSlug,
        ...filters,
        sort: sortOptions.sort,
      },
      {
        getNextPageParam: (lastPage) =>
          lastPage.hasNextPage ? lastPage.nextPage : undefined,
      }
    )
  );

  const flattenedProducts = products.pages.flatMap((page) => page.docs);

  return (
    <ProductList
      products={flattenedProducts}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
}
