import { create, StateCreator } from "zustand";

import { changeItemQuantity } from "../api/change-item-quantity";
import { deleteItem } from "../api/delete-item";
import { fetchCart } from "../api/fetch-cart";
import { prepareCartSummary } from "../lib/prepare-cart-summary";
import { CartState, CreateCartItem } from "./types";
import { addCartItem } from "../api/add-cart-item";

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

  updateItemQuantity: async (itemId: number, quantity: number) => {
    try {
      set({ loading: true, error: false });
      const data = await changeItemQuantity(itemId, quantity);
      set(prepareCartSummary(data));
    } catch (error) {
      set({ error: true });
    } finally {
      set({ loading: false });
    }
  },

  addCartItem: async (values: CreateCartItem) => {
    try {
      set({ loading: true, error: false });
      const data = await addCartItem(values);
      set(prepareCartSummary(data));
    } catch (error) {
      set({ error: true });
    } finally {
      set({ loading: false });
    }
  },

  removeCartItem: async (itemId: number) => {
    try {
      set({ loading: true, error: false });
      const data = await deleteItem(itemId);
      set(prepareCartSummary(data));
    } catch (error) {
      set({ error: true });
    } finally {
      set({ loading: false });
    }
  },
});

export const useCartStore = create<CartState>()(cartStore);
