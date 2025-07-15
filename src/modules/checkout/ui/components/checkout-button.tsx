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
    <Button asChild className={cn("bg-white", className)} variant={"elevated"}>
      <Link href={`${getTenantUrl(tenantSlug)}/checkout`}>
        <ShoppingCartIcon /> {totalItems > 0 && <span>{totalItems}</span>}
      </Link>
    </Button>
  );
}
