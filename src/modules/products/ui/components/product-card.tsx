// TODO: Add dynamic rating and reviews data

import { Product } from "@/modules/products/types";
import Link from "next/link";
import Image from "next/image";
import { StarIcon } from "lucide-react";
import { getTenantUrl } from "@/modules/tenants/utils";
import { usePathname, useRouter } from "next/navigation";
import { formatPrice } from "@/modules/products/utils";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const router = useRouter();

  const pathname = usePathname();
  const isLibraryPage = pathname.includes("/library");

  const handleTenantClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    router.push(getTenantUrl(product.tenant.slug));
  };

  return (
    <Link
      href={
        isLibraryPage
          ? `/library/${product.id}`
          : `${getTenantUrl(product.tenant.slug)}/products/${product.id}`
      }
    >
      <div className="hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300 bg-white rounded-md border overflow-hidden h-full flex flex-col">
        <div className="relative aspect-square">
          <Image
            src={product.image?.url ?? "/product-image-placeholder.png"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="border-y  flex flex-col gap-3 flex-1 p-4">
          <p className="text-lg font-medium line-clamp-4">{product.name}</p>

          {/* TODO: Redirect to user's store */}
          <div
            className="flex items-center gap-x-2 hover:underline"
            onClick={handleTenantClick}
          >
            {product.tenant.image?.url && (
              <Image
                src={product.tenant.image.url}
                alt={product.tenant.slug}
                width={20}
                height={20}
                className="rounded-full border shrink-0 size-5"
              />
            )}

            <p className="text-sm font-medium">{product.tenant.slug}</p>
          </div>

          {product.reviewCount > 0 && (
            <div className="flex items-center gap-x-1">
              <StarIcon className="size-3.5 fill-black" />
              <p className="text-sm text-muted-foreground">
                {product.reviewRating} ({product.reviewCount})
              </p>
            </div>
          )}
        </div>

        {/* If the user is viewing this product in their library, it means they have purchased the product.
        We don't want to show the price in this case. */}
        {!isLibraryPage && (
          <div className="p-4">
            <div className="relative px-2 py-1 border bg-pink-400 w-fit">
              <p className="text-sm font-medium">
                {formatPrice(product.price)}
              </p>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="w--full aspect-3/4 bg-neutral-200 animate-pulse rounded-lg" />
  );
}
