import { updateItemQuantity } from "../model/cart";

export function clickCountButton(
  itemId: number,
  quantity: number,
  type: "plus" | "minus",
) {
  const newQuantity = type === "plus" ? quantity + 1 : quantity - 1;

  updateItemQuantity(itemId, newQuantity);
}
