"use client";

import { Button } from "@/components/ui/button";

import { ProductCard, ProductCardSkeleton } from "./product-card";

import { NoResultsFound } from "@/components/shared/no-results-found";
import { DEFAULT_LIMIT } from "@/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Product } from "../../types";

interface Props {
  products: Product[];
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
}

export function ProductList({
  products,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
}: Props) {
  const pathname = usePathname();
  const isTenantPage = pathname.includes("/tenants/");

  if (products.length === 0) {
    return <NoResultsFound message="No products found" />;
  }

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
          isTenantPage && "lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3"
        )}
      >
        {products.map((product) => (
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
