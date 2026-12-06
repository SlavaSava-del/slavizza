import { create, StateCreator } from "zustand";
import { CartState } from "./types";
import { fetchCart } from "../api/fetch-cart";
import { prepareCartSummary } from "../lib/prepare-cart-summary";

const cartStore: StateCreator<CartState> = (set) => ({
  loading: false,
  error: false,
  cartItems: [],
  totalAmount: 0,

  fetchCartItems: async () => {
    try {
      set({ loading: true, error: false });
      const data = await fetchCart();
      set(prepareCartSummary(data));
    } catch (error) {
      set({ error: true });
    } finally {
      set({ loading: false });
    }
  },

  updateItemQuantity: async () => {},

  addCartItem: async () => {},

  removeCartItem: async () => {},
});

export const useCartStore = create<CartState>()(cartStore);
