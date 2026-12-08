import { NextRequest, NextResponse } from "next/server";

import { getCart } from "./get-cart";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json(null);
  }

  const userCart = await getCart(token);

  return NextResponse.json(userCart ?? null);
}
