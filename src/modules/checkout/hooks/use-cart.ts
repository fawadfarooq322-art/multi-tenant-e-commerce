import { useShallow } from "zustand/react/shallow";
import { useCartStore } from "../store/use-cart-store";
import { useCallback } from "react";

export const useCart = (tenantSlug: string) => {
  const tenantCarts = useCartStore((state) => state.tenantCarts);
  const addProduct = useCartStore((state) => state.addProduct);
  const removeProduct = useCartStore((state) => state.removeProduct);
  const clearCart = useCartStore((state) => state.clearCart);

  const productsIds = useCartStore(
    useShallow((state) => state.tenantCarts[tenantSlug]?.productIds || [])
  );

  const toggleProduct = useCallback(
    (productId: string) => {
      if (productsIds.includes(productId)) {
        removeProduct(tenantSlug, productId);
      } else {
        addProduct(tenantSlug, productId);
      }
    },
    [productsIds, addProduct, removeProduct, tenantSlug]
  );

  const isProductInCart = useCallback(
    (productId: string) => {
      return productsIds.includes(productId);
    },
    [productsIds]
  );

  const clearTenantCart = useCallback(() => {
    clearCart(tenantSlug);
  }, [clearCart, tenantSlug]);

  const handleAddProduct = useCallback(
    (productId: string) => {
      addProduct(tenantSlug, productId);
    },
    [addProduct, tenantSlug]
  );

  const handleRemoveProduct = useCallback(
    (productId: string) => {
      addProduct(tenantSlug, productId);
    },
    [addProduct, tenantSlug]
  );

  return {
    tenantCarts,
    addProduct: handleAddProduct,
    removeProduct: handleRemoveProduct,
    clearCart: () => clearCart(tenantSlug),
    toggleProduct,
    isProductInCart,
    clearTenantCart,
    totalItems: productsIds.length,
    productsIds,
  };
};
