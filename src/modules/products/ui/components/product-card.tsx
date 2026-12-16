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
      <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#e7e5dc] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c9c7bc] hover:shadow-[0_20px_50px_-25px_rgba(34,36,28,0.25)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#efeee6]">
          <Image
            src={product.image?.url ?? "/product-image-placeholder.png"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#3d3f37] shadow-sm backdrop-blur">
            Digital product
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <p className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-[#24251f]">
            {product.name}
          </p>

          <div
            className="flex w-fit items-center gap-x-2 text-sm text-[#73746c] transition-colors hover:text-[#292a24] hover:underline"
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

            <p className="font-medium">{product.tenant.slug}</p>
          </div>

          {product.reviewCount > 0 && (
            <div className="flex items-center gap-x-1">
              <StarIcon className="size-3.5 fill-[#e7a93b] text-[#e7a93b]" />
              <p className="text-sm text-[#73746c]">
                {product.reviewRating} ({product.reviewCount})
              </p>
            </div>
          )}

          {!isLibraryPage && (
            <div className="mt-auto flex items-center justify-between border-t border-[#efeee8] pt-4">
              <span className="text-xs font-medium text-[#7b7c73]">
                Instant access
              </span>
              <p className="rounded-full bg-[#c4f36a] px-3.5 py-1.5 text-sm font-bold text-[#20211d]">
                {formatPrice(product.price)}
              </p>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="aspect-[4/5] w-full animate-pulse rounded-[1.4rem] bg-[#e8e6dd]" />
  );
}
