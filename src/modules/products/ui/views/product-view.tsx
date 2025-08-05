"use client";

import { StarRating } from "@/components/shared/star-rating";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/modules/products/utils";
import { getTenantUrl } from "@/modules/tenants/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CheckIcon, LinkIcon, StarIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { toast } from "sonner";

import { RichText } from "@payloadcms/richtext-lexical/react";

const CartButton = dynamic(
  () =>
    import("@/modules/products/ui/components/cart-button").then(
      (mod) => mod.CartButton
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="w-full h-12" />,
  }
);

interface ProductViewProps {
  productId: string;
  tenantSlug: string;
}

export function ProductView({ productId, tenantSlug }: ProductViewProps) {
  const [isCopied, setIsCopied] = useState(false);

  const trpc = useTRPC();
  const { data: product } = useSuspenseQuery(
    trpc.products.getOne.queryOptions({
      id: productId,
    })
  );

  return (
    <div className="px-4 lg:px-12 py-10">
      <div className="border rounded-sm bg-white overflow-hidden">
        <div className="relative aspect-[3.9] border-b">
          <Image
            src={product.image?.url ?? "/product-image-placeholder.png"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6">
          <div className="col-span-4">
            <div className="p-6">
              <h1 className="text-4xl font-medium">{product.name}</h1>
            </div>

            <div className="border-y flex">
              <div className="px-6 py-4 border-r flex items-center justify-center">
                <div className="px-2 py-1 border bg-pink-400 w-fit">
                  <p className="font-medium">{formatPrice(product.price)}</p>
                </div>
              </div>

              <div className="px-6 py-4 flex items-center justify-center lg:border-r">
                <Link
                  href={getTenantUrl(product.tenant.slug)}
                  className="flex items-center gap-x-2"
                >
                  {product.tenant.image?.url && (
                    <Image
                      src={product.tenant.image.url}
                      alt={product.tenant.name}
                      width={20}
                      height={20}
                      className="rounded-full shrink-0 size-5"
                    />
                  )}

                  <p className="underline font-medium">{product.tenant.name}</p>
                </Link>
              </div>

              <div className="hidden lg:flex px-6 py-4 items-center justify-center">
                <div className="flex items-center gap-2">
                  <StarRating
                    rating={product.reviewRating}
                    iconClassName="size-4"
                  />
                  <p className="text-sm font-medium">
                    {product.reviewCount}{" "}
                    {product.reviewCount > 1 ? "reviews" : "review"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex lg:hidden border-b px-6 py-4 items-center justify-center">
              <div className="flex items-center gap-2">
                <StarRating
                  rating={product.reviewRating}
                  iconClassName="size-4"
                />
                <p className="text-sm font-medium">
                  {product.reviewCount}{" "}
                  {product.reviewCount > 1 ? "reviews" : "review"}
                </p>
              </div>
            </div>

            <div className="p-6">
              {product.description ? (
                <RichText data={product.description} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  No description available
                </p>
              )}
            </div>
          </div>

          <div className="col-span-2">
            <div className="border-t lg:border-t-0 lg:border-l h-full">
              <div className="flex flex-col gap-4 p-6 border-b">
                <div className="flex items-center gap-2">
                  <CartButton
                    tenantSlug={tenantSlug}
                    productId={productId}
                    isPurchased={product.isPurchased}
                  />

                  <Button
                    className="size-12"
                    variant={"elevated"}
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      toast.success("Product link copied to clipboard");

                      setIsCopied(true);
                      setTimeout(() => {
                        setIsCopied(false);
                      }, 2500);
                    }}
                    disabled={isCopied}
                  >
                    {isCopied ? <CheckIcon /> : <LinkIcon />}
                  </Button>
                </div>

                <p className="text-center font-medium">
                  {product.refundPolicy === "no-refund"
                    ? "No refund available"
                    : `${product.refundPolicy} money back guarantee`}
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium">Ratings</h3>
                  <div className="flex items-center gap-1 font-medium">
                    <StarIcon className="size-4 fill-black" />
                    <p>({product.reviewCount})</p>
                    <p>
                      {product.reviewCount}{" "}
                      {product.reviewCount > 1 ? "reviews" : "review"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-[auto_1fr_auto] gap-3 mt-4">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <Fragment key={stars}>
                      <div className="font-medium">
                        {stars} {stars === 1 ? "star" : "stars"}
                      </div>
                      <Progress
                        value={product.ratingDistribution[stars]}
                        className="h-[1lh]"
                      />
                      <div className="font-medium">
                        {product.ratingDistribution[stars]}%
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductViewSkeleton() {
  return (
    <div className="px-4 lg:px-12 py-10">
      <div className="border rounded-sm bg-white overflow-hidden">
        {/* Product Image Skeleton */}
        <div className="relative aspect-[3.9] border-b">
          <Skeleton className="w-full h-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6">
          {/* Left Column - Product Details */}
          <div className="col-span-4">
            {/* Product Title */}
            <div className="p-6">
              <Skeleton className="h-10 w-3/4 mb-2" />
            </div>

            {/* Price and Tenant Info Bar */}
            <div className="border-y flex">
              <div className="px-6 py-4 border-r flex items-center justify-center">
                <Skeleton className="h-8 w-20" />
              </div>

              <div className="px-6 py-4 flex items-center justify-center lg:border-r">
                <div className="flex items-center gap-x-2">
                  <Skeleton className="size-5 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>

              <div className="hidden lg:flex px-6 py-4 items-center justify-center">
                <div className="flex items-center gap-2">
                  {/* Star rating skeleton */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="size-4" />
                    ))}
                  </div>
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
            </div>

            {/* Mobile Reviews Section */}
            <div className="flex lg:hidden border-b px-6 py-4 items-center justify-center">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="size-4" />
                  ))}
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            </div>

            {/* Product Description */}
            <div className="p-6">
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </div>

          {/* Right Column - Actions and Ratings */}
          <div className="col-span-2">
            <div className="border-t lg:border-t-0 lg:border-l h-full">
              {/* Cart and Share Buttons */}
              <div className="flex flex-col gap-4 p-6 border-b">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-12 flex-1" />
                  <Skeleton className="size-12" />
                </div>
                <Skeleton className="h-4 w-full" />
              </div>

              {/* Ratings Section */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Skeleton className="h-6 w-16" />
                  <div className="flex items-center gap-1">
                    <Skeleton className="size-4" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>

                {/* Rating Distribution */}
                <div className="grid grid-cols-[auto_1fr_auto] gap-3">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <Fragment key={stars}>
                      <Skeleton className="h-4 w-12" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-8" />
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
