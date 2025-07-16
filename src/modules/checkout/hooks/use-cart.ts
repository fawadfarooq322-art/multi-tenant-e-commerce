import { useCartStore } from "../store/use-cart-store";

export const useCart = (tenantSlug: string) => {
  const { tenantCarts, addProduct, removeProduct, clearCart, getCartByTenant } =
    useCartStore();

  const productsIds = getCartByTenant(tenantSlug);

  const toggleProduct = (productId: string) => {
    if (productsIds.includes(productId)) {
      removeProduct(tenantSlug, productId);
    } else {
      addProduct(tenantSlug, productId);
    }
  };

  const isProductInCart = (productId: string) => {
    return productsIds.includes(productId);
  };

  const clearTenantCart = () => {
    clearCart(tenantSlug);
  };

  return {
    tenantCarts,
    addProduct: (productId: string) => addProduct(tenantSlug, productId),
    removeProduct: (productId: string) => removeProduct(tenantSlug, productId),
    clearCart: () => clearCart(tenantSlug),
    toggleProduct,
    isProductInCart,
    clearTenantCart,
    totalItems: productsIds.length,
    productsIds,
  };
};
