export interface CartItemProps {
  imageUrl: string;
  details: CartItemDetails;
  name: string;
  price: number;
  quantity: number;
  disabled: boolean;
  onClickCountButton: (type: "plus" | "minus") => void;
  onClickRemove: () => void;
  isCheckout?: boolean;
  className?: string;
}

export interface CartItemDetails {
  productDetails: string;
  ingredientDetails: string[];
}
