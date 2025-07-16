"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "../../hooks/use-cart";
import { CheckoutItem } from "../components/checkout-item";
import { CheckoutSidebar } from "../components/checkout-sidebar";
import { NoResultsFound } from "@/components/shared/no-results-found";
import { LoadingSpinner } from "@/components/shared/loading-spinner";

interface Props {
  tenantSlug: string;
}

export function CheckoutView({ tenantSlug }: Props) {
  const { productsIds } = useCart(tenantSlug);

  const trpc = useTRPC();

  const { data: products, isLoading } = useQuery(
    trpc.checkout.getProducts.queryOptions({
      productIds: productsIds,
    })
  );

  if (products?.totalDocs === 0) {
    return <NoResultsFound message="No products in cart" />;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 lg:gap-16">
      <div className="lg:col-span-4">
        <div className="border rounded-md bg-white overflow-hidden">
          {products?.docs.map((product, index) => (
            <CheckoutItem
              key={product.id}
              product={product}
              isLast={index === products?.docs.length - 1}
            />
          ))}
        </div>
      </div>

      <div className="lg:col-span-3">
        <CheckoutSidebar
          totalPrice={
            products?.docs.reduce((acc, product) => {
              return acc + product.price;
            }, 0) ?? 0
          }
          onCheckout={() => {}}
          isCanceled={false}
          isPending={false}
        />
      </div>
    </div>
  );
}
