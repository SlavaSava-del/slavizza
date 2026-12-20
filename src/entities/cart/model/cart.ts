import { create, StateCreator } from "zustand";

import { addCartItem } from "../api/add-cart-item";
import { changeItemQuantity } from "../api/change-item-quantity";
import { clearCart } from "../api/clear-cart";
import { deleteItem } from "../api/delete-item";
import { fetchCart } from "../api/fetch-cart";
import { prepareCartSummary } from "../lib/prepare-cart-summary";
import { CartState, CreateCartItem, UserCart } from "./types";

const cartStore: StateCreator<CartState> = (set) => {
  async function runCartRequest(
    request: () => Promise<UserCart | null>,
    operation?: keyof CartState["loading"],
  ) {
    set((state) =>
      operation
        ? {
            loading: { ...state.loading, [operation]: true },
            error: false,
          }
        : { error: false },
    );

    try {
      const data = await request();
      set(prepareCartSummary(data));
    } catch {
      set({ error: true });
    } finally {
      set((state) =>
        operation
          ? { loading: { ...state.loading, [operation]: false } }
          : { loading: { ...state.loading } },
      );
    }
  }

  return {
    loading: {
      fetch: false,
      clearCart: false,
      add: false,
    },
    error: false,
    cartItems: [],
    totalAmount: 0,

    fetchCartItems: async () => runCartRequest(fetchCart, "fetch"),

    addCartItem: async (values: CreateCartItem) =>
      runCartRequest(() => addCartItem(values), "add"),

    clearCartItems: async () => runCartRequest(clearCart, "clearCart"),

    updateItemQuantity: async (itemId: number, quantity: number) =>
      runCartRequest(() => changeItemQuantity(itemId, quantity)),

    removeCartItem: async (itemId: number) =>
      runCartRequest(() => deleteItem(itemId)),
  };
};

const useCartStore = create<CartState>()(cartStore);

export const useGetTotalAmount = () =>
  useCartStore((state) => state.totalAmount);
export const useGetCartItems = () => useCartStore((state) => state.cartItems);
export const useCartLoading = (operation: keyof CartState["loading"]) =>
  useCartStore((state) => state.loading[operation]);
export const useGetQuantity = () =>
  useCartStore((state) =>
    state.cartItems.reduce((acc, item) => acc + item.quantity, 0),
  );

export const fetchCartItems = () => useCartStore.getState().fetchCartItems();
export const updateItemQuantity = (itemId: number, quantity: number) =>
  useCartStore.getState().updateItemQuantity(itemId, quantity);
export const addToCart = (values: CreateCartItem) =>
  useCartStore.getState().addCartItem(values);
export const removeCartItem = (itemId: number) =>
  useCartStore.getState().removeCartItem(itemId);
export const clearCartItems = () => useCartStore.getState().clearCartItems();
