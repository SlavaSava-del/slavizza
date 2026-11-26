import { ilike } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

import { db } from "@/shared/db";
import { products } from "@/shared/db/schema";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query")?.trim();

  if (!query) return NextResponse.json([]);

  const results = await db
    .select({
      id: products.id,
      name: products.name,
      imageUrl: products.imageUrl,
    })
    .from(products)
    .where(ilike(products.name, `%${query}%`))
    .limit(5);

  return NextResponse.json(results);
}
