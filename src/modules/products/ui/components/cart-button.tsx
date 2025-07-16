import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/modules/checkout/hooks/use-cart";
import { toast } from "sonner";

interface CartButtonProps {
  tenantSlug: string;
  productId: string;
}

export function CartButton({ tenantSlug, productId }: CartButtonProps) {
  const { isProductInCart, toggleProduct } = useCart(tenantSlug);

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
