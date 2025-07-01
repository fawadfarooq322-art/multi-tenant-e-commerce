"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

interface Props {
  category: string;
}

export function ProductList({ category }: Props) {
  const trpc = useTRPC();
  const { data: products } = useSuspenseQuery(
    trpc.products.getMany.queryOptions({
      category,
    })
  );

  return <div>{JSON.stringify(products, null, 2)}</div>;
}


export function ProductListSkeleton() {
  return <div>Loading...</div>;
}