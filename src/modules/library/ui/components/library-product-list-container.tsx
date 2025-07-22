"use client";

import { DEFAULT_LIMIT } from "@/constants";
import { ProductList } from "@/modules/products/ui/components/product-list";
import { useTRPC } from "@/trpc/client";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

export function LibraryProductListContainer() {
  const trpc = useTRPC();
  const {
    data: products,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useSuspenseInfiniteQuery(
    trpc.library.getMany.infiniteQueryOptions(
      {
        limit: DEFAULT_LIMIT,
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
