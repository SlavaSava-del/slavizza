import type {
  cart,
  cartItem,
  cartItemsToIngredients,
  categories,
  ingredients,
  products,
  productVariants,
  user,
} from "./schema";

export type Products = typeof products.$inferSelect;
export type Categories = typeof categories.$inferSelect;
export type ProductVariants = typeof productVariants.$inferSelect;
export type Ingredients = typeof ingredients.$inferSelect;
export type CartItem = typeof cartItem.$inferSelect;
export type CartItemsToIngredients = typeof cartItemsToIngredients.$inferSelect;
export type User = typeof user.$inferSelect;
export type Cart = typeof cart.$inferSelect;
export type CartItemsToIngredientsData =
  typeof cartItemsToIngredients.$inferSelect;

export type ProductsInsert = typeof products.$inferInsert;
export type CategoriesInsert = typeof categories.$inferInsert;
export type ProductVariantsInsert = typeof productVariants.$inferInsert;
export type IngredientsInsert = typeof ingredients.$inferInsert;
export type CartItemInsert = typeof cartItem.$inferInsert;
export type CartItemsToIngredientsInsert =
  typeof cartItemsToIngredients.$inferInsert;
export type UserInsert = typeof user.$inferInsert;
export type CartInsert = typeof cart.$inferInsert;
export type CartItemsToIngredientsDataInsert =
  typeof cartItemsToIngredients.$inferInsert;
