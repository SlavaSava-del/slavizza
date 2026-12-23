export interface CartItemProps {
  imageUrl: string;
  details: CartItemDetails;
  name: string;
  price: number;
  quantity: number;
}

export interface CartItemDetails {
  productDetails: string;
  ingredientDetails: string[];
}
