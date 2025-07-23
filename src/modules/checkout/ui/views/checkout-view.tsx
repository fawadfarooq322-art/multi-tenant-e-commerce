"use client";

import { useTRPC } from "@/trpc/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCart } from "../../hooks/use-cart";
import { CheckoutItem } from "../components/checkout-item";
import { CheckoutSidebar } from "../components/checkout-sidebar";
import { NoResultsFound } from "@/components/shared/no-results-found";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useCheckoutStates } from "../../hooks/use-checkout-states";
import { useEffect } from "react";

interface Props {
  tenantSlug: string;
}

export function CheckoutView({ tenantSlug }: Props) {
  const { productsIds, clearCart } = useCart(tenantSlug);

  const [checkoutStates, setCheckoutStates] = useCheckoutStates();

  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const { mutate: purchase, isPending } = useMutation(
    trpc.checkout.purchase.mutationOptions({
      onMutate: () => {
        setCheckoutStates({
          success: false,
          cancel: false,
        });
      },
      onSuccess: (data) => {
        window.location.href = data.checkoutSessionUrl;
      },
      onError: (error) => {
        toast.error(error.message);

        if (error.data?.code === "UNAUTHORIZED") {
          router.push("/sign-in");
        }
      },
    })
  );

  useEffect(() => {
    if (checkoutStates.success) {
      setCheckoutStates({
        success: false,
        cancel: false,
      });

      clearCart();

      queryClient.invalidateQueries(trpc.library.getMany.infiniteQueryFilter());
      router.push("/products");
    }
  }, [
    checkoutStates.success,
    setCheckoutStates,
    clearCart,
    router,
    queryClient,
    trpc.library.getMany,
  ]);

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
          onPurchase={() => purchase({ productIds: productsIds, tenantSlug })}
          isCanceled={false}
          disabled={isPending}
        />
      </div>
    </div>
  );
}
