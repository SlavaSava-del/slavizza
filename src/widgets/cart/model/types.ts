import { Ingredient } from "@/entities/ingredient";
import { Product, ProductVariant } from "@/entities/product";
import { Cart, CartItem } from "@/shared/db/types";

interface ProductVariantWithProduct extends ProductVariant {
  product: Product;
}

export interface UserCartItem extends CartItem {
  ingredients: Ingredient[];
  productVariant: ProductVariantWithProduct;
}

export interface UserCart extends Cart {
  cartItems: UserCartItem[];
}
