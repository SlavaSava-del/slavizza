import { defineRelations, sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  fullName: varchar("full_name").notNull(),
  email: varchar("email").unique().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull().unique(),
});

export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull(),
  imageUrl: varchar("image_url").notNull(),
  ingredientsForProduct: varchar("ingredients_for_product").array(),
  allowAdditionalIngredients: boolean("allow_additional_ingredients")
    .notNull()
    .default(false),
  description: text("description"),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id),
  isNew: boolean("is_new").notNull().default(false),
  isHit: boolean("is_hit").notNull().default(false),
  isSuperPrice: boolean("is_super_price").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const productVariants = pgTable("product_variants", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  price: integer("price").notNull(),
  imageUrl: varchar("image_url").notNull(),
  size: integer("size").notNull(),
  sizeUnit: varchar("size_unit").notNull(),
  pizzaType: varchar("pizza_type"),
  weight: integer("weight"),
  isDefault: boolean("is_default").notNull().default(false),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const ingredients = pgTable("ingredients", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull(),
  price: integer("price").notNull(),
  imageUrl: varchar("image_url").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const cart = pgTable(
  "cart",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .unique()
      .references(() => user.id),
    token: varchar("token").unique().notNull(),
    totalAmount: integer("total_amount").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [check("cart_total_amount_check", sql`${t.totalAmount} >= 0`)],
);

export const cartItem = pgTable(
  "cart_item",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    cartId: integer("cart_id")
      .notNull()
      .references(() => cart.id),
    productVariantId: integer("product_variant_id")
      .notNull()
      .references(() => productVariants.id),
    quantity: integer("quantity").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    check("cart_item_quantity_check", sql`${t.quantity} BETWEEN 1 AND 99`),
    index("cart_item_cart_variant_idx").on(t.cartId, t.productVariantId),
  ],
);

export const cartItemsToIngredients = pgTable(
  "cart_items_to_ingredients",
  {
    cartItemId: integer("cart_item_id")
      .notNull()
      .references(() => cartItem.id, { onDelete: "cascade" }),
    ingredientId: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [primaryKey({ columns: [t.cartItemId, t.ingredientId] })],
);

export const relations = defineRelations(
  {
    user,
    categories,
    products,
    ingredients,
    productVariants,
    cart,
    cartItem,
    cartItemsToIngredients,
  },
  (r) => ({
    products: {
      category: r.one.categories({
        from: r.products.categoryId,
        to: r.categories.id,
        optional: false,
      }),

      productVariants: r.many.productVariants(),
    },

    categories: {
      products: r.many.products(),
    },

    productVariants: {
      product: r.one.products({
        from: r.productVariants.productId,
        to: r.products.id,
        optional: false,
      }),
    },

    cartItem: {
      productVariant: r.one.productVariants({
        from: r.cartItem.productVariantId,
        to: r.productVariants.id,
        optional: false,
      }),

      ingredients: r.many.ingredients({
        from: r.cartItem.id.through(r.cartItemsToIngredients.cartItemId),
        to: r.ingredients.id.through(r.cartItemsToIngredients.ingredientId),
      }),

      cart: r.one.cart({
        from: r.cartItem.cartId,
        to: r.cart.id,
        optional: false,
      }),
    },

    ingredients: {
      cartItems: r.many.cartItem(),
    },

    cart: {
      user: r.one.user({
        from: r.cart.userId,
        to: r.user.id,
      }),

      cartItems: r.many.cartItem(),
    },

    user: {
      cart: r.one.cart({
        from: r.user.id,
        to: r.cart.userId,
      }),
    },
  }),
);
