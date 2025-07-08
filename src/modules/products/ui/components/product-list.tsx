"use client";

import { Button } from "@/components/ui/button";
import { InboxIcon } from "lucide-react";

import { ProductCard, ProductCardSkeleton } from "./product-card";

import { useTRPC } from "@/trpc/client";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

import { useProductFilters } from "../../hooks/use-product-filters";
import { useProductSortOptions } from "../../hooks/use-product-sort";

import { DEFAULT_LIMIT } from "@/constants";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface Props {
  category?: string;
  tenantSlug?: string;
}

export function ProductList({ category, tenantSlug }: Props) {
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

  const pathname = usePathname();
  const isTenantPage = pathname.includes("/tenants/");

  const flattenedProducts = products.pages.flatMap((page) => page.docs);

  if (flattenedProducts.length === 0) {
    return (
      <div className="border border-black border-dashed flex items-center justify-center p-8 flex-col gap-y-4 bg-white w-full rounded-lg">
        <InboxIcon />
        <p className="font-medium">No products found</p>
      </div>
    );
  }

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
          isTenantPage && "lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3"
        )}
      >
        {flattenedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center pt-8">
        {hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="font-medium disabled:opacity-50 text-base bg-white"
            variant={"elevated"}
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </Button>
        )}
      </div>
    </>
  );
}

export function ProductListSkeleton() {
  const pathname = usePathname();
  const isTenantPage = pathname.includes("/tenants/");

  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
        isTenantPage && "lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3"
      )}
    >
      {Array.from({ length: DEFAULT_LIMIT }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
