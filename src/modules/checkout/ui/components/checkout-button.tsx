import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/modules/checkout/hooks/use-cart";
import { getTenantUrl } from "@/modules/tenants/utils";
import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";

interface CheckoutButtonProps {
  tenantSlug: string;
  className?: string;
  hideIfEmpty?: boolean;
}

export function CheckoutButton({
  tenantSlug,
  className,
  hideIfEmpty,
}: CheckoutButtonProps) {
  const { totalItems } = useCart(tenantSlug);

  if (hideIfEmpty && totalItems === 0) {
    return null;
  }

  return (
    <Button
      asChild
      className={cn("h-11 rounded-full border-[#e7e5dc] bg-white px-4", className)}
      variant={"elevated"}
    >
      <Link
        href={`${getTenantUrl(tenantSlug)}/checkout`}
        aria-label={`Cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
      >
        <ShoppingCartIcon className="size-4" />
        <span>Cart</span>
        {totalItems > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-[#c4f36a] text-xs font-bold text-[#20211d]">
            {totalItems}
          </span>
        )}
      </Link>
    </Button>
  );
}
