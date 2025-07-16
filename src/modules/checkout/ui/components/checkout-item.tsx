import { cn } from "@/lib/utils";
import { Product } from "@/modules/products/types";
import { formatPrice } from "@/modules/products/utils";
import { getTenantUrl } from "@/modules/tenants/utils";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../hooks/use-cart";
import { toast } from "sonner";

interface Props {
  product: Product;
  isLast: boolean;
}

export function CheckoutItem({ product, isLast }: Props) {
  const { removeProduct } = useCart(product.tenant.slug);

  return (
    <div
      className={cn(
        "grid grid-cols-[8.5rem_1fr_auto] gap-4 pr-4",
        isLast ? "border-b-0" : "border-b"
      )}
    >
      <div className="aspect-square relative overflow-hidden border-r">
        <Image
          src={product.image?.url || "/product-image-placeholder.png"}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="py-4 flex flex-col gap-y-1">
        <Link
          href={`${getTenantUrl(product.tenant.slug)}/products/${product.id}`}
          className="text-lg font-medium hover:underline w-fit"
        >
          {product.name}
        </Link>

        <Link
          href={`${getTenantUrl(product.tenant.slug)}`}
          className="text-sm text-muted-foreground hover:underline w-fit flex items-center gap-x-1.5"
        >
          {product.tenant.image?.url && (
            <Image
              src={product.tenant.image.url}
              alt={product.tenant.name}
              width={20}
              height={20}
              className="rounded-full shrink-0 min-w-5 min-h-5"
            />
          )}
          {product.tenant.name}
        </Link>
      </div>

      <div className="py-4 flex flex-col justify-between">
        <p className="text-sm text-muted-foreground">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          className="text-sm font-medium text-red-500 hover:underline cursor-pointer"
          onClick={() => {
            removeProduct(product.id);
            toast.success("Product removed from cart");
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
