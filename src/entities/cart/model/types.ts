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

export interface CartSummary {
  cartItems: CartItemSummary[];
  totalAmount: number;
}

export interface CartState extends CartSummary {
  loading: {
    fetch: boolean;
    add: boolean;
    remove: boolean;
    updateQuantity: boolean;
    clearCart: boolean;
  };
  error: boolean;

  fetchCartItems: () => Promise<boolean>;
  updateItemQuantity: (id: number, quantity: number) => Promise<boolean>;
  addCartItem: (values: CreateCartItem) => Promise<boolean>;
  removeCartItem: (id: number) => Promise<boolean>;
  clearCartItems: () => Promise<boolean>;
}

export interface CreateCartItem {
  productVariantId: number;
  ingredients: number[];
}
