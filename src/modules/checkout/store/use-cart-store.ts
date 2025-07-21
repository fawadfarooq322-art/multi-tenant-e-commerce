import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface TenantCart {
  productIds: string[];
}

interface CartState {
  tenantCarts: Record<string, TenantCart>;
  addProduct: (tenantSlug: string, productId: string) => void;
  removeProduct: (tenantSlug: string, productId: string) => void;
  clearCart: (tenantSlug: string) => void;
  clearAllCarts: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      tenantCarts: {},
      addProduct: (tenantSlug, productId) => {
        set((state) => {
          const tenantCart = state.tenantCarts[tenantSlug];

          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: {
                productIds: [...(tenantCart?.productIds || []), productId],
              },
            },
          };
        });
      },

      removeProduct: (tenantSlug, productId) => {
        set((state) => {
          const tenantCart = state.tenantCarts[tenantSlug];

          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: {
                productIds:
                  tenantCart?.productIds.filter((id) => id !== productId) || [],
              },
            },
          };
        });
      },

      clearCart: (tenantSlug) => {
        set((state) => {
          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: { productIds: [] },
            },
          };
        });
      },

      clearAllCarts: () => {
        set({ tenantCarts: {} });
      },
    }),
    {
      name: "funroad-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
