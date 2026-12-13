import { create, StateCreator } from "zustand";

import { addCartItem } from "../api/add-cart-item";
import { changeItemQuantity } from "../api/change-item-quantity";
import { deleteItem } from "../api/delete-item";
import { fetchCart } from "../api/fetch-cart";
import { prepareCartSummary } from "../lib/prepare-cart-summary";
import { CartState, CreateCartItem, UserCart } from "./types";

const cartStore: StateCreator<CartState> = (set) => {
  async function runCartRequest(request: () => Promise<UserCart | null>) {
    set({ loading: true, error: false });

    try {
      const data = await request();
      set(prepareCartSummary(data));
    } catch {
      set({ error: true });
    } finally {
      set({ loading: false });
    }
  }

  return {
    loading: false,
    error: false,
    cartItems: [],
    totalAmount: 0,

    fetchCartItems: async () => runCartRequest(fetchCart),

    updateItemQuantity: async (itemId: number, quantity: number) =>
      runCartRequest(() => changeItemQuantity(itemId, quantity)),

    addCartItem: async (values: CreateCartItem) =>
      runCartRequest(() => addCartItem(values)),

    removeCartItem: async (itemId: number) =>
      runCartRequest(() => deleteItem(itemId)),
  };
};

const useCartStore = create<CartState>()(cartStore);

export const useGetTotalAmount = () =>
  useCartStore((state) => state.totalAmount);
export const useGetCartItems = () => useCartStore((state) => state.cartItems);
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
