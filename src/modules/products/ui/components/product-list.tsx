"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useProductFilters } from "../../hooks/use-product-filters";
import { useProductSortOptions } from "../../hooks/use-product-sort";

interface Props {
  category: string;
}

export function ProductList({ category }: Props) {
  const [filters] = useProductFilters();
  const [sortOptions] = useProductSortOptions();

  const trpc = useTRPC();
  const { data: products } = useSuspenseQuery(
    trpc.products.getMany.queryOptions({
      category,
      ...filters,
      sort: sortOptions.sort,
    })
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      {products.docs.map((product) => (
        <div key={product.id} className="border rounded-md bg-white p-4">
          <h1 className="text-xl font-medium">{product.name}</h1>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export function ProductListSkeleton() {
  return <div>Loading...</div>;
}
