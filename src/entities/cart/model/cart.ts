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
    operation: keyof CartState["loading"],
    request: () => Promise<UserCart | null>,
  ) {
    set((state) => ({
      loading: { ...state.loading, [operation]: true },
      error: false,
    }));

    try {
      const data = await request();
      set(prepareCartSummary(data));
    } catch {
      set({ error: true });
    } finally {
      set((state) => ({ loading: { ...state.loading, [operation]: false } }));
    }
  }

  return {
    loading: {
      fetch: false,
      updateQuantity: false,
      add: false,
      remove: false,
      clearCart: false,
    },
    error: false,
    cartItems: [],
    totalAmount: 0,

    fetchCartItems: async () => runCartRequest("fetch", fetchCart),

    updateItemQuantity: async (itemId: number, quantity: number) =>
      runCartRequest("updateQuantity", () =>
        changeItemQuantity(itemId, quantity),
      ),

    addCartItem: async (values: CreateCartItem) =>
      runCartRequest("add", () => addCartItem(values)),

    removeCartItem: async (itemId: number) =>
      runCartRequest("remove", () => deleteItem(itemId)),

    clearCartItems: async () => runCartRequest("clearCart", clearCart),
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
