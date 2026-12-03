import { loadEnvConfig } from "@next/env";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { reset } from "drizzle-seed";
import { Pool } from "pg";

import {
  cartData,
  categoriesData,
  ingredientsData,
  productsData,
  productVariantsData,
  userData,
} from "./constants";
import * as schema from "./schema";

loadEnvConfig(process.cwd());

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL!,
  });

  const db = drizzle({ client: pool });

  await reset(db, schema);

  await db.execute(
    sql`TRUNCATE TABLE categories, ingredients, products, product_variants RESTART IDENTITY CASCADE`,
  );

  await db.insert(schema.user).values(userData);
  await db.insert(schema.cart).values(cartData);
  await db.insert(schema.ingredients).values(ingredientsData);
  await db.insert(schema.categories).values(categoriesData);
  await db.insert(schema.products).values(productsData);
  await db.insert(schema.productVariants).values(productVariantsData);

  await pool.end();
}

main().catch((e) => {
  console.log("Ошибка при заполнении БД - " + e);
});
