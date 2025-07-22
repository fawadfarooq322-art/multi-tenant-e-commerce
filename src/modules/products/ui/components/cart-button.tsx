import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/modules/checkout/hooks/use-cart";
import Link from "next/link";
import { toast } from "sonner";

interface CartButtonProps {
  tenantSlug: string;
  productId: string;
  isPurchased: boolean;
}

export function CartButton({
  tenantSlug,
  productId,
  isPurchased,
}: CartButtonProps) {
  const { isProductInCart, toggleProduct } = useCart(tenantSlug);

  if (isPurchased) {
    return (
      <Button variant={"elevated"} asChild className="flex-1 bg-white">
        <Link prefetch href={`/library/${productId}`}>
          View in Library
        </Link>
      </Button>
    );
  }

  return (
    <Button
      className={cn(
        "flex-1 bg-pink-400",
        isProductInCart(productId) && "bg-white"
      )}
      variant={"elevated"}
      onClick={() => {
        if (isProductInCart(productId)) {
          toast.success("Product removed from cart");
        } else {
          toast.success("Product added to cart");
        }

        toggleProduct(productId);
      }}
    >
      {isProductInCart(productId) ? "Remove from cart" : "Add to cart"}
    </Button>
  );
}
