import { Ingredient } from "@/entities/ingredient";
import { Product, ProductVariant } from "@/entities/product";
import { Cart, CartItem } from "@/shared/db/types";

interface ProductVariantWithProduct extends ProductVariant {
  product: Product;
}

export interface UserCartItem extends Omit<
  CartItem,
  "createdAt" | "updatedAt"
> {
  ingredients: Ingredient[];
  productVariant: ProductVariantWithProduct;
}

export interface UserCart extends Omit<
  Cart,
  "token" | "createdAt" | "updatedAt"
> {
  cartItems: UserCartItem[];
}

export interface CartItemSummary {
  id: number;
  quantity: number;
  name: string;
  imageUrl: string;
  price: number;
  size: number;
  sizeUnit: string;
  pizzaType: string | null;
  weight: number | null;
  ingredients: Ingredient[];
}

export interface CartState {
  loading: {
    fetch: boolean;
    add: boolean;
    clearCart: boolean;
  };
  error: boolean;
  totalAmount: number;
  cartItems: CartItemSummary[];

  fetchCartItems: () => Promise<void>;
  updateItemQuantity: (id: number, quantity: number) => Promise<void>;
  addCartItem: (values: CreateCartItem) => Promise<void>;
  removeCartItem: (id: number) => Promise<void>;
  clearCartItems: () => Promise<void>;
}

export interface CreateCartItem {
  productVariantId: number;
  ingredients: number[];
}
